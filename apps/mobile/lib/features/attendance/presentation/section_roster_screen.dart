import 'package:drift/drift.dart' as drift;
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/calendar/ethiopian_calendar.dart';
import '../../../core/database/database_provider.dart';
import '../../../core/database/offline_database.dart';
import '../../../core/theme/app_theme.dart';
import '../providers/attendance_provider.dart';

/// 3-State attendance status enum for classroom roll-call.
enum RosterStatus {
  present('PRESENT', 'ተገኝቷል', 'Present', Color(0xFF2E7D32)),
  absent('ABSENT', 'ቀሪ', 'Absent', Color(0xFFC62828)),
  late('LATE', 'ዘግይቷል', 'Late', Color(0xFFF57F17));

  final String code;
  final String labelAm;
  final String labelEn;
  final Color color;

  const RosterStatus(this.code, this.labelAm, this.labelEn, this.color);
}

/// Represents a student roster item with mutable roll-call status.
class StudentRosterEntry {
  final String studentId;
  final String admissionNumber;
  final String fullName;
  final String? fullNameAmharic;
  final String gender;
  RosterStatus status;

  StudentRosterEntry({
    required this.studentId,
    required this.admissionNumber,
    required this.fullName,
    this.fullNameAmharic,
    required this.gender,
    this.status = RosterStatus.present,
  });
}

/// Offline-capable classroom roll-call screen.
///
/// Directly reads and writes to Drift SQLite offline storage so that teachers
/// can record attendance in schools and classrooms with zero internet connectivity.
class SectionRosterScreen extends ConsumerStatefulWidget {
  final String? initialSectionId;

  const SectionRosterScreen({super.key, this.initialSectionId});

  @override
  ConsumerState<SectionRosterScreen> createState() => _SectionRosterScreenState();
}

class _SectionRosterScreenState extends ConsumerState<SectionRosterScreen> {
  late String _selectedSectionId;
  bool _sortByRollNumber = true;
  bool _isLoading = true;
  List<StudentRosterEntry> _students = [];

  final List<({String id, String name, int grade})> _sections = const [
    (id: 'sec-10a', name: 'Grade 10-A', grade: 10),
    (id: 'sec-10b', name: 'Grade 10-B', grade: 10),
    (id: 'sec-11na', name: 'Grade 11-Nat-A', grade: 11),
    (id: 'sec-12sa', name: 'Grade 12-Soc-A', grade: 12),
  ];

  @override
  void initState() {
    super.initState();
    _selectedSectionId = widget.initialSectionId ?? _sections.first.id;
    _loadRoster();
  }

  /// Loads students from offline SQLite cache, falling back to default section roster.
  Future<void> _loadRoster() async {
    setState(() => _isLoading = true);
    final db = ref.read(databaseProvider);

    try {
      final cachedStudents = await db.getStudentsForSection(_selectedSectionId);

      if (cachedStudents.isNotEmpty) {
        _students = cachedStudents.map((s) {
          return StudentRosterEntry(
            studentId: s.id,
            admissionNumber: s.admissionNumber,
            fullName: s.fullName,
            fullNameAmharic: s.fullNameAmharic,
            gender: s.gender,
            status: RosterStatus.present,
          );
        }).toList();
      } else {
        // Fallback default roster populated for section
        _students = _getDefaultStudentsForSection(_selectedSectionId);

        // Pre-cache them to offline SQLite database for persistent offline operation
        final companions = _students.map((s) {
          return OfflineStudentsCompanion(
            id: drift.Value(s.studentId),
            admissionNumber: drift.Value(s.admissionNumber),
            fullName: drift.Value(s.fullName),
            fullNameAmharic: drift.Value(s.fullNameAmharic),
            gender: drift.Value(s.gender),
            sectionId: drift.Value(_selectedSectionId),
            gradeLevel: const drift.Value(10),
            syncedAt: drift.Value(DateTime.now()),
          );
        }).toList();

        await db.upsertStudents(companions);
      }
    } catch (_) {
      _students = _getDefaultStudentsForSection(_selectedSectionId);
    } finally {
      _sortRoster();
      if (mounted) setState(() => _isLoading = false);
    }
  }

