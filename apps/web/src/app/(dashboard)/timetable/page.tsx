'use client';

import React, { useState } from 'react';
import {
  Clock,
  Calendar,
  Layers,
  UserCheck,
  Building,
  Plus,
  AlertTriangle,
  CheckCircle2,
  X,
  BookOpen,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';

interface TimetableSlot {
  day: 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY';
  periodNumber: number;
  subjectCode: string;
  subjectName: string;
  teacherName: string;
  roomNumber: string;
}

const INITIAL_SCHEDULE: TimetableSlot[] = [
  // Monday
  { day: 'MONDAY', periodNumber: 1, subjectCode: 'PHY-11-NAT', subjectName: 'Physics (ፊዚክስ)', teacherName: 'Taye Kebede', roomNumber: 'Lab-01' },
  { day: 'MONDAY', periodNumber: 2, subjectCode: 'PHY-11-NAT', subjectName: 'Physics (ፊዚክስ)', teacherName: 'Taye Kebede', roomNumber: 'Lab-01' },
  { day: 'MONDAY', periodNumber: 3, subjectCode: 'MTH-11', subjectName: 'Mathematics (ሒሳብ)', teacherName: 'Tigist Hailu', roomNumber: 'Hall-101' },
  { day: 'MONDAY', periodNumber: 4, subjectCode: 'ENG-11', subjectName: 'English (እንግሊዝኛ)', teacherName: 'Abebe Bikila', roomNumber: 'Hall-101' },
  { day: 'MONDAY', periodNumber: 5, subjectCode: 'CHM-11-NAT', subjectName: 'Chemistry (ኬሚስትሪ)', teacherName: 'Kassahun T.', roomNumber: 'Lab-02' },
  { day: 'MONDAY', periodNumber: 6, subjectCode: 'BIO-11-NAT', subjectName: 'Biology (ባዮሎጂ)', teacherName: 'Almaz Wolde', roomNumber: 'Lab-03' },

  // Tuesday
  { day: 'TUESDAY', periodNumber: 1, subjectCode: 'MTH-11', subjectName: 'Mathematics (ሒሳብ)', teacherName: 'Tigist Hailu', roomNumber: 'Hall-101' },
  { day: 'TUESDAY', periodNumber: 2, subjectCode: 'CHM-11-NAT', subjectName: 'Chemistry (ኬሚስትሪ)', teacherName: 'Kassahun T.', roomNumber: 'Lab-02' },
  { day: 'TUESDAY', periodNumber: 3, subjectCode: 'ICT-11', subjectName: 'Information Tech (ICT)', teacherName: 'Solomon Girma', roomNumber: 'Comp-Lab' },
  { day: 'TUESDAY', periodNumber: 4, subjectCode: 'ICT-11', subjectName: 'Information Tech (ICT)', teacherName: 'Solomon Girma', roomNumber: 'Comp-Lab' },
  { day: 'TUESDAY', periodNumber: 5, subjectCode: 'AMH-11', subjectName: 'Amharic (አማርኛ)', teacherName: 'Mulugeta Assefa', roomNumber: 'Hall-101' },
  { day: 'TUESDAY', periodNumber: 6, subjectCode: 'CIV-11', subjectName: 'Civics (ሥነ-ዜጋ)', teacherName: 'Dawit Mengistu', roomNumber: 'Hall-101' },

  // Wednesday
  { day: 'WEDNESDAY', periodNumber: 1, subjectCode: 'BIO-11-NAT', subjectName: 'Biology (ባዮሎጂ)', teacherName: 'Almaz Wolde', roomNumber: 'Lab-03' },
  { day: 'WEDNESDAY', periodNumber: 2, subjectCode: 'BIO-11-NAT', subjectName: 'Biology (ባዮሎጂ)', teacherName: 'Almaz Wolde', roomNumber: 'Lab-03' },
  { day: 'WEDNESDAY', periodNumber: 3, subjectCode: 'PHY-11-NAT', subjectName: 'Physics (ፊዚክስ)', teacherName: 'Taye Kebede', roomNumber: 'Hall-101' },
  { day: 'WEDNESDAY', periodNumber: 4, subjectCode: 'MTH-11', subjectName: 'Mathematics (ሒሳብ)', teacherName: 'Tigist Hailu', roomNumber: 'Hall-101' },
  { day: 'WEDNESDAY', periodNumber: 5, subjectCode: 'ENG-11', subjectName: 'English (እንግሊዝኛ)', teacherName: 'Abebe Bikila', roomNumber: 'Hall-101' },
  { day: 'WEDNESDAY', periodNumber: 6, subjectCode: 'SPT-11', subjectName: 'Physical Education (ስፖርት)', teacherName: 'Helen Berhanu', roomNumber: 'Jan Meda' },

  // Thursday
  { day: 'THURSDAY', periodNumber: 1, subjectCode: 'CHM-11-NAT', subjectName: 'Chemistry (ኬሚስትሪ)', teacherName: 'Kassahun T.', roomNumber: 'Lab-02' },
  { day: 'THURSDAY', periodNumber: 2, subjectCode: 'CHM-11-NAT', subjectName: 'Chemistry (ኬሚስትሪ)', teacherName: 'Kassahun T.', roomNumber: 'Lab-02' },
  { day: 'THURSDAY', periodNumber: 3, subjectCode: 'MTH-11', subjectName: 'Mathematics (ሒሳብ)', teacherName: 'Tigist Hailu', roomNumber: 'Hall-101' },
  { day: 'THURSDAY', periodNumber: 4, subjectCode: 'PHY-11-NAT', subjectName: 'Physics (ፊዚክስ)', teacherName: 'Taye Kebede', roomNumber: 'Hall-101' },
  { day: 'THURSDAY', periodNumber: 5, subjectCode: 'AMH-11', subjectName: 'Amharic (አማርኛ)', teacherName: 'Mulugeta Assefa', roomNumber: 'Hall-101' },
  { day: 'THURSDAY', periodNumber: 6, subjectCode: 'CIV-11', subjectName: 'Civics (ሥነ-ዜጋ)', teacherName: 'Dawit Mengistu', roomNumber: 'Hall-101' },

  // Friday
  { day: 'FRIDAY', periodNumber: 1, subjectCode: 'ENG-11', subjectName: 'English (እንግሊዝኛ)', teacherName: 'Abebe Bikila', roomNumber: 'Hall-101' },
  { day: 'FRIDAY', periodNumber: 2, subjectCode: 'MTH-11', subjectName: 'Mathematics (ሒሳብ)', teacherName: 'Tigist Hailu', roomNumber: 'Hall-101' },
  { day: 'FRIDAY', periodNumber: 3, subjectCode: 'BIO-11-NAT', subjectName: 'Biology (ባዮሎጂ)', teacherName: 'Almaz Wolde', roomNumber: 'Lab-03' },
  { day: 'FRIDAY', periodNumber: 4, subjectCode: 'PHY-11-NAT', subjectName: 'Physics (ፊዚክስ)', teacherName: 'Taye Kebede', roomNumber: 'Hall-101' },
  { day: 'FRIDAY', periodNumber: 5, subjectCode: 'CHM-11-NAT', subjectName: 'Chemistry (ኬሚስትሪ)', teacherName: 'Kassahun T.', roomNumber: 'Lab-02' },
  { day: 'FRIDAY', periodNumber: 6, subjectCode: 'LIB-11', subjectName: 'Library Period (ንባብ)', teacherName: 'Mulugeta Assefa', roomNumber: 'Main-Lib' },
];

const DAYS = [
  { key: 'MONDAY', en: 'Monday', am: 'ሰኞ' },
  { key: 'TUESDAY', en: 'Tuesday', am: 'ማክሰኞ' },
  { key: 'WEDNESDAY', en: 'Wednesday', am: 'ረቡዕ' },
  { key: 'THURSDAY', en: 'Thursday', am: 'ሐሙስ' },
  { key: 'FRIDAY', en: 'Friday', am: 'አርብ' },
  { key: 'SATURDAY', en: 'Saturday', am: 'ቅዳሜ' },
];

const PERIOD_TIMES = [
  { num: 1, time: '08:30 - 09:15' },
  { num: 2, time: '09:15 - 10:00' },
  { isBreak: true, label: 'Morning Recess / እረፍት (10:00 - 10:20)' },
  { num: 3, time: '10:20 - 11:05' },
  { num: 4, time: '11:05 - 11:50' },
  { isBreak: true, label: 'Lunch Break / የምሳ እረፍት (11:50 - 13:00)' },
  { num: 5, time: '13:00 - 13:45' },
  { num: 6, time: '13:45 - 14:30' },
];

export default function TimetablePage() {
  const { t, locale } = useI18n();

  const [viewMode, setViewMode] = useState<'section' | 'teacher' | 'room'>('section');
  const [selectedSection, setSelectedSection] = useState('11-NAT-A');
  const [schedule, setSchedule] = useState<TimetableSlot[]>(INITIAL_SCHEDULE);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [conflictWarning, setConflictWarning] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    day: 'MONDAY',
    periodNumber: 1,
    subjectCode: 'PHY-11-NAT',
    subjectName: 'Physics (ፊዚክስ)',
    teacherName: 'Taye Kebede',
    roomNumber: 'Lab-01',
  });

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConflictWarning(null);

    // Conflict Check 1: Teacher collision
    const teacherConflict = schedule.find(
      (s) =>
        s.day === formData.day &&
        s.periodNumber === formData.periodNumber &&
        s.teacherName === formData.teacherName,
    );
    if (teacherConflict) {
      setConflictWarning(
        `Collision Alert: Teacher ${formData.teacherName} is already scheduled on ${formData.day} Period ${formData.periodNumber}`,
      );
      return;
    }

    // Conflict Check 2: Room collision
    const roomConflict = schedule.find(
      (s) =>
        s.day === formData.day &&
        s.periodNumber === formData.periodNumber &&
        s.roomNumber === formData.roomNumber,
    );
    if (roomConflict) {
      setConflictWarning(
        `Collision Alert: Room ${formData.roomNumber} is already occupied on ${formData.day} Period ${formData.periodNumber}`,
      );
      return;
    }

    const newSlot: TimetableSlot = {
      day: formData.day as any,
      periodNumber: formData.periodNumber,
      subjectCode: formData.subjectCode,
      subjectName: formData.subjectName,
      teacherName: formData.teacherName,
      roomNumber: formData.roomNumber,
    };

    setSchedule([...schedule, newSlot]);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="p-3 bg-blue-50 rounded-xl text-blue-700 border border-blue-100">
            <Clock className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              {t('timetable.title')}
            </h1>
            <p className="text-sm text-slate-500 mt-0.5">
              {t('timetable.subtitle')}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{t('timetable.noCollision')}</span>
          </span>

          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-700 text-white rounded-lg text-sm font-semibold hover:bg-emerald-800 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>{t('timetable.scheduleSlot')}</span>
          </button>
        </div>
      </div>

      {/* Filter and Switcher Controls */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Switcher Modes */}
        <div className="flex bg-slate-100 p-1 rounded-lg">
          <button
            onClick={() => setViewMode('section')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all flex items-center gap-1.5 ${
              viewMode === 'section'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{t('timetable.bySection')}</span>
          </button>
          <button
            onClick={() => setViewMode('teacher')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all flex items-center gap-1.5 ${
              viewMode === 'teacher'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>{t('timetable.byTeacher')}</span>
          </button>
          <button
            onClick={() => setViewMode('room')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all flex items-center gap-1.5 ${
              viewMode === 'room'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Building className="w-3.5 h-3.5" />
            <span>{t('timetable.byRoom')}</span>
          </button>
        </div>

        {/* Section Select */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
            {t('attendance.selectSection')}:
          </span>
          <select
            value={selectedSection}
            onChange={(e) => setSelectedSection(e.target.value)}
            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            <option value="11-NAT-A">Grade 11 - Natural Science A</option>
            <option value="11-SOC-A">Grade 11 - Social Science A</option>
            <option value="10-A">Grade 10 - Section A</option>
            <option value="12-NAT-A">Grade 12 - Natural Science A</option>
          </select>
        </div>
      </div>

      {/* Timetable Schedule Grid */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-center border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                <th className="py-3 px-3 w-28 text-left border-r border-slate-200">
                  {t('timetable.period')}
                </th>
                {DAYS.map((d) => (
                  <th key={d.key} className="py-3 px-3 border-r border-slate-200 last:border-r-0">
                    <div>{d.en}</div>
                    <div className="text-[11px] text-emerald-800 font-normal lowercase">{d.am}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs text-slate-700">
              {PERIOD_TIMES.map((period, pIdx) => {
                if (period.isBreak) {
                  return (
                    <tr key={`break-${pIdx}`} className="bg-amber-50/70 text-amber-900 font-semibold">
                      <td colSpan={7} className="py-2.5 px-4 text-center tracking-wide font-mono text-xs">
                        ☕ {period.label}
                      </td>
                    </tr>
                  );
                }

                return (
                  <tr key={`period-${period.num}`} className="hover:bg-slate-50/40 transition-colors">
                    {/* Period Time Header */}
                    <td className="py-3.5 px-3 text-left font-semibold text-slate-900 bg-slate-50/50 border-r border-slate-200">
                      <div>Period {period.num}</div>
                      <div className="text-[10px] text-slate-400 font-mono font-normal">{period.time}</div>
                    </td>

                    {/* Day Columns */}
                    {DAYS.map((d) => {
                      const slot = schedule.find(
                        (s) => s.day === d.key && s.periodNumber === period.num,
                      );

                      return (
                        <td
                          key={`${d.key}-${period.num}`}
                          className="py-2.5 px-2.5 border-r border-slate-200 last:border-r-0 align-top"
                        >
                          {slot ? (
                            <div className="p-2 bg-emerald-50/70 border border-emerald-200 rounded-lg text-left shadow-2xs hover:bg-emerald-100/70 transition-colors">
                              <div className="font-bold text-emerald-950 text-xs truncate">
                                {slot.subjectCode}
                              </div>
                              <div className="text-[11px] text-emerald-800 truncate font-medium">
                                {slot.subjectName}
                              </div>
                              <div className="flex items-center justify-between text-[10px] text-slate-500 mt-1.5 pt-1 border-t border-emerald-100">
                                <span className="truncate">{slot.teacherName}</span>
                                <span className="font-mono font-semibold text-emerald-700 bg-white px-1 rounded border border-emerald-200">
                                  {slot.roomNumber}
                                </span>
                              </div>
                            </div>
                          ) : (
                            <div className="h-16 flex items-center justify-center text-slate-300 border border-dashed border-slate-200 rounded-lg text-[11px]">
                              —
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Schedule Period Slot Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50/50">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-emerald-100 text-emerald-800 rounded-lg">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{t('timetable.scheduleSlot')}</h3>
                  <p className="text-xs text-slate-500">Assign curriculum period with conflict detection</p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleScheduleSubmit} className="p-5 space-y-4">
              {conflictWarning && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-lg text-xs flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600" />
                  <span>{conflictWarning}</span>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                {/* Day */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Day of Week</label>
                  <select
                    value={formData.day}
                    onChange={(e) => setFormData({ ...formData, day: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
                  >
                    {DAYS.map((d) => (
                      <option key={d.key} value={d.key}>
                        {d.en} ({d.am})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Period */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Period</label>
                  <select
                    value={formData.periodNumber}
                    onChange={(e) =>
                      setFormData({ ...formData, periodNumber: parseInt(e.target.value, 10) })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                      <option key={num} value={num}>
                        Period {num}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Subject */}
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Subject</label>
                  <select
                    value={formData.subjectCode}
                    onChange={(e) => {
                      const code = e.target.value;
                      const name = code.startsWith('PHY')
                        ? 'Physics (ፊዚክስ)'
                        : code.startsWith('MTH')
                        ? 'Mathematics (ሒሳብ)'
                        : 'Chemistry (ኬሚስትሪ)';
                      setFormData({ ...formData, subjectCode: code, subjectName: name });
                    }}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
                  >
                    <option value="PHY-11-NAT">PHY-11-NAT: Physics (ፊዚክስ)</option>
                    <option value="MTH-11">MTH-11: Mathematics (ሒሳብ)</option>
                    <option value="CHM-11-NAT">CHM-11-NAT: Chemistry (ኬሚስትሪ)</option>
                    <option value="BIO-11-NAT">BIO-11-NAT: Biology (ባዮሎጂ)</option>
                    <option value="ENG-11">ENG-11: English (እንግሊዝኛ)</option>
                  </select>
                </div>

                {/* Teacher */}
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Teacher</label>
                  <select
                    value={formData.teacherName}
                    onChange={(e) => setFormData({ ...formData, teacherName: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
                  >
                    <option value="Taye Kebede">Taye Kebede (Physics)</option>
                    <option value="Tigist Hailu">Tigist Hailu (Mathematics)</option>
                    <option value="Kassahun T.">Dr. Kassahun Tadesse (Chemistry)</option>
                    <option value="Almaz Wolde">Almaz Wolde (Biology)</option>
                    <option value="Abebe Bikila">Abebe Bikila (English)</option>
                  </select>
                </div>

                {/* Room */}
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Room / Laboratory</label>
                  <select
                    value={formData.roomNumber}
                    onChange={(e) => setFormData({ ...formData, roomNumber: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
                  >
                    <option value="Hall-101">Hall-101 (Preparatory Wing)</option>
                    <option value="Hall-102">Hall-102 (Preparatory Wing)</option>
                    <option value="Lab-01">Lab-01 (Physics Laboratory)</option>
                    <option value="Lab-02">Lab-02 (Chemistry Laboratory)</option>
                    <option value="Comp-Lab">Comp-Lab (ICT Resource Center)</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-700 rounded-lg text-xs font-medium hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-700 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 transition-colors shadow-sm"
                >
                  Confirm Slot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
