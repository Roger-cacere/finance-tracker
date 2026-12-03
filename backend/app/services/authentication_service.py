from sqlalchemy.orm import Session

from app.models.user import User
from app.security.password_security import (
    hash_password,
    verify_password
)
from app.services.user_service import get_user_by_email


class InvalidCredentialsError(Exception):
    pass


dummy_password_hash = hash_password(
    "DummyPasswordForAuthentication"
)


def authenticate_user(
    database_session: Session,
    email: str,
    password: str
) -> User:
    user = get_user_by_email(
        database_session,
        email
    )

    password_hash = (
        user.password_hash
        if user is not None
        else dummy_password_hash
    )

    is_valid_password = verify_password(
        password,
        password_hash
    )

    if user is None or not is_valid_password:
        raise InvalidCredentialsError()

    return user