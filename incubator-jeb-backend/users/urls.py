from rest_framework.routers import DefaultRouter
from .views import UserViewSet, FounderViewSet, InvestorViewSet

router = DefaultRouter()
router.register('users', UserViewSet)
router.register('founders', FounderViewSet)
router.register('investors', InvestorViewSet)

urlpatterns = router.urls