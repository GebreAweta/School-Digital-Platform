/// Attendance status values conforming to backend enum.
enum AttendanceStatus {
  present('PRESENT', 'ተገኝቷል', 'Present'),
  absent('ABSENT', 'ቀሪ', 'Absent'),
  late('LATE', 'ዘግይቷል', 'Late'),
  excused('EXCUSED', 'ፈቃድ', 'Excused'),
  suspended('SUSPENDED', 'የታገደ', 'Suspended');

  final String code;
  final String labelAm;
  final String labelEn;

  const AttendanceStatus(this.code, this.labelAm, this.labelEn);

  static AttendanceStatus fromCode(String code) {
    return AttendanceStatus.values.firstWhere(
      (s) => s.code == code,
      orElse: () => AttendanceStatus.present,
    );
  }
}

/// A student item for roll-call entry.
class StudentRollCallItem {
  final String studentId;
  final String fullName;
  final String? fullNameAm;
  final String rollNumber;
  AttendanceStatus status;

  StudentRollCallItem({
    required this.studentId,
    required this.fullName,
    this.fullNameAm,
    required this.rollNumber,
    this.status = AttendanceStatus.present,
  });
}
