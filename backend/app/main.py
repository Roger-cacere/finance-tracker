from fastapi import FastAPI, HTTPException
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError

from app.configuration.settings import settings
from app.database_connection import database_engine
from app.routers.user_router import router as user_router
from app.routers.category_router import router as category_router
from app.routers.transaction_router import router as transaction_router
from app.routers.dashboard_router import router as dashboard_router
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI(
    title=settings.APP_NAME,
    description="API for personal finance management",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_ORIGIN],
    allow_credentials=False,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type"]
)

app.include_router(user_router)
app.include_router(category_router)
app.include_router(transaction_router)
app.include_router(dashboard_router)

@app.get("/")
def root():
    return {
        "message": "Welcome to Finance Tracker API"
    }


@app.get("/health")
def health():
    return {
        "status": "ok"
    }


@app.get("/health/database")
def check_database_connection():
    try:
        with database_engine.connect() as connection:
            connection.execute(text("SELECT 1"))

        return {
            "status": "ok",
            "database": "connected"
        }

    except SQLAlchemyError:
        raise HTTPException(
            status_code=503,
            detail="Database connection failed"
        )