# EduNexus Ethiopia — UI Screen Inventory

**Project:** EduNexus Ethiopia School Digital Platform  
**Document:** UI Screen Inventory  
**Version:** 1.0.0  
**Total Required Screen Experiences:** 89  
**Primary UI Source:** Google Stitch  
**Implementation Target:** Next.js + React + TypeScript  
**Status:** Canonical implementation checklist

---

## 1. Purpose

This document defines the complete UI screen inventory for the EduNexus Ethiopia School Digital Platform.

Every screen listed in this document must have:

- A corresponding Stitch design or approved equivalent.
- A mapped application route.
- Responsive desktop/tablet/mobile behavior where applicable.
- Loading state.
- Empty state where applicable.
- Error state where applicable.
- Permission-aware behavior.
- Backend/API integration where applicable.
- Form validation where applicable.
- Accessibility support.
- Automated or appropriate manual verification.

No screen may be considered complete merely because a similar screen exists.

A screen is considered **implemented** only when the required functionality, route, responsive behavior, permissions, states, and UI design have been verified.

---

# 2. Screen Status Definitions

Use the following statuses throughout this document.

| Status | Definition |
|---|---|
| `MISSING` | No usable implementation/design exists |
| `DESIGNED` | Stitch design exists but implementation is missing |
| `PARTIAL` | Some required functionality/design exists |
| `IMPLEMENTED` | UI and route are implemented |
| `TESTING` | Implementation exists and is being validated |
| `VERIFIED` | Fully implemented, tested, responsive, accessible, and permission-validated |
| `BLOCKED` | Implementation cannot continue because of a dependency |
| `NEEDS_REVISION` | Exists but does not satisfy requirements |
| `DUPLICATE` | Duplicate of another screen and requires consolidation |

---

# 3. Completion Criteria

A screen can be marked `VERIFIED` only when all applicable criteria pass.

- [ ] Stitch design verified
- [ ] Screen has unique identifier
- [ ] Route exists
- [ ] Navigation path exists
- [ ] UI implemented
- [ ] Responsive behavior verified
- [ ] Loading state implemented
- [ ] Empty state implemented where applicable
- [ ] Error state implemented
- [ ] Form validation implemented where applicable
- [ ] API integration implemented where applicable
- [ ] Authentication enforced where applicable
- [ ] Authorization/RBAC enforced
- [ ] School/tenant isolation enforced
- [ ] Accessibility reviewed
- [ ] Performance reviewed
- [ ] Security reviewed
- [ ] Tests completed
- [ ] Final visual comparison against Stitch completed

---

# 4. Authentication Screens

## AUTH-01 — Login

**Route:** `/login`

**Primary Role:** All authenticated users

### Required functionality

- Email/username/phone login
- Password input
- Show/hide password
- Remember session where appropriate
- Login button
- Forgot password link
- Account lock/rate-limit messaging
- Authentication error handling
- Loading state
- MFA/2FA challenge when enabled
- Language selector
- Amharic/English support

### States

- Default
- Loading
- Invalid credentials
- Account locked
- Account disabled
- Network failure
- MFA required
- Session expired

**Status:** `MISSING`

---

## AUTH-02 — Forgot Password

**Route:** `/forgot-password`

### Required functionality

- Email/phone input
- Submit reset request
- Validation
- Rate-limit handling
- Success confirmation
- Return to login

**Status:** `MISSING`

---

## AUTH-03 — Reset Password

**Route:** `/reset-password`

### Required functionality

- New password
- Confirm password
- Password strength indicator
- Token validation
- Expired-token handling
- Password policy validation
- Success state

**Status:** `MISSING`

---

## AUTH-04 — Verify Email

**Route:** `/verify-email`

### Required functionality

- Verification status
- Verification token handling
- Resend verification
- Expired-token handling
- Success state
- Return to login

**Status:** `MISSING`

---

## AUTH-05 — Two-Factor Authentication

**Route:** `/two-factor`

### Required functionality

- OTP input
- Resend OTP
- Countdown
- Verification
- Invalid-code handling
- Expired-code handling
- Recovery method where configured

**Status:** `MISSING`

---

# 5. Administrator Screens

## ADMIN-06 — Administrator Dashboard

**Route:** `/admin`

### Required content

- Total students
- Total teachers
- Total parents
- Classes
- Attendance summary
- Examination summary
- Assignment activity
- Financial summary
- Notifications
- Upcoming events
- Recent activities
- Analytics
- Quick actions

### Required interactions

- Date filtering
- Academic-year filtering
- Term filtering
- School filtering for authorized multi-school administrators

**Status:** `MISSING`

---

## ADMIN-07 — Student Directory

**Route:** `/admin/students`

### Required functionality

- Student table
- Search
- Filters
- Grade filter
- Section filter
- Academic-year filter
- Status filter
- Pagination
- Sorting
- Student profile navigation
- Add student
- Import students
- Export students
- Bulk actions

**Status:** `MISSING`

---

## ADMIN-08 — Student Profile

**Route:** `/admin/students/[studentId]`

### Required sections

- Student identity
- Photo
- Student ID
- Grade
- Section
- Academic information
- Parent/guardian information
- Attendance
- Grades
- Assignments
- Report cards
- Fees
- Discipline
- Documents
- Activity history

### Security

