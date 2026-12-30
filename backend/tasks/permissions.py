
from rest_framework.permissions import BasePermission, SAFE_METHODS


class TaskPermission(BasePermission):

    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False

        if request.method in SAFE_METHODS:
            return True

        return request.user.role in ['ADMIN', 'MANAGER']

    def has_object_permission(self, request, view, obj):
        if request.user.role in ['ADMIN', 'MANAGER']:
            return True

        if request.method in SAFE_METHODS:
            return (
                obj.assigned_to_id == request.user.id
                or obj.created_by_id == request.user.id
            )

        return False
