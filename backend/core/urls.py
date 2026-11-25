from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    BreedViewSet,
    PuppyViewSet,
    PuppyImageViewSet,
    EnquiryViewSet,
    TestimonialViewSet,
    AdminLoginView,
    AdminVerifyView,
)

router = DefaultRouter()
router.register(r'breeds', BreedViewSet, basename='breed')
router.register(r'puppies', PuppyViewSet, basename='puppy')
router.register(r'puppy-images', PuppyImageViewSet, basename='puppy-image')
router.register(r'enquiries', EnquiryViewSet, basename='enquiry')
router.register(r'testimonials', TestimonialViewSet, basename='testimonial')

urlpatterns = [
    path('auth/login/', AdminLoginView.as_view(), name='admin-login'),
    path('auth/verify/', AdminVerifyView.as_view(), name='admin-verify'),
    path('', include(router.urls)),
]
