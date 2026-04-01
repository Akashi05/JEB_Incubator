from django.db import models

class Partner(models.Model):
    external_id = models.IntegerField(unique=True)
    name = models.CharField(max_length=255)
    legal_status = models.CharField(max_length=100, null=True, blank=True)
    address = models.CharField(max_length=255, null=True, blank=True)
    email = models.EmailField(max_length=255)
    phone = models.CharField(max_length=30, null=True, blank=True)
    part_created_at = models.DateField(null=True, blank=True) 
    description = models.TextField(null=True, blank=True)
    partnership_type = models.CharField(max_length=100, null=True, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name