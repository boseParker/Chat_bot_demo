from rest_framework import serializers
from .models import *

class ChatMessageSerailizer(serializers.ModelSerializer):
    class Meta:
        model=ChatMessage
        fields="__all__"

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model=User
        fields=["id","username","email"]
        
    
    
class RegisterSerializer(serializers.ModelSerializer):
    class Meta:
        model=User
        fields=["id","username","email","password"]
        extra_kwargs={'password':{'write_only':True}}
        
    def create(self,validated_data):
        user=User.objects.create_user(**validated_data)
        return user        
        
        
        