
from rest_framework.viewsets import ModelViewSet

from .models import Sale
from .serializers import SaleSerializer
from .permissions import SalePermission


class SaleViewSet(ModelViewSet):

    serializer_class = SaleSerializer
    permission_classes = [SalePermission]

    def get_queryset(self):
        user = self.request.user

        if user.role in ['ADMIN', 'MANAGER']:
            return Sale.objects.all().order_by('-created_at')

        return Sale.objects.filter(
            assigned_to=user
        ).union(
            Sale.objects.filter(created_by=user)
        ).order_by('-created_at')

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)
