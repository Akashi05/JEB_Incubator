from datetime import datetime
from django.core.management.base import BaseCommand
from news.models import News
from core.utils import APIClient

class Command(BaseCommand):
    def handle(self, *args, **options):
        api_client = APIClient()
        api_data = api_client.get("/news")

        for item in api_data:
            date_str = item.get('news_date')
            parsed_date = None
            if date_str:
                try:
                    parsed_date = datetime.strptime(date_str, '%Y-%m-%d').date()
                except (ValueError, TypeError):
                    self.stderr.write(self.style.WARNING(f"Could not parse date '{date_str}' for news ID {item['id']}. Skipping date."))

            News.objects.update_or_create(
                external_id=item['id'],
                defaults={
                    'title': item['title'],
                    'news_date': parsed_date,
                    'location': item.get('location'),
                    'category': item.get('category'),
                    'startup_id': item.get('startup_id'),
                }
            )
