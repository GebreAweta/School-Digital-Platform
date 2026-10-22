'use client';

import React, { useState, useMemo } from 'react';
import {
  ETHIOPIAN_MONTH_NAMES_EN,
  ETHIOPIAN_MONTH_NAMES_AM,
  ethiopianToGregorian,
  gregorianToEthiopian,
  formatEthiopianDate,
  getDaysInEthiopianMonth,
  isEthiopianLeapYear,
  type EthiopianDate,
} from '@edunexus/shared';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useI18n } from '@/lib/i18n';

export interface EthiopianDatePickerProps {
  value?: EthiopianDate | Date | null;
  onChange?: (date: { ethiopian: EthiopianDate; gregorian: Date; formattedAm: string; formattedEn: string }) => void;
  className?: string;
  minYear?: number;
  maxYear?: number;
  inline?: boolean;
  disabled?: boolean;
}

export function EthiopianDatePicker({
  value,
  onChange,
  className,
  minYear = 2000,
  maxYear = 2030,
  inline = false,
  disabled = false,
}: EthiopianDatePickerProps) {
  const { locale, t } = useI18n();

  // Convert incoming initial value to EthiopianDate
  const initialEthDate = useMemo((): EthiopianDate => {
    if (!value) {
      return gregorianToEthiopian(new Date());
    }
    if (value instanceof Date) {
      return gregorianToEthiopian(value);
    }
    return value;
  }, [value]);

  const [selectedDate, setSelectedDate] = useState<EthiopianDate>(initialEthDate);
  const [viewYear, setViewYear] = useState<number>(initialEthDate.year);
  const [viewMonth, setViewMonth] = useState<number>(initialEthDate.month); // 1 - 13
  const [isOpen, setIsOpen] = useState<boolean>(inline);

  // Synchronized Gregorian representation of the currently selected date
  const selectedGregorian = useMemo(() => {
    try {
      return ethiopianToGregorian(selectedDate.year, selectedDate.month, selectedDate.day);
    } catch {
      return new Date();
    }
  }, [selectedDate]);

  // Max days in the currently viewed month
  const daysInMonth = useMemo(() => {
    return getDaysInEthiopianMonth(viewYear, viewMonth);
  }, [viewYear, viewMonth]);

  // Determine starting weekday of the first day of the currently viewed month
  const startDayOfWeek = useMemo(() => {
    try {
      const firstGreg = ethiopianToGregorian(viewYear, viewMonth, 1);
      // getUTCDay: 0=Sun, 1=Mon, ..., 6=Sat
      return firstGreg.getUTCDay();
    } catch {
      return 0;
    }
  }, [viewYear, viewMonth]);

  // Leap year indicator for Pagume
  const isLeapYear = useMemo(() => isEthiopianLeapYear(viewYear), [viewYear]);

  const handleSelectDay = (day: number) => {
    const newDate: EthiopianDate = {
      year: viewYear,
      month: viewMonth,
      day,
    };
    setSelectedDate(newDate);

    const greg = ethiopianToGregorian(newDate.year, newDate.month, newDate.day);
    const formattedAm = formatEthiopianDate(newDate, 'am');
    const formattedEn = formatEthiopianDate(newDate, 'en');

    if (onChange) {
      onChange({
        ethiopian: newDate,
        gregorian: greg,
        formattedAm,
        formattedEn,
      });
    }

    if (!inline) {
      setIsOpen(false);
    }
  };

  const handlePrevMonth = () => {
    if (viewMonth === 1) {
      setViewMonth(13);
      setViewYear((prev) => Math.max(minYear, prev - 1));
    } else {
      setViewMonth((prev) => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 13) {
      setViewMonth(1);
      setViewYear((prev) => Math.min(maxYear, prev + 1));
    } else {
      setViewMonth((prev) => prev + 1);
    }
  };

  const handleJumpToToday = () => {
    const todayEth = gregorianToEthiopian(new Date());
    setViewYear(todayEth.year);
    setViewMonth(todayEth.month);
    handleSelectDay(todayEth.day);
  };

  const weekdays = locale === 'am' 
    ? ['እሑድ', 'ሰኞ', 'ማክሰ', 'ረቡዕ', 'ሐሙስ', 'ዓርብ', 'ቅዳሜ']
    : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const years = Array.from({ length: maxYear - minYear + 1 }, (_, i) => minYear + i);

  const monthName = locale === 'am'
    ? ETHIOPIAN_MONTH_NAMES_AM[viewMonth - 1]
    : ETHIOPIAN_MONTH_NAMES_EN[viewMonth - 1];

  const currentDisplayLabel = formatEthiopianDate(selectedDate, locale);

  const gregorianDisplayLabel = selectedGregorian.toLocaleDateString(locale === 'am' ? 'am-ET' : 'en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className={cn('relative inline-block text-left w-full max-w-sm', className)}>
      {!inline && (
        <button
          type="button"
          disabled={disabled}
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            'flex w-full items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-800 shadow-sm hover:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-all',
            disabled && 'opacity-50 cursor-not-allowed bg-slate-50'
          )}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
        >
          <div className="flex items-center gap-2 truncate">
            <CalendarIcon className="h-4 w-4 text-primary-600 flex-shrink-0" />
            <span className="font-semibold text-slate-900">{currentDisplayLabel}</span>
          </div>
          <span className="text-xs text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded font-mono">
            {selectedGregorian.toISOString().split('T')[0]}
          </span>
        </button>
      )}

      {(isOpen || inline) && (
        <div
          className={cn(
            'bg-white rounded-xl shadow-xl border border-slate-200 p-4 z-50',
            !inline && 'absolute left-0 mt-2 w-80 sm:w-96'
          )}
          role="dialog"
          aria-label="Ethiopian Calendar Picker"
        >
          {/* Header Controls: Month & Year Selectors */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <button
              type="button"
              onClick={handlePrevMonth}
              aria-label="Previous Month"
              className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              {/* Month Dropdown */}
              <select
                value={viewMonth}
                onChange={(e) => setViewMonth(Number(e.target.value))}
                className="text-sm font-bold text-slate-800 bg-transparent py-1 px-2 rounded-md hover:bg-slate-50 cursor-pointer border border-transparent hover:border-slate-200 focus:outline-none focus:border-primary-500"
              >
                {Array.from({ length: 13 }, (_, idx) => {
                  const m = idx + 1;
                  const name = locale === 'am' ? ETHIOPIAN_MONTH_NAMES_AM[idx] : ETHIOPIAN_MONTH_NAMES_EN[idx];
                  return (
                    <option key={m} value={m}>
                      {m}. {name} {m === 13 ? (isLeapYear ? '(6)' : '(5)') : ''}
                    </option>
                  );
                })}
              </select>

              {/* Year Dropdown */}
              <select
                value={viewYear}
                onChange={(e) => setViewYear(Number(e.target.value))}
                className="text-sm font-bold text-primary-700 bg-primary-50/50 py-1 px-2 rounded-md hover:bg-primary-50 cursor-pointer border border-transparent hover:border-primary-200 focus:outline-none focus:border-primary-500"
              >
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y} {locale === 'am' ? 'ዓ.ም.' : 'E.C.'}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleNextMonth}
              aria-label="Next Month"
              className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Weekday Labels */}
          <div className="grid grid-cols-7 gap-1 text-center py-2 text-xs font-semibold text-slate-500">
            {weekdays.map((dayName, idx) => (
              <div key={idx} className={idx === 0 || idx === 6 ? 'text-amber-600' : ''}>
                {dayName}
              </div>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1">
            {/* Blank offset tiles */}
            {Array.from({ length: startDayOfWeek }).map((_, i) => (
              <div key={`offset-${i}`} className="h-8 w-8" />
            ))}

            {/* Month Day Buttons */}
            {Array.from({ length: daysInMonth }, (_, i) => {
              const day = i + 1;
              const isSelected =
                selectedDate.day === day &&
                selectedDate.month === viewMonth &&
                selectedDate.year === viewYear;

              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => handleSelectDay(day)}
                  className={cn(
                    'h-8 w-8 text-sm font-medium rounded-lg flex items-center justify-center transition-all',
                    isSelected
                      ? 'bg-primary-600 text-white font-bold shadow-md shadow-primary-500/20 hover:bg-primary-700'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900',
                    viewMonth === 13 && day > 5 && 'text-accent-700 font-bold'
                  )}
                >
                  {day}
                </button>
              );
            })}
          </div>

          {/* Pagume Info Alert if month 13 */}
          {viewMonth === 13 && (
            <div className="mt-2 text-center text-[11px] text-amber-700 bg-amber-50 p-1.5 rounded-md border border-amber-200">
              {t('calendar.pagumeInfo')} {isLeapYear ? '• ዘመነ ዮሐንስ (Leap Year: 6 days)' : '• 5 days'}
            </div>
          )}

          {/* Dual Gregorian Equivalent Footer */}
          <div className="mt-3 pt-3 border-t border-slate-100 flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-medium text-slate-600">{t('calendar.gregorianEquivalent')}:</span>
              <span className="font-mono text-slate-700 font-semibold">{gregorianDisplayLabel}</span>
            </div>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={handleJumpToToday}
                className="text-xs font-semibold text-primary-600 hover:text-primary-700 hover:underline flex items-center gap-1"
              >
                {t('calendar.today')}
              </button>

              {!inline && (
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-2.5 py-1 text-xs font-medium rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors flex items-center gap-1"
                >
                  <Check className="h-3 w-3" />
                  {t('common.close')}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
