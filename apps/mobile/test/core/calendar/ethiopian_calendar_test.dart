import 'package:flutter_test/flutter_test.dart';
import 'package:edunexus_mobile/core/calendar/ethiopian_calendar.dart';

void main() {
  group('Ethiopian Calendar Math & Ge\'ez Conversion Tests', () {
    test('Ethiopian leap year rule: (year % 4 == 3)', () {
      expect(isEthiopianLeapYear(2011), isTrue); // 2011 % 4 == 3
      expect(isEthiopianLeapYear(2015), isTrue); // 2015 % 4 == 3
      expect(isEthiopianLeapYear(2019), isTrue); // 2019 % 4 == 3

      expect(isEthiopianLeapYear(2016), isFalse); // 2016 % 4 == 0
      expect(isEthiopianLeapYear(2017), isFalse); // 2017 % 4 == 1
      expect(isEthiopianLeapYear(2018), isFalse); // 2018 % 4 == 2
    });

    test('Days in month: regular months have 30 days, Pagume has 5 or 6', () {
      // Regular months 1 to 12
      for (int m = 1; m <= 12; m++) {
        expect(getDaysInEthiopianMonth(2017, m), equals(30));
        expect(getDaysInEthiopianMonth(2015, m), equals(30));
      }

      // Pagume (month 13)
      expect(getDaysInEthiopianMonth(2015, 13), equals(6)); // Leap year
      expect(getDaysInEthiopianMonth(2016, 13), equals(5)); // Non-leap year
      expect(getDaysInEthiopianMonth(2017, 13), equals(5)); // Non-leap year
    });

    test('Known anchor dates: Meskerem 1, 2017 E.C. <-> September 11, 2024 G.C.', () {
      final ethDate = EthiopianDate(year: 2017, month: 1, day: 1);
      final gregDate = ethDate.toGregorian();

      expect(gregDate.year, equals(2024));
      expect(gregDate.month, equals(9));
      expect(gregDate.day, equals(11));

      final roundTrip = EthiopianDate.fromGregorian(DateTime.utc(2024, 9, 11));
      expect(roundTrip.year, equals(2017));
      expect(roundTrip.month, equals(1));
      expect(roundTrip.day, equals(1));
    });

    test('Leap year boundary: Pagume 6, 2015 E.C. <-> September 11, 2023 G.C.', () {
      final ethDate = EthiopianDate(year: 2015, month: 13, day: 6);
      final gregDate = ethDate.toGregorian();

      expect(gregDate.year, equals(2023));
      expect(gregDate.month, equals(9));
      expect(gregDate.day, equals(11));

      final roundTrip = EthiopianDate.fromGregorian(DateTime.utc(2023, 9, 11));
      expect(roundTrip.year, equals(2015));
      expect(roundTrip.month, equals(13));
      expect(roundTrip.day, equals(6));
    });

    test('Formatting in English and Amharic Ge\'ez Fidel', () {
      final ethDate = EthiopianDate(year: 2017, month: 2, day: 12);
      expect(ethDate.format('en'), equals('Tikimt 12, 2017 E.C.'));
      expect(ethDate.format('am'), equals('ጥቅምት 12, 2017 ዓ.ም.'));
    });

    test('Bidirectional roundtrip over 365 consecutive days', () {
      final start = DateTime.utc(2024, 1, 1);
      for (int i = 0; i < 365; i++) {
        final currentGreg = start.add(Duration(days: i));
        final eth = EthiopianDate.fromGregorian(currentGreg);
        final backToGreg = eth.toGregorian();

        expect(backToGreg.year, equals(currentGreg.year));
        expect(backToGreg.month, equals(currentGreg.month));
        expect(backToGreg.day, equals(currentGreg.day));
      }
    });

    test('Date comparison and arithmetic operators', () {
      final d1 = EthiopianDate(year: 2017, month: 1, day: 1);
      final d2 = EthiopianDate(year: 2017, month: 1, day: 2);
      final d3 = EthiopianDate(year: 2017, month: 2, day: 1);

      expect(d1 < d2, isTrue);
      expect(d2 < d3, isTrue);
      expect(d1 <= d1, isTrue);
      expect(d3 > d2, isTrue);

      final nextDay = d1.addDays(1);
      expect(nextDay, equals(d2));

      final prevDay = d2.subtractDays(1);
      expect(prevDay, equals(d1));
    });
  });
}
