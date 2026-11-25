import os
from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand, CommandError

User = get_user_model()


class Command(BaseCommand):
    help = "Create or update an administrator account from flags or environment variables."

    def add_arguments(self, parser):
        parser.add_argument("--username", default=os.environ.get("DJANGO_ADMIN_USERNAME", ""))
        parser.add_argument("--email", default=os.environ.get("DJANGO_ADMIN_EMAIL", "admin@ssgianalytics.com"))
        parser.add_argument("--password", default=os.environ.get("DJANGO_ADMIN_PASSWORD", ""))

    def handle(self, *args, **options):
        username = (options["username"] or "").strip()
        email = (options["email"] or "").strip()
        password = options["password"] or ""

        if not username or not password:
            raise CommandError("Both username and password must be supplied via flags or environment variables.")

        user, created = User.objects.get_or_create(
            username=username,
            defaults={
                "email": email,
                "is_staff": True,
                "is_superuser": True,
                "is_active": True,
            },
        )
        user.email = email
        user.is_staff = True
        user.is_superuser = True
        user.is_active = True
        user.set_password(password)
        user.save()

        verb = "Created" if created else "Updated"
        self.stdout.write(self.style.SUCCESS(f"{verb} superuser '{username}' ({email})."))
