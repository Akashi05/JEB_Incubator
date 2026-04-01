from datetime import datetime
from django.core.management.base import BaseCommand, CommandError
from django.db import transaction
from users.models import User, Founder, Investor
from startups.models import Startup
from core.utils import APIClient

class Command(BaseCommand):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.api_client = APIClient()

    @transaction.atomic
    def handle(self, *args, **options):
        users_data = self.api_client.get('/users')
        
        for user_data in users_data:
            user_obj, created = User.objects.update_or_create(
                email=user_data['email'],
                defaults={
                    'external_id': user_data['id'],
                    'name': user_data['name'],
                    'role': user_data['role'].upper(),
                    'username': user_data['email'],
                }
            )
            if created:
                user_obj.set_unusable_password()
                user_obj.save()
                self.stdout.write(self.style.SUCCESS(f"Created user: {user_obj.email}"))
            else:
                self.stdout.write(f"Updated user: {user_obj.email}")

            role = user_data.get('role', '').upper()
            if role == 'FOUNDER' and user_data.get('founder_id'):
                self.sync_founder_profile(user_obj, user_data['founder_id'])
            
            elif role == 'INVESTOR' and user_data.get('investor_id'):
                self.sync_investor_profile(user_obj, user_data['investor_id'])

    def sync_founder_profile(self, user_obj, founder_external_id):
        try:
            founder_data = self.api_client.get(f"/founders/{founder_external_id}")
            startup_external_id = founder_data.get('startup_id')
            if not startup_external_id: return
            startup_obj = Startup.objects.filter(external_id=startup_external_id).first()
            if not startup_obj: return
            
            Founder.objects.update_or_create(
                user=user_obj,
                defaults={
                    'external_id': founder_external_id,
                    'startup': startup_obj,
                }
            )
        except CommandError as e:
            self.stderr.write(self.style.ERROR(f"Could not sync founder profile for {user_obj.email}: {e}"))
        except Startup.DoesNotExist:
             self.stderr.write(self.style.WARNING(f"Startup ID {startup_external_id} not found for founder {user_obj.email}."))

    def sync_investor_profile(self, user_obj, investor_external_id):
        try:
            investor_data = self.api_client.get(f"/investors/{investor_external_id}")
            api_date_str = investor_data.get('created_at')
            parsed_api_date = None
            if api_date_str:
                try:
                    parsed_api_date = datetime.strptime(api_date_str, '%Y-%m-%d').date()
                except (ValueError, TypeError): pass

            Investor.objects.update_or_create(
                user=user_obj,
                defaults={
                    'external_id': investor_external_id,
                    'legal_status': investor_data.get('legal_status'),
                    'address': investor_data.get('address'),
                    'phone': investor_data.get('phone'),
                    'inv_created_at': parsed_api_date,
                    'description': investor_data.get('description'),
                    'investor_type': investor_data.get('investor_type'),
                    'investment_focus': investor_data.get('investment_focus'),
                }
            )
        except CommandError as e:
            self.stderr.write(self.style.ERROR(f"Could not sync investor profile for {user_obj.email}: {e}"))