A user must only access students authorized by their school/role.

**Status:** `MISSING`

---

## ADMIN-09 — Add Student

**Route:** `/admin/students/new`

### Required functionality

- Student personal information
- Student ID
- Date of birth
- Gender where institutionally required
- Grade
- Section
- Academic year
- Parent/guardian association
- Contact information
- Address
- Emergency contact
- Profile photo
- Document upload
- Validation
- Duplicate detection

**Status:** `MISSING`

---

## ADMIN-10 — Import Students

**Route:** `/admin/students/import`

### Required functionality

- CSV upload
- Excel upload
- Template download
- Column mapping
- Validation preview
- Duplicate detection
- Error report
- Import confirmation
- Import progress
- Import result

**Security requirements**

- File type validation
- MIME validation
- File-size limits
- Safe parsing
- Server-side validation

**Status:** `MISSING`

---

## ADMIN-11 — Teacher Directory

**Route:** `/admin/teachers`

### Required functionality

- Teacher table
- Search
- Filters
- Subject filter
- Grade filter
- Status filter
- Add teacher
- Import teachers
- Export
- Profile navigation

**Status:** `MISSING`

---

## ADMIN-12 — Teacher Profile

**Route:** `/admin/teachers/[teacherId]`

### Required sections

- Personal information
- Staff ID
- Subjects
- Classes
- Timetable
- Attendance
- Assignments
- Performance/activity
- Documents
- Contact information

**Status:** `MISSING`

---

## ADMIN-13 — Add Teacher

**Route:** `/admin/teachers/new`

### Required functionality

- Personal information
- Staff ID
- Contact information
- Subjects
- Assigned grades
- Assigned classes
- Employment information
- Account creation
- Role assignment
- Validation

**Security**

Role assignment must be server-side authorized.

**Status:** `MISSING`

---

## ADMIN-14 — Classes

**Route:** `/admin/classes`

### Required functionality

- Class list
- Grade
- Section
- Academic year
- Homeroom teacher
- Student count
- Search
- Filters
- Create class
- Edit class
- Archive class

**Status:** `MISSING`

---

## ADMIN-15 — Class Details

**Route:** `/admin/classes/[classId]`

### Required sections

- Class overview
- Students
- Teachers
- Subjects
- Timetable
- Attendance
- Assignments
- Grades
- Exams
- Announcements

**Status:** `MISSING`

---

## ADMIN-16 — Subjects

**Route:** `/admin/subjects`

### Required functionality

- Subject list
- Subject code
- Grade association
- Teacher association
- Create subject
- Edit subject
- Archive subject

**Status:** `MISSING`

---

## ADMIN-17 — Academic Years

**Route:** `/admin/academic-years`

### Required functionality

- Academic-year list
- Active academic year
- Start/end dates
- Activate/deactivate
- Archive
- Configuration

**Status:** `MISSING`

---

## ADMIN-18 — Terms

**Route:** `/admin/terms`

### Required functionality

- Term list
- Academic year
- Start/end dates
- Active term
- Term configuration

**Status:** `MISSING`

---

## ADMIN-19 — Timetable

**Route:** `/admin/timetable`

### Required functionality

- Weekly timetable
- Grade selection
- Section selection
- Teacher selection
- Subject
- Room
- Period
- Day
- Conflict detection
- Create/edit/delete
- Print/export

**Status:** `MISSING`

---

## ADMIN-20 — Attendance

**Route:** `/admin/attendance`

### Required functionality

- Attendance dashboard
- Date selection
- Grade
- Section
- Student
- Present
- Absent
- Late
- Excused
- Attendance percentage
- Filtering
- Reports
- Export

**Status:** `MISSING`

---

## ADMIN-21 — Examination Dashboard

**Route:** `/admin/examinations`

### Required functionality

- Exams
- Exam status
- Academic year
- Term
- Grade
- Subject
- Statistics
- Average scores
- Completion status

**Status:** `MISSING`

---

## ADMIN-22 — Exam Creation

**Route:** `/admin/examinations/new`

### Required functionality

- Exam name
- Exam type
- Academic year
- Term
- Grade
- Subject
- Date
- Maximum mark
- Passing mark
- Instructions
- Publish status

**Status:** `MISSING`

---

## ADMIN-23 — Marks Entry

**Route:** `/admin/examinations/[examId]/marks`

### Required functionality

- Student list
- Marks entry
- Validation
- Maximum-mark enforcement
- Save draft
- Submit
- Lock marks
- Bulk import
- Error handling

**Status:** `MISSING`

---

## ADMIN-24 — Results

**Route:** `/admin/results`

### Required functionality

- Student results
- Subject results
- Grade averages
- Ranking where institutionally permitted
- Pass/fail statistics
- Filters
- Export

**Status:** `MISSING`

---

## ADMIN-25 — Report Cards

**Route:** `/admin/report-cards`

### Required functionality

- Student selection
- Term
- Academic year
- Generate report card
- Preview
- PDF export
- Print
- Publish
- Revoke publication where authorized

**Status:** `MISSING`

---

## ADMIN-26 — Assignments

**Route:** `/admin/assignments`

### Required functionality

- Assignment list
- Subject
- Teacher
- Class
- Due date
- Submission status
- Filters
- Search

**Status:** `MISSING`

---

## ADMIN-27 — Learning Materials

