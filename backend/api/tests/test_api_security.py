import pytest
from django.contrib.auth import get_user_model
from django.core.cache import cache
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import Client

from api.cache_utils import REVIEWS_CACHE_KEY
from api.models import AuditLog, ContactMessage, CustomerReview, JobApplication

User = get_user_model()


@pytest.fixture(autouse=True)
def clear_cache_between_tests():
    cache.clear()
    yield
    cache.clear()


@pytest.mark.django_db
def test_health_and_readiness_probes():
    client = Client()
    root_resp = client.get("/")
    assert root_resp.status_code == 200
    assert root_resp.json()["status"] == "running"

    api_root_resp = client.get("/api/")
    assert api_root_resp.status_code == 200
    assert "endpoints" in api_root_resp.json()

    fav_resp = client.get("/favicon.ico")
    assert fav_resp.status_code == 204

    liveness = client.get("/healthz")
    assert liveness.status_code == 200
    assert liveness.json()["status"] == "ok"
    assert liveness.headers.get("X-Request-ID", "").startswith("req_")
    assert liveness.headers.get("X-Content-Type-Options") == "nosniff"
    assert liveness.headers.get("X-Frame-Options") == "DENY"

    readiness = client.get("/ready")
    assert readiness.status_code == 200
    assert readiness.json()["checks"] == {"database": "ok", "cache": "ok"}


@pytest.mark.django_db
def test_csrf_enforced_same_origin_write_flows():
    client = Client(enforce_csrf_checks=True)
    csrf_resp = client.get("/api/auth/csrf/")
    assert csrf_resp.status_code == 200
    csrf_token = csrf_resp.json()["csrfToken"]
    headers = {"HTTP_X_CSRFTOKEN": csrf_token, "HTTP_ORIGIN": "http://localhost:3000"}

    # Contact & review writes succeed with valid CSRF token
    c_resp = client.post(
        "/api/contact/",
        data={
            "name": "CSRF Tester",
            "email": "csrf@example.com",
            "phone": "9113059121",
            "subject": "General",
            "message": "Verifying real browser CSRF flow.",
        },
        content_type="application/json",
        **headers,
    )
    assert c_resp.status_code == 201

    r_resp = client.post(
        "/api/reviews/",
        data={
            "author_name": "CSRF Reviewer",
            "company_role": "Ops Lead",
            "service_used": "SAP Services",
            "rating": 5,
            "comment": "Smooth end-to-end backend persistence verified.",
        },
        content_type="application/json",
        **headers,
    )
    assert r_resp.status_code == 201

    # Authenticated session writes MUST enforce CSRF token via DRF SessionAuthentication
    staff = User.objects.create_user(
        username="csrf_staff",
        email="csrf_staff@ssgianalytics.com",
        password="AdminStrongPassword123!",
        is_staff=True,
    )
    review_id = r_resp.json()["review"]["id"]
    client.post(
        "/api/auth/login/",
        data={"username": "csrf_staff", "password": "AdminStrongPassword123!"},
        content_type="application/json",
        **headers,
    )
    # Refresh CSRF token after login session key rotation
    csrf_after_login = client.get("/api/auth/csrf/").json()["csrfToken"]

    no_csrf = client.patch(
        f"/api/admin/reviews/{review_id}/",
        data={"is_approved": False},
        content_type="application/json",
        HTTP_ORIGIN="http://localhost:3000",
    )
    assert no_csrf.status_code == 403

    with_csrf = client.patch(
        f"/api/admin/reviews/{review_id}/",
        data={"is_approved": False},
        content_type="application/json",
        HTTP_X_CSRFTOKEN=csrf_after_login,
        HTTP_ORIGIN="http://localhost:3000",
    )
    assert with_csrf.status_code == 200


@pytest.mark.django_db
def test_contact_validation_and_persistence():
    client = Client()

    bad = client.post(
        "/api/contact/",
        data={"name": "A", "email": "bad-email", "phone": "123", "message": "hi"},
        content_type="application/json",
    )
    assert bad.status_code == 400

    ok = client.post(
        "/api/contact/",
        data={
            "name": "Hasim Khan",
            "email": "hasim@example.com",
            "phone": "+91 9113059121",
            "subject": "[SAP Services] Modernization inquiry",
            "message": "Looking for SAP UI5 Fiori consulting.",
        },
        content_type="application/json",
    )
    assert ok.status_code == 201
    assert ContactMessage.objects.filter(email="hasim@example.com").count() == 1


