# DATABASE-SPEC.md — Relational Data Model & Prisma Specification
## EDU NEXUS ETHIOPIA: Secondary & Preparatory School Digital Management Platform

---

### 1. DATABASE DESIGN PHILOSOPHY & CONVENTIONS

- **Engine**: PostgreSQL 16+ utilizing **Prisma ORM**.
- **Keys & Identifiers**: Standardized on UUIDv4 (`@id @default(uuid())`) or CUIDv2 for distributed scalability and zero enumeration leakage.
- **Auditing Columns**: Every primary entity includes `createdAt` (`TIMESTAMPTZ`) and `updatedAt` (`TIMESTAMPTZ`).
- **Soft Deletion**: Applied selectively using `deletedAt TIMESTAMPTZ?` only on entities where historical audit and financial/academic integrity mandates record retention (e.g., `StudentProfile`, `Enrollment`, `Invoice`, `StudentMark`).
- **Tenant Partitioning**: Every tenant-scoped entity MUST include `schoolId UUID` with a composite index `@@index([schoolId, ...])` to guarantee indexed performance and isolation.
- **Temporal Canonicalization**: All calendar dates are stored in canonical UTC `TIMESTAMPTZ` or Gregorian `DATE`. Ethiopian Ge'ez calendar values are derived dynamically or cached in presentation helper columns (`ethiopianYear`, `ethiopianMonth`, `ethiopianDay`).

---

### 2. ENTITY RELATIONSHIP DIAGRAM (CORE DOMAINS)

```mermaid
erDiagram
    School ||--o{ Campus : has
    School ||--o{ AcademicYear : configures
    AcademicYear ||--o{ Term : contains
    School ||--o{ User : employs_or_enrolls
    User ||--o{ UserRole : assigned
    User ||--o| StudentProfile : "profile as student"
    User ||--o| ParentProfile : "profile as parent"
    User ||--o| TeacherProfile : "profile as teacher"
    
    ParentProfile ||--o{ ParentStudentRelation : links
    StudentProfile ||--o{ ParentStudentRelation : guarded_by
    
    School ||--o{ GradeLevel : defines
    GradeLevel ||--o{ Section : divides_into
    Section ||--o{ Enrollment : registers
    StudentProfile ||--o{ Enrollment : undertakes
    AcademicYear ||--o{ Enrollment : scoped_to
    
    Section ||--o{ TimetableEntry : scheduled_for
    TeacherProfile ||--o{ TimetableEntry : teaches
    Subject ||--o{ TimetableEntry : covers
    
    Section ||--o{ AttendanceSession : conducted_in
    AttendanceSession ||--o{ StudentAttendance : records
    StudentProfile ||--o{ StudentAttendance : marks
    
    Subject ||--o{ Assessment : evaluates
    Section ||--o{ Assessment : assigned_to
    Assessment ||--o{ StudentMark : scores
    StudentProfile ||--o{ StudentMark : receives
    
    School ||--o{ FeeSchedule : sets
    StudentProfile ||--o{ Invoice : billed
    Invoice ||--o{ Payment : settled_by
```

---

### 3. DOMAIN SCHEMAS & PRISMA DATA DEFINITIONS

#### 3.1 Multi-Tenancy & Academic Calendar Structure

