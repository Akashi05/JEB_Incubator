import requests
from django.conf import settings
from django.core.management.base import CommandError

class APIClient:
    def __init__(self):
        self.base_url = "https://api.jeb-incubator.com"
        self.token = settings.JEB_API_KEY
        
        if not self.token:
            raise CommandError("API token (JEB_API_TOKEN) is not configured in settings.py.")
            
        self.headers = {
            'accept': 'application/json',
            'X-Group-Authorization': self.token
        }

    def get(self, endpoint):
        full_url = f"{self.base_url}{endpoint}"
        try:
            response = requests.get(full_url, headers=self.headers)
            response.raise_for_status()
            return response.json()
            
        except requests.exceptions.RequestException as e:
            error_message = f"API request to {full_url} failed: {e}"
            if e.response is not None:
                try:
                    response.json()
                except requests.exceptions.JSONDecodeError as json_e:
                    error_message += f"\nAPI Response was not valid JSON: {json_e}"
                else:
                    error_message += f"\nAPI Response: {e.response.text}"
            raise CommandError(error_message)
    
    def get_file(self, endpoint):
        full_url = f"{self.base_url}{endpoint}"
        try:
            file_headers = self.headers.copy()
            file_headers['accept'] = '*/*'
            response = requests.get(full_url, headers=file_headers)

            if response.status_code == 404: return None
            response.raise_for_status()
            if not response.content: return None    
            return response.content
            
        except requests.exceptions.RequestException as e:
            error_message = f"API file request to {full_url} failed: {e}"
            raise CommandError(error_message)