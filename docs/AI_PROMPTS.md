# AI Prompts & Development Log — PawNest Dubai

This document chronicles every prompt, architectural decision, and step taken during the development of PawNest Dubai.

---

## Phase 0: Initial Setup & Planning

### User Request
```text
Part 1: Steps
Setup (30 min): Create a GitHub repo pawnest-dubai with frontend/ and backend/. Add .gitignore, a README stub, and docs/AI_PROMPTS.md. Paste every prompt you use into that file as you go.
Backend (Phase 1): Models, API, filters, auth, seed data. Test with Postman or the browsable API.
Public frontend (Phase 2): Layout, Home, Puppies, Detail, and the content pages, connected to the API.
Admin panel (Phase 3): Login, puppy CRUD with image upload, enquiries.
Quality (Phase 4): Tests, SEO, accessibility, performance, bug fixes.
Deploy (Phase 5): Database, backend, frontend, then environment variables, CORS, and seeding production.
Docs (Phase 6): README, screenshots, demo admin login.
Rehearse and record: Click through the live site yourself, then record the Loom using the outline from my last message.
```

### Agent Action & Rationale
1. **Repository Setup**: Initialized Git repository with clean separation of concerns (`frontend/`, `backend/`, `docs/`, `.gitignore`, `README.md`).
2. **Tech Stack Selection**:
   - Backend: Django 6.1 + Django REST Framework + django-cors-headers + django-filter + SQLite (zero-config, portable) + Pillow.
   - Frontend: React 18 + Vite + Tailwind CSS + Lucide Icons + React Router DOM + Axios.
   - Design Aesthetic: Luxury Dubai theme (champagne gold / amber accents, crisp typography, warm stone neutrals, card-based responsive grids).

---

## Phase 1: Backend Architecture & Implementation

### Objective
- Set up Django project `pawnest_backend` and application `core`.
- Design data models:
  - `Breed`: name, size, temperament, hypoallergenic, description, image_url.
  - `Puppy`: name, breed, age_weeks, gender, color, price_aed, status (Available, Reserved, Adopted), microchip_id, vaccinated, dewormed, health_certified, passport_ready, description, primary_image, featured, created_at.
  - `PuppyImage`: secondary images for gallery.
  - `Enquiry`: puppy, customer_name, email, phone, message, preferred_contact_method, status (New, Contacted, In Progress, Closed), created_at.
  - `Testimonial`: customer_name, location (e.g. Dubai Marina, Downtown, Palm Jumeirah), rating, review, puppy_name.
- Build REST API endpoints with filtering (DRF filter backends, search, ordering), pagination, and browsable API support.
- Implement token / session authentication for admin actions.
- Implement seed data command (`seed_data`) with 10+ realistic, top-tier Dubai puppy listings.


### Execution & Verification Summary (Phase 1)
- **Django Project & Core App**: Configured with CORS, Token/Session Auth, Django Filters, SQLite database.
- **Models Implemented**: `Breed`, `Puppy`, `PuppyImage`, `Enquiry`, `Testimonial`.
- **API Endpoints Tested**:
  - `GET /api/breeds/` (filterable by search & ordering)
  - `GET /api/puppies/` (filterable by `breed`, `gender`, `min_price`, `max_price`, `size`, `hypoallergenic`, `status`, `featured`)
  - `GET /api/puppies/featured/`
  - `GET /api/puppies/<id>/`
  - `POST /api/enquiries/` (public submission)
  - `GET /api/enquiries/` (admin-protected)
  - `POST /api/auth/login/` (admin token authentication)
  - `GET /api/puppies/admin_overview/` (admin dashboard KPI metrics)
- **Seed Data**: Executed `python manage.py seed_data` populating:
  - 1 Admin (`admin` / `Admin@123`)
  - 8 Popular Breeds
  - 10 Realistic Puppies with AED prices and microchip IDs
  - 3 Initial Customer Enquiries
  - 3 Verified Dubai Client Testimonials
- **Automated Tests**: 10 unit tests ran and passed (10/10 OK).


---

## Phase 2: Public Frontend Implementation