```prisma
enum SchoolType {
  GOVERNMENT
  PUBLIC
  PRIVATE
  MISSIONARY
  COMMUNITY
}

model School {
  id              String         @id @default(uuid())
  code            String         @unique // e.g. "ENS-AA-001"
  name            String         // English: "Menelik II Secondary School"
  nameAmharic     String?        // Amharic: "ዳግማዊ ምኒልክ 2ኛ ደረጃ ትምህርት ቤት"
  type            SchoolType     @default(GOVERNMENT)
  email           String         @unique
  phoneNumber     String
  region          String         // e.g. "Addis Ababa", "Oromia", "Amhara"
  subCityOrZone   String         // e.g. "Arada Sub-City"
  woreda          String
  kebele          String?
  logoUrl         String?
  motto           String?
  establishedYear Int?           // Gregorian year
  isActive        Boolean        @default(true)
  settings        Json           @default("{}") // Grading rules, attendance thresholds
  
  campuses        Campus[]
  academicYears   AcademicYear[]
  users           User[]
  gradeLevels     GradeLevel[]
  subjects        Subject[]
  feeSchedules    FeeSchedule[]
  auditLogs       AuditLog[]
  
  createdAt       DateTime       @default(now())
  updatedAt       DateTime       @updatedAt

  @@index([region, subCityOrZone])
}

model Campus {
  id          String   @id @default(uuid())
  schoolId    String
  school      School   @relation(fields: [schoolId], references: [id], onDelete: Cascade)
  name        String   // e.g. "Main Preparatory Campus"
  address     String
  isMain      Boolean  @default(false)
  
  sections    Section[]
  rooms       Room[]
  
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@index([schoolId])
}

model AcademicYear {
  id             String       @id @default(uuid())
  schoolId       String
  school         School       @relation(fields: [schoolId], references: [id], onDelete: Cascade)
  name           String       // e.g. "2017 E.C. (2024-2025 G.C.)"
  ethiopianYear  Int          // 2017
  gregorianStart DateTime     // 2024-09-11
  gregorianEnd   DateTime     // 2025-07-07
  isCurrent      Boolean      @default(false)
  
  terms          Term[]
  enrollments    Enrollment[]
  feeSchedules   FeeSchedule[]
  
  createdAt      DateTime     @default(now())
  updatedAt      DateTime     @updatedAt

  @@unique([schoolId, ethiopianYear])
  @@index([schoolId, isCurrent])
}

enum TermStatus {
  UPCOMING
  ACTIVE
  GRADING
  CLOSED
}

model Term {
  id             String       @id @default(uuid())
  academicYearId String
  academicYear   AcademicYear @relation(fields: [academicYearId], references: [id], onDelete: Cascade)
  name           String       // "Semester 1" / "ሴሚስተር 1"
  termNumber     Int          // 1 or 2
  startDate      DateTime
  endDate        DateTime
  status         TermStatus   @default(UPCOMING)
  
  assessments    Assessment[]
  reportCards    ReportCard[]
  
  createdAt      DateTime     @default(now())
  updatedAt      DateTime     @updatedAt

  @@unique([academicYearId, termNumber])
  @@index([academicYearId, status])
}
```

---

#### 3.2 Identity, Access Control & User Profiles

```prisma
enum RoleType {
  SUPER_ADMIN
  SCHOOL_ADMIN
  PRINCIPAL
  VICE_PRINCIPAL
  ACADEMIC_COORDINATOR
  TEACHER
  CLASS_TEACHER
  STUDENT
  PARENT
  ACCOUNTANT
  LIBRARIAN
  COUNSELOR
  HR_MANAGER
  TRANSPORT_MANAGER
}

model User {
  id                 String          @id @default(uuid())
  schoolId           String?         // Nullable only for global SUPER_ADMIN
  school             School?         @relation(fields: [schoolId], references: [id], onDelete: Restrict)
  username           String          @unique
  email              String?         @unique
  phoneNumber        String?         @unique // National 09... or +2519... format
  passwordHash       String
  isActive           Boolean         @default(true)
  isMfaEnabled       Boolean         @default(false)
  mfaSecret          String?
  lastLoginAt        DateTime?
  
  userRoles          UserRole[]
  studentProfile     StudentProfile?
  parentProfile      ParentProfile?
  teacherProfile     TeacherProfile?
  staffProfile       StaffProfile?
  auditLogs          AuditLog[]      @relation("ActorAuditLogs")
  sessions           Session[]
  
  createdAt          DateTime        @default(now())
  updatedAt          DateTime        @updatedAt
  deletedAt          DateTime?

  @@index([schoolId, isActive])
  @@index([phoneNumber])
}

model UserRole {
  id        String   @id @default(uuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  role      RoleType
  
  createdAt DateTime @default(now())

  @@unique([userId, role])
  @@index([role])
}

model Session {
  id           String   @id @default(uuid())
  userId       String
  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  refreshToken String   @unique
  userAgent    String?
  ipAddress    String?
  expiresAt    DateTime
  isRevoked    Boolean  @default(false)
  
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  @@index([userId, isRevoked])
}
```

