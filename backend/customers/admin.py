
from django.contrib import admin
from .models import Customer


@admin.register(Customer)
class CustomerAdmin(admin.ModelAdmin):

    list_display = (
        'id',
        'company_name',
        'contact_person',
        'email',
        'phone',
        'status',
        'assigned_to',
    )

    list_filter = ('status', 'industry')

    search_fields = (
        'company_name',
        'contact_person',
        'email',
        'phone',
    )
