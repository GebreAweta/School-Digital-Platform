import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/calendar/ethiopian_calendar.dart';
import '../../../core/theme/app_theme.dart';
import '../../attendance/models/attendance_entry.dart';
import '../../attendance/presentation/section_roster_screen.dart';
import '../../attendance/providers/attendance_provider.dart';

/// Teacher Dashboard view focused on digital attendance roll-call and daily periods.
class TeacherDashboard extends ConsumerStatefulWidget {
  const TeacherDashboard({super.key});

  @override
  ConsumerState<TeacherDashboard> createState() => _TeacherDashboardState();
}

class _TeacherDashboardState extends ConsumerState<TeacherDashboard> {
  String selectedSection = 'Grade 10-A';
  late List<StudentRollCallItem> students;

  @override
  void initState() {
    super.initState();
    students = [
      StudentRollCallItem(
        studentId: 'std-001',
        fullName: 'Abel Tesfaye',
        fullNameAm: 'አቤል ተስፋዬ',
        rollNumber: '10A-01',
        status: AttendanceStatus.present,
      ),
      StudentRollCallItem(
        studentId: 'std-002',
        fullName: 'Bethlehem Haile',
        fullNameAm: 'ቤተልሔም ኃይሌ',
        rollNumber: '10A-02',
        status: AttendanceStatus.present,
      ),
      StudentRollCallItem(
        studentId: 'std-003',
        fullName: 'Dawit Kassahun',
        fullNameAm: 'ዳዊት ካሣሁን',
        rollNumber: '10A-03',
        status: AttendanceStatus.absent,
      ),
      StudentRollCallItem(
        studentId: 'std-004',
        fullName: 'Edom Solomon',
        fullNameAm: 'ኤዶም ሰለሞን',
        rollNumber: '10A-04',
        status: AttendanceStatus.late,
      ),
      StudentRollCallItem(
        studentId: 'std-005',
        fullName: 'Fasika Girma',
        fullNameAm: 'ፋሲካ ግርማ',
        rollNumber: '10A-05',
        status: AttendanceStatus.present,
      ),
    ];
  }

