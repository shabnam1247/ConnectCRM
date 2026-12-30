
from rest_framework.viewsets import ModelViewSet

from .models import Customer
from .serializers import CustomerSerializer
from .permissions import CustomerPermission


class CustomerViewSet(ModelViewSet):

    serializer_class = CustomerSerializer
    permission_classes = [CustomerPermission]

    queryset = Customer.objects.all().order_by('-created_at')

    def get_queryset(self):
        user = self.request.user

        if user.role in ['ADMIN', 'MANAGER']:
            return Customer.objects.all().order_by('-created_at')

        return Customer.objects.filter(
            assigned_to=user
        ) | Customer.objects.filter(
            created_by=user
        )

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)
