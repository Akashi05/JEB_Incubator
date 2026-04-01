from rest_framework import serializers

from .models import Event, EventImage

class EventImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = EventImage
        fields = ['id', 'image', 'uploaded_at']
        read_only_fields = ['id', 'uploaded_at']
class EventSerializer(serializers.ModelSerializer):
    images = EventImageSerializer(many=True)
    class Meta:
        model = Event
        fields = [
            'id', 'name', 'date',
            'location', 'event_type',
            'target_audience', 'description',
            'external_id', 'created_at',
            'updated_at', 'images'
        ]
        read_only_fields = ['id', 'external_id', 'created_at', 'updated_at']

        def create(self, validated_data):
            image_data = validated_data.pop('images', None)
            event = Event.objects.create(**validated_data)
            if image_data:
                for img_data in image_data:
                    EventImage.objects.create(event = event, **img_data)
            return event

    def update(self, instance, validated_data):
        image_data = validated_data.pop('images', None)
        if image_data:
            instance.images.all().delete()
            for img_data in image_data:
                EventImage.objects.create(news=instance, **img_data)
        return super().update(instance, validated_data)
