from rest_framework import permissions

class IsAdminOrStaff(permissions.BasePermission):
    """
    Allows read/write access to authenticated staff or admin users.
    """
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and (request.user.is_staff or request.user.is_superuser))


class CanDeletePermission(permissions.BasePermission):
    """
    Staff members can view, create, and update, but ONLY admin role can DELETE records.
    """
    def has_permission(self, request, view):
        if not (request.user and request.user.is_authenticated):
            return False

        # If it's a DELETE request, check for admin role
        if request.method == 'DELETE':
            if request.user.is_superuser:
                return True
            profile = getattr(request.user, 'profile', None)
            return bool(profile and profile.role == 'admin')

        # Other methods (GET, POST, PUT, PATCH) are permitted for staff
        return True
