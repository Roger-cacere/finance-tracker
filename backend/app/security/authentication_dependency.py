from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session

from app.database_connection import get_database_session
from app.models.user import User
from app.security.token_security import (
    InvalidAccessTokenError,
    get_user_id_from_token
)
from app.services.user_service import get_user_by_id


bearer_security = HTTPBearer(auto_error=False)


def unauthorized_exception() -> HTTPException:
    return HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid or expired access token",
        headers={"WWW-Authenticate": "Bearer"}
    )


def get_current_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(
        bearer_security
    ),
    database_session: Session = Depends(get_database_session)
) -> User:
    if credentials is None:
        raise unauthorized_exception()

    try:
        user_id = get_user_id_from_token(
            credentials.credentials
        )

    except InvalidAccessTokenError:
        raise unauthorized_exception()

    user = get_user_by_id(
        database_session,
        user_id
    )

    if user is None:
        raise unauthorized_exception()

    return user