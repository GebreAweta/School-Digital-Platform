/// Ethiopian Ge'ez Calendar Math & Conversion Engine for EduNexus Ethiopia.
///
/// Implements bidirectional conversions between canonical Gregorian dates (ISO-8601)
/// and the Ethiopian Ge'ez Calendar (12 months of 30 days + Pagume of 5 or 6 days).
///
/// Conforms to the shared monorepo specification in packages/shared/src/calendar/ethiopian-calendar.ts.
library ethiopian_calendar;

/// Month names in English transliteration.
const List<String> ethiopianMonthNamesEn = <String>[
  'Meskerem',
  'Tikimt',
  'Hidar',
  'Tahsas',
  'Tir',
  'Yakatit',
  'Magabit',
  'Miyazya',
  'Ginbot',
  'Sene',
  'Hamle',
  'Nehase',
  'Pagume',
];

/// Month names in Ge'ez Fidel script (Amharic).
const List<String> ethiopianMonthNamesAm = <String>[
  'መስከረም',
  'ጥቅምት',
  'ኅዳር',
  'ታኅሣሥ',
  'ጥር',
  'የካቲት',
  'መጋቢት',
  'ሚያዝያ',
  'ግንቦት',
  'ሰኔ',
  'ሐምሌ',
  'ነሐሴ',
  'ጳጉሜ',
];

/// Days of week in Ge'ez Fidel script (Amharic), 1 = Monday (ሰኞ) to 7 = Sunday (እሑድ).
const List<String> ethiopianDayNamesAm = <String>[
  'ሰኞ', // Monday
  'ማክሰኞ', // Tuesday
  'ረቡዕ', // Wednesday
  'ሐሙስ', // Thursday
  'አርብ', // Friday
  'ቅዳሜ', // Saturday
  'እሑድ', // Sunday
];

/// Checks whether an Ethiopian calendar year is a leap year.
///
/// In the Ethiopian calendar, a leap year occurs every 4 years when (year % 4 == 3).
/// During a leap year, the 13th month (Pagume) has 6 days instead of 5.
bool isEthiopianLeapYear(int year) {
  return (year % 4) == 3;
}

/// Gets the number of days in an Ethiopian month.
///
/// Months 1 to 12 have 30 days.
/// Month 13 (Pagume) has 6 days if it is a leap year (year % 4 == 3), or 5 days otherwise.
int getDaysInEthiopianMonth(int year, int month) {
  if (month < 1 || month > 13) {
    throw ArgumentError(
      'Invalid Ethiopian month: $month. Month must be between 1 and 13.',
    );
  }
  if (month <= 12) {
    return 30;
  }
  return isEthiopianLeapYear(year) ? 6 : 5;
}

/// Converts Gregorian Year, Month (1-12), Day (1-31) to Julian Day Number (JDN).
int gregorianToJdn(int year, int month, int day) {
  final int a = ((14 - month) / 12).floor();
  final int y = year + 4800 - a;
  final int m = month + 12 * a - 3;
  return day +
      ((153 * m + 2) / 5).floor() +
      365 * y +
      (y ~/ 4) -
      (y ~/ 100) +
      (y ~/ 400) -
      32045;
}

/// Helper date holder for Gregorian calendar calculations.
class GregorianDate {
  final int year;
  final int month;
  final int day;

  const GregorianDate({
    required this.year,
    required this.month,
    required this.day,
  });
}

/// Converts Julian Day Number (JDN) to Gregorian Date.
GregorianDate jdnToGregorian(int jdn) {
  final int a = jdn + 32044;
  final int b = ((4 * a + 3) / 146097).floor();
  final int c = a - ((146097 * b) ~/ 4);
  final int d = ((4 * c + 3) / 1461).floor();
  final int e = c - ((1461 * d) ~/ 4);
  final int m = ((5 * e + 2) / 153).floor();

  final int day = e - ((153 * m + 2) ~/ 5) + 1;
  final int month = m + 3 - 12 * (m ~/ 10);
  final int year = 100 * b + d - 4800 + (m ~/ 10);

  return GregorianDate(year: year, month: month, day: day);
}

/// Converts Ethiopian Date {year, month, day} to Julian Day Number (JDN).
///
/// Ethiopian Epoch corresponds to JDN 1723856.
int ethiopianToJdn(int year, int month, int day) {
  final int maxDays = getDaysInEthiopianMonth(year, month);
  if (day < 1 || day > maxDays) {
    throw ArgumentError(
      'Invalid day $day for Ethiopian year $year, month $month '
      '(${ethiopianMonthNamesEn[month - 1]}). Max days: $maxDays.',
    );
  }

  const int jdnEpoch = 1723856;
  return jdnEpoch +
      365 +
      365 * (year - 1) +
      (year ~/ 4) +
      30 * (month - 1) +
      day -
      1;
}

