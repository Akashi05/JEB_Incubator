from rest_framework import viewsets
from startups.permissions import IsOwnerOrAdmin
from .models import Event
from .serializers import EventSerializer

class EventViewSet(viewsets.ModelViewSet):
    queryset = Event.objects.all()
    serializer_class = EventSerializer
    permission_classes = [IsOwnerOrAdmin]
