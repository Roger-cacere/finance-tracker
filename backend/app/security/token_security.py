from datetime import datetime, timedelta, timezone

import jwt
from jwt.exceptions import InvalidTokenError

from app.configuration.settings import settings


class InvalidAccessTokenError(Exception):
    pass


def create_access_token(user_id: int) -> str:
    issued_at = datetime.now(timezone.utc)

    expiration_time = issued_at + timedelta(
        minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES
    )

    token_payload = {
        "sub": str(user_id),
        "iat": issued_at,
        "exp": expiration_time
    }

    return jwt.encode(
        token_payload,
        settings.JWT_SECRET_KEY,
        algorithm=settings.JWT_ALGORITHM
    )


def get_user_id_from_token(access_token: str) -> int:
    try:
        token_payload = jwt.decode(
            access_token,
            settings.JWT_SECRET_KEY,
            algorithms=[settings.JWT_ALGORITHM],
            options={
                "require": ["sub", "iat", "exp"]
            }
        )

        user_id = int(token_payload["sub"])

        if user_id <= 0:
            raise InvalidAccessTokenError()

        return user_id

    except (InvalidTokenError, ValueError, TypeError) as error:
        raise InvalidAccessTokenError() from error