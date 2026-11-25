from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

# Versioned API under /api/v1/
v1_patterns = [
    path('accounts/', include('apps.accounts.urls')),
    path('', include('apps.puppies.urls')),
    path('', include('apps.enquiries.urls')),
    path('', include('apps.content.urls')),
]

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/v1/', include(v1_patterns)),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
