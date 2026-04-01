from django.urls import path
from .views import login_view, logout_view, register_view
from . import views

app_name = "authentication"

urlpatterns = [
    path("login/", login_view.as_view(), name="login"),
    path("logout/", logout_view.as_view(), name="logout"),
    path("register/", register_view.as_view(), name="register"),
]