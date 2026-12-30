from rest_framework import generics
from django.db import models

from .models import Lead
from .serializers import LeadSerializer
from .permissions import LeadPermission


class LeadListCreateView(generics.ListCreateAPIView):
    serializer_class = LeadSerializer
    permission_classes = [LeadPermission]

    def get_queryset(self):
        user = self.request.user

        if user.role in ['ADMIN', 'MANAGER']:
            return Lead.objects.all().order_by('-created_at')

        return Lead.objects.filter(
            models.Q(created_by=user) |
            models.Q(assigned_to=user)
        ).distinct().order_by('-created_at')

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)


class LeadDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = LeadSerializer
    permission_classes = [LeadPermission]

    def get_queryset(self):
        user = self.request.user

        if user.role in ['ADMIN', 'MANAGER']:
            return Lead.objects.all()

        return Lead.objects.filter(
            models.Q(created_by=user) |
            models.Q(assigned_to=user)
        ).distinct()