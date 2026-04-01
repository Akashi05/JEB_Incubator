from django.contrib.auth.models import AbstractUser
from django.db import models
from startups.models import Startup

def profile_picture_path(instance, filename):
    return f'users/{instance.user.id}/profile_pictures/{filename}'

def investor_picture_path(instance, filename):
    return f'users/investors/{instance.investor.id}/profile_pictures/{filename}'

class User(AbstractUser):
    class Role(models.TextChoices):
        FOUNDER = 'FOUNDER', 'Founder'
        INVESTOR = 'INVESTOR', 'Investor'
    external_id = models.IntegerField(unique=True, null=True, blank=True)
    email = models.EmailField(unique=True)
    name = models.CharField(max_length=100)
    role = models.CharField(max_length=20, choices=Role.choices)

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username', 'name']

    def __str__(self):
        return self.username

class Founder(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='founder_profile')
    external_id = models.IntegerField(unique=True, null=True, blank=True)
    startup = models.ForeignKey(Startup, on_delete=models.CASCADE, related_name='founders')

    def __str__(self):
        return f"Founder {self.user.name} - {self.startup.name}"

class Investor(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='investor_profile')
    external_id = models.IntegerField(unique=True, null=True, blank=True)
    legal_status = models.CharField(max_length=100, null=True, blank=True)
    address = models.CharField(max_length=255, null=True, blank=True)
    phone = models.CharField(max_length=20, null=True, blank=True)
    inv_created_at = models.DateField(null=True, blank=True)
    description = models.TextField(null=True, blank=True)
    investor_type = models.CharField(max_length=100, null=True, blank=True)
    investment_focus = models.TextField(null=True, blank=True)

    def __str__(self):
        return f"Investor {self.user.name}"

class InvestorPicture(models.Model):
    investor = models.OneToOneField(Investor, related_name='profile_picture', on_delete=models.CASCADE)
    image = models.ImageField(upload_to=investor_picture_path)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Profile Picture for investor {self.investor.user.name}"
    
class ProfilePicture(models.Model):
    user = models.OneToOneField(User, related_name='profile_picture', on_delete=models.CASCADE)
    image = models.ImageField(upload_to=profile_picture_path)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Profile Picture for {self.user.username}"