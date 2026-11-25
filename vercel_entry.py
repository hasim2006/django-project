import os
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent
BACKEND_DIR = ROOT_DIR / "backend"
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "ssgi_backend.settings")

from django.conf import settings
from django.core.management import call_command
from django.core.wsgi import get_wsgi_application
from django.db import connection

_initialized = False


def _bootstrap_serverless_runtime():
    """Ensure SQLite fallback tables and optional env-configured admin exist on cold start."""
    global _initialized
    if _initialized:
        return
    _initialized = True

    try:
        existing_tables = connection.introspection.table_names()
        if "api_contactmessage" not in existing_tables:
            call_command("migrate", interactive=False, verbosity=0)

        admin_user = os.environ.get("DJANGO_ADMIN_USERNAME", "").strip()
        admin_pass = os.environ.get("DJANGO_ADMIN_PASSWORD", "")
        if admin_user and admin_pass:
            admin_email = os.environ.get("DJANGO_ADMIN_EMAIL", "admin@ssgianalytics.com").strip()
            call_command(
                "ensure_admin",
                username=admin_user,
                email=admin_email,
                password=admin_pass,
                verbosity=0,
            )
    except Exception:
        if not settings.IS_VERCEL:
            raise


application = get_wsgi_application()
_bootstrap_serverless_runtime()
app = application
