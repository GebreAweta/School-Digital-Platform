# EduNexus Ethiopia — Mobile Application (`apps/mobile`)

Cross-platform mobile application tailored for Ethiopian secondary and preparatory schools (Grades 9–12), built with **Flutter 3+** and **Dart**.

---

## 1. Architectural Highlights

- **Unified Codebase with Role-Based Shell**: A single unified Flutter client that dynamically adapts its layout, drawer, and tab navigation according to the authenticated actor's role:
  - **Teacher**: Digital roll-call attendance, section timetables, continuous assessment mark entry.
  - **Parent**: Multi-child monitoring, real-time daily attendance alerts, term report cards, school fee payments via **Telebirr** and **CBE Birr**.
  - **Student**: Schedule view, assignment tracker, AI exam tutor, report card viewer.
- **Offline-First Synchronization Engine (Drift / SQLite)**:
  - Table `offline_attendance_records`: Allows teachers to record attendance in rural or low-connectivity environments.
  - Table `cached_timetables`: Stores class and teacher period schedules locally for instantaneous offline viewing.
  - Automatic background synchronization queue once internet connectivity is restored.
- **Ethiopian Ge'ez Calendar Math Engine**:
  - Full bidirectional conversion between canonical Gregorian (ISO-8601) and Ethiopian Ge'ez calendar.
  - Leap year rule: `(year % 4) == 3`.
  - 12 months of 30 days + *Pagumē* of 5 (or 6 in leap years) days.
  - Amharic Ge'ez Fidel script rendering (`መስከረም`, `ጥቅምት`, etc.) and localized date formatting.
- **Resilient Networking (Dio)**:
  - Base URL configuration with timeout handling.
  - `AuthInterceptor` with automated **JWT refresh token rotation** using `QueuedInterceptor` to prevent race conditions during concurrent 401 Unauthorized responses.

---

## 2. Directory Layout

```text
apps/mobile/
├── analysis_options.yaml
├── pubspec.yaml
├── lib/
│   ├── main.dart                                # Riverpod ProviderScope & Role Navigation Shell
│   ├── core/
│   │   ├── calendar/
│   │   │   └── ethiopian_calendar.dart          # Ge'ez calendar math & conversion engine
│   │   ├── database/
│   │   │   ├── offline_database.dart            # Drift SQLite database definition & DAOs
│   │   │   ├── offline_database.g.dart          # Drift generated code
│   │   │   └── database_provider.dart           # Riverpod database providers & sync counter
│   │   ├── network/
│   │   │   ├── auth_interceptor.dart            # QueuedInterceptor for JWT refresh token rotation
│   │   │   └── api_client.dart                  # Dio client & token storage providers
│   │   └── theme/
│   │       └── app_theme.dart                   # Material 3 Ethiopian palette & Ge'ez typography
│   └── features/
│       ├── auth/
│       │   ├── models/user_session.dart         # UserSession & MobileRole
│       │   └── providers/auth_provider.dart     # Riverpod AuthNotifier & role switching
│       ├── attendance/
│       │   ├── models/attendance_entry.dart     # AttendanceStatus & StudentRollCallItem
│       │   └── providers/attendance_provider.dart # Offline sync queue & batch submission
│       ├── timetable/
│       │   ├── models/timetable_slot.dart       # TimetablePeriod
│       │   └── providers/timetable_provider.dart # Cached timetable provider
│       ├── dashboard/
│       │   └── presentation/
│       │       ├── teacher_dashboard.dart       # Roll-call attendance taking & offline sync
│       │       ├── student_dashboard.dart       # Schedule, assignments & AI study tutor
│       │       └── parent_dashboard.dart        # Multi-child switcher & Telebirr fee checkout
│       ├── grades/
│       │   └── presentation/grades_view.dart    # Semester report card & continuous assessment
│       └── fees/
│           └── presentation/fees_view.dart      # Invoices & payment history
└── test/
    └── core/
        └── calendar/
            └── ethiopian_calendar_test.dart     # Unit tests for calendar math & leap years
```

---

## 3. Running the App

```bash
# Get dependencies
flutter pub get

# Run code generator (Drift & Riverpod)
flutter pub run build_runner build --delete-conflicting-outputs

# Run unit tests
flutter test

# Run application
flutter run
```
