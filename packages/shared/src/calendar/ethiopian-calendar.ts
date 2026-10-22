/**
 * Ethiopian Calendar Math & Ge'ez Conversion Engine
 *
 * Implements bidirectional conversions between canonical Gregorian dates (ISO-8601)
 * and the Ethiopian Ge'ez Calendar (12 months of 30 days + Pagume of 5/6 days).
 */

export interface EthiopianDate {
  year: number;
  month: number; // 1 to 13
  day: number;   // 1 to 30 (or 1 to 5/6 for Pagume)
}

export const ETHIOPIAN_MONTH_NAMES_EN = [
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
] as const;

export const ETHIOPIAN_MONTH_NAMES_AM = [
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
] as const;

/**
 * Checks whether an Ethiopian calendar year is a leap year.
 * In the Ethiopian calendar, a leap year occurs every 4 years when (year % 4 === 3).
 * During a leap year, Pagume has 6 days instead of 5.
 */
export function isEthiopianLeapYear(year: number): boolean {
  return (year % 4) === 3;
}

/**
 * Gets the number of days in an Ethiopian month.
 */
export function getDaysInEthiopianMonth(year: number, month: number): number {
  if (month < 1 || month > 13) {
    throw new Error(`Invalid Ethiopian month: ${month}. Month must be between 1 and 13.`);
  }
  if (month <= 12) {
    return 30;
  }
  return isEthiopianLeapYear(year) ? 6 : 5;
}

/**
 * Converts Gregorian Year, Month (1-12), Day (1-31) to Julian Day Number (JDN).
 */
export function gregorianToJdn(year: number, month: number, day: number): number {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  );
}

/**
 * Converts Julian Day Number (JDN) to Gregorian Date { year, month, day }.
 */
export function jdnToGregorian(jdn: number): { year: number; month: number; day: number } {
  const a = jdn + 32044;
  const b = Math.floor((4 * a + 3) / 146097);
  const c = a - Math.floor((146097 * b) / 4);
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor((1461 * d) / 4);
  const m = Math.floor((5 * e + 2) / 153);

  const day = e - Math.floor((153 * m + 2) / 5) + 1;
  const month = m + 3 - 12 * Math.floor(m / 10);
  const year = 100 * b + d - 4800 + Math.floor(m / 10);

  return { year, month, day };
}

/**
 * Converts Ethiopian Date { year, month, day } to Julian Day Number (JDN).
 * Ethiopian Epoch corresponds to JDN 1723856.
 */
export function ethiopianToJdn(year: number, month: number, day: number): number {
  const maxDays = getDaysInEthiopianMonth(year, month);
  if (day < 1 || day > maxDays) {
    throw new Error(
      `Invalid day ${day} for Ethiopian year ${year}, month ${month} (${ETHIOPIAN_MONTH_NAMES_EN[month - 1]}). Max days: ${maxDays}.`
    );
  }

  const jdnEpoch = 1723856;
  return (
    jdnEpoch +
    365 +
    365 * (year - 1) +
    Math.floor(year / 4) +
    30 * (month - 1) +
    day -
    1
  );
}

/**
 * Converts Julian Day Number (JDN) to Ethiopian Date { year, month, day }.
 */
export function jdnToEthiopian(jdn: number): EthiopianDate {
  const r = (jdn - 1723856) % 1461;
  const n = (r % 365) + 365 * Math.floor(r / 1460);
  const year = 4 * Math.floor((jdn - 1723856) / 1461) + Math.floor(r / 365) - Math.floor(r / 1460);
  const month = Math.floor(n / 30) + 1;
  const day = (n % 30) + 1;

  return { year, month, day };
}

/**
 * Converts an Ethiopian Date to a JavaScript Gregorian Date object.
 */
export function ethiopianToGregorian(year: number, month: number, day: number): Date {
  const jdn = ethiopianToJdn(year, month, day);
  const { year: gy, month: gm, day: gd } = jdnToGregorian(jdn);
  return new Date(Date.UTC(gy, gm - 1, gd));
}

/**
 * Converts a Gregorian Date to an Ethiopian Date object.
 */
export function gregorianToEthiopian(date: Date): EthiopianDate {
  const jdn = gregorianToJdn(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate());
  return jdnToEthiopian(jdn);
}

/**
 * Formats an Ethiopian Date into a localized string.
 * @param date EthiopianDate or Gregorian Date
 * @param locale 'en' | 'am'
 * @example formatEthiopianDate({ year: 2017, month: 1, day: 1 }, 'am') => "መስከረም 1, 2017 ዓ.ም."
 */
export function formatEthiopianDate(date: EthiopianDate | Date, locale: 'en' | 'am' = 'en'): string {
  const ethDate = date instanceof Date ? gregorianToEthiopian(date) : date;
  const monthName = locale === 'am'
    ? ETHIOPIAN_MONTH_NAMES_AM[ethDate.month - 1]
    : ETHIOPIAN_MONTH_NAMES_EN[ethDate.month - 1];

  const suffix = locale === 'am' ? 'ዓ.ም.' : 'E.C.';
  return `${monthName} ${ethDate.day}, ${ethDate.year} ${suffix}`;
}
