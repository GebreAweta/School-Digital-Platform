import 'package:drift/drift.dart' hide isNotNull;
import 'package:flutter_test/flutter_test.dart';
import 'package:edunexus_mobile/core/database/offline_database.dart';

void main() {
  late OfflineDatabase db;

  setUp(() {
    // In-memory SQLite database for isolated unit testing
    db = OfflineDatabase.memory();
  });

  tearDown(() async {
    await db.close();
  });

  group('OfflineDatabase SQLite Tests', () {
    test('Offline Students: insert and query by sectionId', () async {
      final now = DateTime.now();

      await db.upsertStudents([
        OfflineStudentsCompanion.insert(
          id: 'std-1',
          admissionNumber: '10A-02',
          fullName: 'Bethlehem Haile',
          fullNameAmharic: const Value('ቤተልሔም ኃይሌ'),
          gender: 'FEMALE',
          sectionId: 'sec-10a',
          gradeLevel: 10,
          syncedAt: Value(now),
        ),
        OfflineStudentsCompanion.insert(
          id: 'std-2',
          admissionNumber: '10A-01',
          fullName: 'Abel Tesfaye',
          fullNameAmharic: const Value('አቤል ተስፋዬ'),
          gender: 'MALE',
          sectionId: 'sec-10a',
          gradeLevel: 10,
          syncedAt: Value(now),
        ),
        OfflineStudentsCompanion.insert(
          id: 'std-3',
          admissionNumber: '11B-01',
          fullName: 'Kassahun Desta',
          gender: 'MALE',
          sectionId: 'sec-11b',
          gradeLevel: 11,
          syncedAt: Value(now),
        ),
      ]);

      // Query section 10a
      final students10a = await db.getStudentsForSection('sec-10a');
      expect(students10a.length, equals(2));
      // Should be sorted by admissionNumber: 10A-01, then 10A-02
      expect(students10a[0].admissionNumber, equals('10A-01'));
      expect(students10a[0].fullName, equals('Abel Tesfaye'));
      expect(students10a[0].fullNameAmharic, equals('አቤል ተስፋዬ'));
      expect(students10a[1].admissionNumber, equals('10A-02'));

      // Query section 11b
      final students11b = await db.getStudentsForSection('sec-11b');
      expect(students11b.length, equals(1));
      expect(students11b[0].fullName, equals('Kassahun Desta'));
    });

    test('Offline Sections: insert, retrieve, and getById', () async {
      await db.upsertSections([
        OfflineSectionsCompanion.insert(
          id: 'sec-10a',
          name: 'Grade 10-A',
          gradeLevelNumber: 10,
          stream: 'GENERAL',
          studentCount: const Value(45),
        ),
        OfflineSectionsCompanion.insert(
          id: 'sec-11na',
          name: 'Grade 11-Nat-A',
          gradeLevelNumber: 11,
          stream: 'NATURAL_SCIENCE',
          studentCount: const Value(40),
        ),
      ]);

      final allSections = await db.getAllSections();
      expect(allSections.length, equals(2));
      expect(allSections[0].name, equals('Grade 10-A'));
      expect(allSections[1].name, equals('Grade 11-Nat-A'));

      final sec10a = await db.getSectionById('sec-10a');
      expect(sec10a, isNotNull);
      expect(sec10a!.stream, equals('GENERAL'));
      expect(sec10a.studentCount, equals(45));
    });

    test('Offline Attendance: save record as PENDING and mark synced', () async {
      final today = DateTime.utc(2024, 10, 22);

      await db.insertAttendance(
        OfflineAttendanceRecordsCompanion.insert(
          id: 'att-1',
          sectionId: 'sec-10a',
          studentId: 'std-1',
          status: 'PRESENT',
          date: today,
          isSynced: const Value(false),
        ),
      );

      await db.insertAttendance(
        OfflineAttendanceRecordsCompanion.insert(
          id: 'att-2',
          sectionId: 'sec-10a',
          studentId: 'std-2',
          status: 'ABSENT',
          date: today,
          isSynced: const Value(false),
        ),
      );

      // Verify unsynced list contains both records
      final unsynced = await db.getUnsyncedAttendance();
      expect(unsynced.length, equals(2));
      expect(unsynced[0].id, equals('att-1'));
      expect(unsynced[0].isSynced, isFalse);

      // Mark att-1 as synced
      await db.markAttendanceSynced(['att-1']);

      final remainingUnsynced = await db.getUnsyncedAttendance();
      expect(remainingUnsynced.length, equals(1));
      expect(remainingUnsynced[0].id, equals('att-2'));
    });
  });
}
