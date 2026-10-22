import 'package:drift/drift.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:edunexus_mobile/core/database/database_provider.dart';
import 'package:edunexus_mobile/core/database/offline_database.dart';
import 'package:edunexus_mobile/core/network/api_client.dart';
import '../models/attendance_entry.dart';

/// State of offline attendance synchronization.
class AttendanceSyncState {
  final bool isSyncing;
  final int pendingCount;
  final String? lastSyncTime;
  final String? errorMessage;

  const AttendanceSyncState({
    this.isSyncing = false,
    this.pendingCount = 0,
    this.lastSyncTime,
    this.errorMessage,
  });

  AttendanceSyncState copyWith({
    bool? isSyncing,
    int? pendingCount,
    String? lastSyncTime,
    String? errorMessage,
  }) {
    return AttendanceSyncState(
      isSyncing: isSyncing ?? this.isSyncing,
      pendingCount: pendingCount ?? this.pendingCount,
      lastSyncTime: lastSyncTime ?? this.lastSyncTime,
      errorMessage: errorMessage,
    );
  }
}

/// Manages offline-first attendance taking and background upload.
class AttendanceSyncNotifier extends StateNotifier<AttendanceSyncState> {
  final Ref _ref;

  AttendanceSyncNotifier(this._ref) : super(const AttendanceSyncState());

  /// Records attendance for a list of students in a class section.
  /// Saves locally first (offline resilience), then attempts background sync.
  Future<void> submitRollCall({
    required String sectionId,
    required DateTime date,
    required List<StudentRollCallItem> items,
  }) async {
    final db = _ref.read(databaseProvider);

    final companions = items.map((item) {
      final recordId = '${sectionId}_${item.studentId}_${date.toIso8601String().substring(0, 10)}';
      return OfflineAttendanceRecordsCompanion(
        id: Value(recordId),
        sectionId: Value(sectionId),
        studentId: Value(item.studentId),
        status: Value(item.status.code),
        date: Value(date),
        isSynced: const Value(false),
        createdAt: Value(DateTime.now()),
      );
    }).toList();

    // Persist to local SQLite storage
    await db.batchInsertAttendance(companions);

    // Trigger sync attempt
    await syncPendingRecords();
  }

  /// Syncs all unsynced records to the backend API.
  Future<void> syncPendingRecords() async {
    final db = _ref.read(databaseProvider);
    final unsynced = await db.getUnsyncedAttendance();

    if (unsynced.isEmpty) {
      state = state.copyWith(pendingCount: 0);
      return;
    }

    state = state.copyWith(isSyncing: true, pendingCount: unsynced.length);

    try {
      final dio = _ref.read(dioClientProvider);

      final payload = unsynced.map((r) => {
            'id': r.id,
            'sectionId': r.sectionId,
            'studentId': r.studentId,
            'status': r.status,
            'date': r.date.toIso8601String(),
          }).toList();

      final response = await dio.post(
        '/api/v1/attendance/batch-sync',
        data: {'records': payload},
      );

      if (response.statusCode == 200 || response.statusCode == 201) {
        final syncedIds = unsynced.map((r) => r.id).toList();
        await db.markAttendanceSynced(syncedIds);

        state = state.copyWith(
          isSyncing: false,
          pendingCount: 0,
          lastSyncTime: DateTime.now().toIso8601String(),
        );
      }
    } catch (e) {
      // Offline or network error: retain records locally for next sync window
      state = state.copyWith(
        isSyncing: false,
        pendingCount: unsynced.length,
        errorMessage: 'Offline: Records saved locally and will sync when connected.',
      );
    }
  }
}

/// Provider for attendance synchronization operations
final attendanceSyncProvider =
    StateNotifierProvider<AttendanceSyncNotifier, AttendanceSyncState>((ref) {
  return AttendanceSyncNotifier(ref);
});