@pytest.mark.django_db
def test_resume_upload_magic_bytes_and_traversal_defense(tmp_path, settings):
    settings.PRIVATE_UPLOADS_DIR = tmp_path
    client = Client()

    fake_pdf = SimpleUploadedFile(
        "../../evil.pdf",
        b"<html><script>alert(1)</script></html>",
        content_type="application/pdf",
    )
    bad_resp = client.post(
        "/api/apply/",
        data={
            "job_title": "Data Analyst",
            "job_code": "0001",
            "full_name": "Test Applicant",
            "email": "applicant@example.com",
            "phone": "9113059121",
            "resume": fake_pdf,
        },
    )
    assert bad_resp.status_code == 400
    assert "signature" in bad_resp.json()["error"].lower()

    real_pdf = SimpleUploadedFile(
        "../my_resume.pdf",
        b"%PDF-1.4\n1 0 obj\n<<>>\nendobj\n",
        content_type="application/pdf",
    )
    ok_resp = client.post(
        "/api/apply/",
        data={
            "job_title": "Data Analyst",
            "job_code": "0001",
            "full_name": "Test Applicant",
            "email": "applicant@example.com",
            "phone": "9113059121",
            "experience_years": "3.5",
            "resume": real_pdf,
        },
    )
    assert ok_resp.status_code == 201
    app = JobApplication.objects.get(email="applicant@example.com")
    assert "/" not in app.resume_storage_key
    assert "\\" not in app.resume_storage_key
    assert (tmp_path / app.resume_storage_key).exists()


@pytest.mark.django_db
def test_reviews_cache_aside_hit_and_invalidation():
    client = Client()

    first = client.get("/api/reviews/")
    assert first.status_code == 200
    assert first.headers["X-Cache"] == "MISS"
    assert first.json()["totalCount"] == 0

    second = client.get("/api/reviews/")
    assert second.status_code == 200
    assert second.headers["X-Cache"] == "HIT"

    created = client.post(
        "/api/reviews/",
        data={
            "author_name": "Rohan Verma",
            "company_role": "VP Engineering, FinCore",
            "service_used": "Data Sciences",
            "rating": 5,
            "comment": "Reliable ETL pipelines and fast executive dashboards.",
        },
        content_type="application/json",
    )
    assert created.status_code == 201
    assert cache.get(REVIEWS_CACHE_KEY) is None

    after = client.get("/api/reviews/")
    assert after.status_code == 200
    assert after.headers["X-Cache"] == "MISS"
    assert after.json()["totalCount"] == 1
    assert after.json()["averageRating"] == 5.0


@pytest.mark.django_db
def test_negative_auth_idor_privilege_escalation_and_session_rotation():
    anon = Client()
    # 1. Unauthenticated access must return 401
    assert anon.get("/api/my/applications/").status_code == 401
    assert anon.get("/api/admin/contacts/").status_code == 401

    # 2. Privilege escalation flags in register must be ignored
    reg = anon.post(
        "/api/auth/register/",
        data={
            "username": "alice_user",
            "email": "alice@example.com",
            "password": "StrongPassword123!",
            "is_staff": True,
            "is_superuser": True,
            "role": "admin",
        },
        content_type="application/json",
    )
    assert reg.status_code == 201
    alice = User.objects.get(username="alice_user")
    assert alice.is_staff is False
    assert alice.is_superuser is False

    # 3. Non-staff user calling admin endpoints must receive 403 Forbidden
    assert anon.get("/api/admin/contacts/").status_code == 403
    assert anon.get("/api/admin/applications/").status_code == 403

    # 4. Object-level ownership (BOLA / IDOR) check
    bob = User.objects.create_user(username="bob_user", email="bob@example.com", password="StrongPassword123!")
    bobs_app = JobApplication.objects.create(
        applicant=bob,
        job_title="Salesforce Developer",
        job_code="0002",
        full_name="Bob",
        email="bob@example.com",
        phone="9113059121",
        resume_storage_key="bob_test.pdf",
        resume_original_name="bob.pdf",
        resume_size_bytes=120,
    )
    assert anon.get(f"/api/my/applications/{bobs_app.id}/").status_code == 403

    # 5. Session fixation rotation on login & complete invalidation on logout
    bob_client = Client()
    bob_client.get("/api/auth/csrf/")
    pre_login_session = bob_client.session.session_key
    login_resp = bob_client.post(
        "/api/auth/login/",
        data={"username": "bob_user", "password": "StrongPassword123!"},
        content_type="application/json",
    )
    assert login_resp.status_code == 200
    assert bob_client.session.session_key != pre_login_session
    assert bob_client.get(f"/api/my/applications/{bobs_app.id}/").status_code == 200

    logout_resp = bob_client.post("/api/auth/logout/")
    assert logout_resp.status_code == 200
    assert bob_client.get(f"/api/my/applications/{bobs_app.id}/").status_code == 401

    # 6. Staff user CAN moderate reviews and update contact status
    staff = User.objects.create_user(
        username="staff_admin",
        email="admin@ssgianalytics.com",
        password="AdminStrongPassword123!",
        is_staff=True,
    )
    review = CustomerReview.objects.create(
        author_name="Test Reviewer",
        rating=4,
        comment="Great SAP implementation and support.",
    )
    admin_client = Client()
    admin_client.force_login(staff)
    mod_resp = admin_client.patch(
        f"/api/admin/reviews/{review.id}/",
        data={"is_approved": False},
        content_type="application/json",
    )
    assert mod_resp.status_code == 200
    assert mod_resp.json()["review"]["isApproved"] is False


