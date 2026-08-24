# Kestrel Institute of Technology — Comprehensive Project Documentation (`info.md`)

Welcome to the full technical documentation for the **Kestrel Institute of Technology** web platform. This document covers the complete system architecture, technology stack, directory layout, database schema, API reference, security model, and operational instructions for both local development and production deployment.

---

## 1. Executive Summary

**Kestrel Institute of Technology** is a full-stack academic and campus management platform built with modern web technologies. The project provides an immersive frontend experience for students, faculty, and visitors, backed by a real-time Express/TypeScript API and a Prisma-managed database.

### Key Capabilities
- **Public Campus Portal**: High-fidelity UI featuring department showcases, faculty directories, live event tracking, library catalogs, club listings, alumni spotlights, and interactive room schedules.
- **Role-Based Access Control (RBAC)**: Fine-grained permissions for 5 user tiers (Visitor, Student, Faculty, Club Coordinator, Admin).
- **Smart Transactional Logic**:
  - Room booking with server-side overlap & conflict rejection.
  - Event registration with duplicate email prevention and max capacity checks.
  - Automated library catalog inventory management and loan tracking.
- **Admin Control Panel (`/admin`)**: Integrated administrative UI for content moderation, club application approvals, user role management, system stats, and security audit log inspection.
- **Security Hardening**: JWT access/refresh token rotation, password hashing via `bcryptjs`, Helmet HTTP headers, CORS origin restrictions, and rate limiting against brute-force attacks.

---

## 2. System Architecture

```mermaid
graph TD
    Client["Vite React 19 SPA (Port 5173)\nTanStack Query + Axios"]
    API["Node.js / Express TypeScript API (Port 5000)\nHelmet + Rate Limiter + JWT Guards"]
    Prisma["Prisma ORM (v6)"]
    DB["PostgreSQL / SQLite Database\n(15 Core Entities)"]
    Cache["Redis Service\n(Session & Rate Limit Cache)"]

    Client -->|REST HTTP Requests / Cookies| API
    API --> Prisma
    Prisma --> DB
    API --> Cache
```

---

## 3. Technology Stack

| Layer | Technology | Description |
|---|---|---|
| **Frontend Framework** | **React 19 + Vite 8** | Fast client-side rendering with HMR and optimized production bundling. |
| **Routing** | **React Router DOM v7** | Single Page Application (SPA) routing with protected route guards (`RequireAuth`). |
| **Data Fetching Layer** | **TanStack Query (React Query v5)** | Declarative server-state management, caching, background updating, and mutations. |
| **HTTP Client** | **Axios** | Configured with base URL `/api/v1`, credentials support, and JWT request interceptors. |
| **Icons & Styling** | **Lucide React + Vanilla CSS / Tailwind 4** | Glassmorphism aesthetics, dark/light theme switching, custom design system (`Card`, `Badge`, `Modal`, `Field`). |
| **Backend Runtime** | **Node.js (v24+) + TypeScript (v5)** | Strongly-typed server execution environment. |
| **API Framework** | **Express.js (v4)** | Modular REST routing, JSON body parsing, cookie parsing, and central error handling. |
| **Database ORM** | **Prisma ORM (v6)** | Type-safe query builder, migration engine, and automated TypeScript client generation. |
| **Database** | **PostgreSQL 16 / SQLite** | Relational data persistence with foreign keys and unique constraint guarantees. |
| **Authentication** | **JWT (JSON Web Tokens)** | Access tokens (1 day) + httpOnly refresh token cookies stored hashed in `Session` table. |
| **Security & Middleware** | **Helmet, Express Rate Limit, BcryptJS** | Protection against XSS, clickjacking, brute-force requests, and password vulnerability. |
| **Containerization** | **Docker & Docker Compose** | Isolated containers for PostgreSQL, Redis, and API services. |

---

## 4. Project Directory Structure