**Route:** `/admin/learning-materials`

### Required functionality

- Material list
- Subject
- Grade
- Class
- File type
- Upload
- Download
- Preview
- Search
- Filters
- Permissions

**Security**

Use validated uploads and signed URLs where object storage is used.

**Status:** `MISSING`

---

## ADMIN-28 — Announcements

**Route:** `/admin/announcements`

### Required functionality

- Announcement list
- Create
- Edit
- Publish
- Schedule
- Audience selection
- Priority
- Attachments
- Archive

**Status:** `MISSING`

---

## ADMIN-29 — Notifications

**Route:** `/admin/notifications`

### Required functionality

- Notification center
- Read/unread
- Filters
- Notification type
- Delivery status
- Retry status where applicable

**Status:** `MISSING`

---

## ADMIN-30 — Messages

**Route:** `/admin/messages`

### Required functionality

- Inbox
- Sent
- Conversations
- Search
- Compose
- Attachments
- Read status
- Moderation/administrative controls where authorized

**Status:** `MISSING`

---

## ADMIN-31 — Finance Dashboard

**Route:** `/admin/finance`

### Required functionality

- Revenue
- Outstanding fees
- Paid fees
- Overdue fees
- Payment statistics
- Recent payments
- Financial reports

**Security**

Financial data requires strict RBAC and audit logging.

**Status:** `MISSING`

---

## ADMIN-32 — Fees

**Route:** `/admin/finance/fees`

### Required functionality

- Fee structures
- Academic year
- Grade
- Student
- Due date
- Amount
- Status
- Create fee
- Edit fee
- Waiver where authorized

**Status:** `MISSING`

---

## ADMIN-33 — Payments

**Route:** `/admin/finance/payments`

### Required functionality

- Payment list
- Student
- Amount
- Date
- Method
- Reference
- Status
- Search
- Filters
- Receipt access

**Status:** `MISSING`

---

## ADMIN-34 — Receipts

**Route:** `/admin/finance/receipts`

### Required functionality

- Receipt list
- Receipt details
- Student
- Payment
- Amount
- Date
- Receipt number
- PDF
- Print

**Status:** `MISSING`

---

## ADMIN-35 — Library

**Route:** `/admin/library`

### Required functionality

- Books
- Categories
- Authors
- ISBN
- Copies
- Availability
- Borrowing
- Returns
- Overdue items
- Search
- Filters

**Status:** `MISSING`

---

## ADMIN-36 — Discipline

**Route:** `/admin/discipline`

### Required functionality

- Incident list
- Student
- Date
- Category
- Severity
- Description
- Action
- Status
- Follow-up
- Authorized access

**Security**

Discipline records are sensitive and must use restrictive permissions and audit logging.

**Status:** `MISSING`

---

## ADMIN-37 — Events

**Route:** `/admin/events`

### Required functionality

- Event list
- Calendar
- Create event
- Edit event
- Audience
- Date/time
- Location
- Attachments
- Publish status

**Status:** `MISSING`

---

## ADMIN-38 — Documents

**Route:** `/admin/documents`

### Required functionality

- Document library
- Categories
- Search
- Upload
- Preview
- Download
- Versioning
- Permissions
- Archive

**Security**

Validate file type, MIME type, file size, and authorization.

**Status:** `MISSING`

---

## ADMIN-39 — Reports

**Route:** `/admin/reports`

### Required functionality

- Attendance reports
- Academic reports
- Financial reports
- Student reports
- Teacher reports
- Assignment reports
- Export PDF
- Export Excel/CSV
- Filters

**Status:** `MISSING`

---

## ADMIN-40 — Analytics

**Route:** `/admin/analytics`

### Required functionality

- Student analytics
- Attendance trends
- Academic trends
- Assignment activity
- Financial analytics
- Teacher activity
- Charts
- Date filters
- Academic-year filters
- Term filters

**Performance**

Large analytics queries must use aggregation, pagination, caching, or precomputed data where appropriate.

**Status:** `MISSING`

---

## ADMIN-41 — Audit Logs

**Route:** `/admin/audit-logs`

### Required functionality

- User
- Action
- Resource
- Timestamp
- IP/device metadata where legally appropriate
- Success/failure
- Search
- Filters
- Details

**Security**

Audit logs must be tamper-resistant and inaccessible to ordinary users.

**Status:** `MISSING`

---

## ADMIN-42 — Settings

**Route:** `/admin/settings`

### Required sections

- School profile
- Academic configuration
- Grading
- Notifications
- Localization
- Language
- User management
- Security
- Integrations
- File storage
- System preferences

**Status:** `MISSING`

---

# 6. Teacher Screens

## TEACHER-43 — Teacher Dashboard

**Route:** `/teacher`

### Required content

- Today's classes
- Timetable
- Attendance tasks
- Assignments
- Pending grading
- Notifications
- Messages
- Upcoming exams
- Quick actions

**Status:** `MISSING`

---

## TEACHER-44 — My Classes

**Route:** `/teacher/classes`

### Required functionality

- Assigned classes
- Grade
- Section
- Subject
- Student count
- Navigation

**Status:** `MISSING`

---

## TEACHER-45 — Class Students

**Route:** `/teacher/classes/[classId]/students`

### Required functionality

- Student list
- Search
- Attendance
- Grades
- Assignments
- Student profiles where authorized

