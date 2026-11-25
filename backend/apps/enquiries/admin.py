from django.contrib import admin
from .models import Enquiry

@admin.register(Enquiry)
class EnquiryAdmin(admin.ModelAdmin):
    list_display = ('name', 'phone', 'email', 'puppy', 'breed_interest', 'source', 'status', 'created_at')
    list_filter = ('status', 'source', 'created_at')
    search_fields = ('name', 'phone', 'email', 'message', 'admin_notes', 'puppy__name')
    readonly_fields = ('created_at', 'updated_at')
    actions = ['mark_as_contacted', 'mark_as_closed']

    def mark_as_contacted(self, request, queryset):
        queryset.update(status='contacted')
    mark_as_contacted.short_description = "Mark selected as 'Contacted'"

    def mark_as_closed(self, request, queryset):
        queryset.update(status='closed')
    mark_as_closed.short_description = "Mark selected as 'Closed'"
