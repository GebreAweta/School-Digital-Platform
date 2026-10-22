# PRODUCT-REQUIREMENTS.md — Product Requirements Document (PRD)
## EDU NEXUS ETHIOPIA: Secondary & Preparatory School Digital Management Platform

---

### 1. EXECUTIVE SUMMARY & SYSTEM VISION

**EduNexus Ethiopia** is a specialized, production-grade School Digital Operating System designed for secondary and preparatory schools across Ethiopia (Grades 9 through 12), with architectural capacity to scale from a single comprehensive high school to a national multi-school cloud SaaS infrastructure.

The platform bridges the communication, administrative, and pedagogical gap between school administrators, principals, academic coordinators, teachers, students, parents, accountants, librarians, counselors, transport managers, and HR staff.

Unlike standard generic school CRMs, EduNexus Ethiopia directly embraces the structural, cultural, and operational realities of the Ethiopian education system:
- **Ethiopian Educational Structure**: Secondary Education (Grade 9 & 10 general curriculum) and Preparatory Education (Grade 11 & 12 categorized into Natural Science and Social Science streams), geared towards the Ethiopian Secondary School Leaving Certificate Examination (ESSLCE / Grade 12 National Exam).
- **Dual-Calendar Engine**: Dual-representation of time supporting both the Ethiopian Ge'ez Calendar (*12 months of 30 days + Pagumē of 5 or 6 days*) and the international Gregorian calendar, while maintaining canonical ISO-8601 timestamps in persistent storage.
- **Ethiopian Payment Gateways**: Integration-ready billing for Ethio Telecom's **Telebirr**, Commercial Bank of Ethiopia's **CBE Birr**, and fintech aggregator **Chapa**.
- **Multilingual Localization**: Native support for **Amharic (አማርኛ)** and **English**, architected for extensible translation into **Afaan Oromoo**, **Tigrinya**, and **Somali**.
- **Bandwidth Resilience**: Optimized for varied connectivity conditions across Ethiopian regional states with low-data payloads, aggressive caching, and an offline-capable mobile architecture.

---

### 2. TARGET USER PERSONAS & ROLE MATRIX

| Role Identifier | Title | Primary Operational Domain | Authorization Scope |
| :--- | :--- | :--- | :--- |
| `SUPER_ADMIN` | Platform Super Administrator | Multi-tenant provisioning, platform monitoring, system configuration | Global (all schools) |
| `SCHOOL_ADMIN` | School Tenant Administrator | School configuration, staff accounts, terms, master academic setups | Entire Tenant School |
| `PRINCIPAL` | School Principal | Executive academic leadership, final grade sign-offs, school reporting | Read all, approve critical school actions |
| `VICE_PRINCIPAL` | Vice Principal | Daily operational oversight, academic/discipline management | School-wide operations & discipline |
| `ACADEMIC_COORDINATOR`| Academic Coordinator | Timetabling, curriculum streams, exams, teacher allocations | Academic department & grade streams |
| `TEACHER` | Subject Teacher | Lesson delivery, attendance, assignment grading, exam mark entry | Assigned classes and subjects |
| `CLASS_TEACHER` | Homeroom / Class Teacher | Section attendance, conduct grading, term report card collation | Homeroom section & students |
| `STUDENT` | Secondary/Prep Student | Coursework, submissions, viewing timetable, grades, AI tutor | Self context only |
| `PARENT` | Parent / Legal Guardian | Monitoring attendance, report cards, fees, teacher messaging | Linked verified children only |
| `ACCOUNTANT` | School Bursar / Accountant | Fee schedules, invoices, payments, cash reconciliations, receipts | Finance domain only (no student medical/grades) |
| `LIBRARIAN` | School Librarian | Cataloging, book loans, return tracking, overdue fines | Library domain |
| `COUNSELOR` | Student Counselor | Student guidance, pastoral care, confidential welfare records | Student welfare (confidential isolation) |
| `HR_MANAGER` | Human Resources Manager | Staff profiles, attendance, contracts, leave applications | Staff/HR domain only |
| `TRANSPORT_MANAGER` | Transport Administrator | School buses, routes, drivers, student pickup/drop allocations | Transport domain |

---

### 3. COMPREHENSIVE PLATFORM CAPABILITIES (50 CORE MODULES)

