from django.test import TestCase
from django.contrib.auth.models import User
from rest_framework.test import APITestCase
from rest_framework import status
from apps.enquiries.models import Enquiry

class EnquiryTests(APITestCase):
    def setUp(self):
        self.admin = User.objects.create_superuser('admin_user', 'admin@test.ae', 'AdminPass123')
        self.staff = User.objects.create_user('staff_user', 'staff@test.ae', 'StaffPass123')
        self.staff.is_staff = True
        self.staff.save()

    def test_valid_public_enquiry_creation(self):
        data = {
            "name": "Fatima Al-Nuaimi",
            "phone": "+971501234567",
            "email": "fatima@example.ae",
            "breed_interest": "French Bulldog",
            "message": "Interested in viewing puppies this weekend.",
            "source": "website_form"
        }
        response = self.client.post('/api/v1/enquiries/', data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Enquiry.objects.count(), 1)
        enq = Enquiry.objects.first()
        self.assertEqual(enq.name, "Fatima Al-Nuaimi")
        self.assertEqual(enq.status, "new")

    def test_honeypot_rejection(self):
        # Automated spam bot filling the hidden 'website' field
        data = {
            "name": "Spam Bot",
            "phone": "+1234567890",
            "email": "bot@spam.com",
            "message": "Visit our casino",
            "website": "http://spam-link.com"  # Honeypot filled!
        }
        response = self.client.post('/api/v1/enquiries/', data)
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertEqual(Enquiry.objects.count(), 0)

    def test_anonymous_cannot_access_enquiry_list_or_csv(self):
        res_list = self.client.get('/api/v1/enquiries/')
        self.assertEqual(res_list.status_code, status.HTTP_401_UNAUTHORIZED)
        res_csv = self.client.get('/api/v1/enquiries/export_csv/')
        self.assertEqual(res_csv.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_staff_can_view_and_export_csv(self):
        Enquiry.objects.create(
            name="Aisha",
            phone="+971500000000",
            email="aisha@example.ae",
            message="Test message"
        )
        self.client.force_authenticate(user=self.staff)
        res_csv = self.client.get('/api/v1/enquiries/export_csv/')
        self.assertEqual(res_csv.status_code, status.HTTP_200_OK)
        self.assertEqual(res_csv['Content-Type'], 'text/csv')
        self.assertIn('Aisha', res_csv.content.decode())