**Status:** `MISSING`

---

## TEACHER-46 — Take Attendance

**Route:** `/teacher/attendance`

### Required functionality

- Class selection
- Date
- Student list
- Present
- Absent
- Late
- Excused
- Bulk actions
- Save
- Submit
- Edit attendance where authorized

**Status:** `MISSING`

---

## TEACHER-47 — Assignments

**Route:** `/teacher/assignments`

### Required functionality

- Assignment list
- Create assignment
- Subject
- Class
- Instructions
- Attachments
- Due date
- Publish
- Draft
- Submission count

**Status:** `MISSING`

---

## TEACHER-48 — Assignment Grading

**Route:** `/teacher/assignments/[assignmentId]/grading`

### Required functionality

- Student submissions
- File preview/download
- Grade
- Feedback
- Rubric where configured
- Submission status
- Late status
- Save
- Publish grade

**Status:** `MISSING`

---

## TEACHER-49 — Learning Materials

**Route:** `/teacher/learning-materials`

### Required functionality

- Upload
- Browse
- Search
- Subject
- Grade
- Class
- File preview
- Download
- Publish/unpublish

**Status:** `MISSING`

---

## TEACHER-50 — Marks Entry

**Route:** `/teacher/marks`

### Required functionality

- Exam selection
- Class
- Subject
- Student list
- Mark entry
- Validation
- Save draft
- Submit
- Lock state
- Error handling

**Status:** `MISSING`

---

## TEACHER-51 — Timetable

**Route:** `/teacher/timetable`

### Required functionality

- Daily timetable
- Weekly timetable
- Class
- Subject
- Room
- Period
- Print/export

**Status:** `MISSING`

---

## TEACHER-52 — Messages

**Route:** `/teacher/messages`

### Required functionality

- Inbox
- Conversations
- Parent communication
- Student communication where authorized
- Search
- Compose
- Attachments
- Notifications

**Status:** `MISSING`

---

# 7. Student Screens

## STUDENT-53 — Student Dashboard

**Route:** `/student`

### Required content

- Today's classes
- Timetable
- Assignments
- Grades
- Attendance
- Notifications
- Learning materials
- Upcoming exams
- Announcements

**Status:** `MISSING`

---

## STUDENT-54 — My Classes

**Route:** `/student/classes`

### Required functionality

- Current classes
- Subjects
- Teachers
- Class materials
- Assignments

**Status:** `MISSING`

---

## STUDENT-55 — Timetable

**Route:** `/student/timetable`

### Required functionality

- Daily timetable
- Weekly timetable
- Subject
- Teacher
- Room
- Period

**Status:** `MISSING`

---

## STUDENT-56 — Assignments

**Route:** `/student/assignments`

### Required functionality

- Assignment list
- Subject
- Due date
- Status
- Submitted
- Pending
- Late
- Graded

**Status:** `MISSING`

---

## STUDENT-57 — Assignment Details

**Route:** `/student/assignments/[assignmentId]`

### Required functionality

- Assignment title
- Instructions
- Subject
- Teacher
- Due date
- Attachments
- Submission status
- Grade
- Feedback

**Status:** `MISSING`

---

## STUDENT-58 — Assignment Submission

**Route:** `/student/assignments/[assignmentId]/submit`

### Required functionality

- File upload
- Text submission
- File preview
- Remove file
- Submit
- Submission confirmation
- Deadline validation
- Late submission handling where enabled

**Security**

Uploads must be validated server-side.

**Status:** `MISSING`

---

## STUDENT-59 — Grades

**Route:** `/student/grades`

### Required functionality

- Subjects
- Marks
- Exams
- Terms
- Academic years
- Averages
- Grade status
- Feedback

**Status:** `MISSING`

---

## STUDENT-60 — Attendance

**Route:** `/student/attendance`

### Required functionality

- Attendance percentage
- Present
- Absent
- Late
- Excused
- Date history
- Term filtering

**Status:** `MISSING`

---

## STUDENT-61 — Learning Materials

**Route:** `/student/learning-materials`

### Required functionality

- Materials
- Subject
- Teacher
- Grade
- File type
- Search
- Filter
- Preview
- Download

**Status:** `MISSING`

---

## STUDENT-62 — Notifications

**Route:** `/student/notifications`

### Required functionality

- Notifications
- Read/unread
- Filters
- Notification details
- Mark as read

**Status:** `MISSING`

---

## STUDENT-63 — Student Profile

**Route:** `/student/profile`

### Required sections

- Profile
- Student ID
- Grade
- Section
- Contact information
- Guardian information
- Academic summary
- Security settings where appropriate

**Security**

Students must not be able to modify privileged academic or identity records without authorization.

**Status:** `MISSING`

---

# 8. Parent Screens

## PARENT-64 — Parent Dashboard

**Route:** `/parent`

### Required content

- Child selector
- Children summary
- Attendance
- Grades
- Assignments
- Fees
- Notifications
- Messages
- Events
- Announcements

**Status:** `MISSING`

---

## PARENT-65 — Child Selector

**Route:** `/parent/children`

### Required functionality

- List children
- Student name
- Grade
- Section
- Photo
- Current status
- Select child

**Security**

Only verified parent-child relationships may be displayed.

**Status:** `MISSING`

---