---

#### 3.3 Core Academic Structure & Curriculum

```prisma
enum AcademicStream {
  GENERAL          // Grades 9 and 10
  NATURAL_SCIENCE  // Grades 11 and 12
  SOCIAL_SCIENCE   // Grades 11 and 12
}

model GradeLevel {
  id          String         @id @default(uuid())
  schoolId    String
  school      School         @relation(fields: [schoolId], references: [id], onDelete: Cascade)
  levelNumber Int            // 9, 10, 11, 12
  name        String         // "Grade 10" / "10ኛ ክፍል"
  stream      AcademicStream @default(GENERAL)
  
  sections    Section[]
  subjects    Subject[]
  
  createdAt   DateTime       @default(now())
  updatedAt   DateTime       @updatedAt

  @@unique([schoolId, levelNumber, stream])
  @@index([schoolId])
}

model Section {
  id                 String             @id @default(uuid())
  campusId           String
  campus             Campus             @relation(fields: [campusId], references: [id], onDelete: Restrict)
  gradeLevelId       String
  gradeLevel         GradeLevel         @relation(fields: [gradeLevelId], references: [id], onDelete: Restrict)
  name               String             // "Section A" / "ክፍል ሀ"
  capacity           Int                @default(50)
  homeroomTeacherId  String?
  homeroomTeacher    TeacherProfile?    @relation("HomeroomTeacher", fields: [homeroomTeacherId], references: [id])
  
  enrollments        Enrollment[]
  timetableEntries   TimetableEntry[]
  attendanceSessions AttendanceSession[]
  assessments        Assessment[]
  
  createdAt          DateTime           @default(now())
  updatedAt          DateTime           @updatedAt

  @@unique([gradeLevelId, name])
  @@index([campusId])
}

model Subject {
  id               String           @id @default(uuid())
  schoolId         String
  school           School           @relation(fields: [schoolId], references: [id], onDelete: Cascade)
  gradeLevelId     String
  gradeLevel       GradeLevel       @relation(fields: [gradeLevelId], references: [id], onDelete: Restrict)
  code             String           // e.g., "PHY-11-NAT", "MTH-10"
  name             String           // "Physics"
  nameAmharic      String?          // "ፊዚክስ"
  periodsPerWeek   Int              @default(4)
  isElective       Boolean          @default(false)
  
  teacherSubjects  TeacherSubject[]
  timetableEntries TimetableEntry[]
  assessments      Assessment[]
  curriculumTopics CurriculumTopic[]

  createdAt        DateTime         @default(now())
  updatedAt        DateTime         @updatedAt

  @@unique([schoolId, code])
  @@index([schoolId, gradeLevelId])
}

model CurriculumTopic {
  id          String   @id @default(uuid())
  subjectId   String
  subject     Subject  @relation(fields: [subjectId], references: [id], onDelete: Cascade)
  unitNumber  Int      // Unit 1
  title       String   // "Vectors and Motion in Two Dimensions"
  description String?
  periodCount Int      @default(6)

  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@index([subjectId])
}
```

---

#### 3.4 Student, Parent, & Enrollment Lifecycle

