import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/calendar/ethiopian_calendar.dart';
import '../../../core/theme/app_theme.dart';
import '../../parent/presentation/parent_child_switcher.dart';

/// Parent Dashboard view supporting multi-child monitoring, attendance alerts,
/// and Telebirr/CBE Birr school fee payments.
class ParentDashboard extends ConsumerWidget {
  const ParentDashboard({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final ethNow = EthiopianDate.now();
    final activeChild = ref.watch(activeChildProvider);

    return SingleChildScrollView(
      padding: const EdgeInsets.all(16.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Riverpod-backed Child Switcher
          const ParentChildSwitcher(),
          const SizedBox(height: 16),

          // Real-time Attendance Status Alert
          Card(
            color: Colors.green.shade50,
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(12),
              side: BorderSide(color: Colors.green.shade300),
            ),
            child: Padding(
              padding: const EdgeInsets.all(16.0),
              child: Row(
                children: [
                  const CircleAvatar(
                    backgroundColor: AppTheme.statusPresent,
                    radius: 20,
                    child: Icon(Icons.check, color: Colors.white),
                  ),
                  const SizedBox(width: 16),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'የዛሬ አቴንዳንስ ሁኔታ (${activeChild?.fullName ?? "Student"})',
                          style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13),
                        ),
                        const SizedBox(height: 2),
                        const Text(
                          'ተገኝቷል (Present in class)',
                          style: TextStyle(
                            color: AppTheme.statusPresent,
                            fontWeight: FontWeight.bold,
                            fontSize: 15,
                          ),
                        ),
                        Text(
                          'የተመዘገበበት ሰዓት፡ 08:35 AM • ${ethNow.format('am')}',
                          style: const TextStyle(fontSize: 11, color: Colors.black54),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 16),

          // School Fees & Tuition Payment Card
          Card(
            elevation: 2,
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
            child: Padding(
              padding: const EdgeInsets.all(16.0),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      const Text(
                        'የትምህርት ቤት ክፍያ (Tuition & Fees)',
                        style: TextStyle(fontSize: 15, fontWeight: FontWeight.bold),
                      ),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                        decoration: BoxDecoration(
                          color: (activeChild?.unpaidFees ?? 0) > 0 ? Colors.red.shade50 : Colors.green.shade50,
                          borderRadius: BorderRadius.circular(4),
                          border: Border.all(
                            color: (activeChild?.unpaidFees ?? 0) > 0 ? Colors.red.shade200 : Colors.green.shade200,
                          ),
                        ),
                        child: Text(
                          (activeChild?.unpaidFees ?? 0) > 0 ? 'ያልተከፈለ (Due)' : 'የተከፈለ (Paid)',
                          style: TextStyle(
                            color: (activeChild?.unpaidFees ?? 0) > 0 ? Colors.red : Colors.green,
                            fontSize: 11,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 12),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      const Text('የጥቅምት ወር ክፍያ (Tikimt Tuition):'),
                      Text(
                        '${activeChild?.unpaidFees.toStringAsFixed(2) ?? "0.00"} ETB',
                        style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
                      ),
                    ],
                  ),
                  const SizedBox(height: 14),
                  Row(
                    children: [
                      Expanded(
                        child: ElevatedButton.icon(
                          style: ElevatedButton.styleFrom(
                            backgroundColor: const Color(0xFF0072BC), // Telebirr Cyan/Blue
                            foregroundColor: Colors.white,
                          ),
                          icon: const Icon(Icons.phone_android, size: 18),
                          label: const Text('በቴሌብር (Telebirr)'),
                          onPressed: () {
                            ScaffoldMessenger.of(context).showSnackBar(
                              SnackBar(
                                content: Text('Connecting to Telebirr for ${activeChild?.fullName}...'),
                              ),
                            );
                          },
                        ),
                      ),
                      const SizedBox(width: 8),
                      Expanded(
                        child: OutlinedButton.icon(
                          icon: const Icon(Icons.account_balance, size: 18),
                          label: const Text('CBE Birr'),
                          onPressed: () {
                            ScaffoldMessenger.of(context).showSnackBar(
                              SnackBar(
                                content: Text('Connecting to CBE Birr for ${activeChild?.fullName}...'),
                              ),
                            );
                          },
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 16),

          // Academic Progress & Report Cards
          const Text(
            'የትምህርት ውጤት አጠቃላይ እይታ (Academic Performance)',
            style: TextStyle(fontSize: 15, fontWeight: FontWeight.bold),
          ),
          const SizedBox(height: 8),

          Card(
            child: Column(
              children: [
                _buildGradeRow('ሒሳብ (Mathematics)', '88%', 'A', Colors.green),
                const Divider(height: 1),
                _buildGradeRow('ፊዚክስ (Physics)', '92%', 'A+', Colors.green),
                const Divider(height: 1),
                _buildGradeRow('ኬሚስትሪ (Chemistry)', '79%', 'B+', Colors.blue),
                const Divider(height: 1),
                _buildGradeRow('እንግሊዝኛ (English)', '85%', 'A', Colors.green),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildGradeRow(String subject, String score, String grade, Color gradeColor) {
    return ListTile(
      title: Text(subject, style: const TextStyle(fontWeight: FontWeight.w500)),
      subtitle: const Text('1st Semester Mid-Exam & Quizzes'),
      trailing: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Text(score, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w600)),
          const SizedBox(width: 8),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
            decoration: BoxDecoration(
              color: gradeColor.withOpacity(0.15),
              borderRadius: BorderRadius.circular(4),
            ),
            child: Text(
              grade,
              style: TextStyle(color: gradeColor, fontWeight: FontWeight.bold),
            ),
          ),
        ],
      ),
    );
  }
}