## PARENT-66 — Child Overview

**Route:** `/parent/children/[childId]`

### Required sections

- Student summary
- Attendance
- Grades
- Assignments
- Fees
- Timetable
- Notifications
- Report cards
- Events

**Security**

Parent access must be restricted to linked children.

**Status:** `MISSING`

---

## PARENT-67 — Child Attendance

**Route:** `/parent/children/[childId]/attendance`

### Required functionality

- Attendance percentage
- Daily history
- Present
- Absent
- Late
- Excused
- Term filter
- Date filter

**Status:** `MISSING`

---

## PARENT-68 — Child Grades

**Route:** `/parent/children/[childId]/grades`

### Required functionality

- Subjects
- Exams
- Marks
- Term
- Academic year
- Average
- Performance trend

**Status:** `MISSING`

---

## PARENT-69 — Child Assignments

**Route:** `/parent/children/[childId]/assignments`

### Required functionality

- Assignment list
- Subject
- Teacher
- Due date
- Submission status
- Grade
- Feedback

**Status:** `MISSING`

---

## PARENT-70 — Report Cards

**Route:** `/parent/children/[childId]/report-cards`

### Required functionality

- Report-card list
- Academic year
- Term
- Preview
- PDF
- Download
- Print

**Status:** `MISSING`

---

## PARENT-71 — Fees

**Route:** `/parent/fees`

### Required functionality

- Child selector
- Fee balance
- Paid
- Outstanding
- Due dates
- Payment history
- Receipts
- Payment initiation where supported

**Security**

Financial records must be restricted to the parent's authorized children.

**Status:** `MISSING`

---

## PARENT-72 — Notifications

**Route:** `/parent/notifications`

### Required functionality

- Notifications
- Read/unread
- Child context
- Filters
- Mark as read

**Status:** `MISSING`

---

## PARENT-73 — Messages

**Route:** `/parent/messages`

### Required functionality

- Teacher conversations
- School administration conversations
- Inbox
- Compose
- Attachments
- Notifications

**Status:** `MISSING`

---

## PARENT-74 — School Events

**Route:** `/parent/events`

### Required functionality

- Calendar
- Events
- Event details
- Date
- Location
- School announcements
- RSVP where supported

**Status:** `MISSING`

---

# 9. Mobile Screens

These are dedicated mobile-first experiences and must not simply be treated as scaled-down desktop screens.

## MOBILE-75 — Parent Mobile Dashboard

**Route:** `/parent`

### Required functionality

- Mobile navigation
- Child selector
- Attendance summary
- Grades summary
- Assignment summary
- Fees
- Notifications
- Events

**Status:** `MISSING`

---

## MOBILE-76 — Student Mobile Dashboard

**Route:** `/student`

### Required functionality

- Mobile navigation
- Today's classes
- Assignments
- Grades
- Attendance
- Notifications
- Learning materials

**Status:** `MISSING`

---

## MOBILE-77 — Teacher Mobile Dashboard

**Route:** `/teacher`

### Required functionality

- Today's classes
- Attendance shortcut
- Assignment shortcut
- Grading shortcut
- Notifications
- Messages
- Timetable

**Status:** `MISSING`

---

## MOBILE-78 — Mobile Attendance

**Route:** `/teacher/attendance`

### Required functionality

- Mobile class selector
- Student list
- Fast attendance marking
- Bulk present
- Individual status
- Save
- Offline-friendly state where supported
- Synchronization status

**Performance**

Attendance marking should minimize network requests and provide clear synchronization feedback.

**Status:** `MISSING`

---

## MOBILE-79 — Mobile Assignments

**Route:** `/student/assignments`

### Required functionality

- Assignment list
- Due dates
- Status
- Assignment details
- Submission shortcut
- Upload from device

**Status:** `MISSING`

---

## MOBILE-80 — Mobile Notifications

**Route:** `/notifications`

### Required functionality

- Notification list
- Read/unread
- Push notification navigation
- Filtering
- Mark as read

**Status:** `MISSING`

---

# 10. Global/System Screens

## SYSTEM-81 — User Profile

**Route:** `/profile`

### Required functionality

- Profile information
- Profile photo
- Contact information
- Language
- Preferences
- Account information

**Status:** `MISSING`

---

## SYSTEM-82 — Security

**Route:** `/settings/security`

### Required functionality

- Password change
- MFA
- Active sessions
- Device/session information
- Revoke sessions
- Security notifications
- Account security status

**Security**

Session revocation must invalidate the relevant server-side/session credentials.

**Status:** `MISSING`

---

## SYSTEM-83 — Notification Preferences

**Route:** `/settings/notifications`

### Required functionality

- Email notifications
- SMS notifications
- Push notifications
- In-app notifications
- Category preferences
- Quiet hours where supported

**Status:** `MISSING`

---

## SYSTEM-84 — 404 Not Found

**Route:** `*`

### Required functionality

- Friendly error message
- Return home
- Back navigation
- Role-aware navigation where appropriate

**Status:** `MISSING`

---

## SYSTEM-85 — 403 Forbidden

**Route:** `/403`

### Required functionality

- Access denied message
- Return to authorized dashboard
- Back navigation

Do not reveal sensitive resource information.

**Status:** `MISSING`

---

## SYSTEM-86 — 500 Internal Server Error

