import hashlib
import json
import os
import re
from django.conf import settings
from django.contrib.auth import authenticate, get_user_model, login, logout
from django.core.cache import cache
from django.db import connection
from django.db.models import Avg, Count, Q
from django.http import FileResponse, HttpResponse
from django.middleware.csrf import get_token
from django.views.decorators.csrf import ensure_csrf_cookie
from pydantic import ValidationError
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAdminUser, IsAuthenticated
from rest_framework.response import Response

from .cache_utils import (
    REVIEWS_CACHE_KEY,
    SERVICES_CACHE_KEY,
    get_or_set_cache_aside,
    invalidate_reviews_cache,
)
from .models import AuditLog, ContactMessage, CustomerReview, JobApplication
from .schemas import (
    ApplicationFormSchema,
    ContactCreateSchema,
    ContactStatusSchema,
    LoginSchema,
    RegisterSchema,
    ReviewCreateSchema,
    ReviewModerationSchema,
    UserAccessUpdateSchema,
)
from .security import rate_limit, resolve_private_resume_path, save_validated_pdf

User = get_user_model()

SERVICES_SUMMARY = [
    {"slug": "sap-services", "title": "SAP Services", "category": "Enterprise ERP"},
    {"slug": "salesforce", "title": "Salesforce", "category": "CRM Platforms"},
    {"slug": "data-sciences", "title": "Data Sciences", "category": "Analytics & BI"},
    {"slug": "iot", "title": "Internet of Things (IoT)", "category": "Connected Telemetry"},
    {"slug": "cloud-computing", "title": "Cloud Computing", "category": "Cloud & DevOps"},
    {"slug": "artificial-intelligence", "title": "Artificial Intelligence", "category": "AI & RPA"},
    {"slug": "machine-learning", "title": "Machine Learning", "category": "Predictive ML & MLOps"},
]


def _validation_error_response(exc: ValidationError, request) -> Response:
    first_err = exc.errors()[0] if exc.errors() else {"msg": "Invalid input."}
    field = ".".join(str(loc) for loc in first_err.get("loc", []))
    msg = first_err.get("msg", "Invalid input.")
    return Response(
        {
            "error": f"{field}: {msg}" if field else msg,
            "requestId": getattr(request, "request_id", ""),
        },
        status=status.HTTP_400_BAD_REQUEST,
    )


def _serialize_review(review: CustomerReview) -> dict:
    return {
        "id": review.id,
        "authorName": review.author_name,
        "companyRole": review.company_role,
        "serviceUsed": review.service_used,
        "rating": review.rating,
        "comment": review.comment,
        "isApproved": review.is_approved,
        "createdAt": review.created_at.isoformat(),
    }


def _serialize_contact(msg: ContactMessage) -> dict:
    return {
        "id": msg.id,
        "name": msg.name,
        "email": msg.email,
        "phone": msg.phone,
        "subject": msg.subject,
        "message": msg.message,
        "status": msg.status,
        "createdAt": msg.created_at.isoformat(),
    }


def _serialize_application(app: JobApplication) -> dict:
    return {
        "id": app.id,
        "jobTitle": app.job_title,
        "jobCode": app.job_code,
        "fullName": app.full_name,
        "email": app.email,
        "phone": app.phone,
        "experienceYears": float(app.experience_years) if app.experience_years is not None else None,
        "currentLocation": app.current_location,
        "message": app.message,
        "resumeName": app.resume_original_name,
        "resumeSizeBytes": app.resume_size_bytes,
        "createdAt": app.created_at.isoformat(),
    }


def _serialize_user(user) -> dict:
    return {
        "id": user.id,
        "username": user.username,
        "email": user.email,
        "firstName": user.first_name,
        "lastName": user.last_name,
        "isStaff": bool(user.is_staff),
        "isSuperuser": bool(user.is_superuser),
        "isActive": bool(user.is_active),
        "dateJoined": user.date_joined.isoformat() if user.date_joined else "",
        "lastLogin": user.last_login.isoformat() if user.last_login else None,
    }


