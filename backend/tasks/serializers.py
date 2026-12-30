
from rest_framework import serializers
from .models import Task


class TaskSerializer(serializers.ModelSerializer):

    customer_name = serializers.CharField(
        source='customer.company_name',
        read_only=True
    )

    lead_name = serializers.CharField(
        source='lead.company_name',
        read_only=True
    )

    assigned_to_name = serializers.CharField(
        source='assigned_to.username',
        read_only=True
    )

    created_by_name = serializers.CharField(
        source='created_by.username',
        read_only=True
    )

    class Meta:
        model = Task
        fields = '__all__'
        read_only_fields = [
            'id',
            'created_by',
            'created_at',
            'updated_at',
            'completed_at'
        ]