@pytest.mark.django_db
def test_rate_limiting_enforced_when_enabled(settings):
    settings.RATE_LIMIT_ENABLED = True
    client = Client()
    # Review limit is 10 per 60s
    for i in range(10):
        resp = client.post(
            "/api/reviews/",
            data={
                "author_name": f"User {i}",
                "rating": 5,
                "comment": "Consistent delivery and dependable architecture.",
            },
            content_type="application/json",
        )
        assert resp.status_code == 201

    blocked = client.post(
        "/api/reviews/",
        data={
            "author_name": "User 11",
            "rating": 5,
            "comment": "Should be rate limited on 11th request.",
        },
        content_type="application/json",
    )
    assert blocked.status_code == 429


@pytest.mark.django_db
def test_backend_control_operations_rbac_and_audit(tmp_path, settings):
    settings.PRIVATE_UPLOADS_DIR = tmp_path
    anon = Client()
    assert anon.get("/api/admin/overview/").status_code == 401
    assert anon.get("/api/admin/users/").status_code == 401

    regular = User.objects.create_user(
        username="plain_user",
        email="plain@example.com",
        password="StrongPassword123!",
        is_staff=False,
    )
    staff = User.objects.create_user(
        username="staff_only",
        email="staff_only@ssgianalytics.com",
        password="AdminStrongPassword123!",
        is_staff=True,
        is_superuser=False,
    )
    superuser = User.objects.create_superuser(
        username="root_owner",
        email="owner@ssgianalytics.com",
        password="OwnerStrongPassword123!",
    )

    staff_client = Client()
    staff_client.force_login(staff)

    # Regular staff can inspect overview & users list, but cannot escalate user roles (superuser-only)
    overview_resp = staff_client.get("/api/admin/overview/")
    assert overview_resp.status_code == 200
    assert overview_resp.json()["metrics"]["users"]["total"] == 3

    forbidden_escalate = staff_client.patch(
        f"/api/admin/users/{regular.id}/",
        data={"is_staff": True},
        content_type="application/json",
    )
    assert forbidden_escalate.status_code == 403

    super_client = Client()
    super_client.force_login(superuser)

    # Self-demotion prevented
    self_demote = super_client.patch(
        f"/api/admin/users/{superuser.id}/",
        data={"is_staff": False},
        content_type="application/json",
    )
    assert self_demote.status_code == 400

    # Promote plain_user cleanly and verify audit record
    promote = super_client.patch(
        f"/api/admin/users/{regular.id}/",
        data={"is_staff": True},
        content_type="application/json",
    )
    assert promote.status_code == 200
    assert promote.json()["user"]["isStaff"] is True
    assert AuditLog.objects.filter(action="update_user_access", target_id=str(regular.id)).exists()

    # Delete contact and application cleanly
    c = ContactMessage.objects.create(
        name="Spam Test", email="spam@example.com", phone="9113059121", message="Cleanup test."
    )
    assert super_client.delete(f"/api/admin/contacts/{c.id}/").status_code == 204
    assert not ContactMessage.objects.filter(pk=c.id).exists()

    resume_file = tmp_path / "to_delete.pdf"
    resume_file.write_bytes(b"%PDF-1.4\ntest\n")
    app = JobApplication.objects.create(
        job_title="Cloud Engineer",
        job_code="0005",
        full_name="Candidate",
        email="cand@example.com",
        phone="9113059121",
        resume_storage_key="to_delete.pdf",
        resume_original_name='evil"\r\nresume.pdf',
        resume_size_bytes=14,
    )
    assert anon.get(f"/api/admin/applications/{app.id}/resume/").status_code == 401
    dl_resp = super_client.get(f"/api/admin/applications/{app.id}/resume/")
    assert dl_resp.status_code == 200
    disp = dl_resp.headers.get("Content-Disposition", "")
    assert "\r" not in disp and "\n" not in disp
    dl_resp.close()

    assert super_client.delete(f"/api/admin/applications/{app.id}/").status_code == 204
    assert not resume_file.exists()
