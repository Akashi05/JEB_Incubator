from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from .models import News
from .serializers import NewsSerializer
from startups.permissions import IsOwnerOrAdmin

class NewsViewSet(viewsets.ModelViewSet):
    queryset = News.objects.all()
    serializer_class = NewsSerializer
    permission_classes = [IsOwnerOrAdmin]

    def get_queryset(self):
        return News.objects.select_related('detail')
