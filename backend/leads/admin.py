
from django.contrib import admin
from .models import Lead


@admin.register(Lead)
class LeadAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'company_name',
        'contact_person',
        'email',
        'status',
        'source',
        'assigned_to',
    )

    list_filter = ('status', 'source')
    search_fields = ('company_name', 'contact_person', 'email')