def _serialize_audit(entry: AuditLog) -> dict:
    return {
        "id": entry.id,
        "actorUsername": entry.actor_username,
        "action": entry.action,
        "targetType": entry.target_type,
        "targetId": entry.target_id,
        "details": entry.details,
        "requestId": entry.request_id,
        "createdAt": entry.created_at.isoformat(),
    }


def _record_audit(request, action: str, target_type: str, target_id, details: str = ""):
    AuditLog.objects.create(
        actor_username=request.user.username if request.user.is_authenticated else "anonymous",
        action=action,
        target_type=target_type,
        target_id=str(target_id),
        details=details[:300],
        request_id=getattr(request, "request_id", ""),
    )


@api_view(["GET"])
@permission_classes([AllowAny])
def api_root(request):
    """Root status and endpoint discovery so / and /api/ never return 404."""
    return Response(
        {
            "service": "SSGI Analytics Backend API",
            "status": "running",
            "endpoints": {
                "health": "/healthz",
                "readiness": "/ready",
                "services": "/api/services/",
                "contact": "/api/contact/",
                "apply": "/api/apply/",
                "reviews": "/api/reviews/",
                "auth": {
                    "csrf": "/api/auth/csrf/",
                    "register": "/api/auth/register/",
                    "login": "/api/auth/login/",
                    "logout": "/api/auth/logout/",
                    "me": "/api/auth/me/",
                },
            },
            "requestId": getattr(request, "request_id", ""),
        },
        status=status.HTTP_200_OK,
    )


def favicon_empty(request):
    return HttpResponse(status=204)


@api_view(["GET"])
@permission_classes([AllowAny])
def healthz(request):
    """Liveness probe."""
    return Response(
        {
            "status": "ok",
            "service": "ssgi-analytics-backend",
            "requestId": getattr(request, "request_id", ""),
        },
        status=status.HTTP_200_OK,
    )


@api_view(["GET"])
@permission_classes([AllowAny])
def ready(request):
    """Readiness probe verifying database connectivity and cache round-trip."""
    checks = {"database": "down", "cache": "down"}
    healthy = True

    try:
        with connection.cursor() as cursor:
            cursor.execute("SELECT 1")
            cursor.fetchone()
        checks["database"] = "ok"
    except Exception:
        healthy = False

    try:
        probe_key = f"ssgi:ready:{getattr(request, 'request_id', 'probe')}"
        cache.set(probe_key, "1", timeout=5)
        if cache.get(probe_key) == "1":
            checks["cache"] = "ok"
            cache.delete(probe_key)
        else:
            healthy = False
    except Exception:
        healthy = False

    return Response(
        {
            "status": "ready" if healthy else "degraded",
            "checks": checks,
            "requestId": getattr(request, "request_id", ""),
        },
        status=status.HTTP_200_OK if healthy else status.HTTP_503_SERVICE_UNAVAILABLE,
    )


@api_view(["GET"])
@permission_classes([AllowAny])
def services_overview(request):
    """Cached public catalog summary with CDN cache headers and ETag."""
    payload, cache_hit = get_or_set_cache_aside(
        SERVICES_CACHE_KEY,
        ttl_seconds=300,
        loader=lambda: {"services": SERVICES_SUMMARY, "count": len(SERVICES_SUMMARY)},
    )
    etag = f'"{hashlib.sha256(json.dumps(payload, sort_keys=True).encode()).hexdigest()[:16]}"'
    if request.headers.get("If-None-Match") == etag:
        return Response(status=status.HTTP_304_NOT_MODIFIED)

    response = Response(payload, status=status.HTTP_200_OK)
    response["Cache-Control"] = "public, max-age=60, stale-while-revalidate=300"
    response["ETag"] = etag
    response["X-Cache"] = "HIT" if cache_hit else "MISS"
    return response


