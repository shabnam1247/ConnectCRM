
from rest_framework.viewsets import ModelViewSet
from django.utils import timezone

from .models import Task
from .serializers import TaskSerializer
from .permissions import TaskPermission


class TaskViewSet(ModelViewSet):

    serializer_class = TaskSerializer
    permission_classes = [TaskPermission]

    def get_queryset(self):
        user = self.request.user

        if user.role in ['ADMIN', 'MANAGER']:
            return Task.objects.all().order_by('-created_at')

        return Task.objects.filter(
            assigned_to=user
        ).union(
            Task.objects.filter(created_by=user)
        ).order_by('-created_at')

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)

    def perform_update(self, serializer):
        task = serializer.save()

        if task.status == Task.Status.COMPLETED and not task.completed_at:
            task.completed_at = timezone.now()
            task.save(update_fields=['completed_at'])

        elif task.status != Task.Status.COMPLETED and task.completed_at:
            task.completed_at = None
            task.save(update_fields=['completed_at'])
