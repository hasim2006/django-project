from django.contrib import admin
from .cache_utils import invalidate_reviews_cache
from .models import AuditLog, ContactMessage, CustomerReview, JobApplication

admin.site.site_header = "SSGI Analytics Backend Control"
admin.site.site_title = "SSGI Analytics Admin"
admin.site.index_title = "Operations, Submissions & Security Audit"


@admin.action(description="Mark selected inquiries as In Review")
def mark_in_review(modeladmin, request, queryset):
    queryset.update(status=ContactMessage.STATUS_IN_REVIEW)


@admin.action(description="Mark selected inquiries as Resolved")
def mark_resolved(modeladmin, request, queryset):
    queryset.update(status=ContactMessage.STATUS_RESOLVED)


@admin.action(description="Approve selected reviews and refresh cache")
def approve_reviews(modeladmin, request, queryset):
    queryset.update(is_approved=True)
    invalidate_reviews_cache()


@admin.action(description="Hide selected reviews and refresh cache")
def hide_reviews(modeladmin, request, queryset):
    queryset.update(is_approved=False)
    invalidate_reviews_cache()


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "phone", "subject", "status", "created_at")
    list_filter = ("status", "created_at")
    search_fields = ("name", "email", "subject")
    actions = (mark_in_review, mark_resolved)


@admin.register(JobApplication)
class JobApplicationAdmin(admin.ModelAdmin):
    list_display = ("full_name", "job_title", "job_code", "email", "experience_years", "created_at")
    list_filter = ("job_code", "created_at")
    search_fields = ("full_name", "email", "job_title")
    readonly_fields = ("resume_storage_key", "resume_original_name", "resume_size_bytes", "request_id", "created_at")


@admin.register(CustomerReview)
class CustomerReviewAdmin(admin.ModelAdmin):
    list_display = ("author_name", "company_role", "service_used", "rating", "is_approved", "created_at")
    list_filter = ("is_approved", "rating", "created_at")
    search_fields = ("author_name", "company_role", "comment")
    actions = (approve_reviews, hide_reviews)


@admin.register(AuditLog)
class AuditLogAdmin(admin.ModelAdmin):
    list_display = ("actor_username", "action", "target_type", "target_id", "request_id", "created_at")
    list_filter = ("action", "created_at")
    search_fields = ("actor_username", "action", "target_type", "request_id")
    readonly_fields = ("actor_username", "action", "target_type", "target_id", "details", "request_id", "created_at")

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False

    def has_delete_permission(self, request, obj=None):
        return False
