import json
import logging
import time
import uuid

logger = logging.getLogger("ssgi.http")


class CorrelationIdAndSecurityHeadersMiddleware:
    """Attaches request correlation IDs, security headers, and sanitized structured JSON request logs."""

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        incoming_id = request.headers.get("X-Request-ID", "").strip()
        if incoming_id and len(incoming_id) <= 64 and incoming_id.replace("-", "").replace("_", "").isalnum():
            request_id = incoming_id
        else:
            request_id = f"req_{uuid.uuid4().hex[:12]}"

        request.request_id = request_id
        started = time.monotonic()

        response = self.get_response(request)

        duration_ms = round((time.monotonic() - started) * 1000, 2)
        response["X-Request-ID"] = request_id
        response.setdefault("X-Content-Type-Options", "nosniff")
        response.setdefault("X-Frame-Options", "DENY")
        response.setdefault("Referrer-Policy", "strict-origin-when-cross-origin")
        response.setdefault("Permissions-Policy", "geolocation=(), microphone=(), camera=()")
        if request.path.startswith("/admin"):
            response.setdefault(
                "Content-Security-Policy",
                "default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'self';",
            )
        else:
            response.setdefault(
                "Content-Security-Policy",
                "default-src 'self'; frame-ancestors 'none'; base-uri 'self';",
            )

        # Log only safe metadata — never passwords, cookies, tokens, or request bodies
        logger.info(
            json.dumps(
                {
                    "requestId": request_id,
                    "method": request.method,
                    "path": request.path,
                    "status": response.status_code,
                    "durationMs": duration_ms,
                    "userId": request.user.id if getattr(request, "user", None) and request.user.is_authenticated else None,
                }
            )
        )
        return response
