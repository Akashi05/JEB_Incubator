from rest_framework import serializers

from .models import News, NewsDetail, NewsImage

class NewsDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewsDetail
        fields = ['description']
        read_only_fields = ['id']

class NewsImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewsImage
        fields = ['id', 'image', 'uploaded_at']
        read_only_fields = ['id', 'uploaded_at']

class NewsSerializer(serializers.ModelSerializer):
    detail = NewsDetailSerializer()
    images = NewsImageSerializer(many=True)

    class Meta:
        model = News
        fields = [
            'id', 'external_id',
            'news_date', 'location',
            'title', 'category',
            'startup_id', 'detail',
            'created_at', 'updated_at',
            'images',
        ]
        read_only_fields = ['id', 'external_id', 'created_at', 'updated_at']

    def create(self, validated_data):
        details_data = validated_data.pop('detail', None)
        image_data = validated_data.pop('images', None)
        news = News.objects.create(**validated_data)
        if details_data:
            NewsDetail.objects.create(news = news, **details_data)
        if image_data:
            for img_data in image_data:
                NewsImage.objects.create(news = news, **img_data)
        return news

    def update(self, instance, validated_data):
        details_data = validated_data.pop('detail', None)
        image_data = validated_data.pop('images', None)
        if details_data:
            details = instance.detail
            for attr, value in details_data.items():
                setattr(details, attr, value)
            details.save()
        if image_data:
            instance.images.all().delete()
            for img_data in image_data:
                NewsImage.objects.create(news=instance, **img_data)
        return super().update(instance, validated_data)