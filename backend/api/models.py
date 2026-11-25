from django.conf import settings
from django.db import models


class ContactMessage(models.Model):
    STATUS_NEW = "new"
    STATUS_IN_REVIEW = "in_review"
    STATUS_RESOLVED = "resolved"
    STATUS_CHOICES = [
        (STATUS_NEW, "New"),
        (STATUS_IN_REVIEW, "In Review"),
        (STATUS_RESOLVED, "Resolved"),
    ]

    name = models.CharField(max_length=100)
    email = models.EmailField(max_length=150, db_index=True)
    phone = models.CharField(max_length=25)
    subject = models.CharField(max_length=200, blank=True, default="")
    message = models.TextField(max_length=2000)
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default=STATUS_NEW,
        db_index=True,
    )
    request_id = models.CharField(max_length=64, blank=True, default="")
    created_at = models.DateTimeField(auto_now_add=True, db_index=True)

    class Meta:
        ordering = ["-created_at"]
        indexes = [
            models.Index(fields=["status", "-created_at"], name="contact_status_created_idx"),
        ]

    def __str__(self):
        return f"{self.name} ({self.email}) - {self.status}"


class JobApplication(models.Model):
    applicant = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="job_applications",
    )
    job_title = models.CharField(max_length=150)
    job_code = models.CharField(max_length=32, db_index=True)
    full_name = models.CharField(max_length=100)
    email = models.EmailField(max_length=150, db_index=True)
    phone = models.CharField(max_length=25)
    experience_years = models.DecimalField(
        max_digits=4,
        decimal_places=1,
        null=True,
        blank=True,
    )
    current_location = models.CharField(max_length=120, blank=True, default="")
    message = models.TextField(max_length=1500, blank=True, default="")
    resume_storage_key = models.CharField(max_length=120)
    resume_original_name = models.CharField(max_length=255)
    resume_size_bytes = models.PositiveIntegerField(default=0)
    request_id = models.CharField(max_length=64, blank=True, default="")
    created_at = models.DateTimeField(auto_now_add=True, db_index=True)

    class Meta:
        ordering = ["-created_at"]
        indexes = [
            models.Index(fields=["job_code", "-created_at"], name="app_jobcode_created_idx"),
            models.Index(fields=["email", "-created_at"], name="app_email_created_idx"),
        ]

    def __str__(self):
        return f"{self.full_name} -> {self.job_title} ({self.job_code})"


class CustomerReview(models.Model):
    author_name = models.CharField(max_length=100)
    company_role = models.CharField(max_length=120, blank=True, default="")
    service_used = models.CharField(max_length=100, blank=True, default="General Services")
    rating = models.PositiveSmallIntegerField(db_index=True)
    comment = models.TextField(max_length=1200)
    is_approved = models.BooleanField(default=True, db_index=True)
    request_id = models.CharField(max_length=64, blank=True, default="")
    created_at = models.DateTimeField(auto_now_add=True, db_index=True)

    class Meta:
        ordering = ["-created_at"]
        indexes = [
            models.Index(fields=["is_approved", "-created_at"], name="review_approved_created_idx"),
        ]

    def __str__(self):
        return f"{self.author_name} ({self.rating}/5)"


class AuditLog(models.Model):
    actor_username = models.CharField(max_length=150)
    action = models.CharField(max_length=80, db_index=True)
    target_type = models.CharField(max_length=64)
    target_id = models.CharField(max_length=64)
    details = models.CharField(max_length=300, blank=True, default="")
    request_id = models.CharField(max_length=64, blank=True, default="")
    created_at = models.DateTimeField(auto_now_add=True, db_index=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.actor_username}: {self.action} {self.target_type}#{self.target_id}"
