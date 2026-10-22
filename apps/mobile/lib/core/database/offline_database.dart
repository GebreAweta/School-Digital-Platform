import 'dart:io';

import 'package:drift/drift.dart';
import 'package:drift/native.dart';
import 'package:path/path.dart' as p;
import 'package:path_provider/path_provider.dart';

part 'offline_database.g.dart';

/// Table storing attendance entries recorded offline.
///
/// Records remain in this table with [isSynced] = false until internet connectivity
/// is restored, after which a background worker pushes them to the NestJS API
/// and marks them synced or prunes old synced entries.
@DataClassName('OfflineAttendanceRecord')
class OfflineAttendanceRecords extends Table {
  TextColumn get id => text()();
  TextColumn get sectionId => text()();
  TextColumn get studentId => text()();
  TextColumn get status => text()(); // PRESENT, ABSENT, LATE, EXCUSED, SUSPENDED
  DateTimeColumn get date => dateTime()();
  BoolColumn get isSynced => boolean().withDefault(const Constant(false))();
  DateTimeColumn get createdAt => dateTime().withDefault(currentDateAndTime)();

  @override
  Set<Column> get primaryKey => {id};
}

/// Table caching class section and teacher timetables for offline reading.
///
/// Synchronized from the server whenever the device is online and cached locally
/// so teachers and students can always view their daily schedule.
@DataClassName('CachedTimetable')
class CachedTimetables extends Table {
  TextColumn get id => text()();
  TextColumn get sectionId => text()();
  IntColumn get dayOfWeek => integer()(); // 1 = Monday ... 7 = Sunday
  IntColumn get periodNumber => integer()();
  TextColumn get subjectName => text()();
  TextColumn get teacherName => text()();
  TextColumn get roomNumber => text()();

  @override
  Set<Column> get primaryKey => {id};
}

/// Table storing student profiles cached for offline attendance and identification.
@DataClassName('OfflineStudent')
class OfflineStudents extends Table {
  TextColumn get id => text()();
  TextColumn get admissionNumber => text()();
  TextColumn get fullName => text()();
  TextColumn get fullNameAmharic => text().nullable()();
  TextColumn get gender => text()();
  TextColumn get sectionId => text()();
  IntColumn get gradeLevel => integer()();
  TextColumn get photoUrl => text().nullable()();
  DateTimeColumn get syncedAt => dateTime().withDefault(currentDateAndTime)();

  @override
  Set<Column> get primaryKey => {id};
}

/// Table caching class section metadata for offline navigation and roll-call.
@DataClassName('OfflineSection')
class OfflineSections extends Table {
  TextColumn get id => text()();
  TextColumn get name => text()();
  IntColumn get gradeLevelNumber => integer()();
  TextColumn get stream => text()(); // GENERAL, NATURAL_SCIENCE, SOCIAL_SCIENCE
  IntColumn get studentCount => integer().withDefault(const Constant(0))();

  @override
  Set<Column> get primaryKey => {id};
}

/// Drift Database for offline caching and synchronization in EduNexus Ethiopia mobile app.
@DriftDatabase(tables: [
  OfflineAttendanceRecords,
  CachedTimetables,
  OfflineStudents,
  OfflineSections,
])
class OfflineDatabase extends _$OfflineDatabase {
  OfflineDatabase([QueryExecutor? executor])
      : super(executor ?? _openConnection());

  /// In-memory constructor for unit and integration testing.
  OfflineDatabase.memory() : super(NativeDatabase.memory());

  @override
  int get schemaVersion => 2;

  // ==========================================
  // Attendance Operations
  // ==========================================

  /// Retrieves all attendance records that have not yet been synced to the server.
  Future<List<OfflineAttendanceRecord>> getUnsyncedAttendance() {
    return (select(offlineAttendanceRecords)
          ..where((tbl) => tbl.isSynced.equals(false))
          ..orderBy([(t) => OrderingTerm(expression: t.createdAt)]))
        .get();
  }

  /// Inserts or updates an attendance record taken offline.
  Future<int> insertAttendance(OfflineAttendanceRecordsCompanion record) {
    return into(offlineAttendanceRecords).insertOnConflictUpdate(record);
  }

