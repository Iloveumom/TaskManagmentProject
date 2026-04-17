from .views import ListViewSet
from rest_framework.routers import DefaultRouter
from django.urls import path, include
router = DefaultRouter()
router.register(r'', ListViewSet)    
urlpatterns = [
    path("", include(router.urls)),
]
