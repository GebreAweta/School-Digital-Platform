import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/theme/app_theme.dart';

/// Represents a linked child for the authenticated parent.
class LinkedChild {
  final String id;
  final String admissionNumber;
  final String fullName;
  final String? fullNameAmharic;
  final String gender;
  final int gradeLevel;
  final String sectionName;
  final String stream;
  final String schoolName;
  final String? photoUrl;
  final double attendanceRate;
  final double unpaidFees;

  const LinkedChild({
    required this.id,
    required this.admissionNumber,
    required this.fullName,
    this.fullNameAmharic,
    required this.gender,
    required this.gradeLevel,
    required this.sectionName,
    required this.stream,
    required this.schoolName,
    this.photoUrl,
    this.attendanceRate = 100.0,
    this.unpaidFees = 0.0,
  });
}

/// Provider containing linked children for the active parent.
final parentChildrenProvider = Provider<List<LinkedChild>>((ref) {
  return const [
    LinkedChild(
      id: 'std-yohannes-01',
      admissionNumber: 'MN-2017-0842',
      fullName: 'Yohannes Alemu Kebede',
      fullNameAmharic: 'ዮሐንስ አለሙ ከበደ',
      gender: 'MALE',
      gradeLevel: 11,
      sectionName: 'Grade 11-Nat-A',
      stream: 'Natural Science (ተፈጥሮ ሳይንስ)',
      schoolName: 'Menelik II Secondary School',
      attendanceRate: 98.2,
      unpaidFees: 2500.0,
    ),
    LinkedChild(
      id: 'std-selamawit-02',
      admissionNumber: 'MN-2017-1104',
      fullName: 'Selamawit Alemu Kebede',
      fullNameAmharic: 'ሰላማዊት አለሙ ከበደ',
      gender: 'FEMALE',
      gradeLevel: 9,
      sectionName: 'Grade 9-B',
      stream: 'General (አጠቃላይ)',
      schoolName: 'Menelik II Secondary School',
      attendanceRate: 100.0,
      unpaidFees: 0.0,
    ),
  ];
});

/// State provider holding the ID of the actively selected child.
final selectedChildIdProvider = StateProvider<String>((ref) {
  final children = ref.watch(parentChildrenProvider);
  return children.isNotEmpty ? children.first.id : '';
});

/// Computed provider returning the actively selected child profile.
final activeChildProvider = Provider<LinkedChild?>((ref) {
  final children = ref.watch(parentChildrenProvider);
  final selectedId = ref.watch(selectedChildIdProvider);
  try {
    return children.firstWhere((c) => c.id == selectedId);
  } catch (_) {
    return children.isNotEmpty ? children.first : null;
  }
});

/// A Riverpod-backed child selector widget for parents.
///
/// Provides a sleek dropdown / tab switcher allowing parents with multiple
/// enrolled children to toggle between their profiles and see immediate
/// academic, section, and attendance status.
class ParentChildSwitcher extends ConsumerWidget {
  final ValueChanged<LinkedChild>? onChildChanged;

  const ParentChildSwitcher({
    super.key,
    this.onChildChanged,
  });

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final children = ref.watch(parentChildrenProvider);
    final activeChild = ref.watch(activeChildProvider);