#### 3.1 Student Management
- Comprehensive profile: Student ID, regional admission number, full name (first, father, grandfather names in English and Amharic), gender, date of birth (dual display), photo, residential Kebele/Woreda/Sub-city, emergency contact details.
- Enrollment history tracking across academic years and sections. Students are **never** hard-linked statically to a single class entity.
- Disciplinary record tracking with sanction levels and pastoral notes.
- Student achievement and co-curricular awards catalog.

#### 3.2 Parent / Guardian Management
- Multi-child relationship mapping: A parent profile can securely link to multiple children enrolled in the same school or across different schools on the platform.
- Verification status, relationship type (*Father, Mother, Legal Guardian, Sponsor*), emergency contact designation.
- Dedicated parent portal with child-switching dropdown.

#### 3.3 Teacher Management
- Teacher profile with qualifications, employment status, specialization (e.g., *Physics, Amharic, Mathematics, History*).
- Workload tracking: Weekly assigned teaching periods, subject-to-class matrix.
- Class teacher (homeroom) assignments per section and academic year.

#### 3.4 Staff & HR Management
- Unified staff registry for administrative, maintenance, transport, and security personnel.
- Leave management: Application, approval hierarchy, balance tracking (annual, sick, bereavement, maternity).
- Basic payroll record tracking and contract management.

#### 3.5 School & Campus Administration
- Support for single-school multi-campus setups (e.g., Primary Campus vs. Secondary/Prep Campus).
- Academic year definitions (e.g., *2017 E.C. / 2024-2025 G.C.*).
- Semester / Term lifecycle: Semester 1, Semester 2, with status transitions (*Draft, Active, Finalizing, Closed*).

#### 3.6 Academic Structure & Streams
- Grades: Grade 9, Grade 10, Grade 11, Grade 12.
- Stream specializations in Grades 11 and 12:
  - **Natural Science Stream**: Mathematics, Physics, Chemistry, Biology, Technical Drawing/ICT, English, Civics.
  - **Social Science Stream**: Mathematics, History, Geography, Economics, General Business, English, Civics.
- Section management: Section naming (e.g., *Grade 10-A, 11-Natural-B*), room capacity, assigned homeroom teacher.

#### 3.7 Subject & Curriculum Management
- Subject definitions, credit weights / weekly period counts.
- Curriculum syllabus topics, chapter breakdowns, and learning objectives aligned with the Ethiopian Ministry of Education (MoE) curriculum framework.

#### 3.8 Enrollment Management
- Formal enrollment records per student per academic year, semester, and section.
- Transfer in / Transfer out workflow with status validation and historical preservation.
- Promotion workflow: End-of-year automated or manual promotion engine based on academic pass criteria.

#### 3.9 Student & Teacher Attendance
- Daily section attendance taken by homeroom teacher.
- Subject-period attendance taken by individual subject teachers.
- Attendance statuses: *Present, Absent, Late, Excused, Suspended*.
- Parent automated notification trigger upon unexcused absence.
- Teacher biometric/digital check-in and class attendance compliance analytics.

#### 3.10 Timetable Management
- Smart scheduling engine preventing:
  - Teacher double booking across sections.
  - Classroom double booking.
  - Class section overlapping period assignments.
- Period slot configuration (morning sessions, break periods, afternoon lab periods).
- PDF export and student/teacher calendar synchronization.

#### 3.11 Assignments & Homework
- Creation with attachments (PDF, DOCX, images up to 10MB).
- Deadlines, rubric definitions, and class/section targeting.
- Digital submission portal for students with timestamp verification.
- Teacher feedback and grading interface.

#### 3.12 Examinations, Assessments & Grades
- Multi-tier assessment structure:
  - Continuous Assessment: Quizzes (10%), Homework/Assignments (10%), Mid-Semester Exam (20%), Project/Practical (10%).
  - Summative Assessment: Final Semester Examination (50%).
- Configurable grading schemes (Percentage to Letter Grade: A, B, C, D, F; GPA 4.0 scale).
- Grade lock workflow: Teachers submit grades, Academic Coordinator reviews, Principal locks to prevent tampering.

