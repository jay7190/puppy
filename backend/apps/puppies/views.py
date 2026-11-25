from rest_framework import viewsets, permissions, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from django.db.models import Count, Sum

from .models import Breed, Puppy, PuppyImage
from .serializers import BreedSerializer, PuppyListSerializer, PuppyDetailSerializer, PuppyImageSerializer
from .filters import PuppyFilter
from apps.accounts.permissions import IsAdminOrStaff, CanDeletePermission

class BreedViewSet(viewsets.ModelViewSet):
    queryset = Breed.objects.prefetch_related('puppies').all()
    serializer_class = BreedSerializer
    lookup_field = 'slug'
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'description', 'origin']
    ordering_fields = ['name']

    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return [permissions.AllowAny()]
        return [IsAdminOrStaff(), CanDeletePermission()]


class PuppyViewSet(viewsets.ModelViewSet):
    queryset = Puppy.objects.select_related('breed').prefetch_related('images').all()
    lookup_field = 'slug'
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_class = PuppyFilter
    search_fields = ['name', 'breed__name', 'color', 'description']
    ordering_fields = ['price_aed', 'age_months', 'created_at', 'name']
    ordering = ['-is_featured', '-created_at']

    def get_serializer_class(self):
        if self.action in ['list', 'featured', 'related']:
            return PuppyListSerializer
        return PuppyDetailSerializer

    def get_permissions(self):
        if self.action in ['list', 'retrieve', 'featured', 'related']:
            return [permissions.AllowAny()]
        return [IsAdminOrStaff(), CanDeletePermission()]

    @action(detail=False, methods=['get'])
    def featured(self, request):
        pups = self.queryset.filter(is_featured=True, status='available')[:6]
        serializer = PuppyListSerializer(pups, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=['get'])
    def related(self, request, slug=None):
        puppy = self.get_object()
        related_pups = self.queryset.filter(
            breed=puppy.breed,
            status='available'
        ).exclude(id=puppy.id)[:4]
        serializer = PuppyListSerializer(related_pups, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'], permission_classes=[IsAdminOrStaff])
    def admin_stats(self, request):
        total = Puppy.objects.count()
        available = Puppy.objects.filter(status='available').count()
        reserved = Puppy.objects.filter(status='reserved').count()
        sold = Puppy.objects.filter(status='sold').count()
        catalog_value = Puppy.objects.filter(status='available').aggregate(v=Sum('price_aed'))['v'] or 0

        return Response({
            'total_puppies': total,
            'available': available,
            'reserved': reserved,
            'sold': sold,
            'catalog_value_aed': float(catalog_value),
        })

    @action(detail=True, methods=['post'], permission_classes=[IsAdminOrStaff])
    def toggle_status(self, request, slug=None):
        puppy = self.get_object()
        new_status = request.data.get('status')
        if new_status in ['available', 'reserved', 'sold']:
            puppy.status = new_status
            puppy.save()
            return Response({'status': puppy.status})
        return Response({'error': 'Invalid status choice.'}, status=status.HTTP_400_BAD_REQUEST)


class PuppyImageViewSet(viewsets.ModelViewSet):
    queryset = PuppyImage.objects.all()
    serializer_class = PuppyImageSerializer
    permission_classes = [IsAdminOrStaff, CanDeletePermission]
