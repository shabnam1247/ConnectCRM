import pytest
from rest_framework.test import APIClient
from accounts.models import User


@pytest.mark.django_db
def test_admin_can_create_lead():
    user = User.objects.create_user(
        username="lead_admin",
        password="TestPass123!",
        role="ADMIN"
    )

    client = APIClient()
    client.force_authenticate(user=user)

    response = client.post(
        "/api/leads/",
        {
            "company_name": "Test Solutions",
            "contact_person": "Rahul",
            "email": "rahul@test.com",
            "phone": "9876543210",
            "source": "WEBSITE",
            "status": "NEW"
        },
        format="json"
    )

    assert response.status_code == 201


@pytest.mark.django_db
def test_employee_cannot_create_lead():
    user = User.objects.create_user(
        username="lead_employee",
        password="TestPass123!",
        role="EMPLOYEE"
    )

    client = APIClient()
    client.force_authenticate(user=user)

    response = client.post(
        "/api/leads/",
        {
            "company_name": "Restricted Solutions",
            "contact_person": "John",
            "phone": "9876543210"
        },
        format="json"
    )

    assert response.status_code == 403