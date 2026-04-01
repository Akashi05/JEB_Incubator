from rest_framework import viewsets
from .permissions import IsOwnerOrAdmin
from .models import Startup
from .serializers import StartupSerializer

class StartupViewSet(viewsets.ModelViewSet):
    queryset = Startup.objects.all()
    serializer_class = StartupSerializer
    permission_classes = [IsOwnerOrAdmin]

    def get_queryset(self):
        return Startup.objects.select_related('detail').prefetch_related('founders')
