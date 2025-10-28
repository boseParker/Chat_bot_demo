from django.db import models
from django.contrib.auth.models import User

class ChatMessage(models.Model):
    user=models.ForeignKey(User,on_delete=models.CASCADE,null=True,blank=True)
    
    message=models.TextField()
    response=models.TextField()
    timestamp=models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"ChatMessage from {self.user} at {self.timestamp}"
    
    

    