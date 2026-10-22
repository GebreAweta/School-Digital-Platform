/// Represents a single period in the daily timetable schedule.
class TimetablePeriod {
  final String id;
  final String sectionId;
  final int dayOfWeek; // 1 = Monday to 7 = Sunday
  final int periodNumber;
  final String subjectName;
  final String? subjectNameAm;
  final String teacherName;
  final String roomNumber;
  final String startTime;
  final String endTime;

  const TimetablePeriod({
    required this.id,
    required this.sectionId,
    required this.dayOfWeek,
    required this.periodNumber,
    required this.subjectName,
    this.subjectNameAm,
    required this.teacherName,
    required this.roomNumber,
    this.startTime = '',
    this.endTime = '',
  });

  factory TimetablePeriod.fromJson(Map<String, dynamic> json) {
    return TimetablePeriod(
      id: json['id'] as String,
      sectionId: json['sectionId'] as String,
      dayOfWeek: json['dayOfWeek'] as int,
      periodNumber: json['periodNumber'] as int,
      subjectName: json['subjectName'] as String,
      subjectNameAm: json['subjectNameAm'] as String?,
      teacherName: (json['teacherName'] ?? '') as String,
      roomNumber: (json['roomNumber'] ?? '') as String,
      startTime: (json['startTime'] ?? '') as String,
      endTime: (json['endTime'] ?? '') as String,
    );
  }
}
