from django.contrib import admin
from django.urls import include, path, re_path
from api.views import api_root, favicon_empty, healthz, ready

urlpatterns = [
    path("", api_root, name="root-status"),
    path("favicon.ico", favicon_empty, name="favicon"),
    path("admin/", admin.site.urls),
    re_path(r"^healthz/?$", healthz, name="healthz"),
    re_path(r"^ready/?$", ready, name="ready"),
    path("api/", include("api.urls")),
]
