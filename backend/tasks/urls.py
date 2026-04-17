from .views import TaskViewSet
from rest_framework.routers import DefaultRouter
from django.urls import path, include
router = DefaultRouter()
router.register(r'', TaskViewSet)
urlpatterns = router.urls