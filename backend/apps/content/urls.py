from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import TestimonialViewSet, GalleryItemViewSet, FAQViewSet, SiteSettingsView

router = DefaultRouter()
router.register(r'testimonials', TestimonialViewSet, basename='testimonial')
router.register(r'gallery', GalleryItemViewSet, basename='gallery')
router.register(r'faqs', FAQViewSet, basename='faq')

urlpatterns = [
    path('settings/', SiteSettingsView.as_view(), name='site_settings'),
    path('', include(router.urls)),
]
