from rest_framework import serializers
from .models import Enquiry

class EnquirySerializer(serializers.ModelSerializer):
    # Honeypot field (should remain empty; automated bots often fill it)
    website = serializers.CharField(required=False, allow_blank=True, write_only=True)
    puppy_name = serializers.CharField(source='puppy.name', read_only=True)
    puppy_breed = serializers.CharField(source='puppy.breed.name', read_only=True)

    class Meta:
        model = Enquiry
        fields = [
            'id', 'name', 'phone', 'email', 'breed_interest', 'puppy',
            'puppy_name', 'puppy_breed', 'message', 'source', 'status',
            'admin_notes', 'website', 'created_at'
        ]
        read_only_fields = ['id', 'created_at']

    def validate(self, attrs):
        # Honeypot spam check
        honeypot = attrs.pop('website', None)
        if honeypot:
            raise serializers.ValidationError("Bot submission rejected.")
        return attrs
