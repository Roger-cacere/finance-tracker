from datetime import date

from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    Query,
    status
)
from sqlalchemy.orm import Session

from app.database_connection import get_database_session
from app.models.user import User
from app.schemas.dashboard_schema import (
    CategoryExpenseSummary,
    DashboardSummary,
    MonthlySummary
)
from app.schemas.transaction_schema import TransactionResponse
from app.security.authentication_dependency import get_current_user
from app.services.dashboard_service import (
    get_dashboard_summary,
    get_expenses_by_category,
    get_monthly_summary,
    get_recent_transactions
)
from app.services.transaction_service import InvalidDateRangeError


router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


def invalid_date_range_exception() -> HTTPException:
    return HTTPException(
        status_code=status.HTTP_400_BAD_REQUEST,
        detail="Start date cannot be after end date"
    )


@router.get(
    "/summary",
    response_model=DashboardSummary
)
def retrieve_dashboard_summary(
    start_date: date | None = None,
    end_date: date | None = None,
    current_user: User = Depends(get_current_user),
    database_session: Session = Depends(get_database_session)
) -> DashboardSummary:

    try:
        return get_dashboard_summary(
            database_session,
            current_user.id,
            start_date,
            end_date
        )

    except InvalidDateRangeError:
        raise invalid_date_range_exception()


@router.get(
    "/categories",
    response_model=list[CategoryExpenseSummary]
)
def retrieve_expenses_by_category(
    start_date: date | None = None,
    end_date: date | None = None,
    current_user: User = Depends(get_current_user),
    database_session: Session = Depends(get_database_session)
) -> list[CategoryExpenseSummary]:

    try:
        return get_expenses_by_category(
            database_session,
            current_user.id,
            start_date,
            end_date
        )

    except InvalidDateRangeError:
        raise invalid_date_range_exception()


@router.get(
    "/monthly",
    response_model=list[MonthlySummary]
)
def retrieve_monthly_summary(
    year: int | None = Query(
        default=None,
        ge=1,
        le=9999
    ),
    current_user: User = Depends(get_current_user),
    database_session: Session = Depends(get_database_session)
) -> list[MonthlySummary]:

    selected_year = (
        year if year is not None else date.today().year
    )

    return get_monthly_summary(
        database_session,
        current_user.id,
        selected_year
    )


@router.get(
    "/recent",
    response_model=list[TransactionResponse]
)
def retrieve_recent_transactions(
    limit: int = Query(default=5, ge=1, le=50),
    current_user: User = Depends(get_current_user),
    database_session: Session = Depends(get_database_session)
) -> list[TransactionResponse]:

    return get_recent_transactions(
        database_session,
        current_user.id,
        limit
    )