#### 3.13 Report Cards & Academic Transcripts
- Automated calculation of semester averages, subject totals, class ranks (if permitted by school policy).
- Official printable Report Card with school seal watermark, conduct score, teacher remarks, and dual-calendar date.
- Multi-year official Academic Transcript generation for university entrance or student transfers.

#### 3.14 Finance, Invoicing & School Fees
- Fee structure by grade level: Registration fee, monthly tuition fee, lab fee, transport fee, uniform/book fee.
- Automated monthly invoice generation with discount and scholarship support.
- Payment processing: Integration with Telebirr, CBE Birr, Chapa, and manual cash receipt reconciliation.
- Partial payment tracking, overdue balance reminders, and official printable receipt generation.

#### 3.15 Library Management
- Cataloging with ISBN, title, author, edition, category, shelf location.
- Copy inventory management (barcode/accession number tracking).
- Lending management: Issue, return, renewal, overdue fine calculation.

#### 3.16 Communication, Announcements & Internal Messaging
- School-wide, grade-specific, and section-specific announcements.
- Two-way teacher-parent messaging with privacy guards (no personal phone numbers exposed).
- Multi-channel notification pipeline: In-app real-time toasts, Web push notifications, SMS alerts via Ethio Telecom/Safaricom gateway, Telegram bot integration.

#### 3.17 Transport Management
- Bus routes, designated pickup/drop-off stops with scheduled arrival times.
- Vehicle registration, maintenance tracking, driver and conductor profiles.
- Student bus allocation and daily boarding logs.

#### 3.18 Document Management & Certificates
- Secure cloud/local document vault for student birth certificates, previous school transcripts, national ID copies.
- Automated certificate generator: Transfer Certificate (ስንብት ወረቀት), Certificate of Completion, Award Certificates with QR code verification.
- School ID card generation with photo, barcode, and emergency details.

#### 3.19 Security, Audit & Access Control
- Fine-grained Role-Based Access Control (RBAC) paired with Attribute-Based Access Control (ABAC).
- Comprehensive immutable audit trail logging all sensitive updates (grades, finances, logins, permission updates).
- OWASP Top 10 compliance: Argon2id password hashing, JWT refresh token rotation, rate limiting, and brute-force protection.

#### 3.20 AI Educational Assistant
- Teacher tools: Lesson plan generator conforming to Ethiopian MoE syllabus, automatic quiz generator with Bloom's taxonomy, assignment rubric drafting.
- Student tools: Socratic tutor for natural and social sciences, exam preparation revision generator.
- Strict security guardrail: Zero direct database query execution by AI; structured context filtering with PII stripping.

---

### 4. ETHIOPIAN LOCALIZATION & DOMAIN SPECIFICS

#### 4.1 Ge'ez Calendar Engine
- The Ethiopian calendar consists of 12 months of 30 days each (*Meskerem, Tikimt, Hidar, Tahsas, Tir, Yakatit, Magabit, Miyazya, Ginbot, Sene, Hamle, Nehase*) plus a 13th month of 5 days (*Pagumē*, 6 days in a leap year).
- Gregorian to Ethiopian conversion must be dynamic, deterministic, and bidirectional.
- Canonical storage: PostgreSQL `TIMESTAMPTZ` / `DATE` in ISO Gregorian. Presentation formatting converts to Ethiopian date strings (e.g., `መስከረም 1, 2017 ዓ.ም.`).

#### 4.2 Language Support (i18n)
- Primary UI languages: **English** and **Amharic (አማርኛ)**.
- Translatable message dictionaries in JSON format with locale switching on frontend and mobile.
- Support for Ge'ez script typography (e.g., Noto Sans Ethiopic font family).

---

### 5. NON-FUNCTIONAL REQUIREMENTS (NFR)

1. **Performance**: Page load < 1.5 seconds on 3G mobile networks. REST API response time < 200ms for 95% of queries.
2. **Scalability**: Capable of handling 50,000+ active concurrent users across multiple school tenants.
3. **Availability**: Target 99.9% uptime with automated health-check endpoints (`/health`, `/ready`).
4. **Data Protection**: Strict isolation between school tenants. Encrypted data in transit (TLS 1.3) and sensitive data at rest.
5. **Mobile Accessibility**: 100% responsive design across phones, tablets, and low-resolution monitors commonly found in school computer labs.
