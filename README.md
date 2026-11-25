# PawNest Dubai 🐾 — Premium Ethical Puppy Sanctuary & Adoption Hub

[![Python](https://img.shields.io/badge/Python-3.12%2B-blue.svg)](https://python.org)
[![Django](https://img.shields.io/badge/Django-6.1%2B-green.svg)](https://djangoproject.com)
[![DRF](https://img.shields.io/badge/DRF-3.18-red.svg)](https://www.django-rest-framework.org)
[![React](https://img.shields.io/badge/React-18-61DAFB.svg)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5.4-purple.svg)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC.svg)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-Proprietary-gold.svg)](#)

> **PawNest Dubai** is an end-to-end, ethical pet adoption platform tailored for Dubai, Abu Dhabi, and the wider UAE. Every companion is veterinary-certified, microchipped with Dubai Municipality, vaccinated, and paired with a 1-year genetic health guarantee.

---

## 🌟 Executive Summary & Features

### 🏛️ Public Experience (Frontend)
- **High-Conversion Dubai Luxury Design**: Champagne gold accents, crisp serif typography, responsive layouts, and warm neutral sand aesthetics.
- **Dynamic Filterable Catalog (`/puppies`)**:
  - Live search by puppy name or keywords
  - Breed selector (French Bulldog, Maltipoo, Pomeranian, Cavapoo, etc.)
  - Price range slider in AED (AED 4,000 – AED 15,000)
  - Gender (Male/Female), Adult Size (Small, Medium, Large), and Hypoallergenic filters
  - Availability status filter (Available, Reserved, Adopted)
  - Multi-attribute sorting (Featured, Price Low-High, Price High-Low, Age)
- **Interactive Puppy Showcase (`/puppies/:id`)**:
  - Multi-image gallery with interactive thumbnail preview
  - Comprehensive clinical badges: Dubai Vet Certified, UAE Passport Ready, 15-Digit Microchip, 1-Year Health Guarantee
  - Transparent pricing in UAE Dirhams (AED) with UAE VAT and VIP Starter Kit breakdown
  - Direct WhatsApp integration with pre-filled enquiry parameters
  - Dynamic "Apply to Adopt" adoption enquiry modal
- **Educational & Trust Pages**:
  - `About Us`: Ethical pledge, zero-puppy-mill commitment, physical viewing lounge details
  - `Adoption Process`: 4-step transparent journey from online search to chauffeured white-glove handover
  - `Health Guarantee`: 14-day viral + 1-year genetic warranty coverage
  - `Contact Us`: Dubai physical sanctuary location in Al Quoz Creative Zone 3, direct WhatsApp concierge, and inquiry form

### 🛡️ Admin Management Console (`/admin-portal`)
- **Secure Staff Authentication**: Token-based authentication with demo one-click credentials auto-fill.
- **KPI Operations Dashboard**:
  - Live metric counters: Total Puppies, Available, Reserved, Adopted, New Enquiries, and Total Active Catalog Value (AED).
- **Full Puppy Catalog CRUD**:
  - Add new companions with images, prices in AED, microchip IDs, and health parameters
  - Edit existing puppy listings
  - Delete puppy listings with confirmation dialogs
- **Adoption Enquiry Pipeline**:
  - Customer contact records, desired puppy, city/emirate, and preferred contact channel
  - Live status tracking (`New` ➔ `Contacted` ➔ `In Progress` ➔ `Closed`)
  - One-click direct customer WhatsApp chat launcher

---

## 🏗️ Architecture & Stack

```
pawnest-dubai/
├── backend/                  # Django REST Framework application
│   ├── core/                 # Models, Serializers, Views, Filters, Admin
│   │   ├── models.py         # Breed, Puppy, PuppyImage, Enquiry, Testimonial
│   │   ├── serializers.py    # DRF ModelSerializers with computed fields
│   │   ├── views.py          # ViewSets, filtering, KPIs, and auth endpoints
│   │   ├── filters.py        # DjangoFilterBackend configuration
│   │   ├── tests.py          # 10 automated unit tests (100% pass)
│   │   └── management/
│   │       └── commands/
│   │           └── seed_data.py  # Realistic Dubai puppies, breeds & demo admin
│   ├── pawnest_backend/      # Settings, URLs, WSGI
│   ├── requirements.txt      # Python dependencies
│   └── Dockerfile            # Production container build
├── frontend/                 # React + Vite + Tailwind CSS Single Page App
│   ├── src/
│   │   ├── api/client.js     # Axios API client & endpoints
│   │   ├── components/       # Navbar, Footer, PuppyCard, EnquiryModal
│   │   ├── context/          # AuthContext (JWT/Token state & persistence)
│   │   ├── pages/            # Home, Puppies, Detail, Content & Admin Portal
│   │   └── App.jsx           # React Router route tree
│   ├── package.json          # Node dependencies
│   ├── tailwind.config.js    # Luxury Dubai gold/sand design system
│   ├── Dockerfile            # Multi-stage production build
│   └── nginx.conf            # Nginx SPA reverse proxy configuration
├── docs/
│   └── AI_PROMPTS.md         # Full prompt history, log & decisions
├── docker-compose.yml        # One-command full-stack container deployment
└── README.md                 # Project manual
```

---

## 🔑 Demo & Staff Login Credentials

| Role | Username | Password | Access URL |
| :--- | :--- | :--- | :--- |
| **System Administrator** | `admin` | `Admin@123` | [Staff Portal](http://localhost:5173/admin-portal) or [Django Admin](http://127.0.0.1:8000/admin/) |

*(The Admin Portal login page also includes a "Fill Demo Admin" quick button for instant evaluation)*

---

## 🚀 Quick Start Guide (Local Setup)

### Prerequisites
- Python 3.10+
- Node.js 18+ and npm

### 1. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Create and activate virtual environment
python -m venv venv
# On Windows:
.\venv\Scripts\activate
# On macOS/Linux:
# source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run migrations and seed sample Dubai data
python manage.py migrate
python manage.py seed_data

# Start development server
python manage.py runserver 127.0.0.1:8000
```
- **Browsable API**: [http://127.0.0.1:8000/api/](http://127.0.0.1:8000/api/)
- **Django Admin**: [http://127.0.0.1:8000/admin/](http://127.0.0.1:8000/admin/)

### 2. Frontend Setup
In a new terminal:
```bash
# Navigate to frontend directory
cd frontend

# Install packages
npm install

# Start Vite dev server
npm run dev -- --port 5173
```
- **Public Website**: [http://localhost:5173/](http://localhost:5173/)
- **Admin Portal**: [http://localhost:5173/admin-portal](http://localhost:5173/admin-portal)

---

## 🐳 Docker Deployment (One-Click)

To launch the complete isolated production-ready environment:
```bash
docker compose up --build -d
```
- Frontend: `http://localhost:80`
- Backend API: `http://localhost:8000/api/`

---

## 📡 API Reference

| Endpoint | Method | Access | Description |
| :--- | :--- | :--- | :--- |
| `/api/puppies/` | `GET` | Public | List puppies with filters (`breed`, `gender`, `size`, `hypoallergenic`, `status`, `min_price`, `max_price`, `ordering`) |
| `/api/puppies/featured/` | `GET` | Public | Returns featured puppies for homepage hero/grid |
| `/api/puppies/<id>/` | `GET` | Public | Retrieve single puppy with gallery images and full specs |
| `/api/puppies/admin_overview/` | `GET` | Staff Only | Return dashboard KPIs (counts, enquiry stats, live AED catalog value) |
| `/api/puppies/` | `POST` | Staff Only | Create a new puppy listing |
| `/api/puppies/<id>/` | `PATCH` / `DELETE` | Staff Only | Update or remove puppy listing |
| `/api/breeds/` | `GET` | Public | List all available breeds with puppy counts |
| `/api/enquiries/` | `POST` | Public | Submit adoption inquiry / booking request |
| `/api/enquiries/` | `GET` | Staff Only | View all customer adoption enquiries |
| `/api/enquiries/<id>/` | `PATCH` | Staff Only | Update customer enquiry status (`New`, `Contacted`, etc.) |
| `/api/testimonials/` | `GET` | Public | List verified UAE customer reviews |
| `/api/auth/login/` | `POST` | Public | Admin login (returns auth token & user profile) |
| `/api/auth/verify/` | `GET` | Staff Only | Verify validity of token |

---

## 🧪 Quality & Automated Testing

### Backend Unit Tests
Run the 10 automated test suites covering models, filtering, API responses, enquiry creation, and staff permissions:
```bash
cd backend
python manage.py test core
```
*Result: 10/10 Tests Passed.*

### Frontend Production Build
Verify compilation, tree-shaking, and asset bundling:
```bash
cd frontend
npm run build
```
*Result: Clean production bundle created in `dist/`.*

---

## 🎥 Loom Video Recording Outline & Script

When recording the Loom walkthrough, use this 3-to-4 minute script outline:

1. **Introduction (30s)**:
   - Introduce *PawNest Dubai*: Dubai's premier ethical puppy adoption sanctuary.
   - Mention tech stack: Django REST Framework backend with token auth + React & Tailwind frontend with luxury Dubai branding.
2. **Public Experience & Puppy Discovery (90s)**:
   - Walk through the homepage: hero value proposition, trust badges (Dubai Municipality compliance, 1-year health guarantee), and featured puppies.
   - Go to the **Puppies Catalog**: demonstrate live filtering by breed, price slider in AED, gender, and hypoallergenic toggle.
   - Open a **Puppy Detail Page** (e.g. Milo the Frenchie or Bella the Maltipoo): showcase the image gallery, transparent AED pricing breakdown, medical certificates, and microchip number.
   - Click **"Apply to Adopt"**, submit an enquiry, and show the instant confirmation screen.
3. **Admin Management Portal (60s)**:
   - Navigate to `/admin-portal/login`, use the one-click demo credentials button to log in as `admin`.
   - Highlight the **KPI dashboard cards** (Total Puppies, Available, Live AED Value).
   - Show the **Customer Enquiries** tab displaying the newly submitted enquiry from the public page, and change its status to `Contacted`.
   - Demonstrate the **Puppies Directory** table with Add/Edit/Delete actions.
4. **Wrap-up & Code Quality (30s)**:
   - Highlight the 10 passing Django unit tests, Docker container setup, and `docs/AI_PROMPTS.md`.
