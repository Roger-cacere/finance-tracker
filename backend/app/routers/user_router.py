from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.models.user import User
from app.security.authentication_dependency import get_current_user

from app.database_connection import get_database_session
from app.schemas.user_schema import (
    UserCreate,
    UserLogin,
    UserResponse
)
from app.schemas.token_schema import TokenResponse
from app.security.token_security import create_access_token
from app.services.user_service import (
    EmailAlreadyRegisteredError,
    create_user
)
from app.services.authentication_service import (
    InvalidCredentialsError,
    authenticate_user
)


router = APIRouter(
    prefix="/users",
    tags=["Users"]
)


@router.post(
    "/register",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED
)
def register_user(
    user_data: UserCreate,
    database_session: Session = Depends(get_database_session)
) -> UserResponse:
    try:
        new_user = create_user(
            database_session,
            user_data
        )

        return UserResponse.model_validate(new_user)

    except EmailAlreadyRegisteredError:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email is already registered"
        )


@router.post(
    "/login",
    response_model=TokenResponse
)
def login_user(
    user_data: UserLogin,
    database_session: Session = Depends(get_database_session)
) -> TokenResponse:
    try:
        user = authenticate_user(
            database_session,
            user_data.email,
            user_data.password
        )

    except InvalidCredentialsError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
            headers={"WWW-Authenticate": "Bearer"}
        )

    access_token = create_access_token(user.id)

    return TokenResponse(
        access_token=access_token
    )

@router.get(
    "/me",
    response_model=UserResponse
)
def get_authenticated_user(
    current_user: User = Depends(get_current_user)
) -> UserResponse:
    return UserResponse.model_validate(current_user)