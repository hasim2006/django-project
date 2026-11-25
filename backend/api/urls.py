from django.urls import path
from . import views

urlpatterns = [
    path("", views.api_root, name="api-root"),
    path("healthz", views.healthz, name="api-healthz"),
    path("ready", views.ready, name="api-ready"),
    path("services/", views.services_overview, name="api-services"),
    path("contact/", views.contact_submit, name="api-contact"),
    path("apply/", views.apply_submit, name="api-apply"),
    path("reviews/", views.reviews_collection, name="api-reviews"),
    path("auth/csrf/", views.auth_csrf, name="api-auth-csrf"),
    path("auth/register/", views.auth_register, name="api-auth-register"),
    path("auth/login/", views.auth_login, name="api-auth-login"),
    path("auth/logout/", views.auth_logout, name="api-auth-logout"),
    path("auth/me/", views.auth_me, name="api-auth-me"),
    path("my/applications/", views.my_applications, name="api-my-applications"),
    path("my/applications/<int:application_id>/", views.my_application_detail, name="api-my-application-detail"),
    path("admin/overview/", views.admin_overview, name="api-admin-overview"),
    path("admin/contacts/", views.admin_contacts_list, name="api-admin-contacts"),
    path("admin/contacts/<int:contact_id>/", views.admin_contact_update, name="api-admin-contact-update"),
    path("admin/applications/", views.admin_applications_list, name="api-admin-applications"),
    path("admin/applications/<int:application_id>/", views.admin_application_detail, name="api-admin-application-detail"),
    path("admin/applications/<int:application_id>/resume/", views.admin_application_resume, name="api-admin-application-resume"),
    path("admin/reviews/", views.admin_reviews_list, name="api-admin-reviews"),
    path("admin/reviews/<int:review_id>/", views.admin_review_detail, name="api-admin-review-detail"),
    path("admin/users/", views.admin_users_list, name="api-admin-users"),
    path("admin/users/<int:user_id>/", views.admin_user_update, name="api-admin-user-update"),
]
