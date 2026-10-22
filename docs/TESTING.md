# TESTING.md — Quality Assurance, Test Architecture & Security Verification
## EDU NEXUS ETHIOPIA: Secondary & Preparatory School Digital Management Platform

---

### 1. TESTING PYRAMID & COVERAGE STANDARDS

To guarantee rock-solid stability and zero regressions in a high-stakes educational environment, EduNexus Ethiopia enforces a multi-tiered testing strategy:

```mermaid
flowchart TD
    E2E["E2E Automated Workflows (Playwright & Supertest)<br/>12 Critical Business Paths"]
    Integration["Integration & Authorization Suites<br/>Multi-Tenant Security, Database Queries, BullMQ Jobs"]
    Unit["Unit Tests (Vitest & Flutter Test)<br/>Calendar Math, Grade Aggregation, DTO Validation, RBAC Guards"]

    E2E --> Integration
    Integration --> Unit
```

#### Coverage Mandates
- **Domain Business Logic & Calculations**: 100% branch coverage (Ethiopian calendar algorithms, GPA calculation, fee balances).
- **Security & Authorization Guards**: 100% path coverage.
- **API Endpoints**: Comprehensive coverage of 200, 400, 401, 403, and 404 paths.

---

### 2. THE 12 CRITICAL WORKFLOW SUITES

Every production release and phase transition must pass automated tests for the 12 non-negotiable user journeys:

#### Suite 1: Administrator Authentication
- **Test Objective**: Authenticate `SCHOOL_ADMIN` using valid credentials, verify issuance of short-lived JWT and HTTP-only refresh token, verify audit log entry creation (`AUTH.LOGIN_SUCCESS`).
- **Edge Cases**: Reject invalid password, lock account after 5 consecutive failures, verify rate limiter response `429 Too Many Requests`.

#### Suite 2: Teacher Authentication & Timetable Resolution
- **Test Objective**: Authenticate `TEACHER`, verify claims contain assigned school and campus, query `/api/v1/teachers/my-schedule` and confirm schedule reflects assigned sections without data leakage.

#### Suite 3: Parent Authentication & Child Association
- **Test Objective**: Authenticate `PARENT`, query `/api/v1/parents/my-children`, verify that only verified linked children are returned, and switching active child context updates authorization headers.

#### Suite 4: Student Authentication & Portal Isolation
- **Test Objective**: Authenticate `STUDENT`, ensure access to personal grades and timetable, assert that attempts to read other students' records return `403 Forbidden`.

#### Suite 5: Student Lifecycle & Enrollment
- **Test Objective**: Execute admission workflow -> create `StudentProfile` -> assign to `Section` via `Enrollment` record for academic year 2017 E.C.
- **Verification**: Student is queryable in section roster; historical academic year link is intact.

#### Suite 6: Daily Attendance Roll-Call & Notification Trigger
- **Test Objective**: Class teacher submits attendance session for Section 10-A with one absent student (`status: ABSENT`).
- **Verification**: Attendance record persisted; background queue enqueues SMS/push notification targeted specifically to the absent student's primary parent.

#### Suite 7: Grade Entry & Calculation Integrity
- **Test Objective**: Subject teacher submits continuous assessment marks (Quiz: 10/10, Mid-Exam: 18/20) for Section 10-A Physics.
- **Verification**: Score validation rejects marks greater than `maxScore`; student semester total recalculates accurately.

#### Suite 8: Parent Viewing Authorized Child's Grade Report
- **Test Objective**: Authenticated parent requests `/api/v1/parents/children/:id/dashboard`.
- **Verification**: Returns marks for Parent's child; requesting an unlinked child ID immediately fails with `403 Forbidden: Ownership Mismatch`.

#### Suite 9: Fee Invoicing & Payment Settlement
- **Test Objective**: Accountant generates monthly tuition invoice (1,500 ETB) for student -> records partial cash payment (1,000 ETB) -> invoice status transitions to `PARTIALLY_PAID` with remaining balance 500 ETB -> records second payment -> invoice status transitions to `PAID` and receipt generated.

#### Suite 10: Assignment Submission Workflow
- **Test Objective**: Teacher creates assignment with deadline -> Student uploads submission file before deadline -> Teacher reviews and marks submission with feedback -> Student views feedback.

#### Suite 11: Security Authorization & RBAC Failure
- **Test Objective**: A user with role `STUDENT` attempts to execute `POST /api/v1/grades/batch`.
- **Verification**: Request is intercepted by `RolesGuard` and immediately rejected with `403 Forbidden` without executing any database queries.

#### Suite 12: Tenant Isolation Penetration Test
- **Test Objective**: `SCHOOL_ADMIN` of School A (`ENS-AA-001`) sends a request to modify a student belonging to School B (`ENS-OR-002`) by passing School B's student UUID.
- **Verification**: System rejects the transaction with `403 Forbidden` / `404 Not Found`; no data cross-contamination occurs; audit alarm logged.

---

### 3. ETHIOPIAN CALENDAR TEST HARNESS

Unit tests must explicitly validate edge conditions in the Ethiopian Ge'ez calendar math:

```typescript
describe('EthiopianCalendarEngine', () => {
  it('correctly converts Ethiopian New Year (Meskerem 1, 2017) to Gregorian (Sept 11, 2024)', () => {
    const gregDate = ethiopianToGregorian(2017, 1, 1);
    expect(gregDate.toISOString().split('T')[0]).toBe('2024-09-11');
  });

  it('correctly handles Pagumē 6 on an Ethiopian leap year (2015 E.C. -> Sept 11, 2023)', () => {
    const isLeap = isEthiopianLeapYear(2015);
    expect(isLeap).toBe(true);
    const gregDate = ethiopianToGregorian(2015, 13, 6);
    expect(gregDate.toISOString().split('T')[0]).toBe('2023-09-11');
  });

  it('correctly rejects invalid Pagumē 6 on non-leap years (2016 E.C.)', () => {
    expect(() => ethiopianToGregorian(2016, 13, 6)).toThrow('Pagume has only 5 days in non-leap year 2016');
  });
});
```

---

### 4. TEST EXECUTION SCRIPTS & CI PIPELINE

```json
{
  "scripts": {
    "test": "pnpm --filter @edunexus/api test",
    "test:unit": "vitest run --dir test/unit",
    "test:integration": "vitest run --dir test/integration",
    "test:e2e": "vitest run --dir test/e2e",
    "test:security": "vitest run test/security/tenant-isolation.spec.ts",
    "test:cov": "vitest run --coverage"
  }
}
```
