from django.db import models

def event_image_path(instance, filename):
    return f'events/{instance.event.id}/images/{filename}'

class Event(models.Model):
    external_id = models.IntegerField(unique=True, null=True, blank=True)
    name = models.CharField(max_length=255)
    date = models.DateField(null=True, blank=True)
    location = models.CharField(max_length=255, null=True, blank=True)
    description = models.TextField(null=True, blank=True)
    event_type = models.CharField(max_length=100, null=True, blank=True)
    target_audience = models.CharField(max_length=100, null=True, blank=True)

    # Timestamps for data tracking
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name

class EventImage(models.Model):
    event = models.ForeignKey(Event,
                             related_name='images',
                             on_delete=models.CASCADE)
    image = models.ImageField(upload_to=event_image_path)
    uploaded_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"Image for {self.event.name}"