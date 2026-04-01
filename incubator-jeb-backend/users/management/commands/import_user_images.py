from django.core.management.base import BaseCommand, CommandError
from django.core.files.base import ContentFile
from users.models import User, ProfilePicture
from core.utils import APIClient

class Command(BaseCommand):
    def handle(self, *args, **options):
        users_to_update = User.objects.filter(
            profile_picture__isnull=True, 
            external_id__isnull=False
        )
        total = users_to_update.count()
        if total == 0: return

        api_client = APIClient()
        for user in users_to_update:
            endpoint = f'/users/{user.external_id}/image'
            try:
                image_content = api_client.get_file(endpoint)
                if image_content:
                    filename = f"user_{user.external_id}_profile.jpg"
                    image_file = ContentFile(image_content, name=filename)
                    ProfilePicture.objects.create(user=user, image=image_file)
                else:
                    self.stdout.write(f"    - No image file found.")

            except CommandError as e:
                self.stderr.write(self.style.ERROR(f"    - An error occurred for User ID {user.external_id}: {e}"))
                continue
            