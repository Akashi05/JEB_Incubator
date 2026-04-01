from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User, Founder, Investor, ProfilePicture, InvestorPicture

class ProfilePictureInline(admin.StackedInline):
    model = ProfilePicture
    can_delete = False
    verbose_name_plural = 'Profile Picture'
    fk_name = 'user'
    extra = 1

@admin.register(User)
class CustomUserAdmin(UserAdmin):
    inlines = (ProfilePictureInline, )
    list_display = ('email', 'name', 'role', 'is_staff')

    def get_inline_instances(self, request, obj=None):
        if not obj:
            return list()
        return super().get_inline_instances(request, obj)

if admin.site.is_registered(User):
    admin.site.unregister(User)
admin.site.register(User, CustomUserAdmin)

# @admin.register(User)
# class UserAdmin(admin.ModelAdmin):
#     list_display = ['email', 'name', 'role']
#     search_fields = ['email', 'name']
#     list_filter = ['role']

@admin.register(Founder)
class FounderAdmin(admin.ModelAdmin):
    list_display = ['user', 'external_id', 'startup']
    search_fields = ['user__email', 'user__name']


class InvestorImageInline(admin.TabularInline):
    model = InvestorPicture
    extra = 1

class InvestorAdmin(admin.ModelAdmin):
    inlines = [InvestorImageInline]
    list_display = ['user', 'external_id', 'legal_status']
    search_fields = ['user__email', 'user__name']

admin.site.register(Investor, InvestorAdmin)

# @admin.register(Investor)
# class InvestorAdmin(admin.ModelAdmin):
#     list_display = ['user', 'external_id', 'legal_status']
#     search_fields = ['user__email', 'user__name']