  void _sortRoster() {
    if (_sortByRollNumber) {
      _students.sort((a, b) => a.admissionNumber.compareTo(b.admissionNumber));
    } else {
      _students.sort((a, b) => a.fullName.compareTo(b.fullName));
    }
  }

  List<StudentRosterEntry> _getDefaultStudentsForSection(String sectionId) {
    return [
      StudentRosterEntry(
        studentId: 'std-10a-01',
        admissionNumber: '10A-01',
        fullName: 'Abel Tesfaye Mengistu',
        fullNameAmharic: 'አቤል ተስፋዬ መንግስቱ',
        gender: 'MALE',
        status: RosterStatus.present,
      ),
      StudentRosterEntry(
        studentId: 'std-10a-02',
        admissionNumber: '10A-02',
        fullName: 'Bethlehem Haile Gebre',
        fullNameAmharic: 'ቤተልሔም ኃይሌ ገብሬ',
        gender: 'FEMALE',
        status: RosterStatus.present,
      ),
      StudentRosterEntry(
        studentId: 'std-10a-03',
        admissionNumber: '10A-03',
        fullName: 'Dawit Kassahun Wolde',
        fullNameAmharic: 'ዳዊት ካሣሁን ወልዴ',
        gender: 'MALE',
        status: RosterStatus.absent,
      ),
      StudentRosterEntry(
        studentId: 'std-10a-04',
        admissionNumber: '10A-04',
        fullName: 'Edom Solomon Tadesse',
        fullNameAmharic: 'ኤዶም ሰለሞን ታደሰ',
        gender: 'FEMALE',
        status: RosterStatus.late,
      ),
      StudentRosterEntry(
        studentId: 'std-10a-05',
        admissionNumber: '10A-05',
        fullName: 'Fasika Girma Bekele',
        fullNameAmharic: 'ፋሲካ ግርማ በቀለ',
        gender: 'FEMALE',
        status: RosterStatus.present,
      ),
      StudentRosterEntry(
        studentId: 'std-10a-06',
        admissionNumber: '10A-06',
        fullName: 'Gemechu Desta Negash',
        fullNameAmharic: 'ገመቹ ደስታ ነጋሽ',
        gender: 'MALE',
        status: RosterStatus.present,
      ),
      StudentRosterEntry(
        studentId: 'std-10a-07',
        admissionNumber: '10A-07',
        fullName: 'Hanan Mohammed Ali',
        fullNameAmharic: 'ሀናን መሀመድ አሊ',
        gender: 'FEMALE',
        status: RosterStatus.present,
      ),
    ];
  }

