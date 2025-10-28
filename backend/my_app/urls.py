from django.urls import path
from .views import *
from rest_framework_simplejwt.views import TokenObtainPairView,TokenRefreshView

urlpatterns = [
    path("chat/",ChatbotView.as_view(),name="chatbot"),
    path("register/",RegisterView.as_view(),name='register'),
    path("login",TokenObtainPairView.as_view(),name="token_obtain_pair"),
    path("token/refresh/",TokenRefreshView.as_view(),name="token_refresh"),
    path("google-login/",GoogleLoginView.as_view(),name="google-login"),
    path("save-chat/",SaveChatView.as_view(),name="save-chat"),
    path("chats/",ChatHistoryView.as_view(),name="chat_history")
    
]
