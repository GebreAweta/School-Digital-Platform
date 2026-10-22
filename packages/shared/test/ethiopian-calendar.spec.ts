import { describe, it, expect } from 'vitest';
import {
  isEthiopianLeapYear,
  getDaysInEthiopianMonth,
  gregorianToJdn,
  jdnToGregorian,
  ethiopianToJdn,
  jdnToEthiopian,
  ethiopianToGregorian,
  gregorianToEthiopian,
  formatEthiopianDate,
  ETHIOPIAN_MONTH_NAMES_EN,
  ETHIOPIAN_MONTH_NAMES_AM,
  type EthiopianDate,
} from '../src/calendar/ethiopian-calendar.js';

describe('Ethiopian Calendar Engine', () => {
  describe('Ethiopian Leap Year Rules', () => {
    it('correctly identifies leap years: 2015 is leap, 2016 and 2017 are not', () => {
      expect(isEthiopianLeapYear(2015)).toBe(true);
      expect(isEthiopianLeapYear(2016)).toBe(false);
      expect(isEthiopianLeapYear(2017)).toBe(false);
      expect(isEthiopianLeapYear(2018)).toBe(false);
      expect(isEthiopianLeapYear(2019)).toBe(true);
    });
  });

  describe('Days in Ethiopian Months', () => {
    it('validates that months 1 through 12 always have exactly 30 days', () => {
      for (const year of [2015, 2016, 2017, 2018, 2019]) {
        for (let month = 1; month <= 12; month++) {
          expect(getDaysInEthiopianMonth(year, month)).toBe(30);
        }
      }
    });

    it('returns 6 days for Pagume (month 13) in leap years', () => {
      expect(getDaysInEthiopianMonth(2015, 13)).toBe(6);
      expect(getDaysInEthiopianMonth(2019, 13)).toBe(6);
    });

    it('returns 5 days for Pagume (month 13) in non-leap years', () => {
      expect(getDaysInEthiopianMonth(2016, 13)).toBe(5);
      expect(getDaysInEthiopianMonth(2017, 13)).toBe(5);
      expect(getDaysInEthiopianMonth(2018, 13)).toBe(5);
    });

    it('throws error for invalid month numbers (< 1 or > 13)', () => {
      expect(() => getDaysInEthiopianMonth(2017, 0)).toThrow(
        'Invalid Ethiopian month: 0. Month must be between 1 and 13.'
      );
      expect(() => getDaysInEthiopianMonth(2017, 14)).toThrow(
        'Invalid Ethiopian month: 14. Month must be between 1 and 13.'
      );
    });
  });

  describe('Julian Day Number (JDN) Conversions', () => {
    it('converts Gregorian to JDN and back to Gregorian', () => {
      const dates = [
        { year: 2024, month: 9, day: 11 },
        { year: 2023, month: 9, day: 11 },
        { year: 2000, month: 1, day: 1 },
        { year: 1990, month: 5, day: 25 },
      ];

      for (const d of dates) {
        const jdn = gregorianToJdn(d.year, d.month, d.day);
        const greg = jdnToGregorian(jdn);
        expect(greg).toEqual(d);
      }
    });

    it('converts Ethiopian to JDN and back to Ethiopian', () => {
      const dates = [
        { year: 2017, month: 1, day: 1 },
        { year: 2015, month: 13, day: 6 },
        { year: 2016, month: 13, day: 5 },
        { year: 2010, month: 6, day: 15 },
      ];

      for (const d of dates) {
        const jdn = ethiopianToJdn(d.year, d.month, d.day);
        const eth = jdnToEthiopian(jdn);
        expect(eth).toEqual(d);
      }
    });
  });

  describe('Ethiopian to Gregorian Conversion', () => {
    it('converts Meskerem 1, 2017 E.C. to September 11, 2024 (Gregorian)', () => {
      const gregDate = ethiopianToGregorian(2017, 1, 1);
      expect(gregDate.toISOString().split('T')[0]).toBe('2024-09-11');
      expect(gregDate.getUTCFullYear()).toBe(2024);
      expect(gregDate.getUTCMonth()).toBe(8); // September is 8 (0-indexed)
      expect(gregDate.getUTCDate()).toBe(11);
    });

    it('Pagume 6 exists on 2015 E.C. (leap year) and maps to September 11, 2023', () => {
      expect(isEthiopianLeapYear(2015)).toBe(true);
      const gregDate = ethiopianToGregorian(2015, 13, 6);
      expect(gregDate.toISOString().split('T')[0]).toBe('2023-09-11');
      expect(gregDate.getUTCFullYear()).toBe(2023);
      expect(gregDate.getUTCMonth()).toBe(8);
      expect(gregDate.getUTCDate()).toBe(11);
    });

    it('Pagume 5 exists on 2016 E.C. (non-leap year) and maps to September 10, 2024', () => {
      const gregDate = ethiopianToGregorian(2016, 13, 5);
      expect(gregDate.toISOString().split('T')[0]).toBe('2024-09-10');
    });

    it('requesting Pagume 6 on 2016 E.C. throws an invalid day error', () => {
      expect(() => ethiopianToGregorian(2016, 13, 6)).toThrow(
        /Invalid day 6 for Ethiopian year 2016, month 13 \(Pagume\)\. Max days: 5\./
      );
    });

    it('throws error when day is less than 1', () => {
      expect(() => ethiopianToGregorian(2017, 1, 0)).toThrow(
        /Invalid day 0 for Ethiopian year 2017, month 1 \(Meskerem\)\. Max days: 30\./
      );
    });

    it('throws error when day exceeds 30 for months 1-12', () => {
      expect(() => ethiopianToGregorian(2017, 1, 31)).toThrow(
        /Invalid day 31 for Ethiopian year 2017, month 1 \(Meskerem\)\. Max days: 30\./
      );
    });

    it('throws error when day exceeds 6 for Pagume on leap year', () => {
      expect(() => ethiopianToGregorian(2015, 13, 7)).toThrow(
        /Invalid day 7 for Ethiopian year 2015, month 13 \(Pagume\)\. Max days: 6\./
      );
    });
  });

  describe('Gregorian to Ethiopian Conversion', () => {
    it('converts September 11, 2024 to Meskerem 1, 2017 E.C.', () => {
      const date = new Date(Date.UTC(2024, 8, 11));
      const ethDate = gregorianToEthiopian(date);
      expect(ethDate).toEqual({ year: 2017, month: 1, day: 1 });
    });

    it('converts September 11, 2023 to Pagume 6, 2015 E.C.', () => {
      const date = new Date(Date.UTC(2023, 8, 11));
      const ethDate = gregorianToEthiopian(date);
      expect(ethDate).toEqual({ year: 2015, month: 13, day: 6 });
    });

    it('converts September 10, 2024 to Pagume 5, 2016 E.C.', () => {
      const date = new Date(Date.UTC(2024, 8, 10));
      const ethDate = gregorianToEthiopian(date);
      expect(ethDate).toEqual({ year: 2016, month: 13, day: 5 });
    });
  });

  describe('Bidirectional Consistency', () => {
    it('preserves date integrity: gregorianToEthiopian(ethiopianToGregorian(y, m, d)) == (y, m, d)', () => {
      const testCases: EthiopianDate[] = [
        { year: 2014, month: 1, day: 1 },
        { year: 2014, month: 4, day: 15 },
        { year: 2014, month: 13, day: 5 },
        // Leap year 2015
        { year: 2015, month: 1, day: 1 },
        { year: 2015, month: 6, day: 30 },
        { year: 2015, month: 13, day: 5 },
        { year: 2015, month: 13, day: 6 },
        // Non-leap year 2016
        { year: 2016, month: 1, day: 1 },
        { year: 2016, month: 8, day: 22 },
        { year: 2016, month: 13, day: 5 },
        // 2017
        { year: 2017, month: 1, day: 1 },
        { year: 2017, month: 5, day: 18 },
        { year: 2017, month: 12, day: 30 },
        { year: 2017, month: 13, day: 5 },
        // Future year 2020
        { year: 2020, month: 3, day: 10 },
      ];

      for (const { year, month, day } of testCases) {
        const gregDate = ethiopianToGregorian(year, month, day);
        const roundTrip = gregorianToEthiopian(gregDate);
        expect(roundTrip).toEqual({ year, month, day });
      }
    });

    it('converts all days across an entire leap year (2015) without drift or collision', () => {
      let previousJdn = 0;
      for (let month = 1; month <= 13; month++) {
        const daysInMonth = getDaysInEthiopianMonth(2015, month);
        for (let day = 1; day <= daysInMonth; day++) {
          const greg = ethiopianToGregorian(2015, month, day);
          const back = gregorianToEthiopian(greg);
          expect(back).toEqual({ year: 2015, month, day });

          const jdn = ethiopianToJdn(2015, month, day);
          if (previousJdn > 0) {
            expect(jdn).toBe(previousJdn + 1);
          }
          previousJdn = jdn;
        }
      }
    });
  });

  describe('Ethiopian Date Formatting', () => {
    it('formats in English: "Meskerem 1, 2017 E.C."', () => {
      const ethDate: EthiopianDate = { year: 2017, month: 1, day: 1 };
      expect(formatEthiopianDate(ethDate, 'en')).toBe('Meskerem 1, 2017 E.C.');
    });

    it('formats in Amharic: "መስከረም 1, 2017 ዓ.ም."', () => {
      const ethDate: EthiopianDate = { year: 2017, month: 1, day: 1 };
      expect(formatEthiopianDate(ethDate, 'am')).toBe('መስከረም 1, 2017 ዓ.ም.');
    });

    it('defaults to English when locale is not specified', () => {
      const ethDate: EthiopianDate = { year: 2017, month: 1, day: 1 };
      expect(formatEthiopianDate(ethDate)).toBe('Meskerem 1, 2017 E.C.');
    });

    it('formats from a Gregorian Date object directly', () => {
      const gregDate = new Date(Date.UTC(2024, 8, 11)); // Meskerem 1, 2017
      expect(formatEthiopianDate(gregDate, 'en')).toBe('Meskerem 1, 2017 E.C.');
      expect(formatEthiopianDate(gregDate, 'am')).toBe('መስከረም 1, 2017 ዓ.ም.');
    });

    it('formats Pagume dates correctly in both languages', () => {
      const pagumeLeap: EthiopianDate = { year: 2015, month: 13, day: 6 };
      expect(formatEthiopianDate(pagumeLeap, 'en')).toBe('Pagume 6, 2015 E.C.');
      expect(formatEthiopianDate(pagumeLeap, 'am')).toBe('ጳጉሜ 6, 2015 ዓ.ም.');
    });
  });

  describe('Month Names Constants', () => {
    it('has exactly 13 English month names in canonical order', () => {
      expect(ETHIOPIAN_MONTH_NAMES_EN).toHaveLength(13);
      expect(ETHIOPIAN_MONTH_NAMES_EN[0]).toBe('Meskerem');
      expect(ETHIOPIAN_MONTH_NAMES_EN[12]).toBe('Pagume');
    });

    it('has exactly 13 Amharic month names in canonical order', () => {
      expect(ETHIOPIAN_MONTH_NAMES_AM).toHaveLength(13);
      expect(ETHIOPIAN_MONTH_NAMES_AM[0]).toBe('መስከረም');
      expect(ETHIOPIAN_MONTH_NAMES_AM[12]).toBe('ጳጉሜ');
    });
  });
});
