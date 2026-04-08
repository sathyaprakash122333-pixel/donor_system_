import re

from rest_framework import serializers

from .models import BLOOD_GROUP_CHOICES, Donor, Request


PHONE_REGEX = re.compile(r'^\+?[0-9]{10,15}$')


class BaseContactSerializer(serializers.ModelSerializer):
    def validate_phone(self, value):
        cleaned = value.strip().replace(' ', '').replace('-', '')
        if not PHONE_REGEX.match(cleaned):
            raise serializers.ValidationError(
                'Enter a valid phone number with 10 to 15 digits.',
            )
        return cleaned

    def validate_location(self, value):
        cleaned = value.strip()
        if len(cleaned) < 2:
            raise serializers.ValidationError('Location must be at least 2 characters.')
        return cleaned.title()


class DonorSerializer(BaseContactSerializer):
    class Meta:
        model = Donor
        fields = ['id', 'name', 'blood_group', 'phone', 'location', 'created_at']
        read_only_fields = ['id', 'created_at']

    def validate_name(self, value):
        cleaned = value.strip()
        if len(cleaned) < 2:
            raise serializers.ValidationError('Name must be at least 2 characters.')
        return cleaned


class RequestSerializer(BaseContactSerializer):
    class Meta:
        model = Request
        fields = [
            'id',
            'blood_group',
            'phone',
            'location',
            'is_notified',
            'created_at',
        ]
        read_only_fields = ['id', 'is_notified', 'created_at']


class SearchDonorSerializer(serializers.Serializer):
    blood_group = serializers.ChoiceField(choices=BLOOD_GROUP_CHOICES)
    location = serializers.CharField(max_length=120)

    def validate_location(self, value):
        cleaned = value.strip()
        if len(cleaned) < 2:
            raise serializers.ValidationError('Location must be at least 2 characters.')
        return cleaned.title()
