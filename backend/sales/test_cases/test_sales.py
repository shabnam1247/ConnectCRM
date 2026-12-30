import pytest
from rest_framework.test import APIClient
from accounts.models import User
from customers.models import Customer
from sales.models import Sale


@pytest.mark.django_db
def test_admin_can_create_sale():
    user = User.objects.create_user(
        username="sales_admin",
        password="TestPass123!",
        role="ADMIN"
    )

    customer = Customer.objects.create(
        company_name="Sales Test Company",
        contact_person="Rahul",
        phone="9876543210",
        created_by=user
    )

    client = APIClient()
    client.force_authenticate(user=user)

    response = client.post(
        "/api/sales/",
        {
            "title": "CRM Software Deal",
            "customer": customer.id,
            "amount": "50000.00",
            "stage": "PROSPECTING",
            "notes": "Sales test"
        },
        format="json"
    )

    assert response.status_code == 201
    assert Sale.objects.filter(title="CRM Software Deal").exists()


@pytest.mark.django_db
def test_employee_cannot_create_sale():
    user = User.objects.create_user(
        username="sales_employee",
        password="TestPass123!",
        role="EMPLOYEE"
    )

    client = APIClient()
    client.force_authenticate(user=user)

    response = client.post(
        "/api/sales/",
        {
            "title": "Unauthorized Deal",
            "customer": 999,
            "amount": "10000.00",
            "stage": "PROSPECTING"
        },
        format="json"
    )

    assert response.status_code == 403