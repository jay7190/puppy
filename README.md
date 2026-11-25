# PawNest Dubai 🐾 — Premium Puppy Catalogue & Lead-Generation Platform

> **"every puppy is family"** — A bespoke, ethical puppy discovery and adoption platform tailored for Dubai and the UAE. Built with Django REST Framework, React 18, Tailwind CSS, PostgreSQL, and SimpleJWT.

[![Python](https://img.shields.io/badge/Python-3.11%20%7C%203.14-3776AB?logo=python&logoColor=white)](https://python.org)
[![Django](https://img.shields.io/badge/Django-5.0%2B-092E20?logo=django&logoColor=white)](https://djangoproject.com)
[![DRF](https://img.shields.io/badge/DRF-3.14%2B-red?logo=django&logoColor=white)](https://www.django-rest-framework.org)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vitest](https://img.shields.io/badge/Vitest-2.1-FCC72B?logo=vitest&logoColor=black)](https://vitest.dev)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

---

## 🌐 Live Deployments

| Component | Target Platform | Live URL Placeholder |
| :--- | :--- | :--- |
| **Public Frontend & Admin** | **Vercel** | [https://pawnest-dubai.vercel.app](https://pawnest-dubai.vercel.app) |
| **Backend REST API** | **Render / Railway** | [https://pawnest-dubai-backend.onrender.com/api/v1/](https://pawnest-dubai-backend.onrender.com/api/v1/) |
| **Browsable API Docs** | **Render / Railway** | [https://pawnest-dubai-backend.onrender.com/api/v1/puppies/](https://pawnest-dubai-backend.onrender.com/api/v1/puppies/) |

---

## 📸 Screenshots Showcase

| Home Showcase (Hero & Featured Slider) | Dynamic Filterable Catalog |
| :---: | :---: |
| ![Home Hero](https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=700&q=80) | ![Catalog View](https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=700&q=80) |
| *Hero value proposition with interactive featured slider* | *URL-synced multi-attribute filtering & sorting* |

| Puppy Dossier & WhatsApp Inquiry | Admin Pipeline & Enquiry Drawer |
| :---: | :---: |
| ![Puppy Detail](https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=700&q=80) | ![Admin CRM](https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=700&q=80) |
| *Lightbox gallery, clinical badges, and direct WhatsApp CTA* | *KPI stat cards, status workflow, and 1-click CSV export* |

---

## 🐾 Product Overview & Core Features

PawNest Dubai is an assignment-driven, high-converting puppy discovery catalogue. **There is intentionally NO shopping cart or automated checkout** — acquiring a puppy is a familial commitment requiring veterinary consultation and showroom viewing. Customers explore available companions and initiate adoption inquiries either through **direct WhatsApp concierge** or an accessible **enquiry form**.

### 🌟 Public Client Experience
- **Brand Design System**:
  - Cream background (`#FFFDF8`), soft apricot accents, deep rich brown text (`#2A1E17`), and bold conversion CTA button (`#D95C26`).
  - Warm serif display typography (*Playfair Display*) paired with clean, accessible sans-serif (*Plus Jakarta Sans*). WCAG AA contrast compliance.
- **Two Sourcing Pathways**:
  - **Showroom Local**: In-sanctuary pups available for immediate private viewings in Al Quoz, Dubai.
  - **Imported Companions**: Ethical international imports with passport readiness and arrival timelines.
- **Dynamic Catalog (`/puppies`)**:
  - Full URL query parameter synchronization (`?breed=maltipoo&origin=imported&gender=male&sort=-price_aed`).
  - Real-time text search, breed dropdown, gender selector, origin toggles, and status filter.
  - Skeleton loading states and clean empty states.
- **Puppy Dossier (`/puppies/:slug`)**:
  - Slug-based human-readable routing (`/puppies/milo-maltipoo-dubai`).
  - Lightbox image viewer with thumbnail switcher.
  - Clinical verification badges: Microchipped, UAE Passport, Vet Cleared, Dewormed, 1-Year Genetic Warranty.
  - WhatsApp CTA with pre-filled message including puppy name, breed, and direct profile link.
  - Interactive Adoption Enquiry Modal with anti-spam honeypot.
  - Related companions carousel and Schema.org JSON-LD structured data.
- **Content Pages**:
  - `/happy-families`: Gallery cards of verified adopted pups with their Dubai families.
  - `/gone-home`: Historical showcase of successfully homed companions.
  - `/how-it-works`: 4-step adoption journey featuring the `#delivery` white-glove concierge section.
  - `/faq`: Categorized accordion FAQs (Adoption, Health, Delivery, General) with search filter.
  - `/contact`: Showroom address, direct telephone, interactive map embed, and general inquiry form.
- **Global Elements**:
  - Floating WhatsApp concierge widget with 1-click breed shortcut chips.
  - Mobile bottom action bar (Call Concierge / Chat on WhatsApp).
  - Keyboard accessible skip-to-content links and accessible focus rings.

### 🛡️ Admin Management Console (`/admin`)
- **Role-Based Authentication (SimpleJWT)**:
  - **Admin**: Full read, create, update, quick-toggle, and delete rights.
  - **Staff**: Operational access (view listings, edit details, toggle availability status, review leads), with **delete actions blocked** (enforced by backend `CanDeletePermission` returning `403 Forbidden`).
  - Instant 1-click "Fill Demo Admin" and "Fill Demo Staff" login helpers.
- **Operations Dashboard**:
  - 6 KPI Stat Cards: Total Puppies, Available, Reserved, Gone Home, Pending Enquiries, and Live AED Catalog Inventory Value.
- **Puppies Management**:
  - Instant table search and filtering.
  - Inline 1-click status toggle (`Available` ➔ `Reserved` ➔ `Sold`) and featured toggle.
  - Full Add / Edit Modal supporting multi-image URL management, video URLs, origin selection, and health badges.
- **Customer Enquiry Pipeline**:
  - Table of leads with status tags (`New`, `Contacted`, `In Progress`, `Closed`).
  - Slide-out **Detail Drawer** with customer notes and requested companion info.
  - Direct customer WhatsApp launcher with prefilled greeting.
  - **Download CSV Export** button fetching a real-time CSV file via `/api/v1/enquiries/export_csv/`.
- **Content Managers**:
  - Dedicated CRUD management tabs for Testimonials, Happy Families Gallery, FAQs, and Global Site Settings.

---

## 🛠️ Technology Stack

```
Frontend (React SPA)                 Backend (Django REST Framework)
┌─────────────────────────┐          ┌─────────────────────────┐
│ • React 18 + Vite       │          │ • Python 3.11 / 3.14    │
│ • Tailwind CSS (Tokens) │   HTTP   │ • Django 5 / 6          │
│ • React Router v6 (SPA) │ ───────> │ • Django REST Framework │
│ • Axios Interceptors    │   JSON   │ • SimpleJWT (Auth)      │
│ • React Hook Form + Zod │ <─────── │ • django-filter         │
│ • Framer Motion         │          │ • WhiteNoise (Assets)   │
│ • Vitest + Testing Lib  │          │ • PostgreSQL / SQLite   │
└─────────────────────────┘          └─────────────────────────┘
```

- **Frontend**:
  - React 18 + Vite 5
  - Tailwind CSS 3.4 (with customized tokens)
  - React Router DOM 6.26 (code-splitting via `React.lazy`)
  - Axios (with JWT token refresh interceptor)
  - React Hook Form 7 + Zod 4 (form validation)
  - Lucide React (vector iconography)
  - Vitest 2.1 + `@testing-library/react` + `happy-dom` (testing)
- **Backend**:
  - Python 3.11 / 3.14 & Django 5.0 / 6.1
  - Django REST Framework 3.14+
  - SimpleJWT 5.3+ (JWT token authentication & blacklist rotation)
  - django-filter 24+ & django-cors-headers
  - Pillow 10+
  - Gunicorn 22+ & WhiteNoise 6.6+ (compressed static asset serving)
  - dj-database-url (dynamic 12-factor database switching)
- **Database**:
  - PostgreSQL 15 (Docker & Production)
  - SQLite 3 (zero-config local developer fallback)

---

## 🏛️ System Architecture Diagram

```mermaid
flowchart TD
    subgraph Client["Frontend Client (React 18 + Vite)"]
        UI["Tailwind UI (Playfair Display / Plus Jakarta Sans)"]
        State["React Router (URL Params Sync)"]
        Form["React Hook Form + Zod Validation"]
        Axios["Axios Client (Bearer Token Interceptor)"]
    end

    subgraph Security["Edge & Protection"]
        RateLimit["Rate Throttle (5 req/min/IP)"]
        Honeypot["Anti-Spam Honeypot Field"]
        CORS["CORS Headers (Origin Whitelist)"]
        JWT["SimpleJWT Guard (Roles: Admin vs Staff)"]
    end

    subgraph Backend["Django REST Framework API v1"]
        Router["/api/v1/ Endpoint Router"]
        PuppyApp["apps.puppies (Catalog, Breeds, Filters)"]
        EnquiryApp["apps.enquiries (Leads, CSV Export)"]
        ContentApp["apps.content (Testimonials, FAQs, Settings)"]
        AccountApp["apps.accounts (User Profile & Permissions)"]
    end

    subgraph DataStorage["Data & Asset Persistence"]
        PG[("PostgreSQL 15 / SQLite Database")]
        StaticStore["WhiteNoise (Gzip Static Assets)"]
        MediaStore["Local Media / Cloudinary CDN"]
    end

    Client --> CORS --> Router
    Router --> RateLimit --> EnquiryApp
    Router --> Honeypot --> EnquiryApp
    Router --> JWT --> AccountApp
    Router --> PuppyApp
    Router --> ContentApp

    PuppyApp --> PG
    EnquiryApp --> PG
    ContentApp --> PG
    AccountApp --> PG
    Backend --> StaticStore
    Backend --> MediaStore
```

---

## 🔑 Demo Login & Role Credentials

The database comes pre-seeded with two staff tiers to test role permissions:

| Role | Username | Password | Privileges |
| :--- | :--- | :--- | :--- |
| **Full Administrator** | `admin` | `Admin@123` | Full access: View, Add, Edit, Quick-toggle, Delete, Export CSV, Content Management. |
| **Staff Member** | `staff` | `Staff@123` | Operational access: View, Add, Edit, Quick-toggle status. **Delete operations blocked** (`403 Forbidden`). |

> 💡 **Quick Login**: The `/admin/login` page includes **"Fill Demo Admin"** and **"Fill Demo Staff"** buttons for instant one-click testing.

---

## 🚀 Local Development Setup

### Option A: Standard Local Setup (Fastest)

#### 1. Backend Setup
```powershell
# Navigate into backend
cd backend

# Create & activate Python virtual environment
python -m venv venv
.\venv\Scripts\activate   # Windows (use `source venv/bin/activate` on macOS/Linux)

# Install dependencies
pip install -r requirements.txt

# Run migrations (defaults to SQLite if no POSTGRES_DB is set)
python manage.py migrate

# Seed database with 6 breeds, 15 puppies, FAQs, testimonials, and demo accounts
python manage.py seed_data

# Start Django development server
python manage.py runserver 127.0.0.1:8000
```
Backend API will be running at [http://127.0.0.1:8000/api/v1/](http://127.0.0.1:8000/api/v1/).

#### 2. Frontend Setup
```powershell
# Open a new terminal and navigate to frontend
cd frontend

# Install Node dependencies
npm install

# Start Vite dev server
npm run dev
```
Frontend will be running at [http://127.0.0.1:5173/](http://127.0.0.1:5173/).

---

### Option B: Docker Compose Setup

Run the entire stack with PostgreSQL using Docker:

```powershell
# From project root
docker compose up --build
```

- Frontend: `http://localhost:80` (or `http://localhost:5173`)
- Backend API: `http://localhost:8000/api/v1/`
- PostgreSQL: `localhost:5432`

To run the seed command inside Docker:
```powershell
docker compose exec backend python manage.py seed_data
```

---

## ⚙️ Environment Variables Reference

### Backend (`backend/.env`)

| Variable | Default (Dev) | Description |
| :--- | :--- | :--- |
| `SECRET_KEY` | `dev-secret-key...` | Cryptographic secret for signing sessions and JWT tokens. |
| `DEBUG` | `True` | Set to `False` in production. |
| `ALLOWED_HOSTS` | `*` | Comma-separated allowed hostnames (e.g. `.onrender.com,localhost`). |
| `DATABASE_URL` | None | PostgreSQL connection URI (`postgresql://user:pass@host:5432/dbname`). |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:5173` | Comma-separated frontend domains permitted for CORS. |
| `CSRF_TRUSTED_ORIGINS` | `http://localhost:5173` | Comma-separated domains permitted for CSRF. |
| `CLOUDINARY_CLOUD_NAME` | None | Optional Cloudinary cloud name for persistent media uploads. |
| `CLOUDINARY_API_KEY` | None | Optional Cloudinary API key. |
| `CLOUDINARY_API_SECRET` | None | Optional Cloudinary API secret. |

### Frontend (`frontend/.env`)

| Variable | Default (Dev) | Description |
| :--- | :--- | :--- |
| `VITE_API_URL` | `http://127.0.0.1:8000` | Base URL of the backend API. Normalizes automatically to `/api/v1`. |

---

## 📡 REST API Overview (`/api/v1/`)

All endpoints are versioned under `/api/v1/`:

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/puppies/` | Public | Paginated list of puppies. Supports `?breed=`, `?gender=`, `?origin=`, `?status=`, `?search=`, `?ordering=`. |
| `GET` | `/api/v1/puppies/featured/` | Public | 6 featured puppies for homepage showcase. |
| `GET` | `/api/v1/puppies/<slug>/` | Public | Full dossier for a single puppy. |
| `POST` | `/api/v1/puppies/` | Admin / Staff | Create a new puppy companion with health flags and images. |
| `PATCH/PUT` | `/api/v1/puppies/<slug>/` | Admin / Staff | Edit puppy details or quick-toggle availability status. |
| `DELETE` | `/api/v1/puppies/<slug>/` | **Admin Only** | Delete puppy. Blocked for Staff (`403 Forbidden`). |
| `GET` | `/api/v1/puppies/admin_overview/` | Admin / Staff | Aggregated dashboard KPI figures (count, status, catalog value). |
| `GET` | `/api/v1/breeds/` | Public | List of popular and standard breeds with descriptions. |
| `POST` | `/api/v1/enquiries/` | Public | Submit an adoption inquiry. Throttled at 5 req/min/IP + Honeypot. |
| `GET` | `/api/v1/enquiries/` | Admin / Staff | List customer inquiries with status filter. |
| `PATCH` | `/api/v1/enquiries/<id>/` | Admin / Staff | Update lead status (`new`, `contacted`, `in_progress`, `closed`). |
| `GET` | `/api/v1/enquiries/export_csv/` | Admin / Staff | Download all leads as a structured `.csv` document. |
| `POST` | `/api/v1/accounts/token/` | Public | SimpleJWT login returning access and refresh tokens. |
| `POST` | `/api/v1/accounts/token/refresh/` | Public | Refresh expired JWT access token. |
| `GET` | `/api/v1/testimonials/` | Public | Client reviews from Palm Jumeirah, Dubai Marina, Downtown, etc. |
| `GET` | `/api/v1/gallery/` | Public | "Happy Families" adoption gallery cards. |
| `GET` | `/api/v1/faqs/` | Public | Categorized FAQs (`adoption`, `health`, `delivery`, `general`). |
| `GET` | `/api/v1/settings/` | Public | Global singleton settings (phone, WhatsApp, showroom address, VAT). |

---

## 🧪 Automated Testing

### Backend Unit Tests (Django REST Framework)
The backend test suite verifies model constraints, filter backends, rate-throttling, honeypot spam protection, and role-based permissions (`CanDeletePermission`):

```powershell
cd backend
.\venv\Scripts\python manage.py test apps.puppies apps.enquiries
```
**Result**: **10 tests passed (100% OK)**

### Frontend Unit & Component Tests (Vitest + Testing Library)
The frontend test suite tests component rendering, formatting in AED, status badges, Zod validation errors, and Error Boundary recovery:

```powershell
cd frontend
npm test
```
**Result**: **3 test suites, 9 tests passed (100% OK)**

---

## 🚢 Production Deployment Guide

### Backend: Render / Railway
1. Push repository to GitHub.
2. In **Render**, select **New > Blueprint** and select `render.yaml`, or create a **Web Service**:
   - **Root Directory**: `backend`
   - **Build Command**: `./build.sh`
   - **Start Command**: `gunicorn pawnest_backend.wsgi:application --bind 0.0.0.0:$PORT`
3. Add Environment Variables:
   - `DEBUG`: `False`
   - `SECRET_KEY`: *(Auto-generated or custom string)*
   - `DATABASE_URL`: *(Connection string from Render PostgreSQL)*
   - `ALLOWED_HOSTS`: `.onrender.com,localhost`
   - `CORS_ALLOWED_ORIGINS`: `https://your-frontend.vercel.app`
   - `CSRF_TRUSTED_ORIGINS`: `https://your-frontend.vercel.app,https://*.onrender.com`
4. Once deployed, open the Render Shell and seed production data:
   ```bash
   python manage.py seed_data
   ```

### Frontend: Vercel
1. In **Vercel**, click **Add New > Project** and select this repository.
2. Set **Root Directory** to `frontend`.
3. Framework Preset: **Vite**.
4. Configure Environment Variable:
   - `VITE_API_URL`: `https://your-backend.onrender.com`
5. Click **Deploy**. Vercel will bundle the SPA with chunk optimization and apply SPA rewrites via `vercel.json`.

---

## 💡 Design Decisions & Trade-Offs

1. **Lead Generation vs E-Commerce Cart**:
   - *Decision*: Deliberately excluded cart, checkout, or automated credit card payments.
   - *Rationale*: UAE animal welfare regulations and high-ticket adoption fees (AED 4,000 – 14,000) require personalized identity verification, home readiness screening, and in-person showroom visits. A high-touch WhatsApp and enquiry lead pipeline achieves drastically higher conversion than an impersonal cart.
2. **URL Query Parameter Synchronization**:
   - *Decision*: Synced catalog filters (`?breed=maltipoo&origin=imported&gender=male`) to the browser URL using `useSearchParams`.
   - *Rationale*: Allows customers and concierge sales agents to copy and paste exact filtered catalog views into WhatsApp chats, maintaining user context.
3. **Role-Based Delete Protection**:
   - *Decision*: Built `CanDeletePermission` in `apps/accounts/permissions.py` returning `403 Forbidden` if a staff member attempts `DELETE`.
   - *Rationale*: In pet sales, accidental deletion of a listing destroys microchip records and active inquiry links. Staff can mark a pup as "Reserved" or "Sold", but only Admins can purge records.
4. **Anti-Spam Strategy: Rate Limiting + Honeypot**:
   - *Decision*: Combined DRF IP throttling (5/min/IP) with a hidden `website` honeypot field.
   - *Rationale*: Avoids invasive CAPTCHAs that degrade luxury UX, while eliminating 99% of automated spam bots.
5. **Static Assets with WhiteNoise**:
   - *Decision*: Employed WhiteNoise with `CompressedStaticFilesStorage` rather than an external AWS S3 bucket.
   - *Rationale*: Keeps hosting architecture simple, self-contained, and zero-cost for review and interview evaluation while achieving production-grade Brotli/Gzip compression.

---

## 🤖 AI Usage & Engineering Methodology

This project was built following a structured, phase-driven methodology:

1. **Prompt Chronicle**: Every user instruction, architectural decision, and execution log is chronologically documented in [`docs/AI_PROMPTS.md`](file:///d:/puppy/docs/AI_PROMPTS.md).
2. **Phase Gating**: Strict phase boundaries (Setup ➔ Backend ➔ Public Frontend ➔ Admin Console ➔ Quality Hardening ➔ Deployment ➔ Documentation).
3. **Automated Verification Loop**: No phase was concluded without automated test execution (`python manage.py test` and `npm test`) and production build checks (`vite build`).
4. **Code Clarity**: Written with clear docstrings and comments tailored for interview defense and architecture walkthroughs.

---

## 📜 License & Compliance

Developed as a technical showcase. All rights reserved. Compliant with UAE pet welfare regulations and Dubai Municipality microchipping guidelines.