```prisma
enum Gender {
  MALE
  FEMALE
}

model StudentProfile {
  id                   String                  @id @default(uuid())
  userId               String                  @unique
  user                 User                    @relation(fields: [userId], references: [id], onDelete: Cascade)
  admissionNumber      String                  @unique // School admission ID, e.g., "ADM/2017/042"
  nationalStudentId    String?                 // Ethiopian MoE National Student Identifier
  firstName            String
  fatherName           String
  grandfatherName      String
  firstNameAmharic     String?
  fatherNameAmharic    String?
  grandfatherNameAmharic String?
  gender               Gender
  dateOfBirth          DateTime                // Canonical Gregorian
  ethiopianBirthDate   String?                 // e.g., "1999-04-12"
  photoUrl             String?
  bloodGroup           String?
  emergencyContactName String
  emergencyContactPhone String
  medicalConditions    String?                 // Confidential, accessed only by Counselor/Nurse/Admin
  
  parentRelations      ParentStudentRelation[]
  enrollments          Enrollment[]
  studentAttendances   StudentAttendance[]
  studentMarks         StudentMark[]
  invoices             Invoice[]
  bookBorrowings       BookBorrowing[]
  disciplinaryRecords  DisciplinaryRecord[]
  
  createdAt            DateTime                @default(now())
  updatedAt            DateTime                @updatedAt
  deletedAt            DateTime?

  @@index([admissionNumber])
  @@index([firstName, fatherName])
}

enum ParentRelationshipType {
  FATHER
  MOTHER
  LEGAL_GUARDIAN
  SPONSOR
}

model ParentProfile {
  id                 String                  @id @default(uuid())
  userId             String                  @unique
  user               User                    @relation(fields: [userId], references: [id], onDelete: Cascade)
  occupation         String?
  workplace          String?
  alternatePhone     String?
  homeAddress        String?
  
  studentRelations   ParentStudentRelation[]
  
  createdAt          DateTime                @default(now())
  updatedAt          DateTime                @updatedAt
}

model ParentStudentRelation {
  id                 String                 @id @default(uuid())
  parentId           String
  parent             ParentProfile          @relation(fields: [parentId], references: [id], onDelete: Cascade)
  studentId          String
  student            StudentProfile         @relation(fields: [studentId], references: [id], onDelete: Cascade)
  relationship       ParentRelationshipType
  isPrimaryContact   Boolean                @default(false)
  hasFinancialCustody Boolean               @default(true)

  createdAt          DateTime               @default(now())

  @@unique([parentId, studentId])
  @@index([studentId])
}

enum EnrollmentStatus {
  ENROLLED
  TRANSFERRED_OUT
  SUSPENDED
  DROPPED_OUT
  GRADUATED
  PROMOTED
  RETAINED
}

// Student is NEVER hardcoded to a class directly; historical status is guaranteed via Enrollment records
model Enrollment {
  id             String           @id @default(uuid())
  studentId      String
  student        StudentProfile   @relation(fields: [studentId], references: [id], onDelete: Restrict)
  academicYearId String
  academicYear   AcademicYear     @relation(fields: [academicYearId], references: [id], onDelete: Restrict)
  sectionId      String
  section        Section          @relation(fields: [sectionId], references: [id], onDelete: Restrict)
  rollNumber     Int?             // Classroom seat/list number
  status         EnrollmentStatus @default(ENROLLED)
  enrolledAt     DateTime         @default(now())
  
  reportCards    ReportCard[]

  createdAt      DateTime         @default(now())
  updatedAt      DateTime         @updatedAt

  @@unique([studentId, academicYearId]) // A student has exactly one enrollment state per academic year
  @@index([sectionId, status])
  @@index([academicYearId])
}
```

---

#### 3.5 Teacher & Staff Architecture

