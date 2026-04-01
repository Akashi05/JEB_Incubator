from django.db import models

def news_image_path(instance, filename):
    return f'news/{instance.news.id}/images/{filename}'

class News(models.Model):
    external_id = models.IntegerField(unique=True, null=True, blank=True)
    news_date = models.DateField(null=True, blank=True)
    location = models.CharField(max_length=255, null=True, blank=True)
    title = models.CharField(max_length=255)
    category = models.CharField(max_length=100, null=True, blank=True)
    startup_id = models.IntegerField(null=True, blank=True)

    # Timestamps for data tracking
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title

class NewsDetail(models.Model):
    news = models.OneToOneField(News,
                             related_name='detail',
                             on_delete=models.CASCADE,
                             primary_key=True)
    description = models.TextField()
    
    def __str__(self):
        return f"Detail for {self.news.title}"

class NewsImage(models.Model):
    news = models.ForeignKey(News,
                             related_name='images',
                             on_delete=models.CASCADE)
    image = models.ImageField(upload_to=news_image_path)
    uploaded_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"Image for {self.news.title}"