@api_view(["POST"])
@permission_classes([AllowAny])
@rate_limit("contact", max_requests=15, window_seconds=60)
def contact_submit(request):
    try:
        validated = ContactCreateSchema(**request.data)
    except ValidationError as exc:
        return _validation_error_response(exc, request)

    entry = ContactMessage.objects.create(
        name=validated.name,
        email=str(validated.email),
        phone=validated.phone,
        subject=validated.subject,
        message=validated.message,
        request_id=getattr(request, "request_id", ""),
    )
    return Response(
        {
            "id": entry.id,
            "message": "Contact inquiry received.",
            "requestId": getattr(request, "request_id", ""),
        },
        status=status.HTTP_201_CREATED,
    )


@api_view(["POST"])
@permission_classes([AllowAny])
@rate_limit("apply", max_requests=10, window_seconds=60)
def apply_submit(request):
    raw_fields = {
        "job_title": request.data.get("job_title", ""),
        "job_code": request.data.get("job_code", ""),
        "full_name": request.data.get("full_name", ""),
        "email": request.data.get("email", ""),
        "phone": request.data.get("phone", ""),
        "experience_years": request.data.get("experience_years"),
        "current_location": request.data.get("current_location", ""),
        "message": request.data.get("message", ""),
    }
    try:
        validated = ApplicationFormSchema(**raw_fields)
    except ValidationError as exc:
        return _validation_error_response(exc, request)

    uploaded_resume = request.FILES.get("resume")
    try:
        storage_key, original_name, size_bytes = save_validated_pdf(uploaded_resume)
    except ValueError as exc:
        return Response(
            {"error": str(exc), "requestId": getattr(request, "request_id", "")},
            status=status.HTTP_400_BAD_REQUEST,
        )

    application = JobApplication.objects.create(
        applicant=request.user if request.user.is_authenticated else None,
        job_title=validated.job_title,
        job_code=validated.job_code,
        full_name=validated.full_name,
        email=str(validated.email),
        phone=validated.phone,
        experience_years=validated.experience_years,
        current_location=validated.current_location,
        message=validated.message,
        resume_storage_key=storage_key,
        resume_original_name=original_name,
        resume_size_bytes=size_bytes,
        request_id=getattr(request, "request_id", ""),
    )
    return Response(
        {
            "id": application.id,
            "message": "Application submitted successfully.",
            "requestId": getattr(request, "request_id", ""),
        },
        status=status.HTTP_201_CREATED,
    )


@api_view(["GET", "POST"])
@permission_classes([AllowAny])
def reviews_collection(request):
    if request.method == "GET":
        def load_approved():
            qs = CustomerReview.objects.filter(is_approved=True)
            stats = qs.aggregate(avg_rating=Avg("rating"), total_count=Count("id"))
            items = [_serialize_review(r) for r in qs[:30]]
            avg = round(float(stats["avg_rating"]), 1) if stats["avg_rating"] is not None else None
            return {
                "reviews": items,
                "averageRating": avg,
                "totalCount": stats["total_count"],
            }

        payload, cache_hit = get_or_set_cache_aside(
            REVIEWS_CACHE_KEY,
            ttl_seconds=300,
            loader=load_approved,
        )
        response = Response(payload, status=status.HTTP_200_OK)
        response["Cache-Control"] = "public, max-age=30, stale-while-revalidate=120"
        response["X-Cache"] = "HIT" if cache_hit else "MISS"
        return response

    return _create_review(request)


@rate_limit("reviews", max_requests=10, window_seconds=60)
def _create_review(request):
    try:
        validated = ReviewCreateSchema(**request.data)
    except ValidationError as exc:
        return _validation_error_response(exc, request)

    review = CustomerReview.objects.create(
        author_name=validated.author_name,
        company_role=validated.company_role,
        service_used=validated.service_used,
        rating=validated.rating,
        comment=validated.comment,
        is_approved=True,
        request_id=getattr(request, "request_id", ""),
    )
    invalidate_reviews_cache()
    return Response(
        {
            "review": _serialize_review(review),
            "message": "Thank you for sharing your feedback.",
            "requestId": getattr(request, "request_id", ""),
        },
        status=status.HTTP_201_CREATED,
    )


