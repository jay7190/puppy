from rest_framework import serializers
from .models import Breed, Puppy, PuppyImage, Enquiry, Testimonial

class BreedSerializer(serializers.ModelSerializer):
    puppy_count = serializers.IntegerField(source='puppies.count', read_only=True)

    class Meta:
        model = Breed
        fields = [
            'id', 'name', 'slug', 'size', 'temperament', 
            'hypoallergenic', 'origin', 'description', 'image_url', 'puppy_count'
        ]


class PuppyImageSerializer(serializers.ModelSerializer):
    image = serializers.ReadOnlyField()

    class Meta:
        model = PuppyImage
        fields = ['id', 'image', 'image_url', 'caption']


class PuppyListSerializer(serializers.ModelSerializer):
    breed_name = serializers.CharField(source='breed.name', read_only=True)
    breed_slug = serializers.CharField(source='breed.slug', read_only=True)
    size = serializers.CharField(source='breed.size', read_only=True)
    hypoallergenic = serializers.BooleanField(source='breed.hypoallergenic', read_only=True)
    image = serializers.ReadOnlyField()

    class Meta:
        model = Puppy
        fields = [
            'id', 'name', 'breed', 'breed_name', 'breed_slug', 'size', 'hypoallergenic',
            'gender', 'age_weeks', 'color', 'price_aed', 'status',
            'featured', 'microchip_id', 'vaccinated', 'dewormed',
            'health_certified', 'passport_ready', 'image', 'primary_image',
            'description', 'personality_traits', 'created_at'
        ]


class PuppyDetailSerializer(serializers.ModelSerializer):
    breed = BreedSerializer(read_only=True)
    breed_id = serializers.PrimaryKeyRelatedField(
        queryset=Breed.objects.all(), source='breed', write_only=True, required=False
    )
    gallery_images = PuppyImageSerializer(many=True, read_only=True)
    image = serializers.ReadOnlyField()

    class Meta:
        model = Puppy
        fields = [
            'id', 'name', 'breed', 'breed_id', 'gender', 'age_weeks', 'color',
            'price_aed', 'status', 'featured', 'microchip_id', 'vaccinated',
            'dewormed', 'health_certified', 'passport_ready', 'image', 'primary_image',
            'image_file', 'description', 'personality_traits', 'birth_date',
            'gallery_images', 'created_at', 'updated_at'
        ]


class EnquirySerializer(serializers.ModelSerializer):
    puppy_name = serializers.CharField(source='puppy.name', read_only=True)
    puppy_breed = serializers.CharField(source='puppy.breed.name', read_only=True)
    puppy_price = serializers.DecimalField(source='puppy.price_aed', max_digits=10, decimal_places=2, read_only=True)

    class Meta:
        model = Enquiry
        fields = [
            'id', 'puppy', 'puppy_name', 'puppy_breed', 'puppy_price',
            'customer_name', 'email', 'phone', 'city', 'preferred_contact',
            'message', 'status', 'admin_notes', 'created_at'
        ]
        read_only_fields = ['id', 'created_at']


class TestimonialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Testimonial
        fields = '__all__'
