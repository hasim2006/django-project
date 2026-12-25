# SSGI Analytics

Web platform for **SSGI Analytics**, built with a React frontend (`Django_Projects-master/`) and a Django REST Framework backend (`backend/`). It covers company pages, service and offering breakdowns, industry domains, a careers portal with PDF resume handling, a contact workflow, a support chat widget, and client reviews.

## Live Site

- Add your deployed site URL here once live (for example, in the GitHub repository **About** section as well).

## Project Structure

```text
django-project/
├── Django_Projects-master/     # React frontend (SPA)
│   ├── public/                 # index.html, manifest, robots.txt, .htaccess
│   └── src/
│       ├── components/         # Navbar, Footer, ChatWidget, CookieBanner, ReviewsSection, ServiceTemplate
│       ├── config/             # Site metadata and form endpoints (siteConfig.js)
│       ├── data/               # Services catalog, careers data, chatbot knowledge
│       ├── images/             # Banners and hero slide media (slides/)
│       ├── pages/              # Home, About, ServicesList, OfferingDetail, Domains, Careers, Contact, ThankYou
│       ├── styles/             # Theme variables and scroll animations
│       └── utils/              # Static form delivery, scroll reveal hook, image fallbacks
├── backend/                    # Django REST API & auth
│   ├── api/                    # Models, validation schemas, views, cache helpers, tests
│   └── ssgi_backend/           # Settings, middleware, URLs, WSGI
├── .github/workflows/          # CI workflow (frontend, backend, container checks)
├── docker-compose.yml          # Local multi-container setup
└── vercel.json                 # Deployment config
```

## Features

- **Frontend (React 19, React Router, Swiper):** Responsive layout with hero video/image slides, domain-specific service pages, scroll reveal animations, cookie preferences banner, interactive support chat widget, and client feedback stored in `localStorage`.
- **Static Form Delivery:** Contact and career application forms support Web3Forms or Formspree via environment variables, with a `mailto:` fallback when no endpoint key is configured.
- **Backend (Django REST Framework):** Session + CSRF protection, role-based access checks, Pydantic schema validation, PDF magic-byte and size checks for resumes, rate limiting, and `/healthz` + `/ready` endpoints.
- **Hosting Ready:** Includes `public/.htaccess` with SPA routing fallback and security headers (CSP, HSTS, `X-Frame-Options`, `X-Content-Type-Options`) for static hosting alongside Docker and Vercel configs.

## Getting Started

Copy `.env.example` to `.env` before running either app locally. Never commit real `.env` files, databases, or credentials.

### Frontend

```bash
cd Django_Projects-master
cp .env.example .env
npm ci --legacy-peer-deps
npm start
```

Optional frontend environment variables in `Django_Projects-master/.env`:

- `REACT_APP_WEB3FORMS_KEY` — Web3Forms access key for contact/career emails
- `REACT_APP_FORMSPREE_ENDPOINT` — Formspree endpoint for contact submissions
- `REACT_APP_CAREERS_FORMSPREE_ENDPOINT` — Formspree endpoint supporting PDF resume uploads

### Backend

```bash
cd backend
cp .env.example .env
python -m venv .venv
# Windows: .venv\Scripts\activate  |  macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt -r requirements-dev.txt
python manage.py migrate
python manage.py runserver
```

## Testing & Build

```bash
# Frontend
cd Django_Projects-master
CI=true npm test -- --watchAll=false
npm run build

# Backend
cd backend
pytest -v
```

## Security & License

Security policy details are in [SECURITY.md](SECURITY.md). Released under the [MIT License](LICENSE).