```prisma
model TeacherProfile {
  id                 String             @id @default(uuid())
  userId             String             @unique
  user               User               @relation(fields: [userId], references: [id], onDelete: Cascade)
  employeeNumber     String             @unique
  qualification      String             // e.g., "B.Ed. in Physics, AAU"
  specialization     String             // e.g., "Natural Sciences"
  joiningDate        DateTime
  
  homeroomSections   Section[]          @relation("HomeroomTeacher")
  teacherSubjects    TeacherSubject[]
  timetableEntries   TimetableEntry[]
  attendanceSessions AttendanceSession[]
  teacherAttendances TeacherAttendance[]

  createdAt          DateTime           @default(now())
  updatedAt          DateTime           @updatedAt
}

model TeacherSubject {
  id        String         @id @default(uuid())
  teacherId String
  teacher   TeacherProfile @relation(fields: [teacherId], references: [id], onDelete: Cascade)
  subjectId String
  subject   Subject        @relation(fields: [subjectId], references: [id], onDelete: Cascade)

  createdAt DateTime       @default(now())

  @@unique([teacherId, subjectId])
  @@index([subjectId])
}
```

---

#### 3.6 Timetable Management with Conflict Prevention

```prisma
enum DayOfWeek {
  MONDAY
  TUESDAY
  WEDNESDAY
  THURSDAY
  FRIDAY
  SATURDAY
}

model Room {
  id               String           @id @default(uuid())
  campusId         String
  campus           Campus           @relation(fields: [campusId], references: [id], onDelete: Cascade)
  roomNumber       String           // e.g., "Lab-02", "Hall-104"
  capacity         Int              @default(50)
  isLaboratory     Boolean          @default(false)
  
  timetableEntries TimetableEntry[]

  createdAt        DateTime         @default(now())
  updatedAt        DateTime         @updatedAt

  @@unique([campusId, roomNumber])
}

model PeriodSlot {
  id               String           @id @default(uuid())
  schoolId         String
  periodNumber     Int              // Period 1 to 8
  startTime        String           // "08:30" (24h)
  endTime          String           // "09:15" (24h)
  isBreak          Boolean          @default(false)
  
  timetableEntries TimetableEntry[]

  createdAt        DateTime         @default(now())
  updatedAt        DateTime         @updatedAt

  @@unique([schoolId, periodNumber])
}

model TimetableEntry {
  id           String         @id @default(uuid())
  sectionId    String
  section      Section        @relation(fields: [sectionId], references: [id], onDelete: Cascade)
  subjectId    String
  subject      Subject        @relation(fields: [subjectId], references: [id], onDelete: Restrict)
  teacherId    String
  teacher      TeacherProfile @relation(fields: [teacherId], references: [id], onDelete: Restrict)
  roomId       String
  room         Room           @relation(fields: [roomId], references: [id], onDelete: Restrict)
  periodSlotId String
  periodSlot   PeriodSlot     @relation(fields: [periodSlotId], references: [id], onDelete: Restrict)
  dayOfWeek    DayOfWeek

  createdAt    DateTime       @default(now())
  updatedAt    DateTime       @updatedAt

  // STRICT COMPOSITE CONSTRAINTS TO PREVENT DOUBLE-BOOKING CONFLICTS
  @@unique([teacherId, periodSlotId, dayOfWeek]) // Teacher cannot be in two places at once
  @@unique([roomId, periodSlotId, dayOfWeek])    // Room cannot have two classes simultaneously
  @@unique([sectionId, periodSlotId, dayOfWeek]) // Section cannot have two subjects at the same period
}
```

---

#### 3.7 Attendance Domain

