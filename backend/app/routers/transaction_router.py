from datetime import date

from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    Query,
    Response,
    status
)
from sqlalchemy.orm import Session

from app.database_connection import get_database_session
from app.models.user import User
from app.schemas.category_schema import CategoryType
from app.schemas.transaction_schema import (
    TransactionCreate,
    TransactionResponse,
    TransactionUpdate,
    PaginatedTransactionsResponse
)
from app.security.authentication_dependency import get_current_user
from app.services.category_service import CategoryNotFoundError
from app.services.transaction_service import (
    InvalidDateRangeError,
    TransactionNotFoundError,
    create_transaction,
    delete_transaction,
    get_transaction_details,
    get_transactions,
    update_transaction
)


router = APIRouter(
    prefix="/transactions",
    tags=["Transactions"]
)


def transaction_not_found_exception() -> HTTPException:
    return HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="Transaction not found"
    )


def category_not_found_exception() -> HTTPException:
    return HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="Category not found"
    )


@router.post(
    "",
    response_model=TransactionResponse,
    status_code=status.HTTP_201_CREATED
)
def register_transaction(
    transaction_data: TransactionCreate,
    current_user: User = Depends(get_current_user),
    database_session: Session = Depends(get_database_session)
) -> TransactionResponse:
    try:
        return create_transaction(
            database_session,
            current_user.id,
            transaction_data
        )

    except CategoryNotFoundError:
        raise category_not_found_exception()


@router.get(
    "",
    response_model=PaginatedTransactionsResponse
)
def list_transactions(
    category_id: int | None = None,
    category_type: CategoryType | None = None,
    start_date: date | None = None,
    end_date: date | None = None,
    search: str | None = Query(
        default=None,
        max_length=255
    ),
    page: int = Query(default=1, ge=1),
    page_size: int = Query(
        default=10,
        ge=1,
        le=50
    ),
    current_user: User = Depends(get_current_user),
    database_session: Session = Depends(
        get_database_session
    )
) -> PaginatedTransactionsResponse:
    try:
        return get_transactions(
            database_session,
            current_user.id,
            category_id,
            category_type,
            start_date,
            end_date,
            search,
            page,
            page_size
        )

    except InvalidDateRangeError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Start date cannot be after end date"
        )


@router.get(
    "/{transaction_id}",
    response_model=TransactionResponse
)
def retrieve_transaction(
    transaction_id: int,
    current_user: User = Depends(get_current_user),
    database_session: Session = Depends(get_database_session)
) -> TransactionResponse:
    try:
        return get_transaction_details(
            database_session,
            current_user.id,
            transaction_id
        )

    except TransactionNotFoundError:
        raise transaction_not_found_exception()

    except CategoryNotFoundError:
        raise category_not_found_exception()


@router.put(
    "/{transaction_id}",
    response_model=TransactionResponse
)
def modify_transaction(
    transaction_id: int,
    transaction_data: TransactionUpdate,
    current_user: User = Depends(get_current_user),
    database_session: Session = Depends(get_database_session)
) -> TransactionResponse:
    try:
        return update_transaction(
            database_session,
            current_user.id,
            transaction_id,
            transaction_data
        )

    except TransactionNotFoundError:
        raise transaction_not_found_exception()

    except CategoryNotFoundError:
        raise category_not_found_exception()


@router.delete(
    "/{transaction_id}",
    status_code=status.HTTP_204_NO_CONTENT
)
def remove_transaction(
    transaction_id: int,
    current_user: User = Depends(get_current_user),
    database_session: Session = Depends(get_database_session)
) -> Response:
    try:
        delete_transaction(
            database_session,
            current_user.id,
            transaction_id
        )

        return Response(
            status_code=status.HTTP_204_NO_CONTENT
        )

    except TransactionNotFoundError:
        raise transaction_not_found_exception()