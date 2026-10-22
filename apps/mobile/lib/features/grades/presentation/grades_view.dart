import 'package:flutter/material.dart';
import '../../../core/theme/app_theme.dart';

/// Screen presenting student semester grades, assessment breakdowns, and official report cards.
class GradesView extends StatelessWidget {
  const GradesView({super.key});

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.all(16.0),
      children: [
        Card(
          color: AppTheme.primaryGreen.withOpacity(0.08),
          child: Padding(
            padding: const EdgeInsets.all(16.0),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'የ1ኛ ሴሚስተር ውጤት ዝርዝር (Semester 1 Report Card)',
                  style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
                ),
                const SizedBox(height: 4),
                const Text(
                  '2017 ዓ.ም. (2024-2025 Academic Year)',
                  style: TextStyle(color: Colors.black54, fontSize: 13),
                ),
                const SizedBox(height: 12),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceAround,
                  children: [
                    _statItem('ጠቅላላ አማካይ (Average)', '86.4%'),
                    _statItem('ደረጃ (Rank)', '4 / 45'),
                    _statItem('የባህሪ ውጤት (Conduct)', 'A'),
                  ],
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 16),
        const Text(
          'የትምህርት አይነቶች (Subjects Breakdown)',
          style: TextStyle(fontSize: 15, fontWeight: FontWeight.bold),
        ),
        const SizedBox(height: 8),
        _subjectCard('ሒሳብ (Mathematics)', quiz: 9, hw: 10, mid: 18, practical: 9, finalExam: 42, total: 88, letter: 'A'),
        _subjectCard('ፊዚክስ (Physics)', quiz: 10, hw: 10, mid: 19, practical: 10, finalExam: 43, total: 92, letter: 'A+'),
        _subjectCard('ኬሚስትሪ (Chemistry)', quiz: 8, hw: 9, mid: 15, practical: 8, finalExam: 39, total: 79, letter: 'B+'),
        _subjectCard('ባዮሎጂ (Biology)', quiz: 9, hw: 9, mid: 17, practical: 9, finalExam: 40, total: 84, letter: 'A-'),
        _subjectCard('እንግሊዝኛ (English)', quiz: 9, hw: 9, mid: 17, practical: 8, finalExam: 42, total: 85, letter: 'A'),
      ],
    );
  }

  static Widget _statItem(String label, String value) {
    return Column(
      children: [
        Text(value, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: AppTheme.primaryGreen)),
        const SizedBox(height: 2),
        Text(label, style: const TextStyle(fontSize: 11, color: Colors.black54)),
      ],
    );
  }

  static Widget _subjectCard(
    String title, {
    required int quiz,
    required int hw,
    required int mid,
    required int practical,
    required int finalExam,
    required int total,
    required String letter,
  }) {
    return Card(
      margin: const EdgeInsets.symmetric(vertical: 4),
      child: ExpansionTile(
        title: Text(title, style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 14)),
        trailing: Container(
          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
          decoration: BoxDecoration(
            color: AppTheme.primaryGreen.withOpacity(0.12),
            borderRadius: BorderRadius.circular(6),
          ),
          child: Text(
            '$total% ($letter)',
            style: const TextStyle(fontWeight: FontWeight.bold, color: AppTheme.primaryGreen),
          ),
        ),
        children: [
          Padding(
            padding: const EdgeInsets.all(12.0),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceAround,
              children: [
                _miniMark('ምዘና (Quiz 10%)', '$quiz'),
                _miniMark('የቤት ስራ (HW 10%)', '$hw'),
                _miniMark('አጋማሽ (Mid 20%)', '$mid'),
                _miniMark('ተግባር (Lab 10%)', '$practical'),
                _miniMark('ማጠቃለያ (Final 50%)', '$finalExam'),
              ],
            ),
          ),
        ],
      ),
    );
  }

  static Widget _miniMark(String label, String val) {
    return Column(
      children: [
        Text(val, style: const TextStyle(fontWeight: FontWeight.bold)),
        const SizedBox(height: 2),
        Text(label, style: const TextStyle(fontSize: 9, color: Colors.black54)),
      ],
    );
  }
}
