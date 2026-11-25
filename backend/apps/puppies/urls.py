from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import BreedViewSet, PuppyViewSet, PuppyImageViewSet

router = DefaultRouter()
router.register(r'breeds', BreedViewSet, basename='breed')
router.register(r'puppies', PuppyViewSet, basename='puppy')
router.register(r'puppy-images', PuppyImageViewSet, basename='puppy-image')

urlpatterns = [
    path('', include(router.urls)),
]
