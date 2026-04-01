from rest_framework import viewsets
from startups.permissions import IsOwnerOrAdmin
from .models import Partner
from .serializers import PartnerSerializer

class PartnerViewSet(viewsets.ModelViewSet):
    queryset = Partner.objects.all()
    serializer_class = PartnerSerializer
    permission_classes = [IsOwnerOrAdmin]