**Route:** `/500`

### Required functionality

- Generic error message
- Retry
- Return home
- Support/contact option

**Security**

Do not expose stack traces, database errors, secrets, internal paths, or implementation details.

**Status:** `MISSING`

---

## SYSTEM-87 — Offline / Network Error

**Route:** Global application state

### Required functionality

- Network unavailable indicator
- Retry
- Cached content where supported
- Synchronization status
- Offline actions where supported

**Status:** `MISSING`

---

## SYSTEM-88 — Loading / Skeleton States

**Route:** Global UI state

### Required functionality

Reusable loading states for:

- Dashboard
- Tables
- Cards
- Forms
- Profiles
- Charts
- Lists
- Detail pages
- File uploads
- Navigation

Avoid blocking the entire application unnecessarily.

**Status:** `MISSING`

---

## SYSTEM-89 — Empty States

**Route:** Global UI state

### Required functionality

Reusable empty states for:

- No students
- No teachers
- No classes
- No assignments
- No submissions
- No grades
- No attendance
- No notifications
- No messages
- No documents
- No payments
- No events
- No library records
- No search results

Every empty state should provide an appropriate next action where applicable.

**Status:** `MISSING`

---

# 11. Complete Screen Registry

| ID | Screen | Role | Route | Status |
|---|---|---|---|---|
| AUTH-01 | Login | All | `/login` | MISSING |
| AUTH-02 | Forgot Password | All | `/forgot-password` | MISSING |
| AUTH-03 | Reset Password | All | `/reset-password` | MISSING |
| AUTH-04 | Verify Email | All | `/verify-email` | MISSING |
| AUTH-05 | Two-Factor Authentication | All | `/two-factor` | MISSING |
| ADMIN-06 | Administrator Dashboard | Admin | `/admin` | MISSING |
| ADMIN-07 | Student Directory | Admin | `/admin/students` | MISSING |
| ADMIN-08 | Student Profile | Admin | `/admin/students/[studentId]` | MISSING |
| ADMIN-09 | Add Student | Admin | `/admin/students/new` | MISSING |
| ADMIN-10 | Import Students | Admin | `/admin/students/import` | MISSING |
| ADMIN-11 | Teacher Directory | Admin | `/admin/teachers` | MISSING |
| ADMIN-12 | Teacher Profile | Admin | `/admin/teachers/[teacherId]` | MISSING |
| ADMIN-13 | Add Teacher | Admin | `/admin/teachers/new` | MISSING |
| ADMIN-14 | Classes | Admin | `/admin/classes` | MISSING |
| ADMIN-15 | Class Details | Admin | `/admin/classes/[classId]` | MISSING |
| ADMIN-16 | Subjects | Admin | `/admin/subjects` | MISSING |
| ADMIN-17 | Academic Years | Admin | `/admin/academic-years` | MISSING |
| ADMIN-18 | Terms | Admin | `/admin/terms` | MISSING |
| ADMIN-19 | Timetable | Admin | `/admin/timetable` | MISSING |
| ADMIN-20 | Attendance | Admin | `/admin/attendance` | MISSING |
| ADMIN-21 | Examination Dashboard | Admin | `/admin/examinations` | MISSING |
| ADMIN-22 | Exam Creation | Admin | `/admin/examinations/new` | MISSING |
| ADMIN-23 | Marks Entry | Admin | `/admin/examinations/[examId]/marks` | MISSING |
| ADMIN-24 | Results | Admin | `/admin/results` | MISSING |
| ADMIN-25 | Report Cards | Admin | `/admin/report-cards` | MISSING |
| ADMIN-26 | Assignments | Admin | `/admin/assignments` | MISSING |
| ADMIN-27 | Learning Materials | Admin | `/admin/learning-materials` | MISSING |
| ADMIN-28 | Announcements | Admin | `/admin/announcements` | MISSING |
| ADMIN-29 | Notifications | Admin | `/admin/notifications` | MISSING |
| ADMIN-30 | Messages | Admin | `/admin/messages` | MISSING |
| ADMIN-31 | Finance Dashboard | Admin | `/admin/finance` | MISSING |
| ADMIN-32 | Fees | Admin | `/admin/finance/fees` | MISSING |
| ADMIN-33 | Payments | Admin | `/admin/finance/payments` | MISSING |
| ADMIN-34 | Receipts | Admin | `/admin/finance/receipts` | MISSING |
| ADMIN-35 | Library | Admin | `/admin/library` | MISSING |
| ADMIN-36 | Discipline | Admin | `/admin/discipline` | MISSING |
| ADMIN-37 | Events | Admin | `/admin/events` | MISSING |
| ADMIN-38 | Documents | Admin | `/admin/documents` | MISSING |
| ADMIN-39 | Reports | Admin | `/admin/reports` | MISSING |
| ADMIN-40 | Analytics | Admin | `/admin/analytics` | MISSING |
| ADMIN-41 | Audit Logs | Admin | `/admin/audit-logs` | MISSING |
| ADMIN-42 | Settings | Admin | `/admin/settings` | MISSING |
| TEACHER-43 | Teacher Dashboard | Teacher | `/teacher` | MISSING |
| TEACHER-44 | My Classes | Teacher | `/teacher/classes` | MISSING |
| TEACHER-45 | Class Students | Teacher | `/teacher/classes/[classId]/students` | MISSING |
| TEACHER-46 | Take Attendance | Teacher | `/teacher/attendance` | MISSING |
| TEACHER-47 | Assignments | Teacher | `/teacher/assignments` | MISSING |
| TEACHER-48 | Assignment Grading | Teacher | `/teacher/assignments/[assignmentId]/grading` | MISSING |
| TEACHER-49 | Learning Materials | Teacher | `/teacher/learning-materials` | MISSING |
| TEACHER-50 | Marks Entry | Teacher | `/teacher/marks` | MISSING |
| TEACHER-51 | Timetable | Teacher | `/teacher/timetable` | MISSING |
| TEACHER-52 | Messages | Teacher | `/teacher/messages` | MISSING |
| STUDENT-53 | Student Dashboard | Student | `/student` | MISSING |
| STUDENT-54 | My Classes | Student | `/student/classes` | MISSING |
| STUDENT-55 | Timetable | Student | `/student/timetable` | MISSING |
| STUDENT-56 | Assignments | Student | `/student/assignments` | MISSING |
| STUDENT-57 | Assignment Details | Student | `/student/assignments/[assignmentId]` | MISSING |
| STUDENT-58 | Assignment Submission | Student | `/student/assignments/[assignmentId]/submit` | MISSING |
| STUDENT-59 | Grades | Student | `/student/grades` | MISSING |
| STUDENT-60 | Attendance | Student | `/student/attendance` | MISSING |
| STUDENT-61 | Learning Materials | Student | `/student/learning-materials` | MISSING |
| STUDENT-62 | Notifications | Student | `/student/notifications` | MISSING |
| STUDENT-63 | Student Profile | Student | `/student/profile` | MISSING |
| PARENT-64 | Parent Dashboard | Parent | `/parent` | MISSING |
| PARENT-65 | Child Selector | Parent | `/parent/children` | MISSING |
| PARENT-66 | Child Overview | Parent | `/parent/children/[childId]` | MISSING |
| PARENT-67 | Child Attendance | Parent | `/parent/children/[childId]/attendance` | MISSING |
| PARENT-68 | Child Grades | Parent | `/parent/children/[childId]/grades` | MISSING |
| PARENT-69 | Child Assignments | Parent | `/parent/children/[childId]/assignments` | MISSING |
| PARENT-70 | Report Cards | Parent | `/parent/children/[childId]/report-cards` | MISSING |
| PARENT-71 | Fees | Parent | `/parent/fees` | MISSING |
| PARENT-72 | Notifications | Parent | `/parent/notifications` | MISSING |
| PARENT-73 | Messages | Parent | `/parent/messages` | MISSING |
| PARENT-74 | School Events | Parent | `/parent/events` | MISSING |
| MOBILE-75 | Parent Mobile Dashboard | Parent | `/parent` | MISSING |
| MOBILE-76 | Student Mobile Dashboard | Student | `/student` | MISSING |
| MOBILE-77 | Teacher Mobile Dashboard | Teacher | `/teacher` | MISSING |
| MOBILE-78 | Mobile Attendance | Teacher | `/teacher/attendance` | MISSING |
| MOBILE-79 | Mobile Assignments | Student | `/student/assignments` | MISSING |
| MOBILE-80 | Mobile Notifications | All | `/notifications` | MISSING |
| SYSTEM-81 | User Profile | All | `/profile` | MISSING |
| SYSTEM-82 | Security | All | `/settings/security` | MISSING |
| SYSTEM-83 | Notification Preferences | All | `/settings/notifications` | MISSING |
| SYSTEM-84 | 404 Not Found | All | `*` | MISSING |
| SYSTEM-85 | 403 Forbidden | All | `/403` | MISSING |
| SYSTEM-86 | 500 Internal Server Error | All | `/500` | MISSING |
| SYSTEM-87 | Offline / Network Error | All | Global | MISSING |
| SYSTEM-88 | Loading / Skeleton States | All | Global | MISSING |
| SYSTEM-89 | Empty States | All | Global | MISSING |

