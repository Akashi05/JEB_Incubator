from django.db import models

class Startup(models.Model):
    external_id = models.IntegerField(unique=True, null=True, blank=True)
    name = models.CharField(max_length=255)
    legal_status = models.CharField(max_length=100, null=True, blank=True)
    address = models.CharField(max_length=255, null=True, blank=True)
    email = models.EmailField(max_length=255)
    phone = models.CharField(max_length=20, null=True, blank=True)
    sector = models.CharField(max_length=100, null=True, blank=True)
    maturity = models.CharField(max_length=100, null=True, blank=True)

    # Timestamps for data tracking in our database
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name
    
class StartupDetail(models.Model):
    startup = models.OneToOneField(Startup,
                                related_name='detail',
                                on_delete=models.CASCADE,
                                primary_key=True)
    api_created_at = models.DateField(null=True, blank=True)
    description = models.TextField(null=True, blank=True)
    website_url = models.URLField(max_length=255, null=True, blank=True)
    social_media_url = models.URLField(max_length=255, null=True, blank=True)
    project_status = models.CharField(max_length=100, null=True, blank=True)
    needs = models.TextField(null=True, blank=True)
    founders = models.JSONField(null=True, blank=True)

    def __str__(self):
        return f"Detail for {self.startup.name}"
