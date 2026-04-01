from django.core.management.base import BaseCommand, CommandError
from news.models import News, NewsDetail
from core.utils import APIClient

class Command(BaseCommand):

    def handle(self, *args, **options):
        api_client = APIClient()
        news_items_to_update = News.objects.filter(detail__isnull=True)  
        total_items = news_items_to_update.count()
        if total_items == 0:
            return
        
        for news_item in news_items_to_update:
            try:
                endpoint = f'/news/{news_item.external_id}'
                detail_data = api_client.get(endpoint)
                description = detail_data.get('description')
                if description:
                    NewsDetail.objects.update_or_create(
                        news=news_item,
                        defaults={'description': description}
                    )
            except CommandError as e:
                self.stderr.write(self.style.ERROR(f"Could not fetch detail : {e}"))
                continue