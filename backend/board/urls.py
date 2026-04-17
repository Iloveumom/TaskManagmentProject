from .views import BoardViewSet
from rest_framework.routers import DefaultRouter
from django.urls import path, include
from .views import BoardListAPView
router = DefaultRouter()
router.register(r'', BoardViewSet)    
urlpatterns = [
    path("", include(router.urls)),
    path("<int:board_id>/lists/", BoardListAPView.as_view()),
]
