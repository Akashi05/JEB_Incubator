from django.contrib.auth import authenticate
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.authtoken.models import Token
from rest_framework.permissions import IsAuthenticated
from django.contrib.auth.models import User
from django.db import transaction

from users.models import User, Founder, Investor
from startups.models import Startup, StartupDetail

class login_view(APIView):
    def post(self, request):
        email = request.data.get("email")
        password = request.data.get("password")
        if not email or not password:
            return Response(
                {"error": "Email and password are required."},
                status=status.HTTP_400_BAD_REQUEST
            )
        user = authenticate(email=email, password=password)
        if user is not None:
            token, created = Token.objects.get_or_create(user=user)
            return Response({
                "token": token.key,
                "user": {
                    "id": user.id,
                    "email": user.email,
                    "name": user.name,
                    "role": user.role,
                    "external_id": user.external_id
                }
            }, status=status.HTTP_200_OK)
        else:
            return Response(
                {"error": "Invalid credentials."},
                status=status.HTTP_401_UNAUTHORIZED
            )

class logout_view(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        request.user.auth_token.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

class register_view(APIView):
    def post(self, request):
        email = request.data.get("email")
        password = request.data.get("password")
        name = request.data.get("name")
        role = request.data.get("role")

        if not all([email, password, name, role]):
            return Response(
                {"error": "Email, password, name, and role are required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if User.objects.filter(email=email).exists():
            return Response(
                {"error": "An account with this email already exists."},
                status=status.HTTP_409_CONFLICT
            )

        try:
            with transaction.atomic():
                new_user = User.objects.create_user(
                    username=email,
                    email=email,
                    password=password,
                    name=name,
                    role=role.upper()
                )
                if role.upper() == User.Role.FOUNDER:
                    startup_data = {
                        'name': request.data.get("startup_name"),
                        'legal_status': request.data.get("legal_status"),
                        'address': request.data.get("address"),
                        'email': email,
                        'phone' : request.data.get("phone"),
                        'sector' : request.data.get("sector"),
                        'maturity' : request.data.get("maturity")
                    }
                    if not startup_data['name']:
                        raise ValueError("startup_name is required for STARTUP role.")
                    startup = Startup.objects.create(**startup_data)
                    StartupDetail.objects.create(
                        startup=startup,
                        api_created_at=request.data.get("api_created_at"),
                        description=request.data.get("description"),
                        website_url=request.data.get("website_url"),
                        social_media_url=request.data.get("social_media_url"),
                        project_status=request.data.get("project_status"),
                        needs=request.data.get("needs"),
                        founders=request.data.get("founders")
                    )
                    Founder.objects.create(
                        user=new_user,
                        startup=startup
                    )
                elif role.upper() == User.Role.INVESTOR:
                    Investor.objects.create(
                        user=new_user,
                        legal_status=request.data.get("legal_status"),
                        address=request.data.get("address"),
                        phone=request.data.get("phone"),
                        inv_created_at=request.data.get("inv_created_at"),
                        description=request.data.get("description"),
                        investor_type=request.data.get("investor_type"),
                        investment_focus=request.data.get("investment_focus")
                    )
                token = Token.objects.create(user=new_user)
                return Response({
                    "token": token.key,
                    "user": {
                        "id": new_user.id,
                        "email": new_user.email,
                        "name": new_user.name,
                        "role": new_user.role,
                    }
                },status=status.HTTP_201_CREATED)

        except ValueError as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            print(str(e))
            return Response(
                {"error": "An unexpected error occurred during registration."},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
