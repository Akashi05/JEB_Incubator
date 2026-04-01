from rest_framework import permissions

class IsOwnerOrAdmin(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True

        if request.user.is_staff:
            return True

        if hasattr(obj, 'user'):
            return obj.user == request.user
        elif hasattr(obj, 'founder'):
            return obj.founder.user == request.user
        elif hasattr(obj, 'founders'):
            return obj.founders.filter(user=request.user).exists()

        return False