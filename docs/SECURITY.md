# SECURITY.md — Security Architecture, RBAC/ABAC & Threat Mitigation
## EDU NEXUS ETHIOPIA: Secondary & Preparatory School Digital Management Platform

---

### 1. SECURITY PILLARS & ZERO-TRUST MODEL

EduNexus Ethiopia operates under a strict **Zero-Trust Security Architecture**. Every inbound request must be explicitly authenticated, tenant-isolated, authorized at both role and resource ownership levels, and validated before touching any persistence layer.

```mermaid
flowchart TD
    Req[Inbound HTTP / WS Request] --> RateLimiter[NestJS Throttler<br/>Rate Limiting & Brute-Force Shield]
    RateLimiter --> HelmetSec[Security Headers & Helmet<br/>HSTS, CSP, X-Frame-Options]
    HelmetSec --> JWTGuard[JWT Authentication Guard<br/>Signature & Expiration Check]
    JWTGuard --> TenantGuard[Tenant Context Guard<br/>Injects & Verifies schoolId]
    TenantGuard --> RBACGuard[Role-Based Guard<br/>RoleType Authorization]
    RBACGuard --> ABACGuard[Attribute/Ownership Guard<br/>Resource-Level Permission Check]
    ABACGuard --> ValidationPipe[Validation Pipe<br/>Zod & class-validator Sanitization]
    ValidationPipe --> DomainService[Domain Service Logic]
    DomainService --> PrismaExt[Prisma Extension<br/>Auto-Tenant SQL Enforcement]
    DomainService --> AuditLog[Async Audit Logger<br/>Immutable Activity Recording]
```

---

### 2. AUTHENTICATION & SESSION MANAGEMENT

#### 2.1 Password Hashing Specification
- **Algorithm**: `Argon2id` (v1.3)
- **Memory Cost**: 65,536 KiB (64 MB)
- **Time Cost (Iterations)**: 3 passes
- **Parallelism**: 1 lane
- **Salt**: 16 bytes cryptographically secure random per user
- Plaintext passwords and bcrypt are explicitly prohibited.

#### 2.2 Token Lifecycle & Rotation
- **Access Token**:
  - Format: Compact JWT (RFC 7519)
  - Lifespan: **15 minutes**
  - Payload: `{ sub: userId, schoolId: string, roles: RoleType[], jti: uuid }`
- **Refresh Token**:
  - Lifespan: **7 days**
  - Stored in PostgreSQL `Session` table as a cryptographically hashed string.
  - **Family Rotation**: Each refresh request invalidates the consumed refresh token and issues a new pair. If an already-invalidated refresh token is presented, the entire session family for that user is immediately revoked (**Token Replay Attack Detection**).

#### 2.3 Multi-Factor Authentication (MFA)
- Time-Based One-Time Password (TOTP) conforming to RFC 6238.
- 6-digit codes generated every 30 seconds.
- Stored secrets are encrypted at rest using AES-256-GCM before database insertion.

---

### 3. MULTI-TENANT ISOLATION & OBJECT-LEVEL AUTHORIZATION

#### 3.1 Tenant Isolation Protocol
1. **Never Trust Client Tenant Identifiers**: The backend never queries data using a `schoolId` passed in query parameters, headers, or request bodies from non-admin clients.
2. **Context Injection**: The `TenantContextInterceptor` reads the verified `schoolId` from the JWT claims and binds it to the AsyncLocalStorage request context.
3. **Prisma Client Extension Enforcement**:
   Every database query targeting a tenant-scoped model is intercepted. The `where` clause is automatically augmented:
   ```typescript
   // Developer writes:
   prisma.studentProfile.findUnique({ where: { id: studentId } });
   
   // Executed SQL automatically enforces:
   SELECT * FROM "StudentProfile" 
   JOIN "User" ON "StudentProfile"."userId" = "User"."id"
   WHERE "StudentProfile"."id" = $1 AND "User"."schoolId" = $tenantContextSchoolId;
   ```

