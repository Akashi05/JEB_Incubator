from django.contrib import admin
from .models import Startup, StartupDetail
from django.db.models import Count
from startups.models import Startup
from users.models import User


admin.site.register(Startup)
admin.site.register(StartupDetail)

original_index = admin.site.index

def new_index(request, extra_context=None):
    startup_stats = (
        Startup.objects.values("sector")
        .annotate(count=Count("id"))
        .order_by("-count")
    )

    users_stats = (
        User.objects.values("role")
        .annotate(count=Count("id"))
        .order_by("-count")
    )

    chart_data = {
        "startup_labels": [item["sector"] for item in startup_stats],
        "startup_values": [item["count"] for item in startup_stats],
        "user_labels": [item["role"] for item in users_stats],
        "user_values": [item["count"] for item in users_stats],
    }

    if extra_context is None:
        extra_context = {}
    extra_context["chart_data"] = chart_data

    return original_index(request, extra_context)

admin.site.index = new_index