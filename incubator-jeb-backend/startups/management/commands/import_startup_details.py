from datetime import datetime
from django.core.management.base import BaseCommand, CommandError
from startups.models import Startup, StartupDetail
from core.utils import APIClient

class Command(BaseCommand):
    def handle(self, *args, **options):
        api_client = APIClient()
        startups_to_update = Startup.objects.filter(detail__isnull=True)
        total = startups_to_update.count()
        if total == 0:
            return

        for startup_item in startups_to_update:
            try:
                endpoint = f'/startups/{startup_item.external_id}'
                detail_data = api_client.get(endpoint)
                api_date_str = detail_data.get('created_at')
                parsed_api_date = None
                if api_date_str:
                    try:
                        parsed_api_date = datetime.strptime(api_date_str, '%Y-%m-%d').date()
                    except (ValueError, TypeError):
                        self.stderr.write(self.style.WARNING(f"  - Could not parse date '{api_date_str}'"))

                StartupDetail.objects.update_or_create(
                    startup=startup_item,
                    defaults={
                        'api_created_at': parsed_api_date,
                        'description': detail_data.get('description'),
                        'website_url': detail_data.get('website_url'),
                        'social_media_url': detail_data.get('social_media_url'),
                        'project_status': detail_data.get('project_status'),
                        'needs': detail_data.get('needs'),
                        'founders': detail_data.get('founders'),
                    }
                )
            except CommandError as e:
                self.stderr.write(self.style.ERROR(f"Could not fetch detail: {e}"))
                continue