from rest_framework import serializers

from .models import Startup
from .models import StartupDetail
from users.serializers import FounderSerializer


class StartupDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = StartupDetail
        fields = [
            'api_created_at',
            'description',
            'website_url',
            'social_media_url',
            'project_status',
            'needs',
            'founders'
        ]
        read_only_fields = ['api_created_at']

class StartupSerializer(serializers.ModelSerializer):
    detail = StartupDetailSerializer()
    founders = FounderSerializer(many=True, read_only=True)

    class Meta:
        model = Startup
        fields = [
            'id', 'external_id',
            'name', 'legal_status',
            'address', 'email',
            'phone', 'sector',
            'maturity', 'created_at',
            'updated_at', 'founders',
            'detail'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

    def create(self, validated_data):
        details_data = validated_data.pop('detail', None)
        startup = Startup.objects.create(**validated_data)
        if details_data:
            StartupDetail.objects.create(startup=startup, **details_data)
        return startup

    def update(self, instance, validated_data):
        details_data = validated_data.pop('detail', None)
        if details_data:
            details = instance.detail
            for attr, value in details_data.items():
                setattr(details, attr, value)
            details.save()
        return super().update(instance, validated_data)