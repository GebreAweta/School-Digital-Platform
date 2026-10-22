import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'offline_database.dart';

/// Global provider for the Drift SQLite offline database.
final databaseProvider = Provider<OfflineDatabase>((ref) {
  final db = OfflineDatabase();
  ref.onDispose(() => db.close());
  return db;
});

/// Stream provider for pending unsynced attendance record count.
final pendingSyncCountProvider = StreamProvider<int>((ref) {
  final db = ref.watch(databaseProvider);
  return (db.select(db.offlineAttendanceRecords)
        ..where((t) => t.isSynced.equals(false)))
      .watch()
      .map((list) => list.length);
});
