from decimal import Decimal


def test_dashboard_summary(
    client,
    authenticated_headers,
    income_transaction,
    expense_transaction
):
    response = client.get(
        "/dashboard/summary",
        headers=authenticated_headers
    )

    assert response.status_code == 200

    summary = response.json()

    assert (
        Decimal(summary["total_income"])
        == Decimal("100000.00")
    )

    assert (
        Decimal(summary["total_expenses"])
        == Decimal("25000.00")
    )

    assert (
        Decimal(summary["balance"])
        == Decimal("75000.00")
    )

    assert summary["transaction_count"] == 2


def test_dashboard_expenses_by_category(
    client,
    authenticated_headers,
    expense_transaction
):
    response = client.get(
        "/dashboard/categories",
        headers=authenticated_headers
    )

    assert response.status_code == 200

    categories = response.json()

    assert len(categories) == 1
    assert categories[0]["category_name"] == "Food"

    assert (
        Decimal(categories[0]["total_amount"])
        == Decimal("25000.00")
    )


def test_dashboard_monthly_summary(
    client,
    authenticated_headers,
    income_transaction,
    expense_transaction
):
    response = client.get(
        "/dashboard/monthly",
        headers=authenticated_headers,
        params={"year": 2026}
    )

    assert response.status_code == 200

    months = response.json()

    assert len(months) == 12

    december = months[11]

    assert december["month"] == 12

    assert (
        Decimal(december["balance"])
        == Decimal("75000.00")
    )

    assert all(
        Decimal(month["balance"]) == 0
        for month in months[:11]
    )


def test_dashboard_recent_transactions(
    client,
    authenticated_headers,
    income_transaction,
    expense_transaction
):
    response = client.get(
        "/dashboard/recent",
        headers=authenticated_headers,
        params={"limit": 1}
    )

    assert response.status_code == 200
    assert len(response.json()) == 1

    assert (
        response.json()[0]["id"]
        == expense_transaction["id"]
    )


def test_dashboard_user_isolation(
    client,
    income_transaction,
    expense_transaction,
    second_user_headers
):
    response = client.get(
        "/dashboard/summary",
        headers=second_user_headers
    )

    assert response.status_code == 200

    summary = response.json()

    assert Decimal(summary["total_income"]) == 0
    assert Decimal(summary["total_expenses"]) == 0
    assert Decimal(summary["balance"]) == 0
    assert summary["transaction_count"] == 0


def test_dashboard_invalid_date_range(
    client,
    authenticated_headers
):
    response = client.get(
        "/dashboard/summary",
        headers=authenticated_headers,
        params={
            "start_date": "2026-12-31",
            "end_date": "2026-12-01"
        }
    )

    assert response.status_code == 400