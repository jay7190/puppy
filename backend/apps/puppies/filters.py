import django_filters
from .models import Puppy

class PuppyFilter(django_filters.FilterSet):
    breed = django_filters.CharFilter(field_name="breed__slug", lookup_expr='iexact')
    gender = django_filters.CharFilter(field_name="gender", lookup_expr='iexact')
    origin = django_filters.CharFilter(field_name="origin", lookup_expr='iexact')
    status = django_filters.CharFilter(field_name="status", lookup_expr='iexact')
    is_featured = django_filters.BooleanFilter(field_name="is_featured")
    min_price = django_filters.NumberFilter(field_name="price_aed", lookup_expr='gte')
    max_price = django_filters.NumberFilter(field_name="price_aed", lookup_expr='lte')
    min_age = django_filters.NumberFilter(field_name="age_months", lookup_expr='gte')
    max_age = django_filters.NumberFilter(field_name="age_months", lookup_expr='lte')

    class Meta:
        model = Puppy
        fields = ['breed', 'gender', 'origin', 'status', 'is_featured', 'min_price', 'max_price', 'min_age', 'max_age']