---

# 12. Screen Coverage Metrics

The implementation team must maintain these metrics.

```text
Total Required Screens: 89

Stitch:
- Existing: 0
- Partial: 0
- Missing: 0
- Duplicate: 0
- Needs Revision: 0

Implementation:
- Implemented: 0
- Testing: 0
- Verified: 0
- Blocked: 0

Coverage:
0 / 89 = 0%
```

These values must be updated as implementation progresses.

Do not manually claim a percentage without counting the actual screen statuses.

---

# 13. Stitch Audit Requirements

When auditing the Stitch project, compare the project against every ID from:

`AUTH-01` through `SYSTEM-89`.

For every screen determine:

1. Does a dedicated Stitch screen exist?
2. Does it represent the required functionality?
3. Is it visually complete?
4. Is the responsive behavior represented?
5. Is it a duplicate?
6. Is it only a partial screen?
7. Does it use the correct design system?
8. Does it need revision?

Use the following audit table:

| ID | Required Screen | Stitch Screen ID | Stitch Name | Status | Missing Components | Action |
|---|---|---|---|---|---|---|
| AUTH-01 | Login | TBD | TBD | MISSING | TBD | Generate |
| AUTH-02 | Forgot Password | TBD | TBD | MISSING | TBD | Generate |
| ... | ... | ... | ... | ... | ... | ... |
| SYSTEM-89 | Empty States | TBD | TBD | MISSING | TBD | Generate |

