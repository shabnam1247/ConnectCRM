
from django.contrib import admin
from .models import Sale


@admin.register(Sale)
class SaleAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'title',
        'customer',
        'amount',
        'stage',
        'assigned_to'
    )

    list_filter = ('stage',)
    search_fields = ('title', 'customer__company_name')
