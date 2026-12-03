from datetime import date
from decimal import Decimal

from sqlalchemy import case, extract, func, select
from sqlalchemy.orm import Session

from app.models.category import Category
from app.models.transaction import Transaction
from app.schemas.category_schema import CategoryType
from app.schemas.dashboard_schema import (
    CategoryExpenseSummary,
    DashboardSummary,
    MonthlySummary
)
from app.schemas.transaction_schema import TransactionResponse
from app.services.transaction_service import (
    build_transaction_response,
    InvalidDateRangeError
)


def get_user_transactions_statement(user_id: int):
    return (
        select(Transaction, Category)
        .join(
            Category,
            (Transaction.category_id == Category.id)
            & (Transaction.user_id == Category.user_id)
        )
        .where(Transaction.user_id == user_id)
    )


def apply_date_filters(
    statement,
    start_date: date | None,
    end_date: date | None
):
    if (
        start_date is not None
        and end_date is not None
        and start_date > end_date
    ):
        raise InvalidDateRangeError()

    if start_date is not None:
        statement = statement.where(
            Transaction.date >= start_date
        )

    if end_date is not None:
        statement = statement.where(
            Transaction.date <= end_date
        )

    return statement


def calculate_total_by_type(category_type: CategoryType):
    return func.coalesce(
        func.sum(
            case(
                (
                    Category.type == category_type.value,
                    Transaction.amount
                ),
                else_=Decimal("0.00")
            )
        ),
        Decimal("0.00")
    )


def get_dashboard_summary(
    database_session: Session,
    user_id: int,
    start_date: date | None = None,
    end_date: date | None = None
) -> DashboardSummary:

    statement = get_user_transactions_statement(
        user_id
    ).with_only_columns(
        calculate_total_by_type(
            CategoryType.INCOME
        ).label("total_income"),

        calculate_total_by_type(
            CategoryType.EXPENSE
        ).label("total_expenses"),

        func.count(
            Transaction.id
        ).label("transaction_count")
    )

    statement = apply_date_filters(
        statement,
        start_date,
        end_date
    )

    result = database_session.execute(statement).one()

    return DashboardSummary(
        total_income=result.total_income,
        total_expenses=result.total_expenses,
        balance=result.total_income - result.total_expenses,
        transaction_count=result.transaction_count
    )


def get_expenses_by_category(
    database_session: Session,
    user_id: int,
    start_date: date | None = None,
    end_date: date | None = None
) -> list[CategoryExpenseSummary]:

    statement = get_user_transactions_statement(
        user_id
    ).with_only_columns(
        Category.id.label("category_id"),
        Category.name.label("category_name"),
        func.sum(Transaction.amount).label("total_amount"),
        func.count(Transaction.id).label("transaction_count")
    )

    statement = statement.where(
        Category.type == CategoryType.EXPENSE.value
    )

    statement = apply_date_filters(
        statement,
        start_date,
        end_date
    )

    statement = (
        statement
        .group_by(Category.id, Category.name)
        .order_by(func.sum(Transaction.amount).desc())
    )

    results = database_session.execute(statement).all()

    return [
        CategoryExpenseSummary(
            category_id=result.category_id,
            category_name=result.category_name,
            total_amount=result.total_amount,
            transaction_count=result.transaction_count
        )
        for result in results
    ]


def get_monthly_summary(
    database_session: Session,
    user_id: int,
    year: int
) -> list[MonthlySummary]:

    month_column = extract(
        "month",
        Transaction.date
    )

    statement = get_user_transactions_statement(
        user_id
    ).with_only_columns(
        month_column.label("month"),

        calculate_total_by_type(
            CategoryType.INCOME
        ).label("total_income"),

        calculate_total_by_type(
            CategoryType.EXPENSE
        ).label("total_expenses")
    )

    statement = (
        statement
        .where(
            Transaction.date >= date(year, 1, 1),
            Transaction.date <= date(year, 12, 31)
        )
        .group_by(month_column)
        .order_by(month_column)
    )

    results = database_session.execute(statement).all()

    results_by_month = {
        int(result.month): result
        for result in results
    }

    monthly_summaries = []

    for month in range(1, 13):
        result = results_by_month.get(month)

        total_income = (
            result.total_income
            if result is not None
            else Decimal("0.00")
        )

        total_expenses = (
            result.total_expenses
            if result is not None
            else Decimal("0.00")
        )

        monthly_summaries.append(
            MonthlySummary(
                year=year,
                month=month,
                total_income=total_income,
                total_expenses=total_expenses,
                balance=total_income - total_expenses
            )
        )

    return monthly_summaries


def get_recent_transactions(
    database_session: Session,
    user_id: int,
    limit: int = 5
) -> list[TransactionResponse]:

    statement = (
        get_user_transactions_statement(user_id)
        .order_by(
            Transaction.date.desc(),
            Transaction.id.desc()
        )
        .limit(limit)
    )

    results = database_session.execute(statement).all()

    return [
        build_transaction_response(transaction, category)
        for transaction, category in results
    ]