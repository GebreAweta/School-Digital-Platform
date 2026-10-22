# ARCHITECTURE.md — System Architecture & Technical Design
## EDU NEXUS ETHIOPIA: Secondary & Preparatory School Digital Management Platform

---

### 1. HIGH-LEVEL SYSTEM TOPOLOGY

EduNexus Ethiopia is structured as an enterprise-grade, high-performance monorepo utilizing **pnpm workspaces**. The system decouples the presentation clients (Web and Mobile) from the core business domain via a robust, modular NestJS REST API and event-driven background processor.

```mermaid
flowchart TB
    subgraph Clients["Presentation Layer"]
        Web["Web Portal<br/>(Next.js 15+ App Router, Tailwind, shadcn/ui)"]
        Mobile["Mobile App<br/>(Flutter / Dart - Android & iOS)"]
    end

    subgraph Gateway["Edge & Gateway"]
        Nginx["Reverse Proxy / TLS 1.3 / Rate Limiter"]
    end

    subgraph CoreBackend["Backend Domain (apps/api - NestJS)"]
        AuthGuards["Auth & RBAC / ABAC Guards"]
        TenantContext["Tenant Context Interceptor"]
        Modules["Modular Domain Services<br/>(Auth, Academic, Finance, Attendance, etc.)"]
        PrismaExt["Prisma Client with Auto Tenant Scoping"]
    end

    subgraph AsyncInfra["Asynchronous & Storage Layer"]
        RedisMQ["Redis BullMQ Queues<br/>(PDFs, SMS/Push, Fee Cycles)"]
        Postgres[(PostgreSQL 16+ Primary Database)]
        DocStorage["Encrypted Object / Local Storage"]
    end

    subgraph ExternalServices["External Providers"]
        Telebirr["Telebirr / CBE Birr / Chapa API"]
        SMSGateway["Ethio Telecom / SMS Gateway"]
        LLMProvider["AI LLM Provider (Gemini / Anthropic / Local)"]
    end

    Web -->|HTTPS / WSS| Nginx
    Mobile -->|HTTPS / WSS| Nginx
    Nginx --> AuthGuards
    AuthGuards --> TenantContext
    TenantContext --> Modules
    Modules --> PrismaExt
    PrismaExt --> Postgres
    Modules --> RedisMQ
    Modules --> DocStorage
    RedisMQ --> SMSGateway
    Modules --> Telebirr
    Modules --> LLMProvider
```

---

### 2. WORKSPACE STRUCTURE & REPOSITORY REORGANIZATION

```text
school-digital-platform/
├── apps/
│   ├── api/                    # NestJS REST & WebSocket API
│   │   ├── src/
│   │   │   ├── common/         # Guards, interceptors, decorators, filters
│   │   │   ├── modules/        # 25+ isolated domain modules
│   │   │   │   ├── auth/
│   │   │   │   ├── tenants/    # Schools & campuses
│   │   │   │   ├── users/
│   │   │   │   ├── academic/   # Years, terms, grades, subjects, curriculum
│   │   │   │   ├── students/
│   │   │   │   ├── parents/
│   │   │   │   ├── teachers/
│   │   │   │   ├── attendance/
│   │   │   │   ├── timetable/
│   │   │   │   ├── assignments/
│   │   │   │   ├── exams/
│   │   │   │   ├── grades/
│   │   │   │   ├── finance/
│   │   │   │   ├── library/
│   │   │   │   ├── transport/
│   │   │   │   ├── hr/
│   │   │   │   ├── communications/
│   │   │   │   ├── documents/
│   │   │   │   ├── ai/
│   │   │   │   └── audit/
│   │   │   └── app.module.ts
│   │   ├── test/
│   │   └── package.json
│   │
│   ├── web/                    # Next.js 15+ App Router Frontend
│   │   ├── src/
│   │   │   ├── app/            # App Router (auth, dashboards, portal)
│   │   │   │   ├── (auth)/
│   │   │   │   ├── (dashboard)/
│   │   │   │   │   ├── admin/
│   │   │   │   │   ├── teacher/
│   │   │   │   │   ├── student/
│   │   │   │   │   ├── parent/
│   │   │   │   │   ├── accountant/
│   │   │   │   │   └── librarian/
│   │   │   │   └── api/
│   │   │   ├── components/     # UI components (shadcn/ui + custom)
│   │   │   ├── hooks/          # React hooks (queries, mutations)
│   │   │   ├── lib/            # Utilities, i18n, calendar conversion
│   │   │   └── styles/
│   │   └── package.json
│   │
│   └── mobile/                 # Flutter Cross-Platform Application
│       ├── lib/
│       │   ├── core/           # Theme, network, storage, calendar
│       │   ├── features/       # Auth, dashboard, attendance, grades, fees
│       │   └── main.dart
│       └── pubspec.yaml
│
├── packages/
│   ├── database/               # Prisma schema, migrations, seeders
│   │   ├── prisma/
│   │   │   └── schema.prisma
│   │   └── src/index.ts
│   │
│   ├── shared/                 # Shared DTOs, Zod schemas, Ethiopian calendar math
│   │   ├── src/
│   │   │   ├── types/
│   │   │   ├── calendar/
│   │   │   └── validation/
│   │   └── package.json
│   │
│   └── config/                 # Shared ESLint, Prettier, TypeScript configs
│
├── docs/                       # Project Source of Truth Documentation
├── docker/                     # Dockerfiles & deployment configurations
├── AGENTS.md                   # Multi-agent operating guidelines
├── docker-compose.yml          # Local infra (Postgres, Redis, Mailpit)
├── pnpm-workspace.yaml         # Monorepo configuration
└── package.json                # Root package configuration
```