```
kestrel-college/
├── docker-compose.yml             # Docker stack definition (Postgres, Redis, API)
├── package.json                   # Root dependencies (React, TanStack Query, Axios, Lucide)
├── vite.config.js                 # Vite dev server & bundler configuration
├── info.md                        # Complete project documentation (this file)
│
├── server/                        # Express TypeScript Backend Server
│   ├── .env                       # Environment variables (DATABASE_URL, JWT_SECRET, PORT)
│   ├── package.json               # Backend dependencies (Express, Prisma, Bcrypt, JWT)
│   ├── tsconfig.json              # Backend TypeScript compiler settings
│   │
│   ├── prisma/
│   │   ├── schema.prisma          # Database schema covering 15 core entities
│   │   ├── seed.ts                # Database seed script for initial datasets
│   │   └── dev.db                 # SQLite local development database file
│   │
│   └── src/
│       ├── index.ts               # Express server entry point & middleware stack
│       ├── prisma.ts              # Prisma Client singleton instance
│       ├── controllers/           # Business logic controllers (auth, events, admin, etc.)
│       ├── middleware/            # JWT authentication & audit logging guards
│       └── routes/                # Express router definitions (/api/v1/*)
│
└── src/                           # Vite React Frontend Source
    ├── main.jsx                   # App root mounting QueryClientProvider & AuthProvider
    ├── index.css                  # Core CSS design system & CSS variables
    │
    ├── components/                # Reusable UI components
    │   ├── Navbar.jsx             # Navigation bar with search, dark mode, user menu
    │   ├── Footer.jsx             # Responsive site footer
    │   ├── RequireAuth.jsx        # Route guard protecting authenticated/admin routes
    │   ├── SearchOverlay.jsx      # Global search modal calling /api/v1/search
    │   └── ui.jsx                 # Core design tokens (Card, PageHeader, Badge, Modal, Field)
    │
    ├── context/                   # Global React State Contexts
    │   ├── AppContext.jsx         # Dark mode, toast notifications, personalization state
    │   └── AuthContext.jsx        # Login, logout, register, profile fetching, role helpers
    │
    ├── hooks/                     # Custom Data Hooks
    │   └── useApiData.js          # TanStack Query hooks for backend API integration
    │
    ├── lib/                       # Utilities & API Client
    │   └── api.js                 # Axios API client configured for http://localhost:5000/api/v1
    │
    └── pages/                     # Application Page Views
        ├── Home.jsx               # Hero, news ticker, feature grid, upcoming events
        ├── Departments.jsx        # Academic departments directory
        ├── DepartmentDetails.jsx  # Individual department overview, labs, faculty
        ├── Events.jsx             # Event catalog with registration modal
        ├── EventDetails.jsx       # Event details & participant registration list
        ├── Clubs.jsx              # Student clubs directory with application modal
        ├── LectureRooms.jsx       # Room schedule viewer & conflict-checked booking form
        ├── Library.jsx            # Book search catalog with borrow/return buttons
        ├── Notices.jsx            # Pinned & category-filtered notice board
        ├── Faculty.jsx            # Faculty directory with expertise filters
        ├── Placements.jsx         # Recruiter showcase & active job placement drives
        ├── Achievements.jsx       # Student & institutional awards spotlight
        ├── Alumni.jsx             # Graduate alumni testimonials & career tracks
        ├── Contact.jsx            # Inquiry submission form
        ├── Login.jsx              # User login page
        ├── Register.jsx           # User registration page
        └── admin/
            └── AdminDashboard.jsx # Admin panel (stats, approval queues, user RBAC, audit logs)
```

---

## 5. Database Schema & Entities

