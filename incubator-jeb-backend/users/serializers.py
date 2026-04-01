from rest_framework import serializers
from .models import User, Founder, Investor, ProfilePicture
from startups.models import Startup

class ProfilePictureSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProfilePicture
        fields = ['id', 'image', 'uploaded_at']
        read_only_fields = ['id', 'uploaded_at']

class UserSerializer(serializers.ModelSerializer):
    profile_picture = ProfilePictureSerializer()
    class Meta:
        model = User
        fields = ['id', 'external_id', 'email', 'name', 'role', 'profile_picture']
        read_only_fields = ['id', 'external_id', 'role']

class FounderUserSerializer(UserSerializer):
    profile_picture = ProfilePictureSerializer()
    role = serializers.CharField(read_only=True, default='FOUNDER')
    class Meta(UserSerializer.Meta):
        model = User
        fields = ['id', 'external_id', 'email', 'name', 'role', 'profile_picture']
        read_only_fields = ['id', 'role', 'external_id']
class FounderSerializer(serializers.ModelSerializer):
    user = FounderUserSerializer()

    class Meta:
        model = Founder
        fields = ['id', 'external_id', 'user', 'startup']
        read_only_fields = ['id', 'external_id']

    def create(self, validated_data):
        startup_data = validated_data.pop('startup', None)
        if startup_data:
            startup = Startup.objects.create(**startup_data)
            validated_data['startup'] = startup
        return super().create(validated_data)

class InvestorUserSerializer(UserSerializer):
    profile_picture = ProfilePictureSerializer()
    role = serializers.CharField(read_only=True, default='INVESTOR')
    class Meta(UserSerializer.Meta):
        model = User
        fields = ['id', 'external_id', 'email', 'name', 'role', 'profile_picture']
        read_only_fields = ['id', 'role']
class InvestorSerializer(serializers.ModelSerializer):
    user = InvestorUserSerializer()

    class Meta:
        model = Investor
        fields = [
            'id', 'external_id', 'user',
            'legal_status', 'address',
            'phone', 'inv_created_at',
            'description', 'investor_type',
            'investment_focus'
        ]
        read_only_fields = ['id', 'external_id']