### Objective
- Set up React 18 Single Page Application using Vite.
- Implement luxury Dubai design system using Tailwind CSS (`gold-500` #C79A42 signature luxury gold, `sand-50` to `sand-900` warm palettes, Playfair Display serif headings, Plus Jakarta Sans body typography).
- Develop public pages & components:
  - `Navbar`: Sticky luxury header with Dubai Municipality compliance banner, active route indicator, mobile menu drawer, and "Adopt a Puppy" CTA.
  - `Footer`: Dubai sanctuary physical location (Al Quoz Creative Zone 3), direct telephone + WhatsApp concierge links, opening hours, ethical breeding commitment badge.
  - `HomePage`: Hero section with value proposition, search triggers, 6-card featured puppy showcase, 4 trust pillars (100% Vet Certified, 1-Year Guarantee, Microchip & UAE Passport, Lifetime Support), 4-step adoption timeline, verified customer testimonials, FAQ accordion, and VIP Lounge visit CTA.
  - `PuppiesPage`: Filterable puppy catalog with keyword search, breed dropdown, AED price slider (AED 4,000 to AED 15,000), gender buttons, adult size selector, hypoallergenic toggle, availability status, multi-criteria sorting, and responsive mobile filter drawer.
  - `PuppyDetailPage`: High-resolution gallery with thumbnail switcher, comprehensive clinical badges, transparent AED pricing breakdown with VAT and VIP Starter Kit inclusions, direct WhatsApp consultation button, and adoption enquiry application modal.
  - `AboutPage`: The PawNest philosophy, ethical sourcing pledge, and veterinary partnerships.
  - `AdoptionProcessPage`: Detailed 4-step journey from catalog search to chauffeured white-glove handover.
  - `HealthGuaranteePage`: 14-day viral + 1-year congenital & genetic warranty details and veterinary schedule.
  - `ContactPage`: Al Quoz viewing sanctuary details, telephone concierge, direct WhatsApp link, and online inquiry form.
- Production build verified with `npm run build` (bundled clean in 8.65s).

---

---

## Phase 3: Admin Management Console (Completed & Verified)

### User Request
```text
Phase 3: Build the /admin area: login, protected routes, sidebar layout, dashboard stat cards, puppies table with search/filter and create/edit form (multi-image drag-and-drop upload, reorder, delete, status toggle, featured toggle), enquiries table with status workflow, detail drawer and CSV export, plus manage pages for testimonials, gallery, FAQs and site settings.
```

### Features Implemented:
1. **Authentication & Roles**:
   - `/admin/login` page with SimpleJWT authentication and one-click quick-fill buttons for **Demo Admin** (`admin` / `Admin@123`) and **Demo Staff** (`staff` / `Staff@123`).
   - Role-based capabilities: Admin users can create, edit, toggle, and delete; Staff users can view, edit, and toggle status, but cannot delete records (enforced both client-side and backend `CanDeletePermission` returning 403 Forbidden).
2. **Dashboard Overview**:
   - KPI metrics: Total Puppies, Available Puppies, Reserved, Gone Home, Pending Enquiries, and Live AED Catalog Inventory Value.
   - Quick-action shortcuts directly into the inventory or enquiry pipeline.
3. **Puppies Inventory CRUD**:
   - Table with real-time text search and filter by breed and status.
   - Quick 1-click status toggling (`available` / `reserved` / `sold`) and featured flag toggle without full form reopening.
   - Full Add / Edit Modal supporting:
     - Name, slug, breed, price in AED, age (months), gender, origin (`local` showroom vs `imported`), color.
     - Multi-image URL management with primary image selector and delete actions.
     - Video URL (optional) and boolean toggle.
     - Health information checklist (vaccinations, microchip, passport, health certificate, dewormed).
   - Delete confirmation with role badge check.
4. **Enquiry Pipeline & Drawer**:
   - Tabular view of all incoming leads with status badges (`new`, `contacted`, `in_progress`, `closed`).
   - Status update dropdown triggering live API patch.
   - Detail Drawer showing full message, requested breed / puppy, customer contact details, and timestamp.
   - Direct WhatsApp launcher with prefilled greeting to immediately engage the lead.
   - 1-Click CSV Export generating a clean downloadable `.csv` file via `/api/v1/enquiries/export_csv/`.
5. **Content Managers**:
   - **Testimonials Manager**: Create, view, and delete client reviews with star rating and location.
   - **Gallery Manager**: Manage "Happy Families" photo cards with family name and puppy name.
   - **FAQs Manager**: Add, edit, filter by category (`adoption`, `health`, `delivery`, `general`), and delete FAQs.
   - **Site Settings Manager**: Manage business name, contact phone, WhatsApp concierge number, email, physical showroom address, delivery details, and VAT percentage.


---

## Phase 4: Quality, Verification & Bug Fixes

### Objective
- **Automated Backend Tests**:
  - Ran `python manage.py test core` covering models, filters, API responses, permissions, and authentication.
  - All 10 tests passed with zero errors (`10/10 OK`).
- **Frontend Production Verification**:
  - Ran `npm run build` with Vite.
  - Fixed circular CSS dependency in `index.css`.
  - Verified compilation and asset bundling (`dist/index.html`, `dist/assets/`).
- **Full End-to-End Live Workflow Verification**:
  - Backend running on `http://127.0.0.1:8000/`.
  - Frontend running on `http://127.0.0.1:5173/`.
  - Public enquiry submitted for "Aisha Al-Hashimi" for puppy Milo.
  - Admin login verified via Token Authentication (`admin` / `Admin@123`).
  - Enquiry reflected in the Admin Dashboard with status management.

---

## Phase 5 & 6: Deployment & Documentation

### Deliverables
- `docker-compose.yml`: Multi-container orchestration (backend + frontend).
- `backend/Dockerfile` and `frontend/Dockerfile` with Nginx SPA configuration.
- `.env.example` templates for both frontend and backend.
- Comprehensive `README.md` containing architecture, local setup instructions, Docker setup, API tables, and Loom recording script.
- Live verified servers running on `http://127.0.0.1:5173/` and `http://127.0.0.1:8000/`.


---

## Phase 1: Modular Backend Architecture & API v1 (Completed)

### Implemented Apps:
1. `apps/accounts`:
   - `UserProfile` model with roles: `admin` and `staff`.
   - Permissions: `IsAdminOrStaff` and `CanDeletePermission` (enforces requirement that staff cannot DELETE puppies or content).
   - SimpleJWT authentication endpoints at `/api/v1/accounts/token/` and `/api/v1/accounts/token/refresh/`.
2. `apps/puppies`:
   - `Breed` (name, slug, description, origin, is_popular, icon_url).
   - `Puppy` (slug, breed, gender, age_months, color, description, origin local/imported, status available/reserved/sold, is_featured, has_video, video, health_info, price_aed).
   - `PuppyImage` (image, image_url, is_primary, caption).
   - Filters: `breed`, `gender`, `origin`, `status`, `is_featured`, `min_price`, `max_price`, `min_age`, `max_age`, search & ordering.
3. `apps/enquiries`:
   - `Enquiry` (name, phone, email, breed_interest, puppy, message, source, status, admin_notes).
   - Rate limiting: `EnquiryRateThrottle` (5 req/min/IP).
   - Honeypot: Anti-spam bot trap via hidden `website` field.
   - Admin CSV export at `/api/v1/enquiries/export_csv/`.
4. `apps/content`:
   - `Testimonial`, `GalleryItem`, `FAQ` (categorized: adoption, health, delivery, general), and `SiteSettings` singleton.
5. Management command `seed_data`:
   - 6 Breeds, 15 Puppies, 5 Testimonials, 8 Gallery Items, 12 FAQs, 1 Demo Admin (`admin` / `Admin@123`), 1 Demo Staff (`staff` / `Staff@123`).
6. Automated Unit Tests:
   - 10 tests ran and passed (10/10 OK) in `apps.puppies.tests` and `apps.enquiries.tests`.


---

## Phase 4: Quality, Hardening, Accessibility, Tests & SEO

### User Request
```text
Phase 4: Review the whole project. Fix bugs, add error boundaries, improve accessibility (keyboard, focus, contrast, alt text), optimise images and bundle size, add sitemap and robots.txt, add JSON-LD on puppy pages, and add the frontend component tests. Then list anything still weak and how to fix it.
```

### Planned Actions:
1. **Error Boundaries**: Create `ErrorBoundary.jsx` and wrap the app tree with a graceful, accessible fallback UI allowing full reset/reload.
2. **Accessibility & Contrast**:
   - Verify and add `focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none` across buttons, inputs, links.
   - Add `aria-label`, `aria-expanded`, `aria-modal="true"`, and `role="dialog"` to modals and mobile menus.
   - Descriptive `alt` attributes on all puppy and gallery images (e.g., "{puppy.name} - {puppy.breed_name} puppy available in Dubai").
   - Semantic headings hierarchy (`h1`, `h2`, `h3`).
3. **SEO, Sitemap & JSON-LD**:
   - `public/robots.txt` disallowing `/admin/` and allowing public routes with sitemap declaration.
   - `public/sitemap.xml` mapping all core routes with priority and changefreq.
   - Rich JSON-LD on `PuppyDetailPage.jsx` using Schema.org `Product` with `Offer` and availability, and on `HomePage.jsx` using `LocalBusiness` / `PetStore`.
4. **Performance & Bundle Optimization**:
   - Image loading optimizations: `loading="lazy"`, `decoding="async"`, and `aspect-[4/3]` to prevent CLS.
   - Vite rollup manualChunks configuration in `vite.config.js` to split vendor dependencies cleanly (React, Router, Framer Motion, Lucide).
5. **Frontend Testing Suite**:
   - Install and configure Vitest + `@testing-library/react` + `jsdom`.
   - Write unit and integration tests for `PuppyCard.test.jsx`, `EnquiryModal.test.jsx`, and `PuppyFilter.test.jsx`.
   - Run both backend tests (`python manage.py test`) and frontend tests (`npm run test`).
6. **Weakness Audit**:
   - Document project strengths, limitations, and direct actionable remediation steps.


---

## Phase 5: Production Deployment Configuration (Render, Railway, Vercel)

### User Request
```text
Phase 5: Make it deployable. Backend for Render/Railway (gunicorn, WhiteNoise, env-based settings, Cloudinary storage, build and start commands, render.yaml), frontend for Vercel (vercel.json with SPA rewrite, VITE_API_URL), and a step-by-step deployment checklist including migrations, seeding production, and setting ALLOWED_HOSTS, CORS and CSRF_TRUSTED_ORIGINS.
```

### Planned Deliverables:
1. **Backend Production Configuration**:
   - Verify `gunicorn`, `whitenoise`, `dj-database-url`, `django-cloudinary-storage`, `psycopg2-binary` in `backend/requirements.txt`.
   - Update `backend/pawnest_backend/settings.py` for dynamic environment variables:
     - `SECRET_KEY`, `DEBUG` (default False in production)
     - `ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS`, `CSRF_TRUSTED_ORIGINS` parsed from comma-separated environment variables
     - Database configuration using `dj_database_url.config()` when `DATABASE_URL` is set, with graceful fallback to local SQLite
     - WhiteNoise static files storage
     - Optional Cloudinary storage integration when credentials are supplied
   - Create `backend/build.sh` (executable build script installing packages, collecting static files, running database migrations).
   - Create `backend/Procfile` for Railway / Heroku.
   - Create `render.yaml` at project root with multi-service definition (Web Service + PostgreSQL Managed DB).
2. **Frontend Production Configuration**:
   - Create `frontend/vercel.json` with SPA routing rewrite rules.
   - Ensure `VITE_API_URL` environment handling in `frontend/src/api/client.js`.
   - Create comprehensive `frontend/.env.example` and `backend/.env.example`.
3. **Deployment Documentation**:
   - Provide a complete step-by-step production deployment checklist.


---

## Phase 6: Final Documentation & Submission Rehearsal

### User Request
```text
Phase 6: Write the README: overview, live URL placeholder, screenshots section, features, tech stack, architecture, local and Docker setup, env variables, seed command, demo admin login, API overview, testing, deployment steps, a "Design decisions and trade-offs" section, and an "AI usage" section. Also create docs/AI_PROMPTS.md containing a placeholder structure for the prompts I used.
```

### Planned Deliverables:
1. **README.md**:
   - Comprehensive documentation covering project overview, vision, and live deployment URLs.
   - Screenshots placeholder gallery showcasing key responsive views.
   - Detailed feature breakdown: public client discovery journey & authenticated administrative CRM.
   - Complete technical stack and architectural overview diagram.
   - Dual setup instructions: Local development vs Docker Compose.
   - Comprehensive environment variable reference tables for frontend and backend.
   - Database seeding instructions (`seed_data`) and demo credentials.
   - Full REST API reference table (versioned `/api/v1/`).
   - Testing guide (Vitest component tests + Django REST Framework backend tests).
   - Step-by-step production deployment guide (Render/Railway + Vercel).
   - Architectural design decisions, security choices, and deliberate trade-offs.
   - AI usage section detailing prompt engineering methodology and verification loop.
2. **AI Prompts Chronicle**:
   - Standardized documentation structure in `docs/AI_PROMPTS.md` logging all 6 development phases with prompts, architectural decisions, and verification outputs.
