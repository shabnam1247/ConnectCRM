import pytest
from rest_framework.test import APIClient
from accounts.models import User
from customers.models import Customer

@pytest.mark.django_db
def test_admin_can_create_customer():
    user = User.objects.create_user(
        username="admin_test",
        password="TestPass123!",
        role="ADMIN"
    )

    client = APIClient()
    client.force_authenticate(user=user)

    response = client.post(
        "/api/customers/",
        {
            "company_name": "Test Technologies",
            "contact_person": "Rahul",
            "email": "rahul@test.com",
            "phone": "9876543210",
            "industry": "IT",
            "address": "Kochi",
            "status": "NEW"
        },
        format="json"
    )

    assert response.status_code == 201
    assert Customer.objects.filter(
        company_name="Test Technologies",
        created_by=user
    ).exists()

@pytest.mark.django_db
def test_employee_cannot_create_customer():
    user = User.objects.create_user(
        username="employee_test",
        password="TestPass123!",
        role="EMPLOYEE"
    )

    client = APIClient()
    client.force_authenticate(user=user)

    response = client.post(
        "/api/customers/",
        {
            "company_name": "Restricted Technologies",
            "contact_person": "John",
            "phone": "9876543210"
        },
        format="json"
    )

    assert response.status_code == 403