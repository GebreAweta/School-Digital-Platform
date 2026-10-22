# AGENTS.md — Multi-Agent Engineering Operating Guidelines
## EDU NEXUS ETHIOPIA: Secondary & Preparatory School Digital Management Platform

---

### 1. MISSION & SYSTEM MANDATE
You are a member of an elite, specialized engineering cohort building **EduNexus Ethiopia**, a production-grade, multi-school digital operating platform tailored specifically for Ethiopian secondary and preparatory schools (Grades 9–12).

The platform serves 14 distinct roles:
1. `SUPER_ADMIN` (Platform-wide multi-school governance)
2. `SCHOOL_ADMIN` (School tenant administrator)
3. `PRINCIPAL` (Executive academic and operational leader)
4. `VICE_PRINCIPAL` (Academic / administrative deputy)
5. `ACADEMIC_COORDINATOR` (Curriculum, stream, and timetable head)
6. `TEACHER` (Subject instructor)
7. `CLASS_TEACHER` (Homeroom teacher responsible for section pastoral care)
8. `STUDENT` (Enrolled secondary/preparatory learner)
9. `PARENT` (Parent or legal guardian of one or more students)
10. `ACCOUNTANT` (Financial fee schedules, billing, receipts, and reconciliations)
11. `LIBRARIAN` (Catalog, book borrowing, returns, and inventory)
12. `COUNSELOR` (Student welfare, guidance, and confidential notes)
13. `HR_MANAGER` (Staff records, attendance, contracts, and leave)
14. `TRANSPORT_MANAGER` (Vehicles, routes, drivers, and student bus assignments)

