import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:edunexus_mobile/core/database/database_provider.dart';
import '../models/timetable_slot.dart';

/// Provider returning timetable periods for a specific section and weekday.
/// Reads from local SQLite cache first for instant offline access.
final sectionTimetableProvider = FutureProvider.family<List<TimetablePeriod>, ({String sectionId, int dayOfWeek})>(
  (ref, params) async {
    final db = ref.watch(databaseProvider);
    final cached = await db.getTimetableForSectionAndDay(params.sectionId, params.dayOfWeek);

    if (cached.isNotEmpty) {
      return cached
          .map((c) => TimetablePeriod(
                id: c.id,
                sectionId: c.sectionId,
                dayOfWeek: c.dayOfWeek,
                periodNumber: c.periodNumber,
                subjectName: c.subjectName,
                teacherName: c.teacherName,
                roomNumber: c.roomNumber,
              ))
          .toList();
    }

    // Default mock data when offline cache is initially empty
    return [
      TimetablePeriod(
        id: 'tt-1',
        sectionId: params.sectionId,
        dayOfWeek: params.dayOfWeek,
        periodNumber: 1,
        subjectName: 'Mathematics',
        subjectNameAm: 'ሒሳብ',
        teacherName: 'Ato Abebe',
        roomNumber: 'Room 12',
        startTime: '08:30',
        endTime: '09:15',
      ),
      TimetablePeriod(
        id: 'tt-2',
        sectionId: params.sectionId,
        dayOfWeek: params.dayOfWeek,
        periodNumber: 2,
        subjectName: 'Physics',
        subjectNameAm: 'ፊዚክስ',
        teacherName: 'W/ro Selam',
        roomNumber: 'Lab 2',
        startTime: '09:20',
        endTime: '10:05',
      ),
      TimetablePeriod(
        id: 'tt-3',
        sectionId: params.sectionId,
        dayOfWeek: params.dayOfWeek,
        periodNumber: 3,
        subjectName: 'English',
        subjectNameAm: 'እንግሊዝኛ',
        teacherName: 'Ato Daniel',
        roomNumber: 'Room 12',
        startTime: '10:25',
        endTime: '11:10',
      ),
    ];
  },
);
