from django.test import TestCase
from django.contrib.auth.models import User
from rest_framework.test import APITestCase
from rest_framework import status
from .models import Breed, Puppy, Enquiry, Testimonial

class PawNestBackendTests(APITestCase):
    def setUp(self):
        # Create staff user
        self.admin_user = User.objects.create_superuser(
            username='testadmin',
            email='admin@test.ae',
            password='AdminPassword123'
        )

        # Create test breed
        self.breed = Breed.objects.create(
            name="French Bulldog",
            size="Small",
            temperament="Playful, Affectionate",
            hypoallergenic=False,
            origin="France",
            description="Charming apartment dog"
        )

        # Create test puppies
        self.puppy_available = Puppy.objects.create(
            name="Milo",
            breed=self.breed,
            gender="Male",
            age_weeks=10,
            color="Lilac",
            price_aed=8500.00,
            status="Available",
            featured=True,
            microchip_id="981098109999",
            description="Playful pup"
        )

        self.puppy_reserved = Puppy.objects.create(
            name="Bella",
            breed=self.breed,
            gender="Female",
            age_weeks=12,
            color="Fawn",
            price_aed=7500.00,
            status="Reserved",
            featured=False,
            microchip_id="981098108888",
            description="Calm pup"
        )

    def test_breed_slug_auto_generation(self):
        self.assertEqual(self.breed.slug, "french-bulldog")

    def test_puppy_list_api(self):
        response = self.client.get('/api/puppies/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        # Check pagination results
        self.assertIn('results', response.data)
        self.assertEqual(len(response.data['results']), 2)

    def test_puppy_filter_by_status(self):
        response = self.client.get('/api/puppies/?status=Available')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data['results']), 1)
        self.assertEqual(response.data['results'][0]['name'], "Milo")

    def test_puppy_filter_by_gender(self):
        response = self.client.get('/api/puppies/?gender=Female')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data['results']), 1)
        self.assertEqual(response.data['results'][0]['name'], "Bella")

    def test_puppy_featured_endpoint(self):
        response = self.client.get('/api/puppies/featured/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['name'], "Milo")

    def test_puppy_detail_api(self):
        response = self.client.get(f'/api/puppies/{self.puppy_available.id}/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['name'], "Milo")
        self.assertEqual(response.data['breed']['name'], "French Bulldog")

    def test_public_enquiry_creation(self):
        data = {
            "puppy": self.puppy_available.id,
            "customer_name": "Noura Al-Zaabi",
            "email": "noura@example.ae",
            "phone": "+971501112233",
            "city": "Dubai",
            "preferred_contact": "WhatsApp",
            "message": "I would like to adopt Milo!"
        }
        response = self.client.post('/api/enquiries/', data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Enquiry.objects.count(), 1)
        enquiry = Enquiry.objects.first()
        self.assertEqual(enquiry.customer_name, "Noura Al-Zaabi")
        self.assertEqual(enquiry.status, "New")

    def test_enquiry_list_unauthorized_for_public(self):
        response = self.client.get('/api/enquiries/')
        self.assertIn(response.status_code, [status.HTTP_401_UNAUTHORIZED, status.HTTP_403_FORBIDDEN])

    def test_admin_login_endpoint(self):
        response = self.client.post('/api/auth/login/', {
            'username': 'testadmin',
            'password': 'AdminPassword123'
        })
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('token', response.data)
        self.assertEqual(response.data['user']['username'], 'testadmin')

    def test_admin_login_invalid_credentials(self):
        response = self.client.post('/api/auth/login/', {
            'username': 'testadmin',
            'password': 'WrongPassword'
        })
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)
