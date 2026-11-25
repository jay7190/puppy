from django.contrib import admin
from .models import Breed, Puppy, PuppyImage

class PuppyImageInline(admin.TabularInline):
    model = PuppyImage
    extra = 1
    fields = ('image', 'image_url', 'is_primary', 'caption')

@admin.register(Breed)
class BreedAdmin(admin.ModelAdmin):
    list_display = ('name', 'origin', 'is_popular', 'puppy_count')
    list_filter = ('is_popular',)
    search_fields = ('name', 'origin', 'description')
    prepopulated_fields = {'slug': ('name',)}

    def puppy_count(self, obj):
        return obj.puppies.count()
    puppy_count.short_description = 'Available Puppies'

@admin.register(Puppy)
class PuppyAdmin(admin.ModelAdmin):
    list_display = ('name', 'breed', 'gender', 'age_months', 'price_aed', 'origin', 'status', 'is_featured', 'has_video')
    list_filter = ('status', 'origin', 'is_featured', 'gender', 'breed')
    search_fields = ('name', 'color', 'description', 'breed__name')
    prepopulated_fields = {'slug': ('name',)}
    inlines = [PuppyImageInline]
    actions = ['mark_as_available', 'mark_as_reserved', 'mark_as_sold']

    def mark_as_available(self, request, queryset):
        queryset.update(status='available')
    mark_as_available.short_description = "Set selected puppies to 'Available'"

    def mark_as_reserved(self, request, queryset):
        queryset.update(status='reserved')
    mark_as_reserved.short_description = "Set selected puppies to 'Reserved'"

    def mark_as_sold(self, request, queryset):
        queryset.update(status='sold')
    mark_as_sold.short_description = "Set selected puppies to 'Gone Home (Sold)'"

@admin.register(PuppyImage)
class PuppyImageAdmin(admin.ModelAdmin):
    list_display = ('puppy', 'is_primary', 'caption', 'created_at')
    list_filter = ('is_primary',)
    search_fields = ('puppy__name', 'caption')