@api_view(["GET"])
@permission_classes([AllowAny])
@ensure_csrf_cookie
def auth_csrf(request):
    return Response({"csrfToken": get_token(request)}, status=status.HTTP_200_OK)


@api_view(["POST"])
@permission_classes([AllowAny])
@rate_limit("auth_register", max_requests=8, window_seconds=60)
def auth_register(request):
    try:
        validated = RegisterSchema(**request.data)
    except ValidationError as exc:
        return _validation_error_response(exc, request)

    if User.objects.filter(username__iexact=validated.username).exists():
        return Response(
            {"error": "Username is already taken.", "requestId": getattr(request, "request_id", "")},
            status=status.HTTP_400_BAD_REQUEST,
        )
    if User.objects.filter(email__iexact=str(validated.email)).exists():
        return Response(
            {"error": "An account with this email already exists.", "requestId": getattr(request, "request_id", "")},
            status=status.HTTP_400_BAD_REQUEST,
        )

    # Strictly create standard non-privileged user; ignore any client-supplied role/is_staff flags
    user = User.objects.create_user(
        username=validated.username,
        email=str(validated.email),
        password=validated.password,
        first_name=validated.first_name,
        last_name=validated.last_name,
        is_staff=False,
        is_superuser=False,
    )
    login(request, user)
    request.session.cycle_key()
    return Response({"user": _serialize_user(user)}, status=status.HTTP_201_CREATED)


@api_view(["POST"])
@permission_classes([AllowAny])
@rate_limit("auth_login", max_requests=10, window_seconds=60)
def auth_login(request):
    try:
        validated = LoginSchema(**request.data)
    except ValidationError as exc:
        return _validation_error_response(exc, request)

    user = authenticate(request, username=validated.username, password=validated.password)
    if user is None:
        return Response(
            {"error": "Invalid username or password.", "requestId": getattr(request, "request_id", "")},
            status=status.HTTP_401_UNAUTHORIZED,
        )

    login(request, user)
    request.session.cycle_key()  # Session fixation defense
    return Response({"user": _serialize_user(user)}, status=status.HTTP_200_OK)


@api_view(["POST"])
@permission_classes([AllowAny])
def auth_logout(request):
    logout(request)
    response = Response({"message": "Signed out."}, status=status.HTTP_200_OK)
    response.delete_cookie(
        settings.SESSION_COOKIE_NAME,
        path="/",
        samesite=settings.SESSION_COOKIE_SAMESITE,
    )
    return response


