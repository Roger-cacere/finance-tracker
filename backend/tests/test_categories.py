def test_create_category(income_category):
    assert income_category["name"] == "Salary"
    assert income_category["type"] == "income"


def test_list_categories(
    client,
    authenticated_headers,
    income_category,
    expense_category
):
    response = client.get(
        "/categories",
        headers=authenticated_headers
    )

    assert response.status_code == 200
    assert len(response.json()) == 2


def test_duplicate_category(
    client,
    authenticated_headers,
    income_category
):
    response = client.post(
        "/categories",
        headers=authenticated_headers,
        json={
            "name": "Salary",
            "type": "income"
        }
    )

    assert response.status_code == 409


def test_update_category(
    client,
    authenticated_headers,
    expense_category
):
    category_id = expense_category["id"]

    response = client.put(
        f"/categories/{category_id}",
        headers=authenticated_headers,
        json={
            "name": "Groceries"
        }
    )

    assert response.status_code == 200
    assert response.json()["name"] == "Groceries"


def test_delete_category(
    client,
    authenticated_headers,
    expense_category
):
    category_id = expense_category["id"]

    response = client.delete(
        f"/categories/{category_id}",
        headers=authenticated_headers
    )

    assert response.status_code == 204

    response = client.get(
        f"/categories/{category_id}",
        headers=authenticated_headers
    )

    assert response.status_code == 404


def test_delete_category_in_use(
    client,
    authenticated_headers,
    expense_category,
    expense_transaction
):
    category_id = expense_category["id"]

    response = client.delete(
        f"/categories/{category_id}",
        headers=authenticated_headers
    )

    assert response.status_code == 409


def test_category_user_isolation(
    client,
    income_category,
    second_user_headers
):
    category_id = income_category["id"]

    response = client.get(
        f"/categories/{category_id}",
        headers=second_user_headers
    )

    assert response.status_code == 404

    response = client.put(
        f"/categories/{category_id}",
        headers=second_user_headers,
        json={"name": "Modified Salary"}
    )

    assert response.status_code == 404

    response = client.delete(
        f"/categories/{category_id}",
        headers=second_user_headers
    )

    assert response.status_code == 404

    response = client.get(
        "/categories",
        headers=second_user_headers
    )

    assert response.status_code == 200
    assert response.json() == []