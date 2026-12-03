from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    Response,
    status
)
from sqlalchemy.orm import Session

from app.database_connection import get_database_session
from app.models.user import User
from app.schemas.category_schema import (
    CategoryCreate,
    CategoryResponse,
    CategoryType,
    CategoryUpdate
)
from app.security.authentication_dependency import get_current_user
from app.services.category_service import (
    CategoryAlreadyExistsError,
    CategoryInUseError,
    CategoryNotFoundError,
    create_category,
    delete_category,
    get_categories,
    get_category_by_id,
    update_category
)


router = APIRouter(
    prefix="/categories",
    tags=["Categories"]
)


def category_not_found_exception() -> HTTPException:
    return HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="Category not found"
    )


def category_already_exists_exception() -> HTTPException:
    return HTTPException(
        status_code=status.HTTP_409_CONFLICT,
        detail="Category already exists"
    )


@router.post(
    "",
    response_model=CategoryResponse,
    status_code=status.HTTP_201_CREATED
)
def register_category(
    category_data: CategoryCreate,
    current_user: User = Depends(get_current_user),
    database_session: Session = Depends(get_database_session)
) -> CategoryResponse:
    try:
        category = create_category(
            database_session,
            current_user.id,
            category_data
        )

        return CategoryResponse.model_validate(category)

    except CategoryAlreadyExistsError:
        raise category_already_exists_exception()


@router.get(
    "",
    response_model=list[CategoryResponse]
)
def list_categories(
    category_type: CategoryType | None = None,
    current_user: User = Depends(get_current_user),
    database_session: Session = Depends(get_database_session)
) -> list[CategoryResponse]:
    categories = get_categories(
        database_session,
        current_user.id,
        category_type
    )

    return [
        CategoryResponse.model_validate(category)
        for category in categories
    ]


@router.get(
    "/{category_id}",
    response_model=CategoryResponse
)
def retrieve_category(
    category_id: int,
    current_user: User = Depends(get_current_user),
    database_session: Session = Depends(get_database_session)
) -> CategoryResponse:
    try:
        category = get_category_by_id(
            database_session,
            current_user.id,
            category_id
        )

        return CategoryResponse.model_validate(category)

    except CategoryNotFoundError:
        raise category_not_found_exception()


@router.put(
    "/{category_id}",
    response_model=CategoryResponse
)
def modify_category(
    category_id: int,
    category_data: CategoryUpdate,
    current_user: User = Depends(get_current_user),
    database_session: Session = Depends(get_database_session)
) -> CategoryResponse:
    try:
        category = update_category(
            database_session,
            current_user.id,
            category_id,
            category_data
        )

        return CategoryResponse.model_validate(category)

    except CategoryNotFoundError:
        raise category_not_found_exception()

    except CategoryAlreadyExistsError:
        raise category_already_exists_exception()


@router.delete(
    "/{category_id}",
    status_code=status.HTTP_204_NO_CONTENT
)
def remove_category(
    category_id: int,
    current_user: User = Depends(get_current_user),
    database_session: Session = Depends(get_database_session)
) -> Response:
    try:
        delete_category(
            database_session,
            current_user.id,
            category_id
        )

        return Response(
            status_code=status.HTTP_204_NO_CONTENT
        )

    except CategoryNotFoundError:
        raise category_not_found_exception()

    except CategoryInUseError:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Category has associated transactions"
        )