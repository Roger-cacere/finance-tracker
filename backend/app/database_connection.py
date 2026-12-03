from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker

from app.configuration.settings import settings


database_engine = create_engine(
    settings.database_url,
    pool_pre_ping=True
)


DatabaseSession = sessionmaker(
    bind=database_engine,
    autoflush=False,
    expire_on_commit=False
)


class Base(DeclarativeBase):
    pass


def get_database_session():
    session = DatabaseSession()

    try:
        yield session
    finally:
        session.close()