    if (children.isEmpty || activeChild == null) {
      return const SizedBox.shrink();
    }

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // Selector Header with Dropdown
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(12),
            border: Border.all(color: Colors.grey.shade300),
            boxShadow: [
              BoxShadow(
                color: Colors.black.withOpacity(0.03),
                blurRadius: 6,
                offset: const Offset(0, 2),
              ),
            ],
          ),
          child: Row(
            children: [
              const CircleAvatar(
                radius: 16,
                backgroundColor: AppTheme.secondaryNavy,
                child: Icon(Icons.family_restroom, size: 18, color: Colors.white),
              ),
              const SizedBox(width: 10),
              const Text(
                'ተማሪ ይምረጡ (Select Child):',
                style: TextStyle(
                  fontWeight: FontWeight.bold,
                  fontSize: 13,
                  color: Colors.black87,
                ),
              ),
              const SizedBox(width: 8),
              Expanded(
                child: DropdownButtonHideUnderline(
                  child: DropdownButton<String>(
                    value: activeChild.id,
                    isExpanded: true,
                    icon: const Icon(Icons.keyboard_arrow_down, color: AppTheme.primaryGreen),
                    items: children.map((child) {
                      return DropdownMenuItem<String>(
                        value: child.id,
                        child: Text(
                          child.fullNameAmharic != null
                              ? '${child.fullNameAmharic} (${child.sectionName})'
                              : '${child.fullName} (${child.sectionName})',
                          style: const TextStyle(
                            fontSize: 13,
                            fontWeight: FontWeight.w600,
                          ),
                          overflow: TextOverflow.ellipsis,
                        ),
                      );
                    }).toList(),
                    onChanged: (String? newId) {
                      if (newId != null && newId != activeChild.id) {
                        ref.read(selectedChildIdProvider.notifier).state = newId;
                        final newSelected = children.firstWhere((c) => c.id == newId);
                        onChildChanged?.call(newSelected);
                      }
                    },
                  ),
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 12),

        // Child Profile Summary Card
        Card(
          elevation: 2,
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
          child: Padding(
            padding: const EdgeInsets.all(16.0),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Child Photo / Avatar
                Stack(
                  children: [
                    CircleAvatar(
                      radius: 32,
                      backgroundColor: activeChild.gender == 'FEMALE'
                          ? Colors.purple.shade100
                          : Colors.blue.shade100,
                      child: Text(
                        activeChild.fullName.isNotEmpty ? activeChild.fullName[0] : 'S',
                        style: TextStyle(
                          fontSize: 26,
                          fontWeight: FontWeight.bold,
                          color: activeChild.gender == 'FEMALE'
                              ? Colors.purple.shade700
                              : Colors.blue.shade700,
                        ),
                      ),
                    ),
                    Positioned(
                      bottom: 0,
                      right: 0,
                      child: Container(
                        padding: const EdgeInsets.all(3),
                        decoration: const BoxDecoration(
                          color: AppTheme.primaryGreen,
                          shape: BoxShape.circle,
                        ),
                        child: const Icon(
                          Icons.verified,
                          size: 14,
                          color: Colors.white,
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(width: 14),

                // Details Column
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      // Full Names (Amharic & English)
                      if (activeChild.fullNameAmharic != null)
                        Text(
                          activeChild.fullNameAmharic!,
                          style: const TextStyle(
                            fontSize: 16,
                            fontWeight: FontWeight.bold,
                            color: Colors.black87,
                          ),
                        ),
                      Text(
                        activeChild.fullName,
                        style: TextStyle(
                          fontSize: 13,
                          fontWeight: FontWeight.w500,
                          color: Colors.grey.shade700,
                        ),
                      ),
                      const SizedBox(height: 6),

                      // Admission Number Badge
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                        decoration: BoxDecoration(
                          color: Colors.grey.shade100,
                          borderRadius: BorderRadius.circular(6),
                          border: Border.all(color: Colors.grey.shade300),
                        ),
                        child: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            const Icon(Icons.badge_outlined, size: 12, color: Colors.black54),
                            const SizedBox(width: 4),
                            Text(
                              activeChild.admissionNumber,
                              style: const TextStyle(
                                fontSize: 11,
                                fontWeight: FontWeight.bold,
                                color: Colors.black87,
                                letterSpacing: 0.5,
                              ),
                            ),
                          ],
                        ),
                      ),
                      const SizedBox(height: 8),

                      // Grade & Section + Stream
                      Row(
                        children: [
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                            decoration: BoxDecoration(
                              color: AppTheme.primaryGreen.withOpacity(0.12),
                              borderRadius: BorderRadius.circular(6),
                            ),
                            child: Text(
                              activeChild.sectionName,
                              style: const TextStyle(
                                color: AppTheme.primaryGreen,
                                fontWeight: FontWeight.bold,
                                fontSize: 11,
                              ),
                            ),
                          ),
                          const SizedBox(width: 6),
                          Expanded(
                            child: Text(
                              activeChild.stream,
                              style: const TextStyle(
                                fontSize: 11,
                                color: Colors.black54,
                              ),
                              overflow: TextOverflow.ellipsis,
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 6),

                      // School Tenant Name
                      Row(
                        children: [
                          const Icon(Icons.school, size: 13, color: AppTheme.secondaryNavy),
                          const SizedBox(width: 4),
                          Expanded(
                            child: Text(
                              activeChild.schoolName,
                              style: const TextStyle(
                                fontSize: 11,
                                fontWeight: FontWeight.w500,
                                color: AppTheme.secondaryNavy,
                              ),
                              overflow: TextOverflow.ellipsis,
                            ),
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }
}
