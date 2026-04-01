from django.contrib import admin
from .models import Event, EventImage

class EventImageInline(admin.TabularInline):
    model = EventImage
    extra = 1

class EventAdmin(admin.ModelAdmin):
    inlines = [EventImageInline]
    list_display = ('name', 'date', 'location', 'external_id')
    list_filter = ('event_type', 'location')

admin.site.register(Event, EventAdmin)