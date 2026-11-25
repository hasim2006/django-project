# SSGI Analytics — Full-Stack Web Platform

Enterprise web platform for **SSGI Analytics** featuring a mobile-responsive React SPA frontend and a security-hardened Django REST Framework backend.

---

## Project Structure (Domain-Separated)

```text
Django_Project/
├── backend/                          # Django REST API & Auth domain
│   ├── api/                          # Models, Pydantic schemas, RBAC views, cache utils, tests, management commands
│   ├── ssgi_backend/                 # Settings, middleware (correlation ID + security headers), URLs, WSGI
│   ├── Dockerfile                    # Non-root Gunicorn backend container
│   ├── .env.example                  # Template environment variables (no real secrets)
│   └── pytest.ini / requirements*.txt
│
├── Django_Projects-master/           # React Frontend SPA domain
│   ├── public/                       # HTML shell, manifest, robots, icons
│   └── src/
│       ├── components/               # Shared UI components (Navbar, Footer, ChatWidget, ReviewsSection, ServiceTemplate)
│       ├── config/                   # API client config & site contact metadata
│       ├── data/                     # Domain catalogs (services, careers, chatbot knowledge)
│       ├── images/                   # Brand photography & animated hero video reels (`slides/`)
│       ├── pages/                    # Route pages + domain-specific folders under `pages/services/`
│       ├── styles/                   # CSS theme tokens
│       └── utils/                    # Media fallback utilities
│
├── .github/workflows/ci-cd.yml       # Automated frontend, backend, and container CI pipeline
├── docker-compose.yml                # Multi-container orchestration (PostgreSQL, Redis, Django, Nginx/React)
└── vercel.json / vercel_entry.py     # Vercel full-stack deployment configuration
```

---

## Key Security & Architecture Controls

- **Server-Side RBAC & BOLA/IDOR Defense:** Strict session + CSRF enforcement (`SameSite=Lax`, `HttpOnly` session cookies, session key rotation on login/registration), staff vs superuser privilege checks, and ownership enforcement on user applications.
- **Input Validation & Safe File Uploads:** Pydantic v2 schema validation across API endpoints, PDF resume magic-byte verification (`%PDF`), 5 MB size caps, and randomized UUID storage keys outside the web root.
- **Caching & Resiliency:** Cache-Aside pattern with stampede mutex lock (`LocMemCache` locally, Redis in production via `REDIS_URL`), rate limiting on write/auth routes, structured JSON logging with `X-Request-ID` correlation headers, plus `/healthz` and `/ready` probes.

---

## Local Development Setup

> Never commit real `.env` files, databases (`db.sqlite3`), or admin credentials. Copy `.env.example` locally before starting services.

### 1. Backend (Django)

```bash
cd backend
cp .env.example .env
python -m venv .venv
# Windows: .venv\Scripts\activate  |  macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt -r requirements-dev.txt
python manage.py migrate
python manage.py runserver
```

To bootstrap a local administrator account cleanly via environment variables without storing credentials in code:

```bash
# Supply DJANGO_ADMIN_USERNAME, DJANGO_ADMIN_EMAIL, DJANGO_ADMIN_PASSWORD in your local .env or shell
python manage.py ensure_admin
```

### 2. Frontend (React)

```bash
cd Django_Projects-master
cp .env.example .env
npm ci
npm start
```

---

## Verification

- **Backend tests:** `cd backend && pytest -v`
- **Frontend tests:** `cd Django_Projects-master && CI=true npm test -- --watchAll=false`
- **Production build:** `cd Django_Projects-master && npm run build`
