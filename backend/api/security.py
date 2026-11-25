import os
import time
import uuid
from functools import wraps
from pathlib import Path

from django.conf import settings
from django.core.cache import cache
from rest_framework import status
from rest_framework.response import Response

PDF_MAGIC_BYTES = b"%PDF"


def get_client_ip(request) -> str:
    forwarded_for = request.META.get("HTTP_X_FORWARDED_FOR")
    if forwarded_for:
        # Take left-most client IP when behind a configured reverse proxy
        return forwarded_for.split(",")[0].strip()
    return request.META.get("REMOTE_ADDR", "unknown")


def rate_limit(scope: str, max_requests: int = 20, window_seconds: int = 60):
    """Fixed-window rate limiter backed by Django cache (Redis in prod, LocMemCache locally)."""

    def decorator(view_func):
        @wraps(view_func)
        def wrapped(request, *args, **kwargs):
            if not getattr(settings, "RATE_LIMIT_ENABLED", True):
                return view_func(request, *args, **kwargs)

            client_ip = get_client_ip(request)
            bucket = int(time.time() // window_seconds)
            cache_key = f"rl:{scope}:{client_ip}:{bucket}"

            added = cache.add(cache_key, 1, timeout=window_seconds)
            if added:
                current_count = 1
            else:
                try:
                    current_count = cache.incr(cache_key)
                except ValueError:
                    cache.set(cache_key, 1, timeout=window_seconds)
                    current_count = 1

            if current_count > max_requests:
                return Response(
                    {
                        "error": "Too many requests. Please wait a moment and try again.",
                        "requestId": getattr(request, "request_id", ""),
                    },
                    status=status.HTTP_429_TOO_MANY_REQUESTS,
                    headers={"Retry-After": str(window_seconds)},
                )

            response = view_func(request, *args, **kwargs)
            remaining = max(0, max_requests - current_count)
            response["X-RateLimit-Limit"] = str(max_requests)
            response["X-RateLimit-Remaining"] = str(remaining)
            return response

        return wrapped

    return decorator


def save_validated_pdf(uploaded_file) -> tuple[str, str, int]:
    """
    Validates PDF extension, file size (<= 5 MB), and magic bytes (%PDF),
    then stores the file outside the web root under a randomized UUID filename.
    """
    if uploaded_file is None:
        raise ValueError("Resume PDF file is required.")

    max_bytes = getattr(settings, "MAX_RESUME_UPLOAD_BYTES", 5 * 1024 * 1024)
    if uploaded_file.size <= 0:
        raise ValueError("Uploaded resume file is empty.")
    if uploaded_file.size > max_bytes:
        raise ValueError("Resume file size must not exceed 5 MB.")

    original_name = os.path.basename(uploaded_file.name or "resume.pdf")
    if not original_name.lower().endswith(".pdf"):
        raise ValueError("Only .pdf resume files are accepted.")

    header_bytes = uploaded_file.read(8)
    uploaded_file.seek(0)
    if not header_bytes.startswith(PDF_MAGIC_BYTES):
        raise ValueError("Invalid PDF file signature. Please upload a real PDF document.")

    uploads_dir = Path(settings.PRIVATE_UPLOADS_DIR).resolve()
    uploads_dir.mkdir(parents=True, exist_ok=True)

    storage_key = f"{uuid.uuid4().hex}.pdf"
    target_path = (uploads_dir / storage_key).resolve()
    if not target_path.is_relative_to(uploads_dir):
        raise ValueError("Invalid storage path.")

    with open(target_path, "wb") as dest:
        for chunk in uploaded_file.chunks():
            dest.write(chunk)

    return storage_key, original_name[:255], int(uploaded_file.size)


def resolve_private_resume_path(storage_key: str) -> Path:
    """Safely resolves a stored UUID resume filename inside PRIVATE_UPLOADS_DIR."""
    clean_key = os.path.basename(storage_key or "")
    if not clean_key or clean_key != storage_key or not clean_key.endswith(".pdf"):
        raise ValueError("Invalid resume reference.")

    uploads_dir = Path(settings.PRIVATE_UPLOADS_DIR).resolve()
    candidate = (uploads_dir / clean_key).resolve()
    if not candidate.is_relative_to(uploads_dir):
        raise ValueError("Path traversal rejected.")
    return candidate