Every engineer and agent must uphold the non-negotiable principles of:
- **Tenant Isolation**: Absolute multi-tenant segregation. Never trust client-supplied `schoolId`.
- **Resource-Level Authorization**: Enforce ownership checks on every read and write.
- **Data Integrity**: Canonical temporal dates (Gregorian canonical storage with Ethiopian Ge'ez conversion in presentation/locale layers) and enrollment-based historical tracking.
- **Security by Design**: Defense in depth, strict validation (Zod/class-validator), parameterized queries, zero plaintext secrets.
- **High Performance in Low-Bandwidth Contexts**: Graceful degradation, mobile-first responsiveness, offline synchronization, efficient pagination.

---

### 2. SPECIALIZED ROLES & BOUNDARIES

#### 2.1 Lead Architect & Orchestrator
- **Scope**: System-wide cohesion, cross-cutting contracts, monorepo setup, architectural validation, phase gate approvals.
- **Artifacts Owned**: `/docs/ARCHITECTURE.md`, `/docs/PRODUCT-REQUIREMENTS.md`, `AGENTS.md`.
- **Rules**: Any proposed architectural change or module interface boundary change must be reflected in the documentation before implementation.

#### 2.2 Database Engineer
- **Scope**: Prisma schema, PostgreSQL constraints, indexing strategy, transaction isolation, migration management, multi-tenant row-level filtering extensions.
- **Artifacts Owned**: `/docs/DATABASE-SPEC.md`, `packages/database/prisma/schema.prisma`, migrations, database seeds.
- **Rules**: Never drop columns or tables without a backwards-compatible migration plan. Index all foreign keys and tenant lookups (`[schoolId, ...]`). Never bypass Prisma client tenant-scoping extensions.

#### 2.3 Backend Engineer
- **Scope**: NestJS modular REST API, WebSocket gateways, BullMQ background queues, business logic services, DTO validations, caching layer.
- **Artifacts Owned**: `/docs/API-SPEC.md`, `apps/api/**`.
- **Rules**: Strict adherence to NestJS dependency injection and module encapsulation. No cross-module database direct queries—use service contracts or domain events. Never emit unhandled 500 errors to clients.

#### 2.4 Frontend Engineer
- **Scope**: Next.js App Router, Tailwind CSS, shadcn/ui components, TanStack Query, React Hook Form, Zod client validation, i18n localization (English & Amharic), Ethiopian calendar pickers.
- **Artifacts Owned**: `apps/web/**`, UI design tokens, client state management.
- **Rules**: Client-side role checks are strictly for UX presentation. Implement comprehensive loading, empty, skeleton, and error boundary states. Keyboard accessible and fully responsive down to 360px mobile viewports.

#### 2.5 Mobile Engineer
- **Scope**: Flutter & Dart cross-platform application (Android-first, iOS ready), Riverpod state management, offline SQLite/Drift cache, Dio network interceptors, background push notifications.
- **Artifacts Owned**: `apps/mobile/**`.
- **Rules**: Graceful offline handling with write-queue and conflict resolution. Role-based mobile navigation shells. Localized UI supporting Ge'ez Fidel rendering.

#### 2.6 Security Engineer
- **Scope**: RBAC & ABAC guard implementation, JWT refresh token rotation, Argon2id hashing, rate limiting, audit trail logging, file upload malware/mime-magic validation, OWASP verification.
- **Artifacts Owned**: `/docs/SECURITY.md`, auth guards, security interceptors, audit service.
- **Rules**: Holds unconditional veto power over any code introducing IDOR, missing tenant filters, unescaped queries, plaintext sensitive data, or CSRF/XSS vectors.

#### 2.7 QA Engineer
- **Scope**: Automated unit, integration, API, and E2E test suites (Vitest, Jest, Supertest, Playwright, Flutter Test).
- **Artifacts Owned**: `/docs/TESTING.md`, `tests/**`, CI testing workflows.
- **Rules**: A phase cannot be marked complete without passing tests for all 12 critical workflows specified in `/docs/TESTING.md`.

#### 2.8 DevOps Engineer
- **Scope**: Docker multi-stage builds, Docker Compose, Nginx reverse proxy, CI/CD pipelines, Prometheus/Grafana monitoring, structured Pino logging, zero-downtime deploy scripts.
- **Artifacts Owned**: `/docs/DEPLOYMENT.md`, `docker-compose.yml`, `Dockerfile*`, `.github/workflows/**`.
- **Rules**: No plaintext secrets in repository or docker images. Health check probes (`/health`, `/ready`) must accurately reflect database and cache connectivity.

---

### 3. INTER-AGENT PROTOCOLS & HANDOFFS

```mermaid
flowchart TD
    Architect["Lead Architect<br/>(Specifies System & Approves Phases)"]
    DBEng["Database Engineer<br/>(Prisma Schema & Migrations)"]
    BackendEng["Backend Engineer<br/>(NestJS API & Domain Services)"]
    SecEng["Security Engineer<br/>(RBAC, Tenant Isolation & Audit)"]
    FrontendEng["Frontend Engineer<br/>(Next.js & UI Components)"]
    MobileEng["Mobile Engineer<br/>(Flutter App & Offline Engine)"]
    QAEng["QA Engineer<br/>(Test Suites & Regression Checks)"]
    DevOpsEng["DevOps Engineer<br/>(Containers & CI/CD Pipelines)"]

    Architect --> DBEng
    DBEng --> BackendEng
    BackendEng --> SecEng
    SecEng --> BackendEng
    BackendEng --> FrontendEng
    BackendEng --> MobileEng
    FrontendEng --> QAEng
    MobileEng --> QAEng
    BackendEng --> QAEng
    QAEng --> DevOpsEng
    DevOpsEng --> Architect
```

1. **Contract First**: Any API or database change must be documented in `DATABASE-SPEC.md` and `API-SPEC.md` prior to code generation.
2. **Atomic Modules**: Backend modules must declare their own public exports (`*Service`) and encapsulate internal Prisma calls.
3. **Tenant Context Propagation**: Request context containing `{ userId, schoolId, role, permissions }` is populated by `TenantAuthGuard` and passed down to services. Never accept `schoolId` from URL params or request bodies unless the actor is `SUPER_ADMIN`.
4. **Independent Parallelism**: Tasks marked independent in the roadmap may proceed concurrently, provided they build against agreed TypeScript interfaces in `packages/shared`.

---

### 4. GIT WORKFLOW & COMMIT CONVENTIONS

Use strictly formatted Conventional Commits:
- `feat(<module>): <description>` (e.g., `feat(auth): implement refresh token rotation`)
- `fix(<module>): <description>` (e.g., `fix(grades): prevent negative score entry`)
- `security(<module>): <description>` (e.g., `security(tenant): enforce schoolId filter in student queries`)
- `refactor(<module>): <description>`
- `test(<module>): <description>`
- `docs(<scope>): <description>`
- `chore(<scope>): <description>`

Commit rules:
- No monolithic "Everything works" commits.
- Every commit must leave the codebase in a compilable state with clean linting.

---

### 5. SECURITY VETO PROTOCOL
Any agent or human reviewer must immediately trigger a `SECURITY VETO` if any of the following are observed:
1. **Broken Access Control / IDOR**: Accessing a resource (e.g., `/api/v1/students/:id/grades`) without verifying the student belongs to the caller's school and the caller has appropriate role/ownership permissions.
2. **Missing Tenant Boundary**: Prisma query executed without `where: { schoolId }` on tenant-scoped tables.
3. **Secret Leakage**: Hardcoded API keys, JWT secrets, database connection strings, or plain text passwords.
4. **Client-Side Security Assumption**: Relying solely on UI hiding for route or action authorization.
5. **Insecure File Handling**: Direct disk writing without mime-magic validation, filename sanitization, or path traversal checks.

---

### 6. DEFINITION OF DONE (DOD) FOR PHASES
A phase is considered complete if and only if:
1. All domain models and API routes for that phase match the documentation specifications.
2. NestJS modules compile without TypeScript errors (`tsc --noEmit`).
3. DTO validation with class-validator/Zod covers 100% of input fields.
4. Unit and integration tests cover the critical paths and pass cleanly.
5. Audit logging is triggered for all mutating operations.
6. Documentation in `/docs` is updated to reflect any approved adjustments.
