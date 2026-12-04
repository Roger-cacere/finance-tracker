import pytest

from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.configuration.settings import settings
from app.database_connection import Base, get_database_session
from app.main import app as fastapi_app

import app.models


TEST_DATABASE_NAME = "finance_tracker_test"

if settings.DATABASE_URL:
    raise RuntimeError(
        "Tests must use the local database configuration"
    )

test_database_url = settings.database_url.set(
    database=TEST_DATABASE_NAME
)

test_database_engine = create_engine(
    test_database_url,
    pool_pre_ping=True
)

TestDatabaseSession = sessionmaker(
    bind=test_database_engine,
    autoflush=False,
    expire_on_commit=False
)


@pytest.fixture(scope="session")
def test_database():
    if (
        test_database_engine.url.database != TEST_DATABASE_NAME
        or settings.DB_NAME == TEST_DATABASE_NAME
    ):
        raise RuntimeError("Unsafe test database configuration")

    Base.metadata.create_all(bind=test_database_engine)

    yield

    Base.metadata.drop_all(bind=test_database_engine)
    test_database_engine.dispose()


@pytest.fixture
def database_session(test_database):
    connection = test_database_engine.connect()
    transaction = connection.begin()

    session = TestDatabaseSession(
        bind=connection,
        join_transaction_mode="create_savepoint"
    )

    try:
        yield session

    finally:
        session.close()
        transaction.rollback()
        connection.close()


@pytest.fixture
def client(database_session):
    def override_database_session():
        yield database_session

    fastapi_app.dependency_overrides[get_database_session] = (
    override_database_session)

    try:
        with TestClient(fastapi_app) as test_client:
            yield test_client

    finally:
        fastapi_app.dependency_overrides.clear()


@pytest.fixture
def registered_user(client):
    user_data = {
        "name": "Test User",
        "email": "pytest@example.com",
        "password": "TestPassword123!"
    }

    response = client.post(
        "/users/register",
        json=user_data
    )

    assert response.status_code == 201

    return user_data


@pytest.fixture
def authenticated_headers(client, registered_user):
    response = client.post(
        "/users/login",
        json={
            "email": registered_user["email"],
            "password": registered_user["password"]
        }
    )

    assert response.status_code == 200

    access_token = response.json()["access_token"]

    return {
        "Authorization": f"Bearer {access_token}"
    }

@pytest.fixture
def income_category(client, authenticated_headers):
    response = client.post(
        "/categories",
        headers=authenticated_headers,
        json={
            "name": "Salary",
            "type": "income"
        }
    )

    assert response.status_code == 201

    return response.json()


@pytest.fixture
def expense_category(client, authenticated_headers):
    response = client.post(
        "/categories",
        headers=authenticated_headers,
        json={
            "name": "Food",
            "type": "expense"
        }
    )

    assert response.status_code == 201

    return response.json()


@pytest.fixture
def income_transaction(
    client,
    authenticated_headers,
    income_category
):
    response = client.post(
        "/transactions",
        headers=authenticated_headers,
        json={
            "category_id": income_category["id"],
            "amount": "100000.00",
            "description": "Monthly salary",
            "date": "2026-12-03"
        }
    )

    assert response.status_code == 201

    return response.json()


@pytest.fixture
def expense_transaction(
    client,
    authenticated_headers,
    expense_category
):
    response = client.post(
        "/transactions",
        headers=authenticated_headers,
        json={
            "category_id": expense_category["id"],
            "amount": "25000.00",
            "description": "Supermarket",
            "date": "2026-12-03"
        }
    )

    assert response.status_code == 201

    return response.json()


@pytest.fixture
def second_user_headers(client):
    user_data = {
        "name": "Second User",
        "email": "second@example.com",
        "password": "TestPassword456!"
    }

    response = client.post(
        "/users/register",
        json=user_data
    )

    assert response.status_code == 201

    response = client.post(
        "/users/login",
        json={
            "email": user_data["email"],
            "password": user_data["password"]
        }
    )

    assert response.status_code == 200

    access_token = response.json()["access_token"]

    return {
        "Authorization": f"Bearer {access_token}"
    }


