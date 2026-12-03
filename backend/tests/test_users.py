def test_register_user(client):
    response = client.post(
        "/users/register",
        json={
            "name": "New User",
            "email": "new@example.com",
            "password": "TestPassword123!"
        }
    )

    assert response.status_code == 201

    user = response.json()

    assert user["name"] == "New User"
    assert user["email"] == "new@example.com"
    assert "password" not in user
    assert "password_hash" not in user


def test_register_duplicate_email(client, registered_user):
    response = client.post(
        "/users/register",
        json=registered_user
    )

    assert response.status_code == 409


def test_register_invalid_user(client):
    response = client.post(
        "/users/register",
        json={
            "name": "A",
            "email": "invalid-email",
            "password": "123"
        }
    )

    assert response.status_code == 422


def test_login_user(client, registered_user):
    response = client.post(
        "/users/login",
        json={
            "email": registered_user["email"],
            "password": registered_user["password"]
        }
    )

    assert response.status_code == 200
    assert "access_token" in response.json()
    assert response.json()["token_type"] == "bearer"


def test_login_invalid_password(client, registered_user):
    response = client.post(
        "/users/login",
        json={
            "email": registered_user["email"],
            "password": "IncorrectPassword123!"
        }
    )

    assert response.status_code == 401


def test_get_authenticated_user(
    client,
    registered_user,
    authenticated_headers
):
    response = client.get(
        "/users/me",
        headers=authenticated_headers
    )

    assert response.status_code == 200

    assert (
        response.json()["email"]
        == registered_user["email"]
    )


def test_get_user_without_token(client):
    response = client.get("/users/me")

    assert response.status_code == 401


def test_get_user_with_invalid_token(client):
    response = client.get(
        "/users/me",
        headers={
            "Authorization": "Bearer invalid-token"
        }
    )

    assert response.status_code == 401