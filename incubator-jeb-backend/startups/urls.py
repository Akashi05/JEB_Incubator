from rest_framework.routers import DefaultRouter
from .views import StartupViewSet

router = DefaultRouter()
router.register('', StartupViewSet)

urlpatterns = router.urls