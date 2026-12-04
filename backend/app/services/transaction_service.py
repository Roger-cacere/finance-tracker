from datetime import date

from sqlalchemy import func, or_, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.models.category import Category
from app.models.transaction import Transaction
from app.schemas.category_schema import CategoryType
from app.schemas.transaction_schema import (
    TransactionCreate,
    TransactionResponse,
    TransactionUpdate,
    PaginatedTransactionsResponse
)
from app.services.category_service import (
    CategoryNotFoundError,
    get_category_by_id
)


class TransactionNotFoundError(Exception):
    pass


class InvalidDateRangeError(Exception):
    pass


def build_transaction_response(
    transaction: Transaction,
    category: Category
) -> TransactionResponse:
    return TransactionResponse(
        id=transaction.id,
        category_id=transaction.category_id,
        category_name=category.name,
        category_type=category.type,
        amount=transaction.amount,
        description=transaction.description,
        date=transaction.date,
        created_at=transaction.created_at
    )


def get_transaction_by_id(
    database_session: Session,
    user_id: int,
    transaction_id: int
) -> Transaction:
    statement = select(Transaction).where(
        Transaction.id == transaction_id,
        Transaction.user_id == user_id
    )

    transaction = database_session.scalar(statement)

    if transaction is None:
        raise TransactionNotFoundError()

    return transaction


def save_transaction(
    database_session: Session,
    transaction: Transaction
) -> Transaction:
    try:
        database_session.commit()

    except IntegrityError as error:
        database_session.rollback()

        if (
            getattr(error.orig.diag, "constraint_name", None)
            == "fk_transaction_category_owner"
        ):
            raise CategoryNotFoundError() from error

        raise

    database_session.refresh(transaction)

    return transaction


def create_transaction(
    database_session: Session,
    user_id: int,
    transaction_data: TransactionCreate
) -> TransactionResponse:
    category = get_category_by_id(
        database_session,
        user_id,
        transaction_data.category_id
    )

    new_transaction = Transaction(
        user_id=user_id,
        category_id=category.id,
        amount=transaction_data.amount,
        description=transaction_data.description,
        date=transaction_data.date
    )

    database_session.add(new_transaction)

    transaction = save_transaction(
        database_session,
        new_transaction
    )

    return build_transaction_response(
        transaction,
        category
    )


def get_transactions(
    database_session: Session,
    user_id: int,
    category_id: int | None = None,
    category_type: CategoryType | None = None,
    start_date: date | None = None,
    end_date: date | None = None,
    search: str | None = None,
    page: int = 1,
    page_size: int = 10
) -> PaginatedTransactionsResponse:
    if (
        start_date is not None
        and end_date is not None
        and start_date > end_date
    ):
        raise InvalidDateRangeError()

    statement = (
        select(Transaction, Category)
        .join(
            Category,
            (Transaction.category_id == Category.id)
            & (Transaction.user_id == Category.user_id)
        )
        .where(Transaction.user_id == user_id)
    )

    if category_id is not None:
        statement = statement.where(
            Transaction.category_id == category_id
        )

    if category_type is not None:
        statement = statement.where(
            Category.type == category_type.value
        )

    if start_date is not None:
        statement = statement.where(
            Transaction.date >= start_date
        )

    if end_date is not None:
        statement = statement.where(
            Transaction.date <= end_date
        )

    if search and search.strip():
        search_term = search.strip()

        statement = statement.where(
            or_(
                Transaction.description.icontains(
                    search_term,
                    autoescape=True
                ),
                Category.name.icontains(
                    search_term,
                    autoescape=True
                )
            )
        )

    count_statement = select(
        func.count()
    ).select_from(statement.subquery())

    total = database_session.scalar(
        count_statement
    ) or 0

    total_pages = (
        total + page_size - 1
    ) // page_size

    page = min(page, max(1, total_pages))

    offset = (page - 1) * page_size

    statement = (
        statement
        .order_by(
            Transaction.date.desc(),
            Transaction.id.desc()
        )
        .offset(offset)
        .limit(page_size)
    )

    results = database_session.execute(
        statement
    ).all()

    items = [
        build_transaction_response(transaction, category)
        for transaction, category in results
    ]

    return PaginatedTransactionsResponse(
        items=items,
        total=total,
        page=page,
        page_size=page_size,
        total_pages=total_pages
    )

def get_transaction_details(
    database_session: Session,
    user_id: int,
    transaction_id: int
) -> TransactionResponse:
    transaction = get_transaction_by_id(
        database_session,
        user_id,
        transaction_id
    )

    category = get_category_by_id(
        database_session,
        user_id,
        transaction.category_id
    )

    return build_transaction_response(
        transaction,
        category
    )


def update_transaction(
    database_session: Session,
    user_id: int,
    transaction_id: int,
    transaction_data: TransactionUpdate
) -> TransactionResponse:
    transaction = get_transaction_by_id(
        database_session,
        user_id,
        transaction_id
    )

    category = get_category_by_id(
        database_session,
        user_id,
        transaction_data.category_id
    )

    transaction.category_id = category.id
    transaction.amount = transaction_data.amount
    transaction.description = transaction_data.description
    transaction.date = transaction_data.date

    transaction = save_transaction(
        database_session,
        transaction
    )

    return build_transaction_response(
        transaction,
        category
    )


def delete_transaction(
    database_session: Session,
    user_id: int,
    transaction_id: int
) -> None:
    transaction = get_transaction_by_id(
        database_session,
        user_id,
        transaction_id
    )

    database_session.delete(transaction)
    database_session.commit()