from django.contrib import admin
from .models import Testimonial, GalleryItem, FAQ, SiteSettings

@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ('client_name', 'location', 'puppy_name', 'rating', 'is_featured', 'created_at')
    list_filter = ('rating', 'is_featured')
    search_fields = ('client_name', 'location', 'puppy_name', 'quote')

@admin.register(GalleryItem)
class GalleryItemAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'puppy_name', 'is_featured', 'created_at')
    list_filter = ('category', 'is_featured')
    search_fields = ('title', 'puppy_name')

@admin.register(FAQ)
class FAQAdmin(admin.ModelAdmin):
    list_display = ('question', 'category', 'order')
    list_filter = ('category',)
    search_fields = ('question', 'answer')
    ordering = ('category', 'order')

@admin.register(SiteSettings)
class SiteSettingsAdmin(admin.ModelAdmin):
    list_display = ('business_name', 'tagline', 'phone', 'whatsapp', 'email', 'currency')

    def has_add_permission(self, request):
        # Singleton pattern: prevent adding second settings object
        return not SiteSettings.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False