  /// Bulk inserts or updates attendance records.
  Future<void> batchInsertAttendance(
      List<OfflineAttendanceRecordsCompanion> records) async {
    await batch((batch) {
      batch.insertAllOnConflictUpdate(offlineAttendanceRecords, records);
    });
  }

  /// Marks a list of record IDs as successfully synced to the central server.
  Future<int> markAttendanceSynced(List<String> ids) {
    return (update(offlineAttendanceRecords)..where((t) => t.id.isIn(ids)))
        .write(const OfflineAttendanceRecordsCompanion(
      isSynced: Value(true),
    ));
  }

  /// Cleans up synced records older than a specific date to conserve device storage.
  Future<int> pruneOldSyncedAttendance(DateTime beforeDate) {
    return (delete(offlineAttendanceRecords)
          ..where((t) => t.isSynced.equals(true) & t.date.isSmallerThanValue(beforeDate)))
        .go();
  }

  // ==========================================
  // Student Operations
  // ==========================================

  /// Fetches cached students enrolled in a specific section, sorted by admission number.
  Future<List<OfflineStudent>> getStudentsForSection(String sectionId) {
    return (select(offlineStudents)
          ..where((t) => t.sectionId.equals(sectionId))
          ..orderBy([(t) => OrderingTerm(expression: t.admissionNumber)]))
        .get();
  }

  /// Fetches a single student profile by ID.
  Future<OfflineStudent?> getStudentById(String id) {
    return (select(offlineStudents)..where((t) => t.id.equals(id)))
        .getSingleOrNull();
  }

  /// Upserts a list of student records into offline cache.
  Future<void> upsertStudents(List<OfflineStudentsCompanion> students) async {
    await batch((batch) {
      batch.insertAllOnConflictUpdate(offlineStudents, students);
    });
  }

  // ==========================================
  // Section Operations
  // ==========================================

  /// Fetches all cached school sections, ordered by grade level and section name.
  Future<List<OfflineSection>> getAllSections() {
    return (select(offlineSections)
          ..orderBy([
            (t) => OrderingTerm(expression: t.gradeLevelNumber),
            (t) => OrderingTerm(expression: t.name),
          ]))
        .get();
  }

  /// Fetches a specific section by its unique ID.
  Future<OfflineSection?> getSectionById(String id) {
    return (select(offlineSections)..where((t) => t.id.equals(id)))
        .getSingleOrNull();
  }

  /// Upserts a list of section records into offline cache.
  Future<void> upsertSections(List<OfflineSectionsCompanion> sections) async {
    await batch((batch) {
      batch.insertAllOnConflictUpdate(offlineSections, sections);
    });
  }

  /// Purges all cached students and sections.
  Future<void> clearStudentsAndSections() async {
    await transaction(() async {
      await delete(offlineStudents).go();
      await delete(offlineSections).go();
    });
  }

  // ==========================================
  // Timetable Operations
  // ==========================================

  /// Fetches cached timetable periods for a specific section and day of week.
  Future<List<CachedTimetable>> getTimetableForSectionAndDay(
      String sectionId, int dayOfWeek) {
    return (select(cachedTimetables)
          ..where((t) =>
              t.sectionId.equals(sectionId) & t.dayOfWeek.equals(dayOfWeek))
          ..orderBy([(t) => OrderingTerm(expression: t.periodNumber)]))
        .get();
  }

  /// Replaces the cached timetable for a given section with fresh data from the server.
  Future<void> replaceSectionTimetable(
      String sectionId, List<CachedTimetablesCompanion> newEntries) async {
    await transaction(() async {
      await (delete(cachedTimetables)
            ..where((t) => t.sectionId.equals(sectionId)))
          .go();
      await batch((batch) {
        batch.insertAll(cachedTimetables, newEntries);
      });
    });
  }

  /// Clears all timetable caches (e.g. on logout or tenant change).
  Future<int> clearAllTimetables() {
    return delete(cachedTimetables).go();
  }
}

/// Helper connection factory using native SQLite with application storage directory.
LazyDatabase _openConnection() {
  return LazyDatabase(() async {
    final dbFolder = await getApplicationDocumentsDirectory();
    final file = File(p.join(dbFolder.path, 'edunexus_offline.sqlite'));
    return NativeDatabase.createInBackground(file);
  });
}
