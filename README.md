# African Rent Car — Full-Stack Mobility & Stay Booking Platform

[![CI](https://github.com/Guezguezahmed/african-rent-car/actions/workflows/ci.yml/badge.svg)](https://github.com/Guezguezahmed/african-rent-car/actions/workflows/ci.yml)

A full-stack **car rental, private accommodation (Dars & villas), chauffeur routes, and excursion booking platform** built with **React 19, Vite, Tailwind CSS 4, NestJS 11, and MongoDB**.

---

## Key Features

- **Vehicle Fleet & Multi-Parc Search:** Filter vehicles by category, transmission, fuel type, seats, driver age, rental parc location, and non-overlapping reservation availability, with 3D model preview (`@google/model-viewer`) and interactive Leaflet maps.
- **Reservation Engine & Temporary Holds:** Overlapping date/hold conflict detection, automatic 19% VAT (TVA) breakdown, flexible payment splits (`10%` deposit, `50%` half, `100%` full), and booking status workflow (`recu` → `confirmed` / `completed` / `cancelled`).
- **Multi-Vertical Bookings:** Vehicle rentals, curated apartments/villas, guided excursions, and chauffeur routes.
- **Authentication & Security:** JWT + Passport authentication, email verification, Google/Facebook OAuth 2.0 support, role-based access control (`admin`, `customer`), and DTO validation (`class-validator`).
- **Admin Dashboard:** Manage fleet inventory, rental parcs, reservations, accommodations, excursions, chauffeur routes, and users, backed by Cloudinary/Supabase media uploads and Swagger API docs (`/api/docs`).
- **Multilingual UI:** Built-in French, English, and Arabic localization.

---

## Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, Vite 8, Tailwind CSS 4, React Router 7, Axios, Leaflet, `@google/model-viewer`, Lucide Icons |
| **Backend** | NestJS 11, TypeScript, Mongoose (MongoDB), Passport JWT, Swagger (`@nestjs/swagger`), Nodemailer |
| **Media Storage** | Cloudinary, Supabase Storage, Multer |
| **Quality & CI** | Jest (`@nestjs/testing`), Oxlint, GitHub Actions |

---

## Project Structure

```text
african-rent-car/
├── .github/workflows/ci.yml   # Frontend lint/build & Backend Jest test/build CI
├── src/                       # React 19 + Vite frontend
│   ├── components/            # Reusable UI, map & 3D showcase components
│   ├── context/               # Auth, wishlist, and i18n providers
│   ├── pages/                 # Home, SearchResults, VehicleDetail, Apartments, Excursions, Chauffeur, Admin, etc.
│   ├── services/              # Axios API clients
│   └── translations/          # FR / EN / AR translation dictionaries
├── backend/                   # NestJS 11 REST API (/api prefix, Swagger at /api/docs)
│   ├── src/
│   │   ├── auth/              # JWT, email verification, OAuth 2.0 + unit tests
│   │   ├── vehicles/          # Fleet CRUD, availability filtering, multi-parc support
│   │   ├── reservations/      # Booking workflow, TVA pricing & unit tests
│   │   ├── holds/             # TTL reservation holds & conflict checks + unit tests
│   │   ├── parcs/             # Multi-parc fleet locations
│   │   ├── apartments/        # Villas & Dars management
│   │   ├── excursions/        # Excursions & circuits
│   │   ├── chauffeur-routes/  # Chauffeur & route services
│   │   ├── upload/            # Image & 3D GLB model uploads
│   │   └── users/             # User profiles & admin actions
│   └── test/                  # E2E test configuration
└── README.md
```

---

## Quick Start

### Prerequisites
- **Node.js** `>= 18` (`22` recommended)
- **MongoDB** running locally (`mongodb://localhost:27017/tunisia-car-rental`) or MongoDB Atlas URI

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Update MONGODB_URI, JWT_SECRET, and optional Cloudinary/SMTP/OAuth variables in .env

# Optional: seed initial demo vehicles, parcs, apartments, excursions, and test accounts
npm run seed

# Start NestJS API in watch mode (http://localhost:3000/api, Swagger at /api/docs)
npm run start:dev
```

### 2. Frontend Setup

```bash
# From the repository root
npm install
cp .env.example .env

# Start Vite dev server (http://localhost:5173)
npm run dev
```

---

## API Overview (`/api`)

Full interactive OpenAPI documentation is served at **`http://localhost:3000/api/docs`** when the backend is running.

| Module | Base Endpoint | Capabilities |
|---|---|---|
| **Auth** | `/api/auth` | Register, email verification, JWT login, Google/Facebook OAuth, `/me` |
| **Vehicles** | `/api/vehicles` | Search with date overlap & driver age filtering, CRUD |
| **Holds** | `/api/holds` | Temporary slot locking during checkout |
| **Reservations** | `/api/reservations` | Create bookings, TVA/deposit calculation, admin status management |
| **Parcs** | `/api/parcs` | Rental branch/parc management |
| **Apartments** | `/api/apartments` | Private villas & Dars catalog & management |
| **Excursions** | `/api/excursions` | Guided tours & desert circuits |
| **Chauffeurs & Routes** | `/api/chauffeurs`, `/api/chauffeur-routes` | Private driver & transfer routes |
| **Upload** | `/api/upload` | Image & 3D `.glb` asset upload |

---

## Testing & Verification

```bash
# Backend unit tests & build
cd backend
npm test
npm run build

# Frontend lint & production build
cd ..
npm run lint
npm run build
```

---

## License

MIT License — see [LICENSE](./LICENSE).
