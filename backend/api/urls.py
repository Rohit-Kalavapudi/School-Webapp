from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import AnnouncementViewSet, SchoolInfoViewSet

router = DefaultRouter()
router.register(r'announcements', AnnouncementViewSet)
router.register(r'school-info', SchoolInfoViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
