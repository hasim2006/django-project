import logging
from rest_framework import status
from rest_framework.exceptions import AuthenticationFailed, NotAuthenticated, PermissionDenied
from rest_framework.response import Response
from rest_framework.views import exception_handler

logger = logging.getLogger("ssgi.errors")


def custom_exception_handler(exc, context):
    """Maps DRF & unexpected exceptions cleanly without leaking internal stack traces."""
    request = context.get("request")
    request_id = getattr(request, "request_id", "")

    response = exception_handler(exc, context)
    if response is not None:
        # Enforce 401 Unauthorized on unauthenticated requests rather than DRF's default 403 for SessionAuth
        if isinstance(exc, (NotAuthenticated, AuthenticationFailed)):
            response.status_code = status.HTTP_401_UNAUTHORIZED
            message = "Authentication credentials were not provided or are invalid."
        elif isinstance(exc, PermissionDenied):
            response.status_code = status.HTTP_403_FORBIDDEN
            message = "You do not have permission to perform this action."
        else:
            detail = response.data.get("detail") if isinstance(response.data, dict) else None
            message = str(detail) if detail else "Request could not be processed."

        response.data = {
            "error": message,
            "requestId": request_id,
        }
        return response

    logger.exception("Unhandled server exception [requestId=%s]", request_id)
    return Response(
        {
            "error": "Something went wrong. Please try again.",
            "requestId": request_id,
        },
        status=status.HTTP_500_INTERNAL_SERVER_ERROR,
    )
