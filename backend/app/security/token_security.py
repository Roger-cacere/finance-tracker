from datetime import datetime, timedelta, timezone

import jwt

from app.configuration.settings import settings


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