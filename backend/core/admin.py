from django.contrib import admin
from .models import Breed, Puppy, PuppyImage, Enquiry, Testimonial

class PuppyImageInline(admin.TabularInline):
    model = PuppyImage
    extra = 1

@admin.register(Breed)
class BreedAdmin(admin.ModelAdmin):
    list_display = ('name', 'size', 'temperament', 'hypoallergenic', 'origin')
    search_fields = ('name', 'temperament', 'origin')
    list_filter = ('size', 'hypoallergenic')
    prepopulated_fields = {'slug': ('name',)}

@admin.register(Puppy)
class PuppyAdmin(admin.ModelAdmin):
    list_display = ('name', 'breed', 'gender', 'age_weeks', 'price_aed', 'status', 'featured', 'created_at')
    list_filter = ('status', 'featured', 'breed', 'gender', 'vaccinated', 'passport_ready')
    search_fields = ('name', 'color', 'microchip_id', 'description')
    inlines = [PuppyImageInline]

@admin.register(Enquiry)
class EnquiryAdmin(admin.ModelAdmin):
    list_display = ('customer_name', 'puppy', 'email', 'phone', 'preferred_contact', 'status', 'created_at')
    list_filter = ('status', 'preferred_contact', 'city', 'created_at')
    search_fields = ('customer_name', 'email', 'phone', 'message', 'admin_notes')

@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ('customer_name', 'puppy_name', 'location', 'rating', 'is_approved', 'created_at')
    list_filter = ('is_approved', 'rating')
    search_fields = ('customer_name', 'puppy_name', 'comment')
