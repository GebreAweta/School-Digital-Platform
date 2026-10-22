import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:edunexus_mobile/features/parent/presentation/parent_child_switcher.dart';

void main() {
  group('ParentChildSwitcher Widget Tests', () {
    testWidgets('Renders linked children and shows active child details', (tester) async {
      await tester.pumpWidget(
        const ProviderScope(
          child: MaterialApp(
            home: Scaffold(
              body: SingleChildScrollView(
                child: ParentChildSwitcher(),
              ),
            ),
          ),
        ),
      );

      await tester.pumpAndSettle();

      // Verify dropdown label
      expect(find.text('ተማሪ ይምረጡ (Select Child):'), findsOneWidget);

      // Default active child is Yohannes Alemu Kebede
      expect(find.text('ዮሐንስ አለሙ ከበደ'), findsOneWidget);
      expect(find.text('Yohannes Alemu Kebede'), findsOneWidget);
      expect(find.text('MN-2017-0842'), findsOneWidget);
      expect(find.text('Grade 11-Nat-A'), findsOneWidget);
      expect(find.text('Menelik II Secondary School'), findsOneWidget);
    });
  });
}
