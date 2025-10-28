from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, generics, permissions
from django.contrib.auth.models import User
from rest_framework_simplejwt.tokens import RefreshToken
from google.oauth2 import id_token
from google.auth.transport import requests

from .models import *
from .serializers import *
from .utils import get_openai_response


def get_tokens_for_user(user):
    refresh = RefreshToken.for_user(user)
    return {
        'refresh': str(refresh),
        'access': str(refresh.access_token),
    }


# Register user
class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer


# Google login
class GoogleLoginView(APIView):
    def post(self, request):
        token = request.data.get('token')
        try:
            idinfo = id_token.verify_oauth2_token(token, requests.Request())
            email = idinfo.get('email')
            name = idinfo.get('name')

            user, created = User.objects.get_or_create(email=email, defaults={'username': name})
            tokens = get_tokens_for_user(user)

            return Response({
                'user': UserSerializer(user).data,
                'tokens': tokens
            })
        except Exception as e:
            return Response({'error': str(e)}, status=400)


# Save chat for logged-in user
class SaveChatView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        user = request.user
        message = request.data.get('message')
        response = request.data.get('response')

        chat = ChatMessage.objects.create(user=user, message=message, response=response)
        return Response(ChatMessageSerailizer(chat).data, status=status.HTTP_201_CREATED)


# Get chat history
class ChatHistoryView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user
        chats = ChatMessage.objects.filter(user=user).order_by('-timestamp')
        serializer = ChatMessageSerailizer(chats, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)


# Chatbot main API
class ChatbotView(APIView):
    def post(self, request):
        user = request.user if request.user.is_authenticated else None
        message = request.data.get("message")

        if not message:
            return Response({"error": "Message cannot be empty"}, status=status.HTTP_400_BAD_REQUEST)

        answer = get_openai_response(message)

        chat = ChatMessage.objects.create(
            user=user,
            message=message,
            response=answer
        )

        serializer = ChatMessageSerailizer(chat)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def get(self, request):
        chats = ChatMessage.objects.all().order_by("-timestamp")
        serializer = ChatMessageSerailizer(chats, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)
