from datetime import datetime
from django.core.management.base import BaseCommand, CommandError
from events.models import Event
from core.utils import APIClient

class Command(BaseCommand):
    def handle(self, *args, **options):
        api_client = APIClient()
        events_data = api_client.get('/events')

        for item in events_data:
            external_id = item.get('id')
            if not external_id: continue
            date_str = item.get('dates')
            parsed_date = None
            if date_str:
                try:
                    parsed_date = datetime.strptime(date_str, '%Y-%m-%d').date()
                except (ValueError, TypeError):
                    self.stderr.write(self.style.WARNING(f"Could not parse date '{date_str}' for event ID {item['id']}."))
            

            Event.objects.update_or_create(
                external_id=external_id,
                defaults={
                    'name': item['name'],
                    'date': parsed_date,
                    'location': item.get('location'),
                    'description': item.get('description'),
                    'event_type': item.get('event_type'),
                    'target_audience': item.get('target_audience'),
                }
            )