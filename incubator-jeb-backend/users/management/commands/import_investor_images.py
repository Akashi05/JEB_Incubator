from django.core.management.base import BaseCommand, CommandError
from django.core.files.base import ContentFile
from users.models import User, ProfilePicture, Investor, InvestorPicture
from core.utils import APIClient

class Command(BaseCommand):
    def handle(self, *args, **options):
        investors_to_update = Investor.objects.filter(
            profile_picture__isnull=True, 
            external_id__isnull=False
        )
        total = investors_to_update.count()
        if total == 0: return

        api_client = APIClient()
        for investor in investors_to_update:
            endpoint = f'/investors/{investor.external_id}/image'
            try:
                image_content = api_client.get_file(endpoint)
                if image_content:
                    filename = f"investor_{investor.external_id}_profile.jpg"
                    image_file = ContentFile(image_content, name=filename)
                    InvestorPicture.objects.create(investor=investor, image=image_file)
                else:
                    self.stdout.write(f"    - No image file found.")

            except CommandError as e:
                self.stderr.write(self.style.ERROR(f"    - An error occurred for investor ID {investor.external_id}: {e}"))
                continue
            