/// Converts Julian Day Number (JDN) to Ethiopian Date {year, month, day}.
EthiopianDate jdnToEthiopian(int jdn) {
  final int r = (jdn - 1723856) % 1461;
  final int n = (r % 365) + 365 * (r ~/ 1460);
  final int year = 4 * ((jdn - 1723856) ~/ 1461) +
      (r ~/ 365) -
      (r ~/ 1460);
  final int month = (n ~/ 30) + 1;
  final int day = (n % 30) + 1;

  return EthiopianDate(year: year, month: month, day: day);
}

/// Immutable representation of an Ethiopian Calendar Date.
class EthiopianDate implements Comparable<EthiopianDate> {
  final int year;
  final int month;
  final int day;

  /// Creates an [EthiopianDate].
  /// Validates year (>0), month (1..13), and day range for that month.
  EthiopianDate({
    required this.year,
    required this.month,
    required this.day,
  }) {
    if (year < 1) {
      throw ArgumentError.value(year, 'year', 'Year must be positive.');
    }
    if (month < 1 || month > 13) {
      throw ArgumentError.value(
        month,
        'month',
        'Month must be between 1 and 13.',
      );
    }
    final int maxDays = getDaysInEthiopianMonth(year, month);
    if (day < 1 || day > maxDays) {
      throw ArgumentError.value(
        day,
        'day',
        'Day must be between 1 and $maxDays for month $month in year $year.',
      );
    }
  }

  /// Whether this Ethiopian year is a leap year.
  bool get isLeapYear => isEthiopianLeapYear(year);

  /// Total days in the current month.
  int get daysInMonth => getDaysInEthiopianMonth(year, month);

  /// English transliteration of current month name.
  String get monthNameEn => ethiopianMonthNamesEn[month - 1];

  /// Amharic Ge'ez script name of current month.
  String get monthNameAm => ethiopianMonthNamesAm[month - 1];

  /// Converts this [EthiopianDate] to a Gregorian [DateTime] object (UTC).
  DateTime toGregorian() {
    final int jdn = ethiopianToJdn(year, month, day);
    final greg = jdnToGregorian(jdn);
    return DateTime.utc(greg.year, greg.month, greg.day);
  }

  /// Converts a Gregorian [DateTime] to an [EthiopianDate].
  factory EthiopianDate.fromGregorian(DateTime date) {
    final DateTime utc = date.isUtc ? date : date.toUtc();
    final int jdn = gregorianToJdn(utc.year, utc.month, utc.day);
    return jdnToEthiopian(jdn);
  }

  /// Returns the current date in Ethiopian Calendar.
  factory EthiopianDate.now() {
    return EthiopianDate.fromGregorian(DateTime.now());
  }

  /// Formats the date into a localized string.
  ///
  /// Examples:
  /// - `locale = 'am'` => "መስከረም 1, 2017 ዓ.ም."
  /// - `locale = 'en'` => "Meskerem 1, 2017 E.C."
  String format([String locale = 'am']) {
    final bool isAmharic = locale.toLowerCase().startsWith('am');
    final String monthName = isAmharic ? monthNameAm : monthNameEn;
    final String suffix = isAmharic ? 'ዓ.ም.' : 'E.C.';
    return '$monthName $day, $year $suffix';
  }

  /// Adds [days] to this date, properly handling month and year rollovers.
  EthiopianDate addDays(int days) {
    final int currentJdn = ethiopianToJdn(year, month, day);
    return jdnToEthiopian(currentJdn + days);
  }

  /// Subtracts [days] from this date.
  EthiopianDate subtractDays(int days) {
    return addDays(-days);
  }

  /// Converts to Julian Day Number.
  int toJdn() => ethiopianToJdn(year, month, day);

  @override
  int compareTo(EthiopianDate other) {
    if (year != other.year) return year.compareTo(other.year);
    if (month != other.month) return month.compareTo(other.month);
    return day.compareTo(other.day);
  }

  bool operator <(EthiopianDate other) => compareTo(other) < 0;
  bool operator <=(EthiopianDate other) => compareTo(other) <= 0;
  bool operator >(EthiopianDate other) => compareTo(other) > 0;
  bool operator >=(EthiopianDate other) => compareTo(other) >= 0;

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        other is EthiopianDate &&
            runtimeType == other.runtimeType &&
            year == other.year &&
            month == other.month &&
            day == other.day;
  }

  @override
  int get hashCode => year.hashCode ^ month.hashCode ^ day.hashCode;

  @override
  String toString() => '$year-${month.toString().padLeft(2, '0')}-${day.toString().padLeft(2, '0')} E.C.';
}