---

# 14. Implementation Requirements

Every screen implementation must use:

- TypeScript
- Strong typing
- Reusable components
- Server-side authorization
- Zod validation where appropriate
- API error handling
- Loading states
- Empty states
- Error states
- Responsive layouts
- Accessible controls
- Semantic HTML
- Keyboard navigation
- Appropriate ARIA attributes

Avoid:

- `any`
- duplicated components
- hardcoded credentials
- hardcoded API URLs
- client-only authorization
- exposing database records unnecessarily
- excessive client-side JavaScript
- unnecessary global state
- giant components
- duplicated API calls

---

# 15. Security Requirements

All protected screens must enforce authorization on the server.

The application must prevent:

- Broken access control
- IDOR/BOLA
- Cross-school data leakage
- Privilege escalation
- Unauthorized parent-child access
- Unauthorized teacher/student access
- Sensitive information exposure
- Unsafe file uploads
- XSS
- SQL injection
- CSRF where applicable
- Session hijacking
- Brute-force authentication
- Excessive API requests

Student, parent, academic, disciplinary, financial, and staff records are sensitive.

Never trust:

- URL parameters
- hidden form fields
- client-side role values
- client-side school IDs
- client-side student IDs
- client-side permissions

Authorization must be validated against the authenticated user's server-side identity and permissions.

---

# 16. Performance Requirements

Screens must be optimized for:

- low-bandwidth environments
- mobile devices
- large student datasets
- large attendance datasets
- large grade datasets
- large document libraries

Use where appropriate:

- server-side rendering
- streaming
- pagination
- cursor pagination for large datasets
- caching
- query optimization
- database indexes
- lazy loading
- image optimization
- code splitting
- virtualized tables for very large datasets
- debounced search

Avoid loading thousands of records into the browser unnecessarily.

---

# 17. Accessibility Requirements

Target WCAG 2.2 AA.

Every interactive screen should support:

- keyboard navigation
- visible focus
- semantic HTML
- accessible labels
- sufficient contrast
- screen-reader-friendly controls
- form error announcements
- accessible dialogs
- accessible tables
- accessible navigation

Do not communicate important information using color alone.

---

# 18. Localization Requirements

Primary languages:

- English
- Amharic

Design all UI for localization.

Do not hardcode user-facing text directly throughout components.

Use a centralized internationalization system.

Ensure:

- Amharic text fits naturally
- buttons accommodate translated labels
- tables remain usable
- forms remain responsive
- dates/numbers can be localized
- RTL can be introduced later without architectural redesign

---

# 19. Ethiopian School Requirements

The UI must support:

- Secondary education
- Preparatory education
- Grades 9–12
- Sections
- Subjects
- Academic years
- Terms/semesters
- Ethiopian school workflows
- Ethiopian phone numbers
- English/Amharic
- Low-bandwidth environments
- Printable documents
- PDF reports
- Excel/CSV imports and exports

All grading structures must be configurable rather than hardcoded.

---

# 20. Mobile Requirements

Mobile screens must support:

- 360px width
- 390px width
- 414px width
- touch interactions
- bottom navigation where appropriate
- mobile-friendly forms
- mobile-friendly tables
- file uploads
- push-notification navigation
- offline-friendly states

Desktop tables should not simply overflow horizontally on mobile when a card/list representation provides a better experience.

---

# 21. Final Verification

Before declaring the UI complete:

1. Verify all 89 IDs.
2. Verify every Stitch screen.
3. Verify every route.
4. Verify responsive behavior.
5. Verify permissions.
6. Verify API integration.
7. Verify loading states.
8. Verify empty states.
9. Verify error states.
10. Verify accessibility.
11. Verify performance.
12. Verify security.
13. Run automated tests.
14. Perform visual comparison against Stitch.
15. Update this document.

Final target:

```text
89 / 89 VERIFIED
100% SCREEN COVERAGE
0 MISSING
0 UNRESOLVED CRITICAL SECURITY ISSUES
0 UNAUTHORIZED ACCESS PATHS
```

---

# 22. Definition of Done

The EduNexus Ethiopia UI is considered complete only when:

- [ ] All 89 screen IDs have been audited.
- [ ] All required Stitch designs exist or have been explicitly approved.
- [ ] All 89 experiences have application routes or documented global-state implementations.
- [ ] All screens are implemented.
- [ ] All protected screens enforce server-side authorization.
- [ ] Parent-child access is enforced.
- [ ] School/tenant isolation is enforced.
- [ ] Loading states exist.
- [ ] Empty states exist.
- [ ] Error states exist.
- [ ] Forms are validated.
- [ ] Responsive layouts are verified.
- [ ] Accessibility is reviewed.
- [ ] English localization works.
- [ ] Amharic localization works.
- [ ] Performance has been reviewed.
- [ ] Security has been reviewed.
- [ ] Critical workflows have automated tests.
- [ ] Visual comparison against Stitch has been completed.
- [ ] Final UI audit reports 89/89 verified.

---

# 23. Change Log

| Version | Date | Change | Author |
|---|---|---|---|
| 1.0.0 | 2026-11-02 | Initial 89-screen inventory | Project Architecture |