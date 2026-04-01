from rest_framework.routers import DefaultRouter
from .views import NewsViewSet
# from django.urls import include, path

router = DefaultRouter()
router.register('news', NewsViewSet)

urlpatterns = router.urls
# urlpatterns = [
#     path('<int:news_id>/record-view/', RecordNewsView.as_view(), name='record-news-view')
# ]