The database schema is defined in [`server/prisma/schema.prisma`](file:///d:/Final_Project/Collage_Full_Stack_Web_Application/kestrel-college-website/kestrel-college/server/prisma/schema.prisma) and maps 15 core entities:

### 1. `User` & `Session`
- Stores registered users with hashed passwords, academic branch, year, avatar, and role (`STUDENT`, `FACULTY`, `CLUB_COORDINATOR`, `ADMIN`).
- `Session` tracks active refresh tokens, expiration timestamps, IP address, and User-Agent headers.

### 2. `Department`, `Faculty`, & `Laboratory`
- `Department`: Code (`CSE`, `IT`, `CYS`, `ECE`, `ME`), name, description, image.
- `Faculty`: Linked to a Department and optionally a `User` account; stores designation, qualifications, publications, expertise array.
- `Laboratory`: Linked to a Department and a Faculty member in charge; stores equipment list and capacity.

### 3. `Club` & `ClubApplication`
- `Club`: Name, category, description, coordinator ID.
- `ClubApplication`: Membership applications submitted by students containing skills, reason, and approval status (`PENDING`, `APPROVED`, `REJECTED`).

### 4. `Event` & `EventRegistration`
- `Event`: Title, category, date, time, venue, description, capacity limit.
- `EventRegistration`: Student registration records. Uses compound unique constraint `@@unique([eventId, email])` to prevent double registrations.

### 5. `Room` & `RoomBooking`
- `Room`: Name (e.g. *Lecture Hall 101*), building, floor, capacity, facilities array.
- `RoomBooking`: Date, start time, end time, booked by, purpose, status (`CONFIRMED`, `CANCELLED`). Overlapping bookings are blocked by server logic.

### 6. `LibraryBook` & `BookLoan`
- `LibraryBook`: Title, author, ISBN (unique), subject, total copies, available copies.
- `BookLoan`: Issued at, due date (14 days), returned at timestamp, fine amount.

### 7. Support & Administrative Tables
- `Achievement`: Student awards, ranks, and institutional recognitions.
- `Notice`: Campus announcements with pin-to-top option.
- `Alumni`: Graduate career highlights and testimonials.
- `GalleryMedia`: Campus photos and event highlights.
- `Recruiter`, `PlacementDrive`, & `PlacementApplication`: Placement recruitment management.
- `ContactMessage`: Messages sent via the Contact page.
- `AuditLog`: Immutable record of user actions (login, role change, room booking, notice creation).

---

## 6. API Reference (`/api/v1`)

### Authentication & User Endpoints
- `POST /api/v1/auth/register` — Create a new user account.
- `POST /api/v1/auth/login` — Authenticate and receive JWT access token + httpOnly refresh cookie.
- `POST /api/v1/auth/logout` — Revoke active session and clear cookies.
- `GET /api/v1/auth/me` — Retrieve current authenticated user profile.

### Public & Student Resource Endpoints
- `GET /api/v1/departments` & `GET /api/v1/departments/:id` — Department details.
- `GET /api/v1/faculty` — Faculty directory with `?departmentId=` and `?search=` filters.
- `GET /api/v1/clubs` & `POST /api/v1/clubs/:id/apply` — Browse clubs and submit application.
- `GET /api/v1/events` & `POST /api/v1/events/:id/register` — Browse events and register.
- `GET /api/v1/rooms` & `POST /api/v1/rooms/:id/book` — Check room schedule and book slot.
- `GET /api/v1/library` & `POST /api/v1/library/:id/borrow` — Search books and issue loan.
- `POST /api/v1/library/loans/:loanId/return` — Return borrowed book.
- `GET /api/v1/notices`, `GET /api/v1/achievements`, `GET /api/v1/alumni`, `GET /api/v1/gallery` — Media and notice feeds.
- `GET /api/v1/placements` & `POST /api/v1/placements/:id/apply` — Placement drives and application.
- `POST /api/v1/contact` — Send contact message.
- `GET /api/v1/search?q=` — Global search across departments, events, clubs, notices, and books.

### Admin Dashboard Endpoints (Requires `ADMIN` or `CLUB_COORDINATOR` Role)
- `GET /api/v1/admin/stats` — Overall system analytics numbers.
- `GET /api/v1/admin/users` — List all registered accounts.
- `PATCH /api/v1/admin/users/:id/role` — Update user role (Admin only).
- `GET /api/v1/admin/club-applications` — View submitted club applications.
- `PATCH /api/v1/admin/club-applications/:id/status` — Approve or reject application.
- `GET /api/v1/admin/contact-messages` — View incoming contact inquiries.
- `GET /api/v1/admin/audit-logs` — Inspect system audit logs (Admin only).
- `POST /api/v1/admin/notices` & `DELETE /api/v1/admin/notices/:id` — Manage notices.
- `POST /api/v1/admin/events` & `DELETE /api/v1/admin/events/:id` — Manage events.

---

## 7. Role-Based Access Control (RBAC) & Pre-Seeded Accounts

The database comes pre-seeded with 4 default accounts for instant testing:

| Role | Email | Password | Allowed Actions |
|---|---|---|---|
| **Admin** | `admin@kestrel.edu` | `admin123` | Full access: CRUD on all modules, update user roles, audit log viewer, admin dashboard. |
| **Club Coordinator** | `coordinator@kestrel.edu` | `coord123` | Admin dashboard access, approve/reject club applications, create club events. |
| **Faculty** | `faculty@kestrel.edu` | `faculty123` | Create department notices, manage lab info, view faculty hub. |
| **Student** | `student@kestrel.edu` | `student123` | Apply for clubs, register for events, book lecture rooms, borrow library books. |
| **Visitor** | *(No login)* | N/A | Browse public campus pages, view schedules, search catalog, send contact form. |

---

## 8. How to Run & Operate the Project

### Prerequisites
- Node.js `v20.0.0` or higher
- npm `v10.0.0` or higher
- *(Optional)* Docker Desktop for PostgreSQL/Redis containers

---

### Running Locally (Zero-Dependency SQLite Mode)

#### 1. Start the Backend API Server
```bash
# Navigate to the server folder
cd server

# Install backend dependencies (if not already installed)
npm install

# Sync SQLite database schema & run seed script
npm run db:push
npm run db:seed

# Start backend dev server
npm run dev
```
The API server will start on **`http://localhost:5000`**.

#### 2. Start the Frontend React Client
```bash
# Open a new terminal in the project root folder
npm install

# Start Vite dev server
npm run dev
```
The frontend will start on **`http://localhost:5173`**.

---

### Building for Production

#### Build Frontend Assets
```bash
npm run build
```
Outputs static bundled files to the root `./dist/` directory.

#### Build Backend TypeScript Server
```bash
cd server
npm run build
```
Compiles TypeScript into pure JavaScript inside `./server/dist/`.

---

### Running via Docker Compose

To run the complete production containerized stack (PostgreSQL + Redis + Express API):

```bash
# In the project root directory
docker-compose up --build
```

This will spin up:
- **PostgreSQL**: `localhost:5432` (`kestrel_db`)
- **Redis**: `localhost:6379`
- **Express API**: `localhost:5000`

---

## 9. Verification & Testing Summary

1. **API Health Check**: `http://localhost:5000/health` returns `{"status":"ok"}`.
2. **Frontend Build**: `npm run build` succeeds with zero errors across all modules.
3. **Database Integrity**: Seed script populates all 15 models with clean relations and default hashed accounts.
