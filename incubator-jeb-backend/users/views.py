from rest_framework import viewsets
from startups.permissions import IsOwnerOrAdmin
from .models import User, Founder, Investor
from .serializers import UserSerializer, FounderSerializer, InvestorSerializer

class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [IsOwnerOrAdmin]

class FounderViewSet(viewsets.ModelViewSet):
    queryset = Founder.objects.all()
    serializer_class = FounderSerializer
    permission_classes = [IsOwnerOrAdmin]

    def get_queryset(self):
        return Founder.objects.select_related('user', 'startup')

class InvestorViewSet(viewsets.ModelViewSet):
    queryset = Investor.objects.all()
    serializer_class = InvestorSerializer
    permission_classes = [IsOwnerOrAdmin]

    def get_queryset(self):
        return Investor.objects.select_related('user')