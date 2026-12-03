from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.models.category import Category
from app.models.transaction import Transaction
from app.schemas.category_schema import (
    CategoryCreate,
    CategoryType,
    CategoryUpdate
)


class CategoryNotFoundError(Exception):
    pass


class CategoryAlreadyExistsError(Exception):
    pass


class CategoryInUseError(Exception):
    pass


def get_category_by_id(
    database_session: Session,
    user_id: int,
    category_id: int
) -> Category:
    statement = select(Category).where(
        Category.id == category_id,
        Category.user_id == user_id
    )

    category = database_session.scalar(statement)

    if category is None:
        raise CategoryNotFoundError()

    return category


def get_categories(
    database_session: Session,
    user_id: int,
    category_type: CategoryType | None = None
) -> list[Category]:
    statement = select(Category).where(
        Category.user_id == user_id
    )

    if category_type is not None:
        statement = statement.where(
            Category.type == category_type.value
        )

    statement = statement.order_by(Category.name)

    return list(database_session.scalars(statement).all())


def save_category(
    database_session: Session,
    category: Category
) -> Category:
    try:
        database_session.commit()

    except IntegrityError as error:
        database_session.rollback()

        if (
            getattr(error.orig.diag, "constraint_name", None)
            == "unique_user_category"
        ):
            raise CategoryAlreadyExistsError() from error

        raise

    database_session.refresh(category)

    return category


def create_category(
    database_session: Session,
    user_id: int,
    category_data: CategoryCreate
) -> Category:
    new_category = Category(
        user_id=user_id,
        name=category_data.name,
        type=category_data.type.value
    )

    database_session.add(new_category)

    return save_category(
        database_session,
        new_category
    )


def update_category(
    database_session: Session,
    user_id: int,
    category_id: int,
    category_data: CategoryUpdate
) -> Category:
    category = get_category_by_id(
        database_session,
        user_id,
        category_id
    )

    category.name = category_data.name

    return save_category(
        database_session,
        category
    )


def delete_category(
    database_session: Session,
    user_id: int,
    category_id: int
) -> None:
    category = get_category_by_id(
        database_session,
        user_id,
        category_id
    )

    statement = select(Transaction.id).where(
        Transaction.category_id == category_id,
        Transaction.user_id == user_id
    ).limit(1)

    if database_session.scalar(statement) is not None:
        raise CategoryInUseError()

    database_session.delete(category)

    try:
        database_session.commit()

    except IntegrityError as error:
        database_session.rollback()

        if (
            getattr(error.orig.diag, "constraint_name", None)
            == "fk_transaction_category_owner"
        ):
            raise CategoryInUseError() from error

        raise