  /// Writes all attendance statuses to Drift SQLite table `offline_attendance_records`
  /// with write-queue sync status `PENDING` (`isSynced = false`).
  Future<void> _saveRollCall() async {
    final db = ref.read(databaseProvider);
    final today = DateTime.now();
    final dateKey = today.toIso8601String().substring(0, 10);

    final companions = _students.map((student) {
      final recordId = '${_selectedSectionId}_${student.studentId}_$dateKey';
      return OfflineAttendanceRecordsCompanion(
        id: drift.Value(recordId),
        sectionId: drift.Value(_selectedSectionId),
        studentId: drift.Value(student.studentId),
        status: drift.Value(student.status.code),
        date: drift.Value(today),
        isSynced: const drift.Value(false), // PENDING in write-queue
        createdAt: drift.Value(DateTime.now()),
      );
    }).toList();

    await db.batchInsertAttendance(companions);

    // Trigger background sync attempt if network available
    ref.read(attendanceSyncProvider.notifier).syncPendingRecords();

    if (mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          backgroundColor: AppTheme.primaryGreen,
          content: Row(
            children: [
              const Icon(Icons.check_circle, color: Colors.white),
              const SizedBox(width: 12),
              Expanded(
                child: Text(
                  '${_students.length} የተማሪዎች አቴንዳንስ ተመዝግቧል (Saved offline to write-queue)!',
                  style: const TextStyle(fontWeight: FontWeight.bold),
                ),
              ),
            ],
          ),
          duration: const Duration(seconds: 3),
        ),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final ethNow = EthiopianDate.now();
    final presentCount = _students.where((s) => s.status == RosterStatus.present).length;
    final absentCount = _students.where((s) => s.status == RosterStatus.absent).length;
    final lateCount = _students.where((s) => s.status == RosterStatus.late).length;

    return Scaffold(
      appBar: AppBar(
        title: const Text('የክፍል አቴንዳንስ መዝገብ (Section Roster)'),
        backgroundColor: AppTheme.primaryGreen,
      ),
      body: Column(
        children: [
          // Ethiopian Date & Section Selector Header
          Container(
            color: Colors.grey.shade100,
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
            child: Column(
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    // Ethiopian Date badge
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                      decoration: BoxDecoration(
                        color: AppTheme.primaryGreen.withOpacity(0.12),
                        borderRadius: BorderRadius.circular(6),
                      ),
                      child: Row(
                        children: [
                          const Icon(Icons.calendar_month, size: 14, color: AppTheme.primaryGreen),
                          const SizedBox(width: 6),
                          Text(
                            ethNow.format('am'),
                            style: const TextStyle(
                              color: AppTheme.primaryGreen,
                              fontWeight: FontWeight.bold,
                              fontSize: 12,
                            ),
                          ),
                        ],
                      ),
                    ),

                    // Section Dropdown
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 10),
                      decoration: BoxDecoration(
                        color: Colors.white,
                        borderRadius: BorderRadius.circular(8),
                        border: Border.all(color: Colors.grey.shade300),
                      ),
                      child: DropdownButtonHideUnderline(
                        child: DropdownButton<String>(
                          value: _selectedSectionId,
                          icon: const Icon(Icons.arrow_drop_down, color: AppTheme.primaryGreen),
                          items: _sections.map((sec) {
                            return DropdownMenuItem(
                              value: sec.id,
                              child: Text(
                                sec.name,
                                style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13),
                              ),
                            );
                          }).toList(),
                          onChanged: (val) {
                            if (val != null && val != _selectedSectionId) {
                              setState(() => _selectedSectionId = val);
                              _loadRoster();
                            }
                          },
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 10),

                // Statistics Tally Summary
                Row(
                  children: [
                    _buildStatPill('ተገኝቷል (Present)', presentCount, RosterStatus.present.color),
                    const SizedBox(width: 8),
                    _buildStatPill('ቀሪ (Absent)', absentCount, RosterStatus.absent.color),
                    const SizedBox(width: 8),
                    _buildStatPill('ዘግይቷል (Late)', lateCount, RosterStatus.late.color),
                  ],
                ),
              ],
            ),
          ),

          // Control Bar: Sort and Mark All Present
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Row(
                  children: [
                    const Text('ደርድር (Sort):', style: TextStyle(fontSize: 12, color: Colors.black54)),
                    const SizedBox(width: 4),
                    TextButton(
                      style: TextButton.styleFrom(visualDensity: VisualDensity.compact),
                      onPressed: () {
                        setState(() {
                          _sortByRollNumber = !_sortByRollNumber;
                          _sortRoster();
                        });
                      },
                      child: Text(
                        _sortByRollNumber ? 'በመለያ ቁጥር (Roll No)' : 'በስም (Name)',
                        style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold),
                      ),
                    ),
                  ],
                ),
                TextButton.icon(
                  icon: const Icon(Icons.check_circle_outline, size: 16, color: AppTheme.primaryGreen),
                  label: const Text(
                    'ሁሉንም አቅርብ (All Present)',
                    style: TextStyle(color: AppTheme.primaryGreen, fontWeight: FontWeight.bold, fontSize: 12),
                  ),
                  onPressed: () {
                    setState(() {
                      for (final s in _students) {
                        s.status = RosterStatus.present;
                      }
                    });
                  },
                ),
              ],
            ),
          ),
          const Divider(height: 1),

          // Student Roster List
          Expanded(
            child: _isLoading
                ? const Center(child: CircularProgressIndicator())
                : ListView.separated(
                    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                    itemCount: _students.length,
                    separatorBuilder: (_, __) => const Divider(height: 1),
                    itemBuilder: (context, index) {
                      final student = _students[index];
                      return _buildStudentTile(student);
                    },
                  ),
          ),

          // Bottom Bar with Save Button
          SafeArea(
            child: Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: Colors.white,
                boxShadow: [
                  BoxShadow(
                    color: Colors.black.withOpacity(0.06),
                    blurRadius: 8,
                    offset: const Offset(0, -3),
                  ),
                ],
              ),
              child: SizedBox(
                width: double.infinity,
                height: 50,
                child: ElevatedButton.icon(
                  style: ElevatedButton.styleFrom(
                    backgroundColor: AppTheme.primaryGreen,
                    foregroundColor: Colors.white,
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                  ),
                  icon: const Icon(Icons.cloud_upload_outlined),
                  label: const Text(
                    'አቴንዳንስ መዝግብ (Save Roll-Call)',
                    style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
                  ),
                  onPressed: _students.isEmpty ? null : _saveRollCall,
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildStatPill(String title, int count, Color color) {
    return Expanded(
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 6),
        decoration: BoxDecoration(
          color: color.withOpacity(0.12),
          borderRadius: BorderRadius.circular(8),
          border: Border.all(color: color.withOpacity(0.3)),
        ),
        child: Column(
          children: [
            Text(
              '$count',
              style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: color),
            ),
            Text(
              title,
              style: TextStyle(fontSize: 10, color: color, fontWeight: FontWeight.w600),
              overflow: TextOverflow.ellipsis,
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildStudentTile(StudentRosterEntry student) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 6.0, horizontal: 4.0),
      child: Row(
        children: [
          // Admission Roll Avatar
          CircleAvatar(
            radius: 18,
            backgroundColor: Colors.grey.shade200,
            child: Text(
              student.admissionNumber.split('-').last,
              style: const TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Colors.black87),
            ),
          ),
          const SizedBox(width: 12),

          // Student Names
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                if (student.fullNameAmharic != null)
                  Text(
                    student.fullNameAmharic!,
                    style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14),
                  ),
                Text(
                  student.fullName,
                  style: TextStyle(fontSize: 12, color: Colors.grey.shade700),
                ),
                Text(
                  'ID: ${student.admissionNumber}',
                  style: const TextStyle(fontSize: 10, color: Colors.black45),
                ),
              ],
            ),
          ),

          // 3-State Toggle: Present, Absent, Late
          _buildThreeStateToggle(student),
        ],
      ),
    );
  }

  Widget _buildThreeStateToggle(StudentRosterEntry student) {
    return Container(
      decoration: BoxDecoration(
        color: Colors.grey.shade100,
        borderRadius: BorderRadius.circular(8),
        border: Border.all(color: Colors.grey.shade300),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          _buildToggleOption(
            student: student,
            status: RosterStatus.present,
            label: 'ተ (P)',
            tooltip: 'ተገኝቷል (Present)',
          ),
          _buildToggleOption(
            student: student,
            status: RosterStatus.absent,
            label: 'ቀ (A)',
            tooltip: 'ቀሪ (Absent)',
          ),
          _buildToggleOption(
            student: student,
            status: RosterStatus.late,
            label: 'ዘ (L)',
            tooltip: 'ዘግይቷል (Late)',
          ),
        ],
      ),
    );
  }

  Widget _buildToggleOption({
    required StudentRosterEntry student,
    required RosterStatus status,
    required String label,
    required String tooltip,
  }) {
    final isSelected = student.status == status;
    return Tooltip(
      message: tooltip,
      child: InkWell(
        onTap: () => setState(() => student.status = status),
        borderRadius: BorderRadius.circular(7),
        child: AnimatedContainer(
          duration: const Duration(milliseconds: 150),
          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
          decoration: BoxDecoration(
            color: isSelected ? status.color : Colors.transparent,
            borderRadius: BorderRadius.circular(7),
          ),
          child: Text(
            label,
            style: TextStyle(
              fontSize: 11,
              fontWeight: FontWeight.bold,
              color: isSelected ? Colors.white : Colors.black54,
            ),
          ),
        ),
      ),
    );
  }
}
