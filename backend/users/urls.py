from django.urls import path
from .views import AuthViewSet

register_view = AuthViewSet.as_view({
    'post': 'register'
})

login_view = AuthViewSet.as_view({
    'post': 'login'
})

urlpatterns = [
    path('register/', register_view),
    path('login/', login_view),
]