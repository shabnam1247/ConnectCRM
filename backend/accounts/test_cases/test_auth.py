
import pytest
from rest_framework.test import APIClient
from accounts.models import User


@pytest.mark.django_db
def test_user_login():
    user = User.objects.create_user(
        username="testuser",
        password="TestPass123!",
        role="EMPLOYEE"
    )

    client = APIClient()

    response = client.post(
        "/api/auth/login/",
        {
            "username": "testuser",
            "password": "TestPass123!"
        },
        format="json"
    )

    assert response.status_code == 200
    assert "access" in response.data
    assert "refresh" in response.data

@pytest.mark.django_db
def test_authenticated_user_can_view_profile():
    user = User.objects.create_user(
        username="profileuser",
        password="TestPass123!",
        role="EMPLOYEE"
    )

    client = APIClient()
    client.force_authenticate(user=user)

    response = client.get("/api/auth/profile/")

    assert response.status_code == 200
    assert response.data["user"]["username"] == "profileuser"
    assert response.data["user"]["role"] == "EMPLOYEE"


@pytest.mark.django_db
def test_unauthenticated_user_cannot_view_profile():
    client = APIClient()

    response = client.get("/api/auth/profile/")

    assert response.status_code == 401