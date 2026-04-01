from django.core.management.base import BaseCommand
from startups.models import Startup
from core.utils import APIClient

class Command(BaseCommand):
    def handle(self, *args, **options):
        api_client = APIClient()
        api_data = api_client.get("/startups")

        for item in api_data:
            Startup.objects.update_or_create(
                external_id=item['id'],
                defaults={
                    'name': item['name'],
                    'legal_status': item.get('legal_status'),
                    'address': item.get('address'),
                    'email': item.get('email'),
                    'phone': item.get('phone'),
                    'sector': item.get('sector'),
                    'maturity': item.get('maturity'),
                }
            )