  @override
  Widget build(BuildContext context) {
    final syncState = ref.watch(attendanceSyncProvider);
    final ethNow = EthiopianDate.now();

    return SingleChildScrollView(
      padding: const EdgeInsets.all(16.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Offline Sync Status Banner
          if (syncState.pendingCount > 0)
            Card(
              color: Colors.amber.shade100,
              margin: const EdgeInsets.only(bottom: 16),
              child: Padding(
                padding: const EdgeInsets.all(12.0),
                child: Row(
                  children: [
                    const Icon(Icons.cloud_upload_outlined, color: Colors.brown),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            '${syncState.pendingCount} ያልተላኩ መዝገቦች (Pending Sync)',
                            style: const TextStyle(fontWeight: FontWeight.bold),
                          ),
                          const Text(
                            'መስመር ሲኖር በራስ-ሰር ይላካሉ (Will sync when online)',
                            style: TextStyle(fontSize: 12),
                          ),
                        ],
                      ),
                    ),
                    ElevatedButton(
                      onPressed: syncState.isSyncing
                          ? null
                          : () => ref
                              .read(attendanceSyncProvider.notifier)
                              .syncPendingRecords(),
                      child: syncState.isSyncing
                          ? const SizedBox(
                              width: 16,
                              height: 16,
                              child: CircularProgressIndicator(strokeWidth: 2),
                            )
                          : const Text('አሁን ላክ (Sync)'),
                    ),
                  ],
                ),
              ),
            ),

          // Header Card with Ethiopian Date
          Card(
            color: AppTheme.primaryGreen.withOpacity(0.08),
            child: Padding(
              padding: const EdgeInsets.all(16.0),
              child: Row(
                children: [
                  const CircleAvatar(
                    backgroundColor: AppTheme.primaryGreen,
                    radius: 24,
                    child: Icon(Icons.co_present, color: Colors.white),
                  ),
                  const SizedBox(width: 16),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        const Text(
                          'የክፍል አቴንዳንስ (Section Attendance)',
                          style: TextStyle(
                            fontSize: 16,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                        const SizedBox(height: 4),
                        Text(
                          ethNow.format('am'),
                          style: const TextStyle(
                            fontSize: 14,
                            color: AppTheme.primaryGreen,
                            fontWeight: FontWeight.w600,
                          ),
                        ),
                      ],
                    ),
                  ),
                  DropdownButton<String>(
                    value: selectedSection,
                    underline: const SizedBox(),
                    items: const [
                      DropdownMenuItem(
                        value: 'Grade 10-A',
                        child: Text('10-A'),
                      ),
                      DropdownMenuItem(
                        value: 'Grade 10-B',
                        child: Text('10-B'),
                      ),
                      DropdownMenuItem(
                        value: 'Grade 11-Nat-A',
                        child: Text('11-Nat-A'),
                      ),
                    ],
                    onChanged: (val) {
                      if (val != null) setState(() => selectedSection = val);
                    },
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 12),

          // Open Full Section Roster Button
          OutlinedButton.icon(
            style: OutlinedButton.styleFrom(
              minimumSize: const Size(double.infinity, 44),
              foregroundColor: AppTheme.primaryGreen,
              side: const BorderSide(color: AppTheme.primaryGreen),
            ),
            icon: const Icon(Icons.people_outline, size: 20),
            label: const Text(
              'ሙሉ የክፍል ሮስተር ክፈት (Open Offline Section Roster)',
              style: TextStyle(fontWeight: FontWeight.bold),
            ),
            onPressed: () {
              Navigator.push(
                context,
                MaterialPageRoute(
                  builder: (context) => const SectionRosterScreen(),
                ),
              );
            },
          ),
          const SizedBox(height: 16),

          // Student Roll-Call List
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text(
                'ተማሪዎች (${students.length})',
                style: const TextStyle(
                  fontSize: 16,
                  fontWeight: FontWeight.bold,
                ),
              ),
              TextButton.icon(
                icon: const Icon(Icons.done_all, size: 18),
                label: const Text('ሁሉንም አቅርብ (All Present)'),
                onPressed: () {
                  setState(() {
                    for (var s in students) {
                      s.status = AttendanceStatus.present;
                    }
                  });
                },
              ),
            ],
          ),
          const SizedBox(height: 8),

          ListView.separated(
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            itemCount: students.length,
            separatorBuilder: (_, __) => const Divider(height: 1),
            itemBuilder: (context, index) {
              final student = students[index];
              return ListTile(
                contentPadding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                leading: CircleAvatar(
                  backgroundColor: Colors.grey.shade200,
                  child: Text(student.rollNumber.split('-').last),
                ),
                title: Text(
                  student.fullNameAm ?? student.fullName,
                  style: const TextStyle(fontWeight: FontWeight.w600),
                ),
                subtitle: Text(student.fullName),
                trailing: SegmentedButton<AttendanceStatus>(
                  segments: const [
                    ButtonSegment(
                      value: AttendanceStatus.present,
                      label: Text('ተ'),
                      tooltip: 'ተገኝቷል (Present)',
                    ),
                    ButtonSegment(
                      value: AttendanceStatus.absent,
                      label: Text('ቀ'),
                      tooltip: 'ቀሪ (Absent)',
                    ),
                    ButtonSegment(
                      value: AttendanceStatus.late,
                      label: Text('ዘ'),
                      tooltip: 'ዘግይቷል (Late)',
                    ),
                    ButtonSegment(
                      value: AttendanceStatus.excused,
                      label: Text('ፈ'),
                      tooltip: 'ፈቃድ (Excused)',
                    ),
                  ],
                  selected: {student.status},
                  onSelectionChanged: (Set<AttendanceStatus> newSelection) {
                    setState(() {
                      student.status = newSelection.first;
                    });
                  },
                ),
              );
            },
          ),
          const SizedBox(height: 24),

          // Save Button
          SizedBox(
            width: double.infinity,
            height: 48,
            child: ElevatedButton.icon(
              style: ElevatedButton.styleFrom(
                backgroundColor: AppTheme.primaryGreen,
                foregroundColor: Colors.white,
              ),
              icon: const Icon(Icons.save),
              label: const Text(
                'አቴንዳንስ መዝግብ (Save Roll-Call)',
                style: TextStyle(fontSize: 16),
              ),
              onPressed: () async {
                await ref.read(attendanceSyncProvider.notifier).submitRollCall(
                      sectionId: selectedSection,
                      date: DateTime.now(),
                      items: students,
                    );

                if (context.mounted) {
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(
                      content: Text('አቴንዳንስ በተሳካ ሁኔታ ተመዝግቧል (Saved successfully)!'),
                      backgroundColor: AppTheme.primaryGreen,
                    ),
                  );
                }
              },
            ),
          ),
        ],
      ),
    );
  }
}
