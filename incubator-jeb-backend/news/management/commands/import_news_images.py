from django.core.management.base import BaseCommand, CommandError
from django.core.files.base import ContentFile
from news.models import News
from core.utils import APIClient

class Command(BaseCommand):
    def handle(self, *args, **options):
        news_to_update = News.objects.filter(images__isnull=True).distinct()
        total = news_to_update.count()
        if total == 0: return

        api_client = APIClient()
        for news_item in news_to_update:
            endpoint = f'/news/{news_item.external_id}/image'
            try:
                image_content = api_client.get_file(endpoint)
                if image_content:
                    filename = f"news_{news_item.external_id}_image.jpg"
                    image_file = ContentFile(image_content, name=filename)

                    news_item.images.create(
                        image=image_file,
                    )
                else:
                    self.stdout.write(f"    - No image file found.")
            except CommandError as e:
                self.stderr.write(self.style.ERROR(f"    - An error occurred for News ID {news_item.external_id}: {e}"))
                continue
            