---

### 3. BACKEND MODULAR ARCHITECTURE (NestJS)

To prevent code degradation into an uncontrolled monolithic structure, each domain module strictly adheres to Hexagonal / Clean Architecture boundaries:

```text
[Module Name]/
├── controllers/          # HTTP & WebSocket endpoints (Input Adapters)
├── dtos/                 # Input Validation with class-validator & Zod
├── services/             # Core business logic (Use Cases)
├── repositories/         # Data access via Prisma with tenant filtering
├── entities/             # TypeScript domain models
├── events/               # Domain events dispatched to BullMQ or EventBus
└── [module].module.ts    # Module configuration & public interface exports
```

#### Module Isolation Rules
1. **No Cross-Module Database Access**: Module `A` must never directly import the Prisma delegate of Module `B` to mutate its tables. Module `A` must inject `BService` or dispatch a domain event.
2. **Encapsulated Queries**: All database queries must live inside domain services or dedicated repository classes, never in controllers.
3. **Audit Trail by Default**: Any mutating service method (`create`, `update`, `delete`, `changeStatus`) emits an audit log event asynchronously.

---

### 4. MULTI-TENANCY & TENANT ISOLATION ARCHITECTURE

EduNexus Ethiopia utilizes a **Single Database with Discriminator Column (`schoolId`)** enhanced with **Prisma Client Extensions**:

#### 4.1 Tenant Context Resolution
```mermaid
sequenceDiagram
    participant Client as Web / Mobile Client
    participant Guard as TenantAuthGuard
    participant Context as RequestContextHolder
    participant Service as DomainService
    participant Prisma as Extended PrismaClient
    participant DB as PostgreSQL Database

    Client->>Guard: Request with Bearer JWT
    Guard->>Guard: Verify JWT signature & extract { userId, schoolId, role }
    Guard->>Context: Store current TenantContext
    Guard->>Service: Forward request
    Service->>Prisma: student.findMany({ where: { status: 'ACTIVE' } })
    Prisma->>Prisma: Intercept query & inject schoolId from TenantContext
    Prisma->>DB: SELECT * FROM "Student" WHERE "schoolId" = $1 AND "status" = 'ACTIVE'
    DB-->>Prisma: Scoped results
    Prisma-->>Service: Scoped results
    Service-->>Client: 200 OK Response
```

#### 4.2 Security Rules for Multi-Tenancy
- **Untrusted Client Inputs**: If a client sends `{ schoolId: "school-123" }` in the URL or payload, it is rejected or replaced with the token's authenticated `schoolId`, unless the actor possesses the `SUPER_ADMIN` platform-wide claim.
- **Tenant Mismatch Detection**: Attempting to link an entity from School A (e.g., Section A) to an entity from School B (e.g., Student B) throws a `403 Forbidden: Tenant Isolation Mismatch`.

---

### 5. WEB FRONTEND ARCHITECTURE (Next.js 15+ App Router)

#### 5.1 Route Hierarchy
- `/(auth)`: `/login`, `/forgot-password`, `/reset-password`, `/mfa`
- `/(dashboard)/admin`: School analytics, user provisioning, academic setups, fees, audits
- `/(dashboard)/teacher`: Assigned sections, live timetable, digital attendance roll-call, grade entry, assignment builder
- `/(dashboard)/student`: Personal timetable, assignments, grade reports, AI study assistant
- `/(dashboard)/parent`: Child switcher, live attendance alerts, report cards, fee payment portal (Telebirr/CBE)
- `/(dashboard)/accountant`: Fee schedules, invoicing, offline/online payment receipts, revenue analytics
- `/(dashboard)/librarian`: Book inventory, borrowing kiosk, overdue tracking

#### 5.2 State & Data Fetching
- **Server Components (RSC)**: Used for initial layout rendering, static shell generation, and protected auth handshakes.
- **TanStack Query (React Query)**: Used for all dynamic client-side queries, mutations, background refetching, and optimistic UI updates.
- **Zustand**: Client-only lightweight storage for active child selection (Parent role), UI locale (`en` vs `am`), and theme.

---

### 6. MOBILE CLIENT ARCHITECTURE (Flutter & Dart)

- **Single Codebase, Role-Based Experience**: One unified Flutter application dynamically configures its navigation drawer and tab structure based on the authenticated user's role (`STUDENT`, `PARENT`, `TEACHER`).
- **Offline-First Synchronization**:
  - Local database powered by **Drift (SQLite)**.
  - Teachers can take attendance offline in areas with spotty network coverage.
  - A background sync worker uploads queued attendance records once internet connectivity is restored.
- **Push Notification Integration**: Firebase Cloud Messaging (FCM) client listening for critical triggers (attendance absence, emergency announcements, grade publications).

---

### 7. ASYNCHRONOUS BACKGROUND JOBS (BullMQ & Redis)

Dedicated worker processes handle heavy operations without blocking the HTTP event loop:
1. `pdf-generation-queue`: Generating high-resolution semester report cards, transcripts, and fee receipts via Puppeteer / PDFKit.
2. `notifications-queue`: Dispatching multi-channel communications (Ethio Telecom SMS, Telegram messages, emails).
3. `billing-cycle-queue`: Automated monthly tuition invoice generation on the 1st of each Ethiopian month (e.g., *Meskerem 1*).
4. `audit-flush-queue`: Bulk buffering and writing of high-frequency audit logs to PostgreSQL.
