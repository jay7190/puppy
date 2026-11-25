import django_filters
from .models import Puppy

class PuppyFilter(django_filters.FilterSet):
    min_price = django_filters.NumberFilter(field_name="price_aed", lookup_expr='gte')
    max_price = django_filters.NumberFilter(field_name="price_aed", lookup_expr='lte')
    breed = django_filters.CharFilter(field_name="breed__slug", lookup_expr='iexact')
    size = django_filters.CharFilter(field_name="breed__size", lookup_expr='iexact')
    hypoallergenic = django_filters.BooleanFilter(field_name="breed__hypoallergenic")
    gender = django_filters.CharFilter(field_name="gender", lookup_expr='iexact')
    status = django_filters.CharFilter(field_name="status", lookup_expr='iexact')
    featured = django_filters.BooleanFilter(field_name="featured")

    class Meta:
        model = Puppy
        fields = ['breed', 'size', 'hypoallergenic', 'gender', 'status', 'featured', 'min_price', 'max_price']
