from django.contrib import admin

from .models import Donor, Request


@admin.register(Donor)
class DonorAdmin(admin.ModelAdmin):
    list_display = ('name', 'blood_group', 'phone', 'location', 'created_at')
    search_fields = ('name', 'phone', 'location', 'blood_group')
    list_filter = ('blood_group', 'location')


@admin.register(Request)
class RequestAdmin(admin.ModelAdmin):
    list_display = ('blood_group', 'phone', 'location', 'is_notified', 'created_at')
    search_fields = ('phone', 'location', 'blood_group')
    list_filter = ('blood_group', 'location', 'is_notified')
