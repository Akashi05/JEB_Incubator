from django.core.management.base import BaseCommand, CommandError
from django.core.files.base import ContentFile
from events.models import Event
from core.utils import APIClient

class Command(BaseCommand):
    def handle(self, *args, **options):
        events_to_update = Event.objects.filter(
            images__isnull=True
        ).distinct()
        total = events_to_update.count()
        if total == 0: return

        api_client = APIClient()
        for event in events_to_update:
            endpoint = f'/events/{event.external_id}/image'
            try:
                image_content = api_client.get_file(endpoint)
                if image_content:
                    filename = f"events_{event.external_id}_image.jpg"
                    image_file = ContentFile(image_content, name=filename)

                    event.images.create(
                        image=image_file,
                    )
                else:
                    self.stdout.write(f"    - No image file found.")
            except CommandError as e:
                self.stderr.write(self.style.ERROR(f"    - An error occurred for News ID {event.external_id}: {e}"))
                continue
            