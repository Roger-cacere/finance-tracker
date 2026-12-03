from decimal import Decimal

import pytest


def test_create_income_transaction(income_transaction):
    assert income_transaction["category_type"] == "income"

    assert (
        Decimal(income_transaction["amount"])
        == Decimal("100000.00")
    )


def test_create_expense_transaction(expense_transaction):
    assert expense_transaction["category_type"] == "expense"

    assert (
        Decimal(expense_transaction["amount"])
        == Decimal("25000.00")
    )


@pytest.mark.parametrize(
    "invalid_amount",
    ["0.00", "-100.00", "10.123"]
)
def test_invalid_transaction_amount(
    client,
    authenticated_headers,
    income_category,
    invalid_amount
):
    response = client.post(
        "/transactions",
        headers=authenticated_headers,
        json={
            "category_id": income_category["id"],
            "amount": invalid_amount,
            "date": "2026-12-03"
        }
    )

    assert response.status_code == 422


def test_list_transactions(
    client,
    authenticated_headers,
    income_transaction,
    expense_transaction
):
    response = client.get(
        "/transactions",
        headers=authenticated_headers
    )

    assert response.status_code == 200
    assert len(response.json()) == 2


def test_filter_transactions(
    client,
    authenticated_headers,
    income_transaction,
    expense_transaction
):
    response = client.get(
        "/transactions",
        headers=authenticated_headers,
        params={
            "category_type": "expense"
        }
    )

    assert response.status_code == 200
    assert len(response.json()) == 1
    assert response.json()[0]["category_type"] == "expense"


def test_update_transaction(
    client,
    authenticated_headers,
    expense_transaction
):
    transaction_id = expense_transaction["id"]

    response = client.put(
        f"/transactions/{transaction_id}",
        headers=authenticated_headers,
        json={
            "category_id": expense_transaction["category_id"],
            "amount": "30000.00",
            "description": "Updated expense",
            "date": "2026-12-03"
        }
    )

    assert response.status_code == 200

    assert (
        Decimal(response.json()["amount"])
        == Decimal("30000.00")
    )


def test_delete_transaction(
    client,
    authenticated_headers,
    expense_transaction
):
    transaction_id = expense_transaction["id"]

    response = client.delete(
        f"/transactions/{transaction_id}",
        headers=authenticated_headers
    )

    assert response.status_code == 204

    response = client.get(
        f"/transactions/{transaction_id}",
        headers=authenticated_headers
    )

    assert response.status_code == 404


def test_transaction_user_isolation(
    client,
    income_transaction,
    second_user_headers
):
    transaction_id = income_transaction["id"]

    transaction_data = {
        "category_id": income_transaction["category_id"],
        "amount": "50000.00",
        "date": "2026-12-03"
    }

    response = client.get(
        f"/transactions/{transaction_id}",
        headers=second_user_headers
    )

    assert response.status_code == 404

    response = client.put(
        f"/transactions/{transaction_id}",
        headers=second_user_headers,
        json=transaction_data
    )

    assert response.status_code == 404

    response = client.delete(
        f"/transactions/{transaction_id}",
        headers=second_user_headers
    )

    assert response.status_code == 404

    response = client.post(
        "/transactions",
        headers=second_user_headers,
        json=transaction_data
    )

    assert response.status_code == 404

    response = client.get(
        "/transactions",
        headers=second_user_headers
    )

    assert response.status_code == 200
    assert response.json() == []


def test_transactions_without_token(client):
    response = client.get("/transactions")

    assert response.status_code == 401