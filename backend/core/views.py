from rest_framework import viewsets, permissions, status, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.authtoken.models import Token
from django.contrib.auth import authenticate
from django_filters.rest_framework import DjangoFilterBackend
from django.db.models import Count, Sum, Avg

from .models import Breed, Puppy, PuppyImage, Enquiry, Testimonial
from .serializers import (
    BreedSerializer,
    PuppyListSerializer,
    PuppyDetailSerializer,
    PuppyImageSerializer,
    EnquirySerializer,
    TestimonialSerializer,
)
from .filters import PuppyFilter


class IsAdminOrReadOnly(permissions.BasePermission):
    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return bool(request.user and request.user.is_staff)


class BreedViewSet(viewsets.ModelViewSet):
    queryset = Breed.objects.all().prefetch_related('puppies')
    serializer_class = BreedSerializer
    permission_classes = [IsAdminOrReadOnly]
    lookup_field = 'slug'
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'temperament', 'origin']
    ordering_fields = ['name']


class PuppyViewSet(viewsets.ModelViewSet):
    queryset = Puppy.objects.select_related('breed').prefetch_related('gallery_images').all()
    permission_classes = [IsAdminOrReadOnly]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_class = PuppyFilter
    search_fields = ['name', 'breed__name', 'color', 'description', 'personality_traits']
    ordering_fields = ['price_aed', 'age_weeks', 'created_at', 'name']
    ordering = ['-featured', '-created_at']

    def get_serializer_class(self):
        if self.action in ['list', 'featured']:
            return PuppyListSerializer
        return PuppyDetailSerializer

    @action(detail=False, methods=['get'])
    def featured(self, request):
        featured_puppies = self.queryset.filter(featured=True, status='Available')[:6]
        serializer = PuppyListSerializer(featured_puppies, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'], permission_classes=[permissions.IsAdminUser])
    def admin_overview(self, request):
        total = Puppy.objects.count()
        available = Puppy.objects.filter(status='Available').count()
        reserved = Puppy.objects.filter(status='Reserved').count()
        adopted = Puppy.objects.filter(status='Adopted').count()
        total_enquiries = Enquiry.objects.count()
        new_enquiries = Enquiry.objects.filter(status='New').count()
        total_catalog_value = Puppy.objects.filter(status='Available').aggregate(total=Sum('price_aed'))['total'] or 0

        return Response({
            'total_puppies': total,
            'available': available,
            'reserved': reserved,
            'adopted': adopted,
            'total_enquiries': total_enquiries,
            'new_enquiries': new_enquiries,
            'catalog_value_aed': float(total_catalog_value),
        })


class PuppyImageViewSet(viewsets.ModelViewSet):
    queryset = PuppyImage.objects.all()
    serializer_class = PuppyImageSerializer
    permission_classes = [permissions.IsAdminUser]


class EnquiryViewSet(viewsets.ModelViewSet):
    queryset = Enquiry.objects.select_related('puppy', 'puppy__breed').all()
    serializer_class = EnquirySerializer

    def get_permissions(self):
        if self.action == 'create':
            return [permissions.AllowAny()]
        return [permissions.IsAdminUser()]

    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['status', 'preferred_contact', 'city']
    search_fields = ['customer_name', 'email', 'phone', 'message', 'puppy__name']
    ordering_fields = ['created_at', 'status']
    ordering = ['-created_at']


class TestimonialViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Testimonial.objects.filter(is_approved=True)
    serializer_class = TestimonialSerializer
    permission_classes = [permissions.AllowAny]


class AdminLoginView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')

        if not username or not password:
            return Response(
                {'error': 'Username and password are required.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        user = authenticate(username=username, password=password)
        if user and user.is_staff:
            token, _ = Token.objects.get_or_create(user=user)
            return Response({
                'token': token.key,
                'user': {
                    'id': user.id,
                    'username': user.username,
                    'email': user.email,
                    'first_name': user.first_name,
                    'last_name': user.last_name,
                    'is_superuser': user.is_superuser,
                }
            })
        return Response(
            {'error': 'Invalid administrator credentials.'},
            status=status.HTTP_401_UNAUTHORIZED
        )


class AdminVerifyView(APIView):
    permission_classes = [permissions.IsAdminUser]

    def get(self, request):
        return Response({
            'valid': True,
            'user': {
                'id': request.user.id,
                'username': request.user.username,
                'email': request.user.email,
                'is_staff': request.user.is_staff,
            }
        })