@api_view(["GET"])
@permission_classes([AllowAny])
def auth_me(request):
    if not request.user.is_authenticated:
        return Response({"user": None}, status=status.HTTP_200_OK)
    return Response({"user": _serialize_user(request.user)}, status=status.HTTP_200_OK)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def my_applications(request):
    qs = JobApplication.objects.filter(
        Q(applicant=request.user) | Q(email__iexact=request.user.email)
    )
    return Response(
        {"applications": [_serialize_application(a) for a in qs]},
        status=status.HTTP_200_OK,
    )


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def my_application_detail(request, application_id: int):
    try:
        application = JobApplication.objects.get(pk=application_id)
    except JobApplication.DoesNotExist:
        return Response(
            {"error": "Application not found.", "requestId": getattr(request, "request_id", "")},
            status=status.HTTP_404_NOT_FOUND,
        )

    is_owner = (
        application.applicant_id == request.user.id
        or (request.user.email and application.email.lower() == request.user.email.lower())
    )
    if not is_owner and not request.user.is_staff:
        return Response(
            {"error": "You do not have permission to access this application.", "requestId": getattr(request, "request_id", "")},
            status=status.HTTP_403_FORBIDDEN,
        )

    return Response({"application": _serialize_application(application)}, status=status.HTTP_200_OK)


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_overview(request):
    """Unified Backend Control metrics, storage diagnostics, and recent security audit events."""
    db_engine = connection.vendor
    db_name = str(settings.DATABASES["default"].get("NAME", ""))
    ephemeral_warning = db_engine == "sqlite" and (
        "/tmp/" in db_name or str(db_name).startswith("/tmp")
    )

    cache_status = "ok"
    try:
        probe_key = f"ssgi:admin_probe:{getattr(request, 'request_id', 'probe')}"
        cache.set(probe_key, "1", timeout=5)
        if cache.get(probe_key) != "1":
            cache_status = "degraded"
        else:
            cache.delete(probe_key)
    except Exception:
        cache_status = "down"

    contact_total = ContactMessage.objects.count()
    contact_new = ContactMessage.objects.filter(status=ContactMessage.STATUS_NEW).count()
    contact_review = ContactMessage.objects.filter(status=ContactMessage.STATUS_IN_REVIEW).count()
    contact_resolved = ContactMessage.objects.filter(status=ContactMessage.STATUS_RESOLVED).count()

    review_total = CustomerReview.objects.count()
    review_approved = CustomerReview.objects.filter(is_approved=True).count()

    user_total = User.objects.count()
    staff_total = User.objects.filter(is_staff=True).count()

    audit_entries = AuditLog.objects.all()[:30]

    return Response(
        {
            "metrics": {
                "contacts": {
                    "total": contact_total,
                    "new": contact_new,
                    "inReview": contact_review,
                    "resolved": contact_resolved,
                },
                "applications": {"total": JobApplication.objects.count()},
                "reviews": {
                    "total": review_total,
                    "approved": review_approved,
                    "hidden": max(0, review_total - review_approved),
                },
                "users": {"total": user_total, "staff": staff_total},
            },
            "system": {
                "databaseEngine": db_engine,
                "ephemeralStorageWarning": ephemeral_warning,
                "cacheStatus": cache_status,
                "debugMode": bool(settings.DEBUG),
                "rateLimitEnabled": bool(settings.RATE_LIMIT_ENABLED),
                "adminUrl": "/admin/",
                "apiRootUrl": "/api/",
                "healthUrl": "/healthz",
                "readyUrl": "/ready",
            },
            "auditLogs": [_serialize_audit(entry) for entry in audit_entries],
        },
        status=status.HTTP_200_OK,
    )


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_contacts_list(request):
    contacts = ContactMessage.objects.all()[:100]
    return Response({"contacts": [_serialize_contact(c) for c in contacts]}, status=status.HTTP_200_OK)


@api_view(["PATCH", "DELETE"])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_contact_update(request, contact_id: int):
    try:
        contact = ContactMessage.objects.get(pk=contact_id)
    except ContactMessage.DoesNotExist:
        return Response({"error": "Contact message not found."}, status=status.HTTP_404_NOT_FOUND)

    if request.method == "DELETE":
        contact.delete()
        _record_audit(request, "delete_contact", "ContactMessage", contact_id)
        return Response(status=status.HTTP_204_NO_CONTENT)

    try:
        validated = ContactStatusSchema(**request.data)
    except ValidationError as exc:
        return _validation_error_response(exc, request)

    contact.status = validated.status
    contact.save(update_fields=["status"])
    _record_audit(request, "update_contact_status", "ContactMessage", contact.id, validated.status)
    return Response({"contact": _serialize_contact(contact)}, status=status.HTTP_200_OK)


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_applications_list(request):
    apps = JobApplication.objects.all()[:100]
    return Response({"applications": [_serialize_application(a) for a in apps]}, status=status.HTTP_200_OK)