```prisma
enum AttendanceStatus {
  PRESENT
  ABSENT
  LATE
  EXCUSED
  SUSPENDED
}

enum AttendanceType {
  DAILY_SECTION // Homeroom roll-call
  PERIOD_SUBJECT // Subject-level attendance
}

model AttendanceSession {
  id                 String              @id @default(uuid())
  sectionId          String
  section            Section             @relation(fields: [sectionId], references: [id], onDelete: Cascade)
  teacherId          String
  teacher            TeacherProfile      @relation(fields: [teacherId], references: [id], onDelete: Restrict)
  type               AttendanceType      @default(DAILY_SECTION)
  date               DateTime            @db.Date
  notes              String?
  
  studentAttendances StudentAttendance[]

  createdAt          DateTime            @default(now())
  updatedAt          DateTime            @updatedAt

  @@unique([sectionId, type, date])
  @@index([date])
}

model StudentAttendance {
  id                  String            @id @default(uuid())
  attendanceSessionId String
  attendanceSession   AttendanceSession @relation(fields: [attendanceSessionId], references: [id], onDelete: Cascade)
  studentId           String
  student             StudentProfile    @relation(fields: [studentId], references: [id], onDelete: Cascade)
  status              AttendanceStatus  @default(PRESENT)
  arrivalMinutesLate  Int?              @default(0)
  remarks             String?

  createdAt           DateTime          @default(now())
  updatedAt           DateTime          @updatedAt

  @@unique([attendanceSessionId, studentId])
  @@index([studentId, status])
}

model TeacherAttendance {
  id         String           @id @default(uuid())
  teacherId  String
  teacher    TeacherProfile   @relation(fields: [teacherId], references: [id], onDelete: Cascade)
  date       DateTime         @db.Date
  status     AttendanceStatus @default(PRESENT)
  checkInAt  DateTime?
  checkOutAt DateTime?
  remarks    String?

  createdAt  DateTime         @default(now())
  updatedAt  DateTime         @updatedAt

  @@unique([teacherId, date])
}
```

---

#### 3.8 Assessment, Examination & Grades

```prisma
enum AssessmentType {
  QUIZ
  HOMEWORK
  MID_EXAM
  PROJECT_PRACTICAL
  FINAL_EXAM
}

model Assessment {
  id           String         @id @default(uuid())
  termId       String
  term         Term           @relation(fields: [termId], references: [id], onDelete: Cascade)
  subjectId    String
  subject      Subject        @relation(fields: [subjectId], references: [id], onDelete: Restrict)
  sectionId    String
  section      Section        @relation(fields: [sectionId], references: [id], onDelete: Restrict)
  title        String         // "Mid-Semester Physics Test"
  type         AssessmentType
  maxScore     Decimal        @db.Decimal(5, 2) // e.g. 20.00
  weightPct    Decimal        @db.Decimal(5, 2) // e.g. 20.00%
  isLocked     Boolean        @default(false)   // Locked once approved by Academic Coordinator
  dueDate      DateTime?
  
  studentMarks StudentMark[]

  createdAt    DateTime       @default(now())
  updatedAt    DateTime       @updatedAt

  @@index([termId, subjectId, sectionId])
}

model StudentMark {
  id           String         @id @default(uuid())
  assessmentId String
  assessment   Assessment     @relation(fields: [assessmentId], references: [id], onDelete: Cascade)
  studentId    String
  student      StudentProfile @relation(fields: [studentId], references: [id], onDelete: Restrict)
  scoreObtained Decimal       @db.Decimal(5, 2)
  remarks      String?
  enteredByUserId String

  createdAt    DateTime       @default(now())
  updatedAt    DateTime       @updatedAt

  @@unique([assessmentId, studentId])
  @@index([studentId])
}

model ReportCard {
  id            String     @id @default(uuid())
  enrollmentId  String
  enrollment    Enrollment @relation(fields: [enrollmentId], references: [id], onDelete: Cascade)
  termId        String
  term          Term       @relation(fields: [termId], references: [id], onDelete: Restrict)
  totalScore    Decimal    @db.Decimal(6, 2)
  averageScore  Decimal    @db.Decimal(5, 2)
  rankInSection Int?
  conductGrade  String     // "A", "B", "C"
  homeroomRemark String?
  principalRemark String?
  isPublished   Boolean    @default(false)
  pdfUrl        String?

  createdAt     DateTime   @default(now())
  updatedAt     DateTime   @updatedAt

  @@unique([enrollmentId, termId])
  @@index([termId, rankInSection])
}
```

