from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.models.user import User
from app.schemas.user_schema import UserCreate
from app.security.password_security import hash_password


class EmailAlreadyRegisteredError(Exception):
    pass

def get_user_by_id(
    database_session: Session,
    user_id: int
) -> User | None:
    return database_session.get(User, user_id)

def get_user_by_email(
    database_session: Session,
    email: str
) -> User | None:
    statement = select(User).where(
        User.email == email.strip().lower()
    )

    return database_session.scalar(statement)


def create_user(
    database_session: Session,
    user_data: UserCreate
) -> User:
    normalized_email = user_data.email.strip().lower()

    existing_user = get_user_by_email(
        database_session,
        normalized_email
    )

    if existing_user is not None:
        raise EmailAlreadyRegisteredError()

    new_user = User(
        name=user_data.name,
        email=normalized_email,
        password_hash=hash_password(user_data.password)
    )

    database_session.add(new_user)

    try:
        database_session.commit()
    except IntegrityError:
        database_session.rollback()

        if get_user_by_email(
            database_session,
            normalized_email
        ) is not None:
            raise EmailAlreadyRegisteredError()

        raise

    database_session.refresh(new_user)

    return new_user