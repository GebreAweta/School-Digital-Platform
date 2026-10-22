import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:edunexus_mobile/core/database/database_provider.dart';
import 'package:edunexus_mobile/core/database/offline_database.dart';
import 'package:edunexus_mobile/features/attendance/presentation/section_roster_screen.dart';

void main() {
  late OfflineDatabase testDb;

  setUp(() {
    testDb = OfflineDatabase.memory();
  });

  tearDown(() async {
    await testDb.close();
  });

  group('SectionRosterScreen Widget Tests', () {
    testWidgets('Renders section roster with 3-state toggle and save button', (tester) async {
      await tester.pumpWidget(
        ProviderScope(
          overrides: [
            databaseProvider.overrideWithValue(testDb),
          ],
          child: const MaterialApp(
            home: SectionRosterScreen(),
          ),
        ),
      );

      await tester.pumpAndSettle();

      // Check App bar
      expect(find.text('የክፍል አቴንዳንስ መዝገብ (Section Roster)'), findsOneWidget);

      // Check statistics pill counts
      expect(find.textContaining('ተገኝቷል (Present)'), findsWidgets);
      expect(find.textContaining('ቀሪ (Absent)'), findsWidgets);
      expect(find.textContaining('ዘግይቷል (Late)'), findsWidgets);

      // Check students are rendered
      expect(find.text('Abel Tesfaye Mengistu'), findsOneWidget);
      expect(find.text('Bethlehem Haile Gebre'), findsOneWidget);

      // Check Save button is present
      expect(find.text('አቴንዳንስ መዝግብ (Save Roll-Call)'), findsOneWidget);

      // Tap Save button
      await tester.tap(find.text('አቴንዳንስ መዝግብ (Save Roll-Call)'));
      await tester.pumpAndSettle();

      // Verify records were saved to offline SQLite database
      final records = await testDb.getUnsyncedAttendance();
      expect(records, isNotEmpty);
      expect(records.every((r) => !r.isSynced), isTrue); // All are PENDING sync
    });
  });
}
