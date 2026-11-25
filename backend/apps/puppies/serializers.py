from rest_framework import serializers
from .models import Breed, Puppy, PuppyImage

class BreedSerializer(serializers.ModelSerializer):
    puppy_count = serializers.IntegerField(source='puppies.count', read_only=True)

    class Meta:
        model = Breed
        fields = ['id', 'name', 'slug', 'description', 'origin', 'is_popular', 'icon_url', 'puppy_count']


class PuppyImageSerializer(serializers.ModelSerializer):
    display_url = serializers.ReadOnlyField()

    class Meta:
        model = PuppyImage
        fields = ['id', 'image', 'image_url', 'display_url', 'is_primary', 'caption']


class PuppyListSerializer(serializers.ModelSerializer):
    breed_name = serializers.CharField(source='breed.name', read_only=True)
    breed_slug = serializers.CharField(source='breed.slug', read_only=True)
    primary_image = serializers.ReadOnlyField(source='primary_image_url')

    class Meta:
        model = Puppy
        fields = [
            'id', 'name', 'slug', 'breed', 'breed_name', 'breed_slug',
            'gender', 'age_months', 'color', 'origin', 'status',
            'is_featured', 'has_video', 'video', 'price_aed',
            'primary_image', 'health_info', 'created_at'
        ]


class PuppyDetailSerializer(serializers.ModelSerializer):
    breed = BreedSerializer(read_only=True)
    breed_id = serializers.PrimaryKeyRelatedField(
        queryset=Breed.objects.all(), source='breed', write_only=True, required=False
    )
    images = PuppyImageSerializer(many=True, read_only=True)
    primary_image = serializers.ReadOnlyField(source='primary_image_url')

    class Meta:
        model = Puppy
        fields = [
            'id', 'name', 'slug', 'breed', 'breed_id', 'gender', 'age_months',
            'color', 'description', 'origin', 'status', 'is_featured',
            'has_video', 'video', 'health_info', 'price_aed',
            'primary_image', 'images', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'slug', 'created_at', 'updated_at']
