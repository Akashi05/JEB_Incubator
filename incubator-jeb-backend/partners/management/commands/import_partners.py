from datetime import datetime
from django.core.management.base import BaseCommand
from partners.models import Partner
from core.utils import APIClient

class Command(BaseCommand):
    def handle(self, *args, **options):
        api_client = APIClient()
        partners_data = api_client.get('/partners')

        for item in partners_data:
            api_date_str = item.get('created_at')
            parsed_api_date = None
            if api_date_str:
                try:
                    parsed_api_date = datetime.strptime(api_date_str, '%Y-%m-%d').date()
                except (ValueError, TypeError):
                    self.stderr.write(self.style.WARNING(f"Could not parse date '{api_date_str}' for partner ID {item['id']}"))
            
            Partner.objects.update_or_create(
                external_id=item['id'],
                defaults={
                    'name': item['name'],
                    'legal_status': item.get('legal_status'),
                    'address': item.get('address'),
                    'email': item.get('email'),
                    'phone': item.get('phone'),
                    'part_created_at': parsed_api_date,
                    'description': item.get('description'),
                    'partnership_type': item.get('partnership_type'),
                }
            )