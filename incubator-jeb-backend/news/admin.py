from django.contrib import admin
from .models import News, NewsDetail, NewsImage

# This allows you to upload multiple NewsImages on the News admin page
class NewsImageInline(admin.TabularInline):
    model = NewsImage
    extra = 1

class NewsAdmin(admin.ModelAdmin):
    inlines = [NewsImageInline]

admin.site.register(News, NewsAdmin)
admin.site.register(NewsDetail)

# admin.site.register(News)
# admin.site.register(NewsDetail)