#### 3.2 Resource Ownership Verification (ABAC)
- **Parent Access**: A `PARENT` can only query marks, attendance, and invoices of students where an active record exists in `ParentStudentRelation`:
  ```typescript
  async checkParentAccess(parentId: string, studentId: string): Promise<boolean> {
    const relation = await prisma.parentStudentRelation.findUnique({
      where: { parentId_studentId: { parentId, studentId } }
    });
    if (!relation) throw new ForbiddenException('Access denied to unlinked student record');
    return true;
  }
  ```
- **Teacher Access**: A `TEACHER` can only submit attendance or enter marks for sections and subjects they are actively assigned to in `TeacherSubject` or `TimetableEntry`.
- **Student Access**: A `STUDENT` can only view their own submissions, marks, and attendance logs (`userId === authenticatedUser.id`).

---

### 4. OWASP TOP 10 MITIGATION DIRECTIVES

#### 4.1 Broken Access Control & IDOR
- Unconditional server-side authorization checks on all REST endpoints and WebSocket events.
- Client UI hiding is treated purely as UX convenience, never as a security boundary.

#### 4.2 Injection Prevention (SQL, NoSQL, OS Command)
- **Zero Raw SQL Strings**: Prisma ORM parameterized queries are mandatory. Direct `$queryRawUnsafe` calls are strictly banned.
- **DTO Whitelisting**: NestJS global `ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true })` ensures stripped excess payload properties, defeating Mass Assignment vulnerabilities.

#### 4.3 Sensitive Data Exposure & Masking
- The following fields are never returned in API responses:
  - `passwordHash`
  - `mfaSecret`
  - `refreshToken`
  - Unmasked student medical conditions (restricted exclusively to `COUNSELOR` and authorized `SCHOOL_ADMIN`).
- Passwords and tokens are explicitly stripped before recording metadata into `AuditLog`.

#### 4.4 Insecure File Upload Pipeline
1. **Magic Bytes Analysis**: Client-supplied file extensions and MIME types (`Content-Type`) are treated as untrusted. Files are inspected using header magic bytes (e.g. verifying `\xFF\xD8\xFF` for JPEG, `%PDF-` for PDF).
2. **Path Traversal Protection**: Uploaded files are renamed with cryptographically generated UUIDs before disk/bucket placement (`${uuidv4()}.${safeExt}`). No client-supplied filename is ever used in disk path resolution.
3. **Strict Size Quotas**: Max 2MB for avatar photos; max 10MB for student homework submissions and official documents.
4. **Execution Prevention**: The upload directory is served with `X-Content-Type-Options: nosniff` and script execution (`.php`, `.sh`, `.exe`, `.js`) is disabled at the web server / reverse proxy layer.

#### 4.5 Rate Limiting & Brute-Force Defense
- Configured via `@nestjs/throttler`:
  - Global API: 100 requests per minute per IP.
  - `/api/v1/auth/login`: 5 failed attempts per 5 minutes per IP triggers a 15-minute temporary IP block.
  - `/api/v1/ai/*`: 10 requests per minute per authenticated user to prevent API quota exhaustion.

---

### 5. IMMUTABLE AUDIT TRAIL LOGGING

Every security-sensitive or mutating transaction writes to the append-only `AuditLog` table:
- **Events Logged**:
  - `AUTH.LOGIN_SUCCESS`, `AUTH.LOGIN_FAILED`, `AUTH.PASSWORD_CHANGED`
  - `GRADE.SUBMITTED`, `GRADE.MODIFIED`, `GRADE.LOCKED`
  - `ATTENDANCE.RECORDED`, `ATTENDANCE.AMENDED`
  - `FINANCE.PAYMENT_COLLECTED`, `FINANCE.INVOICE_CANCELLED`
  - `USER.ROLE_ASSIGNED`, `USER.DEACTIVATED`
  - `STUDENT.STATUS_PROMOTED`, `STUDENT.TRANSFERRED`
- **Audit Record Integrity**: Audit logs contain `actorId`, `schoolId`, `action`, `resource`, `resourceId`, `ipAddress`, `userAgent`, and a sanitized `metadata` JSON diff (`{ before, after }`).
- Direct deletion or modification of `AuditLog` records is prevented by database privileges.