---

#### 3.9 Finance, Invoicing & Payments

```prisma
enum PaymentMethod {
  TELEBIRR
  CBE_BIRR
  CHAPA
  BANK_TRANSFER
  CASH
}

enum InvoiceStatus {
  PENDING
  PARTIALLY_PAID
  PAID
  OVERDUE
  CANCELLED
}

model FeeSchedule {
  id             String       @id @default(uuid())
  schoolId       String
  school         School       @relation(fields: [schoolId], references: [id], onDelete: Cascade)
  academicYearId String
  academicYear   AcademicYear @relation(fields: [academicYearId], references: [id], onDelete: Restrict)
  name           String       // "Monthly Tuition - Grade 11 Natural Science"
  amount         Decimal      @db.Decimal(10, 2)
  frequency      String       // "MONTHLY", "SEMESTER", "ONE_TIME"
  
  invoiceItems   InvoiceItem[]

  createdAt      DateTime     @default(now())
  updatedAt      DateTime     @updatedAt

  @@index([schoolId, academicYearId])
}

model Invoice {
  id             String        @id @default(uuid())
  invoiceNumber  String        @unique // e.g. "INV-2017-0894"
  studentId      String
  student        StudentProfile @relation(fields: [studentId], references: [id], onDelete: Restrict)
  totalAmount    Decimal       @db.Decimal(10, 2)
  paidAmount     Decimal       @default(0) @db.Decimal(10, 2)
  status         InvoiceStatus @default(PENDING)
  dueDate        DateTime
  ethiopianMonth Int           // 1 to 13
  
  items          InvoiceItem[]
  payments       Payment[]

  createdAt      DateTime      @default(now())
  updatedAt      DateTime      @updatedAt

  @@index([studentId, status])
  @@index([invoiceNumber])
}

model InvoiceItem {
  id            String       @id @default(uuid())
  invoiceId     String
  invoice       Invoice      @relation(fields: [invoiceId], references: [id], onDelete: Cascade)
  feeScheduleId String?
  feeSchedule   FeeSchedule? @relation(fields: [feeScheduleId], references: [id], onDelete: SetNull)
  description   String
  amount        Decimal      @db.Decimal(10, 2)

  createdAt     DateTime     @default(now())

  @@index([invoiceId])
}

model Payment {
  id              String        @id @default(uuid())
  receiptNumber   String        @unique // e.g. "RCP-2017-00431"
  invoiceId       String
  invoice         Invoice       @relation(fields: [invoiceId], references: [id], onDelete: Restrict)
  amount          Decimal       @db.Decimal(10, 2)
  method          PaymentMethod
  transactionRef  String?       @unique // External Telebirr/CBE transaction ID
  receivedByUserId String?
  notes           String?
  paidAt          DateTime      @default(now())

  createdAt       DateTime      @default(now())

  @@index([invoiceId])
  @@index([receiptNumber])
  @@index([transactionRef])
}
```

---

#### 3.10 Security Audit Trail

```prisma
model AuditLog {
  id          String   @id @default(uuid())
  schoolId    String?
  school      School?  @relation(fields: [schoolId], references: [id], onDelete: Cascade)
  actorId     String?
  actor       User?    @relation("ActorAuditLogs", fields: [actorId], references: [id], onDelete: SetNull)
  action      String   // e.g. "AUTH.LOGIN", "GRADE.UPDATE", "PAYMENT.COLLECT"
  resource    String   // "StudentMark", "Invoice"
  resourceId  String?
  ipAddress   String?
  userAgent   String?
  metadata    Json?    // Serialized { before: {...}, after: {...} } excluding sensitive secrets
  timestamp   DateTime @default(now())

  @@index([schoolId, timestamp])
  @@index([actorId, timestamp])
  @@index([resource, resourceId])
}
```
