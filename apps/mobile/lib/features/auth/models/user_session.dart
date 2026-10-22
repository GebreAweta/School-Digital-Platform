/// User roles supported in the mobile application.
/// Matches roles defined in the backend domain.
enum MobileRole {
  teacher('TEACHER', 'መምህር', 'Teacher'),
  parent('PARENT', 'ወላጅ', 'Parent'),
  student('STUDENT', 'ተማሪ', 'Student');

  final String key;
  final String labelAm;
  final String labelEn;

  const MobileRole(this.key, this.labelAm, this.labelEn);

  static MobileRole fromString(String role) {
    switch (role.toUpperCase()) {
      case 'TEACHER':
      case 'CLASS_TEACHER':
        return MobileRole.teacher;
      case 'PARENT':
        return MobileRole.parent;
      case 'STUDENT':
        return MobileRole.student;
      default:
        return MobileRole.student;
    }
  }
}

/// Represents the active user profile and authorization session on the device.
class UserSession {
  final String id;
  final String email;
  final String fullName;
  final String? fullNameAm;
  final MobileRole role;
  final String schoolId;
  final String schoolName;

  const UserSession({
    required this.id,
    required this.email,
    required this.fullName,
    this.fullNameAm,
    required this.role,
    required this.schoolId,
    required this.schoolName,
  });

  factory UserSession.fromJson(Map<String, dynamic> json) {
    return UserSession(
      id: json['id'] as String,
      email: json['email'] as String,
      fullName: json['fullName'] as String,
      fullNameAm: json['fullNameAm'] as String?,
      role: MobileRole.fromString(json['role'] as String),
      schoolId: json['schoolId'] as String,
      schoolName: (json['schoolName'] ?? 'EduNexus Secondary School') as String,
    );
  }

  Map<String, dynamic> toJson() => {
        'id': id,
        'email': email,
        'fullName': fullName,
        'fullNameAm': fullNameAm,
        'role': role.key,
        'schoolId': schoolId,
        'schoolName': schoolName,
      };
}
