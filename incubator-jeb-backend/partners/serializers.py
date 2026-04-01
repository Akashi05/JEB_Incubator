from rest_framework import serializers

from .models import Partner

class PartnerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Partner
        fields = [
            'id', 'name', 'address', 'email', 'phone',
            'external_id', 'description',
            'legal_status', 'partnership_type',
            'part_created_at', 'created_at', 'updated_at',
        ]
        read_only_fields = ['id', 'external_id', 'created_at', 'updated_at', 'part_created_at']
