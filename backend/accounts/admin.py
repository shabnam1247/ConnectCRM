
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User


@admin.register(User)
class CustomUserAdmin(UserAdmin):

    list_display = (
        'id',
        'username',
        'email',
        'role',
        'department',
        'is_active',
    )

    list_filter = ('role', 'is_active')

    fieldsets = UserAdmin.fieldsets + (
        ('CRM Information', {
            'fields': (
                'role',
                'phone',
                'department',
                'profile_picture',
            )
        }),
    )