@api_view(["DELETE"])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_application_detail(request, application_id: int):
    try:
        application = JobApplication.objects.get(pk=application_id)
    except JobApplication.DoesNotExist:
        return Response({"error": "Application not found."}, status=status.HTTP_404_NOT_FOUND)

    try:
        file_path = resolve_private_resume_path(application.resume_storage_key)
        if file_path.exists():
            file_path.unlink()
    except (ValueError, OSError):
        pass

    application.delete()
    _record_audit(request, "delete_application", "JobApplication", application_id)
    return Response(status=status.HTTP_204_NO_CONTENT)


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_application_resume(request, application_id: int):
    try:
        application = JobApplication.objects.get(pk=application_id)
    except JobApplication.DoesNotExist:
        return Response({"error": "Application not found."}, status=status.HTTP_404_NOT_FOUND)

    try:
        file_path = resolve_private_resume_path(application.resume_storage_key)
    except ValueError:
        return Response({"error": "Invalid resume path."}, status=status.HTTP_400_BAD_REQUEST)

    if not file_path.exists():
        return Response({"error": "Resume file not found."}, status=status.HTTP_404_NOT_FOUND)

    safe_filename = (
        re.sub(
            r"[^a-zA-Z0-9._ -]",
            "_",
            os.path.basename(application.resume_original_name or "resume.pdf"),
        ).strip()
        or "resume.pdf"
    )
    _record_audit(request, "download_resume", "JobApplication", application.id)
    response = FileResponse(
        open(file_path, "rb"),
        as_attachment=True,
        filename=safe_filename,
        content_type="application/pdf",
    )
    response["X-Content-Type-Options"] = "nosniff"
    return response


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_reviews_list(request):
    reviews = CustomerReview.objects.all()[:100]
    return Response({"reviews": [_serialize_review(r) for r in reviews]}, status=status.HTTP_200_OK)


@api_view(["PATCH", "DELETE"])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_review_detail(request, review_id: int):
    try:
        review = CustomerReview.objects.get(pk=review_id)
    except CustomerReview.DoesNotExist:
        return Response({"error": "Review not found."}, status=status.HTTP_404_NOT_FOUND)

    if request.method == "DELETE":
        review.delete()
        invalidate_reviews_cache()
        _record_audit(request, "delete_review", "CustomerReview", review_id)
        return Response(status=status.HTTP_204_NO_CONTENT)

    try:
        validated = ReviewModerationSchema(**request.data)
    except ValidationError as exc:
        return _validation_error_response(exc, request)

    review.is_approved = validated.is_approved
    review.save(update_fields=["is_approved"])
    invalidate_reviews_cache()
    _record_audit(request, "moderate_review", "CustomerReview", review.id, f"approved={validated.is_approved}")
    return Response({"review": _serialize_review(review)}, status=status.HTTP_200_OK)


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_users_list(request):
    users = User.objects.order_by("-date_joined")[:100]
    return Response({"users": [_serialize_user(u) for u in users]}, status=status.HTTP_200_OK)


@api_view(["PATCH"])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_user_update(request, user_id: int):
    if not request.user.is_superuser:
        return Response(
            {"error": "Only superuser administrators can change user roles or account status."},
            status=status.HTTP_403_FORBIDDEN,
        )

    try:
        validated = UserAccessUpdateSchema(**request.data)
    except ValidationError as exc:
        return _validation_error_response(exc, request)

    try:
        target_user = User.objects.get(pk=user_id)
    except User.DoesNotExist:
        return Response({"error": "User not found."}, status=status.HTTP_404_NOT_FOUND)

    if target_user.id == request.user.id:
        if validated.is_staff is False or validated.is_active is False:
            return Response(
                {"error": "You cannot revoke your own staff privileges or deactivate your own account."},
                status=status.HTTP_400_BAD_REQUEST,
            )

    if target_user.is_superuser and validated.is_active is False:
        return Response(
            {"error": "Deactivating another superuser must be done directly in Django Admin."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    updated_fields = []
    details_parts = []
    if validated.is_staff is not None:
        target_user.is_staff = validated.is_staff
        updated_fields.append("is_staff")
        details_parts.append(f"is_staff={validated.is_staff}")
    if validated.is_active is not None:
        target_user.is_active = validated.is_active
        updated_fields.append("is_active")
        details_parts.append(f"is_active={validated.is_active}")

    target_user.save(update_fields=updated_fields)
    _record_audit(request, "update_user_access", "User", target_user.id, ", ".join(details_parts))
    return Response({"user": _serialize_user(target_user)}, status=status.HTTP_200_OK)
