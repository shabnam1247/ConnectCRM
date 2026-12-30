
from django.db.models import Q, Sum, Count
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from customers.models import Customer
from leads.models import Lead
from sales.models import Sale
from tasks.models import Task


class DashboardStatsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user

        # Admin and Manager can view all records
        if user.role in ['ADMIN', 'MANAGER']:
            customers = Customer.objects.all()
            leads = Lead.objects.all()
            sales = Sale.objects.all()
            tasks = Task.objects.all()

        # Employees can view their own or assigned records
        else:
            customers = Customer.objects.filter(
                Q(created_by=user) | Q(assigned_to=user)
            ).distinct()

            leads = Lead.objects.filter(
                Q(created_by=user) | Q(assigned_to=user)
            ).distinct()

            sales = Sale.objects.filter(
                Q(created_by=user) | Q(assigned_to=user)
            ).distinct()

            tasks = Task.objects.filter(
                Q(created_by=user) | Q(assigned_to=user)
            ).distinct()

        # Calculate revenue from won sales
        revenue = sales.filter(
            stage=Sale.Stage.WON
        ).aggregate(total=Sum('amount'))['total'] or 0

        # Sales pipeline statistics
        pipeline = sales.values('stage').annotate(
            count=Count('id'),
            amount=Sum('amount')
        ).order_by('stage')

        data = {
            'total_customers': customers.count(),
            'total_leads': leads.count(),
            'total_sales': sales.count(),
            'total_revenue': revenue,
            'pending_tasks': tasks.filter(
                status__in=['TODO', 'IN_PROGRESS']
            ).count(),
            'completed_tasks': tasks.filter(
                status='COMPLETED'
            ).count(),
            'sales_pipeline': list(pipeline),
        }

        return Response({
            'message': 'Dashboard statistics retrieved successfully',
            'data': data
        })
