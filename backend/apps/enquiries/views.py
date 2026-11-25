import csv
from django.http import HttpResponse
from rest_framework import viewsets, permissions, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend

from .models import Enquiry
from .serializers import EnquirySerializer
from .throttling import EnquiryRateThrottle
from apps.accounts.permissions import IsAdminOrStaff, CanDeletePermission

class EnquiryViewSet(viewsets.ModelViewSet):
    queryset = Enquiry.objects.select_related('puppy', 'puppy__breed').all()
    serializer_class = EnquirySerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['status', 'source']
    search_fields = ['name', 'phone', 'email', 'breed_interest', 'message', 'puppy__name']
    ordering_fields = ['created_at', 'status']
    ordering = ['-created_at']

    def get_permissions(self):
        if self.action == 'create':
            return [permissions.AllowAny()]
        return [IsAdminOrStaff(), CanDeletePermission()]

    def get_throttles(self):
        if self.action == 'create':
            return [EnquiryRateThrottle()]
        return super().get_throttles()

    @action(detail=False, methods=['get'], permission_classes=[IsAdminOrStaff])
    def export_csv(self, request):
        """
        Exports all customer enquiries to a downloadable CSV spreadsheet.
        """
        response = HttpResponse(content_type='text/csv')
        response['Content-Disposition'] = 'attachment; filename="pawnest_enquiries.csv"'

        writer = csv.writer(response)
        writer.writerow(['ID', 'Name', 'Phone', 'Email', 'Puppy', 'Breed Interest', 'Status', 'Source', 'Message', 'Created At'])

        for enq in self.get_queryset():
            writer.writerow([
                enq.id,
                enq.name,
                enq.phone,
                enq.email,
                enq.puppy.name if enq.puppy else 'N/A',
                enq.breed_interest or 'N/A',
                enq.status,
                enq.source,
                enq.message.replace('\n', ' '),
                enq.created_at.strftime('%Y-%m-%d %H:%M'),
            ])

        return response
