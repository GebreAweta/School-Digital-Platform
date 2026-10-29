'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Users,
  CalendarCheck,
  Award,
  PhoneCall,
  CheckCircle2,
  AlertCircle,
  FileText,
  Send,
  MessageSquare,
  Printer,
  Heart,
  Save,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { ROLE_PROFILES } from '@/lib/role-store';

export function ClassTeacherDashboard() {
  const { locale, t } = useI18n();
  const profile = ROLE_PROFILES.CLASS_TEACHER;
  const [rollSaved, setRollSaved] = useState(false);

  const kpis = [
    {
      title: locale === 'am' ? 'የ10ኛ "ለ" የተማሪዎች ብዛት' : 'Section 10B Enrolled',
      value: '48 Students',
      change: '26 F • 22 M',
      subtext: 'Room 104 • Grade 10 Lead',
      icon: Users,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      title: locale === 'am' ? 'የዛሬው የክፍል መገኘት' : 'Today’s Roll Call',
      value: '95.8%',
      change: '46 Present',
      subtext: '1 Excused • 1 Absent',
      icon: CalendarCheck,
      color: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      title: locale === 'am' ? 'የክፍሉ አማካይ ውጤት' : 'Section Average GPA',
      value: '68.9%',
      change: 'Rank 2',
      subtext: 'Out of 8 Grade 10 Sections',
      icon: Award,
      color: 'bg-purple-50 text-purple-700 border-purple-200',
    },
    {
      title: locale === 'am' ? 'የወላጆች ግንኙነት ሽፋን' : 'Parent Alert Reach',
      value: '94.0%',
      change: '45 Linked',
      subtext: 'SMS & Telegram Portal Active',
      icon: PhoneCall,
      color: 'bg-amber-50 text-amber-700 border-amber-200',
    },
  ];

  const [students, setStudents] = useState([
    { id: '10b-01', name: 'Almaz Bekele', gender: 'F', roll: '10B-01', status: 'PRESENT' },
    { id: '10b-02', name: 'Bereket Desta', gender: 'M', roll: '10B-02', status: 'PRESENT' },
    { id: '10b-03', name: 'Chaltu Tulu', gender: 'F', roll: '10B-03', status: 'EXCUSED' },
    { id: '10b-04', name: 'Daniel Fikru', gender: 'M', roll: '10B-04', status: 'ABSENT' },
    { id: '10b-05', name: 'Eyerusalem Haile', gender: 'F', roll: '10B-05', status: 'PRESENT' },
  ]);

  const reportCardStatus = [
    { subject: 'Mathematics', teacher: 'Ato Girma', submitted: '48 / 48', status: 'COMPLETE' },
    { subject: 'English', teacher: 'W/ro Marta', submitted: '48 / 48', status: 'COMPLETE' },
    { subject: 'Physics', teacher: 'Teacher Birhanu', submitted: '44 / 48', status: 'IN_PROGRESS' },
    { subject: 'Chemistry', teacher: 'W/ro Tigist M.', submitted: '48 / 48', status: 'COMPLETE' },
    { subject: 'Biology', teacher: 'Ato Tesfaye', submitted: '48 / 48', status: 'COMPLETE' },
  ];

  const setStudentStatus = (id: string, newStatus: string) => {
    setStudents(students.map((s) => (s.id === id ? { ...s, status: newStatus } : s)));
  };

  const handleSaveRoll = () => {
    setRollSaved(true);
    setTimeout(() => setRollSaved(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-teal-950 via-emerald-950 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-accent-300 text-xs font-semibold mb-3 border border-white/10">
            <Heart className="h-3.5 w-3.5" />
            <span>{locale === 'am' ? 'የክፍል ኃላፊ የስራ ገበታ' : 'Homeroom Teacher Cockpit'} • Section 10B Lead</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {t('dashboard.welcome')}, {locale === 'am' ? profile.nameAm : profile.name}
          </h1>
          <p className="mt-2 text-sm text-slate-200 leading-relaxed">
            {locale === 'am'
              ? 'የ10ኛ "ለ" ተማሪዎች የጠዋት ተገኝነት መዝገብን ይሙሉ፣ የተማሪዎች የባህሪ ማስታወሻዎችን ያስፍሩ እና የሪፖርት ካርድ ዝግጅትን ይከታተሉ።'
              : 'Manage section pastoral welfare, submit daily morning roll calls, monitor report card mark completion, and communicate with Section 10B families.'}
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className="px-2.5 py-1 bg-white/10 rounded-md border border-white/10 text-slate-200">
              {profile.schoolName}
            </span>
            <span className="px-2.5 py-1 bg-emerald-500 text-slate-950 font-bold rounded-md">
              {profile.badge}
            </span>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div
              key={idx}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  {kpi.title}
                </span>
                <div className={`p-2 rounded-lg border ${kpi.color}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-slate-900">{kpi.value}</span>
                <span className="inline-flex items-center text-xs font-semibold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">
                  {kpi.change}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-400">{kpi.subtext}</p>
            </div>
          );
        })}
      </div>

      {/* Middle Grid: Quick Morning Roll Call & Report Card Tracker */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Morning Roll Call Register */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {locale === 'am' ? 'የ10ኛ "ለ" የጠዋት መገኘት መዝገብ' : 'Section 10B Morning Roll Call'}
              </h2>
              <p className="text-xs text-slate-500">One-click status toggle for section attendance</p>
            </div>
            <button
              type="button"
              onClick={handleSaveRoll}
              className="text-xs font-bold bg-primary-600 hover:bg-primary-700 text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-xs"
            >
              <Save className="h-3.5 w-3.5" />
              Save Register
            </button>
          </div>

          {rollSaved && (
            <div className="mt-3 p-2 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>Section 10B roll call transmitted to Vice Principal!</span>
            </div>
          )}

          <div className="mt-4 divide-y divide-slate-100">
            {students.map((student) => (
              <div key={student.id} className="py-2.5 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-slate-900">{student.name}</span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] text-slate-400 font-mono">{student.roll}</span>
                    <span className="text-[10px] font-semibold text-slate-500">Gender: {student.gender}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setStudentStatus(student.id, 'PRESENT')}
                    className={`px-2 py-1 text-[11px] font-bold rounded ${
                      student.status === 'PRESENT'
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    Present
                  </button>
                  <button
                    type="button"
                    onClick={() => setStudentStatus(student.id, 'EXCUSED')}
                    className={`px-2 py-1 text-[11px] font-bold rounded ${
                      student.status === 'EXCUSED'
                        ? 'bg-amber-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    Excused
                  </button>
                  <button
                    type="button"
                    onClick={() => setStudentStatus(student.id, 'ABSENT')}
                    className={`px-2 py-1 text-[11px] font-bold rounded ${
                      student.status === 'ABSENT'
                        ? 'bg-rose-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    Absent
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
            <Link href="/attendance" className="text-xs font-bold text-primary-600 hover:underline">
              View Monthly Roster →
            </Link>
            <span className="text-[11px] text-slate-400">Total Enrolled: 48</span>
          </div>
        </div>

        {/* Report Card Completion Tracker */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  {locale === 'am' ? 'የውጤት ካርድ ዝግጁነት ደረጃ' : 'Semester Report Card Readiness'}
                </h2>
                <p className="text-xs text-slate-500">Marks submitted by subject instructors</p>
              </div>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                4 / 5 Ready
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {reportCardStatus.map((item, idx) => (
                <div key={idx} className="p-3 rounded-lg border border-slate-200 bg-slate-50/70 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-900">{item.subject}</span>
                    <p className="text-[11px] text-slate-500">{item.teacher}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold font-mono text-slate-800">{item.submitted}</span>
                    <span
                      className={`block text-[10px] font-bold ${
                        item.status === 'COMPLETE' ? 'text-emerald-600' : 'text-amber-600'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex gap-2">
            <button
              type="button"
              className="flex-1 text-xs font-bold bg-primary-600 hover:bg-primary-700 text-white py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 shadow-xs"
            >
              <Send className="h-3.5 w-3.5" />
              Broadcast SMS to 10B
            </button>
            <Link
              href="/grades"
              className="text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 px-3 rounded-lg flex items-center justify-center gap-1"
            >
              <Printer className="h-3.5 w-3.5" />
              Cards
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
