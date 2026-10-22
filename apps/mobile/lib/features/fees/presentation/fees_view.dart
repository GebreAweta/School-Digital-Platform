import 'package:flutter/material.dart';
import '../../../core/theme/app_theme.dart';

/// Screen displaying invoices, transaction receipts, and online payment options.
class FeesView extends StatelessWidget {
  const FeesView({super.key});

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.all(16.0),
      children: [
        Card(
          elevation: 2,
          color: AppTheme.secondaryNavy,
          child: Padding(
            padding: const EdgeInsets.all(18.0),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'የክፍያ ሂሳብ ማጠቃለያ (Account Summary)',
                  style: TextStyle(color: Colors.white70, fontSize: 13),
                ),
                const SizedBox(height: 8),
                const Text(
                  '2,500.00 ETB',
                  style: TextStyle(
                    color: Colors.white,
                    fontSize: 28,
                    fontWeight: FontWeight.bold,
                  ),
                ),
                const SizedBox(height: 4),
                const Text(
                  'ያልተከፈለ ቀሪ ሂሳብ (Current Outstanding Balance)',
                  style: TextStyle(color: Colors.white70, fontSize: 12),
                ),
                const SizedBox(height: 16),
                ElevatedButton.icon(
                  style: ElevatedButton.styleFrom(
                    backgroundColor: AppTheme.accentGold,
                    foregroundColor: Colors.black87,
                  ),
                  icon: const Icon(Icons.payment),
                  label: const Text('ክፍያ ፈጽም (Pay via Telebirr / CBE)'),
                  onPressed: () {
                    ScaffoldMessenger.of(context).showSnackBar(
                      const SnackBar(content: Text('Opening Payment Checkout...')),
                    );
                  },
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 20),
        const Text(
          'የክፍያ ደረሰኞችና ታሪክ (Invoices & History)',
          style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
        ),
        const SizedBox(height: 8),
        _invoiceItem('የጥቅምት ወር የትምህርት ክፍያ (Tikimt Tuition)', '2,500 ETB', 'Due Oct 30', isPaid: false),
        _invoiceItem('የመስከረም ወር የትምህርት ክፍያ (Meskerem Tuition)', '2,500 ETB', 'Paid Sep 28', isPaid: true),
        _invoiceItem('የምዝገባ ክፍያ (Annual Registration Fee)', '1,000 ETB', 'Paid Sep 05', isPaid: true),
      ],
    );
  }

  static Widget _invoiceItem(String title, String amount, String date, {required bool isPaid}) {
    return Card(
      margin: const EdgeInsets.symmetric(vertical: 4),
      child: ListTile(
        leading: CircleAvatar(
          backgroundColor: isPaid ? Colors.green.shade50 : Colors.red.shade50,
          child: Icon(
            isPaid ? Icons.check_circle : Icons.pending,
            color: isPaid ? Colors.green : Colors.red,
          ),
        ),
        title: Text(title, style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 13)),
        subtitle: Text(date, style: const TextStyle(fontSize: 12)),
        trailing: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          crossAxisAlignment: CrossAxisAlignment.end,
          children: [
            Text(amount, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14)),
            Text(
              isPaid ? 'የተከፈለ (Paid)' : 'ያልተከፈለ (Unpaid)',
              style: TextStyle(
                fontSize: 11,
                color: isPaid ? Colors.green : Colors.red,
                fontWeight: FontWeight.w500,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
