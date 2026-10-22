'use client';

import React, { useState, useMemo } from 'react';
import {
  CalendarDays,
  CheckCircle2,
  XCircle,
  Clock,
  AlertCircle,
  Users,
  Search,
  Filter,
  BarChart3,
  Calendar as CalendarIcon,
  Save,
  Check,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { EthiopianDatePicker } from '@/components/calendar/ethiopian-date-picker';
import { formatEthiopianDate, gregorianToEthiopian } from '@edunexus/shared';

interface StudentRosterItem {
  id: string;
  admissionNumber: string;
  fullName: string;
  fullNameAmharic: string;
  gender: 'MALE' | 'FEMALE';
  status: 'PRESENT' | 'ABSENT' | 'LATE';
  minutesLate: number;
  remarks: string;
}

const INITIAL_ROSTER: StudentRosterItem[] = [
  {
    id: 'stu-01',
    admissionNumber: 'ADM/2017/001',
    fullName: 'Yonas Taye Kebede',
    fullNameAmharic: 'ዮናስ ታየ ከበደ',
    gender: 'MALE',
    status: 'PRESENT',
    minutesLate: 0,
    remarks: '',
  },
  {
    id: 'stu-02',
    admissionNumber: 'ADM/2017/002',
    fullName: 'Bethlehem Haile Wolde',
    fullNameAmharic: 'ቤተልሔም ኃይሌ ወልዴ',
    gender: 'FEMALE',
    status: 'PRESENT',
    minutesLate: 0,
    remarks: '',
  },
  {
    id: 'stu-03',
    admissionNumber: 'ADM/2017/003',
    fullName: 'Kassahun Desta Mengistu',
    fullNameAmharic: 'ካሳሁን ደስታ መንግስቱ',
    gender: 'MALE',
    status: 'LATE',
    minutesLate: 15,
    remarks: 'Transport delay near Arat Kilo',
  },
  {
    id: 'stu-04',
    admissionNumber: 'ADM/2017/004',
    fullName: 'Meron Alemayehu Tadesse',
    fullNameAmharic: 'ሜሮን አለማየሁ ታደሰ',
    gender: 'FEMALE',
    status: 'PRESENT',
    minutesLate: 0,
    remarks: '',
  },
  {
    id: 'stu-05',
    admissionNumber: 'ADM/2017/005',
    fullName: 'Dawit Solomon Berhanu',
    fullNameAmharic: 'ዳዊት ሰለሞን በርሀኑ',
    gender: 'MALE',
    status: 'ABSENT',
    minutesLate: 0,
    remarks: 'Reported sick clinic visit',
  },
  {
    id: 'stu-06',
    admissionNumber: 'ADM/2017/006',
    fullName: 'Selamawit Girma Tekle',
    fullNameAmharic: 'ሰላማዊት ግርማ ተክሌ',
    gender: 'FEMALE',
    status: 'PRESENT',
    minutesLate: 0,
    remarks: '',
  },
  {
    id: 'stu-07',
    admissionNumber: 'ADM/2017/007',
    fullName: 'Eyob Fikadu Zewde',
    fullNameAmharic: 'እዮብ ፍቃዱ ዘውዴ',
    gender: 'MALE',
    status: 'PRESENT',
    minutesLate: 0,
    remarks: '',
  },
  {
    id: 'stu-08',
    admissionNumber: 'ADM/2017/008',
    fullName: 'Hanan Mohammed Ahmed',
    fullNameAmharic: 'ሀናን መሀመድ አህመድ',
    gender: 'FEMALE',
    status: 'PRESENT',
    minutesLate: 0,
    remarks: '',
  },
];

export default function AttendancePage() {
  const { t, locale } = useI18n();

  const [activeTab, setActiveTab] = useState<'daily' | 'monthly'>('daily');
  const [selectedSection, setSelectedSection] = useState('11-NAT-A');
  const [roster, setRoster] = useState<StudentRosterItem[]>(INITIAL_ROSTER);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Compute today's date in Gregorian and Ethiopian
  const todayGregorian = new Date();
  const todayEth = gregorianToEthiopian(todayGregorian);
  const todayEthFormatted = formatEthiopianDate(todayEth, locale);

  const sectionsList = [
    { id: '10-A', label: 'Grade 10 - Section A (48 Students)' },
    { id: '10-B', label: 'Grade 10 - Section B (50 Students)' },
    { id: '11-NAT-A', label: 'Grade 11 - Natural Science A (48 Students)' },
    { id: '11-SOC-A', label: 'Grade 11 - Social Science A (46 Students)' },
    { id: '12-NAT-A', label: 'Grade 12 - Natural Science A (50 Students)' },
  ];

  // Statistics
  const stats = useMemo(() => {
    const total = roster.length;
    const present = roster.filter((r) => r.status === 'PRESENT').length;
    const absent = roster.filter((r) => r.status === 'ABSENT').length;
    const late = roster.filter((r) => r.status === 'LATE').length;
    const rate = total > 0 ? (((present + late) / total) * 100).toFixed(1) : '100.0';

    return { total, present, absent, late, rate };
  }, [roster]);

  const setStudentStatus = (id: string, status: 'PRESENT' | 'ABSENT' | 'LATE') => {
    setRoster((prev) =>
      prev.map((student) =>
        student.id === id
          ? {
              ...student,
              status,
              minutesLate: status === 'LATE' ? (student.minutesLate || 10) : 0,
            }
          : student,
      ),
    );
  };

  const markAllPresent = () => {
    setRoster((prev) =>
      prev.map((student) => ({
        ...student,
        status: 'PRESENT',
        minutesLate: 0,
      })),
    );
    setToastMessage(t('attendance.markAllPresent'));
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleSaveRollCall = () => {
    setToastMessage(t('attendance.rollCallSubmitted'));
    setTimeout(() => setToastMessage(null), 3500);
  };

  const filteredRoster = useMemo(() => {
    return roster.filter((student) => {
      const q = searchQuery.toLowerCase();
      return (
        student.fullName.toLowerCase().includes(q) ||
        student.fullNameAmharic.includes(q) ||
        student.admissionNumber.toLowerCase().includes(q)
      );
    });
  }, [roster, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Toast Feedback */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-emerald-700 text-white px-4 py-3 rounded-lg shadow-xl text-sm font-medium animate-in slide-in-from-bottom duration-300">
          <CheckCircle2 className="w-5 h-5 text-emerald-200" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="p-3 bg-emerald-50 rounded-xl text-emerald-700 border border-emerald-100">
            <CalendarDays className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              {t('attendance.title')}
            </h1>
            <p className="text-sm text-slate-500 mt-0.5">
              {t('attendance.subtitle')}
            </p>
          </div>
        </div>

        {/* Date Display Card */}
        <div className="flex items-center gap-2.5 px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-700">
          <CalendarIcon className="w-4 h-4 text-emerald-600" />
          <div className="text-right">
            <div className="text-xs font-bold text-slate-900 font-mono">
              {todayEthFormatted}
            </div>
            <div className="text-[11px] text-slate-400">
              {todayGregorian.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })} G.C.
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Bar */}
      <div className="flex border-b border-slate-200 bg-white rounded-xl px-4 shadow-xs">
        <button
          onClick={() => setActiveTab('daily')}
          className={`py-3.5 px-4 text-sm font-semibold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'daily'
              ? 'border-emerald-600 text-emerald-700'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <CalendarDays className="w-4 h-4" />
          <span>{t('attendance.tabDaily')}</span>
        </button>
        <button
          onClick={() => setActiveTab('monthly')}
          className={`py-3.5 px-4 text-sm font-semibold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'monthly'
              ? 'border-emerald-600 text-emerald-700'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>{t('attendance.tabMonthly')}</span>
        </button>
      </div>

      {activeTab === 'daily' ? (
        <div className="space-y-6">
          {/* Controls & Statistics Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Section & Actions Bar */}
            <div className="lg:col-span-7 bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center gap-3">
              <div className="w-full sm:w-1/2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  {t('attendance.selectSection')}
                </label>
                <select
                  value={selectedSection}
                  onChange={(e) => setSelectedSection(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  {sectionsList.map((sec) => (
                    <option key={sec.id} value={sec.id}>
                      {sec.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="w-full sm:w-1/2 flex items-end gap-2 pt-4 sm:pt-0">
                <button
                  onClick={markAllPresent}
                  className="w-full py-2 px-3 border border-emerald-300 text-emerald-700 bg-emerald-50 rounded-lg text-xs font-semibold hover:bg-emerald-100 transition-colors"
                >
                  {t('attendance.markAllPresent')}
                </button>
                <button
                  onClick={handleSaveRollCall}
                  className="w-full py-2 px-3 bg-emerald-700 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 transition-colors shadow-sm flex items-center justify-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{t('attendance.submitRollCall')}</span>
                </button>
              </div>
            </div>

            {/* Live Tally Cards */}
            <div className="lg:col-span-5 grid grid-cols-3 gap-3">
              <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm text-center">
                <div className="text-xs text-slate-500 font-medium">{t('attendance.totalPresent')}</div>
                <div className="text-xl font-bold text-emerald-700 font-mono mt-0.5">
                  {stats.present} <span className="text-xs text-slate-400 font-normal">/ {stats.total}</span>
                </div>
                <div className="text-[11px] text-emerald-600 font-semibold mt-0.5">
                  {stats.rate}% Rate
                </div>
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm text-center">
                <div className="text-xs text-slate-500 font-medium">{t('attendance.totalAbsent')}</div>
                <div className="text-xl font-bold text-rose-600 font-mono mt-0.5">
                  {stats.absent}
                </div>
                <div className="text-[11px] text-rose-500 font-medium mt-0.5">
                  Absentees
                </div>
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm text-center">
                <div className="text-xs text-slate-500 font-medium">{t('attendance.totalLate')}</div>
                <div className="text-xl font-bold text-amber-600 font-mono mt-0.5">
                  {stats.late}
                </div>
                <div className="text-[11px] text-amber-500 font-medium mt-0.5">
                  Tardy
                </div>
              </div>
            </div>
          </div>

          {/* Roster Table */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex items-center justify-between gap-4">
              <div className="relative w-full max-w-sm">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter student in this section..."
                  className="w-full pl-9 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div className="text-xs text-slate-500">
                Total Section Roster: <span className="font-bold text-slate-700">{filteredRoster.length}</span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/80 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    <th className="py-3 px-4">#</th>
                    <th className="py-3 px-4">Student Name (English / አማርኛ)</th>
                    <th className="py-3 px-4">Admission No.</th>
                    <th className="py-3 px-4 text-center">Roll-Call Status</th>
                    <th className="py-3 px-4">Remarks / Absence Reason</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                  {filteredRoster.map((student, idx) => (
                    <tr key={student.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-3 px-4 text-xs font-mono text-slate-400">
                        {idx + 1}
                      </td>

                      <td className="py-3 px-4">
                        <div className="font-semibold text-slate-900">{student.fullName}</div>
                        <div className="text-xs text-emerald-800 font-medium">{student.fullNameAmharic}</div>
                      </td>

                      <td className="py-3 px-4 font-mono text-xs text-slate-600">
                        {student.admissionNumber}
                      </td>

                      {/* 3-State Toggle Pill Buttons */}
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setStudentStatus(student.id, 'PRESENT')}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                              student.status === 'PRESENT'
                                ? 'bg-emerald-600 text-white shadow-sm'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>{t('attendance.present')}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setStudentStatus(student.id, 'ABSENT')}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                              student.status === 'ABSENT'
                                ? 'bg-rose-600 text-white shadow-sm'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            <span>{t('attendance.absent')}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setStudentStatus(student.id, 'LATE')}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                              student.status === 'LATE'
                                ? 'bg-amber-500 text-white shadow-sm'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            <Clock className="w-3.5 h-3.5" />
                            <span>{t('attendance.late')}</span>
                          </button>
                        </div>
                      </td>

                      {/* Remarks and Minutes Late Input */}
                      <td className="py-3 px-4">
                        {student.status === 'LATE' ? (
                          <div className="flex items-center gap-2">
                            <input
                              type="number"
                              min={1}
                              max={120}
                              value={student.minutesLate}
                              onChange={(e) => {
                                const val = parseInt(e.target.value, 10) || 0;
                                setRoster((prev) =>
                                  prev.map((s) =>
                                    s.id === student.id ? { ...s, minutesLate: val } : s,
                                  ),
                                );
                              }}
                              className="w-16 px-2 py-1 bg-amber-50 border border-amber-200 text-amber-900 rounded text-xs font-mono"
                              placeholder="Mins"
                            />
                            <span className="text-xs text-slate-500">mins late</span>
                          </div>
                        ) : (
                          <input
                            type="text"
                            value={student.remarks}
                            onChange={(e) => {
                              const val = e.target.value;
                              setRoster((prev) =>
                                prev.map((s) =>
                                  s.id === student.id ? { ...s, remarks: val } : s,
                                ),
                              );
                            }}
                            placeholder={student.status === 'ABSENT' ? 'Reason for absence...' : 'Optional remarks...'}
                            className="w-full px-2.5 py-1 bg-slate-50 border border-slate-200 rounded text-xs text-slate-700 focus:outline-none focus:bg-white"
                          />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* Monthly Summary Tab */
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-base">
              {t('attendance.monthlyAnalytics')} — Tikimt 2017 E.C. (ጥቅምት 2017 ዓ.ም.)
            </h3>
            <span className="text-xs font-semibold px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-200">
              Grade 11-Nat-A Overall: 95.8%
            </span>
          </div>

          <div className="space-y-4">
            {INITIAL_ROSTER.map((stu) => {
              const rate = stu.status === 'ABSENT' ? 88.0 : 96.5;
              return (
                <div key={stu.id} className="p-3.5 bg-slate-50 rounded-lg border border-slate-100 flex items-center justify-between gap-4">
                  <div className="w-1/3">
                    <div className="text-sm font-semibold text-slate-900">{stu.fullName}</div>
                    <div className="text-xs text-slate-400 font-mono">{stu.admissionNumber}</div>
                  </div>

                  <div className="w-1/3">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-slate-500">Attendance Rate</span>
                      <span className="font-bold text-slate-800">{rate}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${rate >= 90 ? 'bg-emerald-500' : 'bg-amber-500'}`}
                        style={{ width: `${rate}%` }}
                      />
                    </div>
                  </div>

                  <div className="w-1/4 text-right text-xs">
                    <span className="px-2 py-0.5 rounded-full font-semibold bg-white border border-slate-200 text-slate-700">
                      21 / 22 Days Present
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
