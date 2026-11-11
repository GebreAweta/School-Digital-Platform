import { create } from 'zustand';
import {
  AcademicYearDto,
  TermDto,
  getAcademicYears,
  getCurrentAcademicYear,
} from './api/calendar';
import { gregorianToEthiopian, formatEthiopianDate } from '@edunexus/shared';

interface CalendarState {
  academicYears: AcademicYearDto[];
  currentAcademicYear: AcademicYearDto | null;
  currentTerm: TermDto | null;
  selectedYearId: string;
  isLoading: boolean;
  error: string | null;

  fetchCalendarContext: () => Promise<void>;
  setSelectedYearId: (id: string) => void;
  getDynamicEthiopianDate: (locale?: 'en' | 'am') => string;
}

export const useCalendarStore = create<CalendarState>((set, get) => ({
  academicYears: [],
  currentAcademicYear: null,
  currentTerm: null,
  selectedYearId: '',
  isLoading: false,
  error: null,

  fetchCalendarContext: async () => {
    set({ isLoading: true, error: null });
    try {
      const [years, current] = await Promise.all([
        getAcademicYears(),
        getCurrentAcademicYear(),
      ]);

      const activeTerm = current?.terms?.find((t) => t.status === 'ACTIVE') || current?.terms?.[0] || null;

      set({
        academicYears: years,
        currentAcademicYear: current,
        currentTerm: activeTerm,
        selectedYearId: current?.id || years[0]?.id || '',
        isLoading: false,
      });
    } catch (err) {
      console.warn('Calendar context fetch fallback:', err);
      // Fallback computing canonical Ethiopian calendar year from current real date
      const ethToday = gregorianToEthiopian(new Date());
      const fallbackYearName = `${ethToday.year} E.C. (${ethToday.year + 7}-${ethToday.year + 8} G.C.)`;
      const fallbackYear: AcademicYearDto = {
        id: `ay-${ethToday.year}`,
        schoolId: 'current-tenant',
        name: fallbackYearName,
        ethiopianYear: ethToday.year,
        gregorianStart: new Date(Date.UTC(new Date().getUTCFullYear(), 8, 11)).toISOString(),
        gregorianEnd: new Date(Date.UTC(new Date().getUTCFullYear() + 1, 6, 7)).toISOString(),
        isCurrent: true,
        terms: [
          {
            id: `term-1-${ethToday.year}`,
            academicYearId: `ay-${ethToday.year}`,
            name: 'Semester 1',
            termNumber: 1,
            startDate: new Date(Date.UTC(new Date().getUTCFullYear(), 8, 11)).toISOString(),
            endDate: new Date(Date.UTC(new Date().getUTCFullYear() + 1, 0, 30)).toISOString(),
            status: 'ACTIVE',
          },
          {
            id: `term-2-${ethToday.year}`,
            academicYearId: `ay-${ethToday.year}`,
            name: 'Semester 2',
            termNumber: 2,
            startDate: new Date(Date.UTC(new Date().getUTCFullYear() + 1, 1, 10)).toISOString(),
            endDate: new Date(Date.UTC(new Date().getUTCFullYear() + 1, 6, 7)).toISOString(),
            status: 'UPCOMING',
          },
        ],
      };

      set({
        academicYears: [fallbackYear],
        currentAcademicYear: fallbackYear,
        currentTerm: fallbackYear.terms[0],
        selectedYearId: fallbackYear.id,
        isLoading: false,
      });
    }
  },

  setSelectedYearId: (id: string) => {
    set({ selectedYearId: id });
  },

  getDynamicEthiopianDate: (locale: 'en' | 'am' = 'en') => {
    const today = new Date();
    const eth = gregorianToEthiopian(today);
    return formatEthiopianDate(eth, locale);
  },
}));
