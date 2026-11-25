from django.test import TestCase
from django.contrib.auth.models import User
from rest_framework.test import APITestCase
from rest_framework import status
from apps.accounts.models import UserProfile
from apps.puppies.models import Breed, Puppy

class PuppyFilterAndPermissionTests(APITestCase):
    def setUp(self):
        # Admin user
        self.admin = User.objects.create_superuser('admin_user', 'admin@test.ae', 'AdminPass123')
        self.admin_profile, _ = UserProfile.objects.get_or_create(user=self.admin, defaults={'role': 'admin'})
        self.admin_profile.role = 'admin'
        self.admin_profile.save()

        # Staff user (not superuser, role=staff)
        self.staff = User.objects.create_user('staff_user', 'staff@test.ae', 'StaffPass123')
        self.staff.is_staff = True
        self.staff.save()
        self.staff_profile, _ = UserProfile.objects.get_or_create(user=self.staff, defaults={'role': 'staff'})
        self.staff_profile.role = 'staff'
        self.staff_profile.save()

        # Breed
        self.breed_frenchie = Breed.objects.create(name="French Bulldog", origin="France")
        self.breed_maltipoo = Breed.objects.create(name="Maltipoo", origin="USA")

        # Puppies
        self.pup1 = Puppy.objects.create(
            name="Milo",
            breed=self.breed_frenchie,
            gender="male",
            age_months=2.5,
            color="Lilac",
            origin="local",
            status="available",
            is_featured=True,
            price_aed=8500.00,
            description="Playful frenchie"
        )

        self.pup2 = Puppy.objects.create(
            name="Bella",
            breed=self.breed_maltipoo,
            gender="female",
            age_months=3.0,
            color="Apricot",
            origin="imported",
            status="reserved",
            is_featured=False,
            price_aed=7000.00,
            description="Sweet maltipoo"
        )

    def test_filter_by_breed(self):
        response = self.client.get('/api/v1/puppies/?breed=french-bulldog')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        results = response.data['results']
        self.assertEqual(len(results), 1)
        self.assertEqual(results[0]['name'], "Milo")

    def test_filter_by_origin(self):
        response = self.client.get('/api/v1/puppies/?origin=imported')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        results = response.data['results']
        self.assertEqual(len(results), 1)
        self.assertEqual(results[0]['name'], "Bella")

    def test_filter_by_gender_and_status(self):
        response = self.client.get('/api/v1/puppies/?gender=female&status=reserved')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        results = response.data['results']
        self.assertEqual(len(results), 1)
        self.assertEqual(results[0]['name'], "Bella")

    def test_anonymous_cannot_delete_puppy(self):
        response = self.client.delete(f'/api/v1/puppies/{self.pup1.slug}/')
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_staff_cannot_delete_puppy(self):
        self.client.force_authenticate(user=self.staff)
        response = self.client.delete(f'/api/v1/puppies/{self.pup1.slug}/')
        # Staff is forbidden from deleting records
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)
        self.assertTrue(Puppy.objects.filter(id=self.pup1.id).exists())

    def test_admin_can_delete_puppy(self):
        self.client.force_authenticate(user=self.admin)
        response = self.client.delete(f'/api/v1/puppies/{self.pup1.slug}/')
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
        self.assertFalse(Puppy.objects.filter(id=self.pup1.id).exists())
