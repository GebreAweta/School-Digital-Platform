'use client';

import React from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Calendar,
  Layers,
  FileCheck,
  CheckCircle,
  AlertCircle,
  Clock,
  ArrowUpRight,
  TrendingUp,
  FileSpreadsheet,
  Lock,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { ROLE_PROFILES } from '@/lib/role-store';

export function AcademicCoordinatorDashboard() {
  const { locale, t } = useI18n();
  const profile = ROLE_PROFILES.ACADEMIC_COORDINATOR;

  const kpis = [
    {
      title: locale === 'am' ? 'የስርዓተ-ትምህርት ሽፋን ምጣኔ' : 'Curriculum Syllabus Progress',
      value: '68.4%',
      change: '+3.1%',
      subtext: 'Semester 1 Target: 70.0%',
      icon: BookOpen,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      title: locale === 'am' ? 'የክፍለ-ጊዜ መርሃ-ግብር ትክክለኛነት' : 'Timetable On-Time Starts',
      value: '98.2%',
      change: 'Active',
      subtext: '34 Classrooms & 4 Labs',
      icon: Clock,
      color: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      title: locale === 'am' ? 'የተከታታይ ምዘና ውጤት ምዝገባ' : 'Continuous Assessment Entered',
      value: '84.0%',
      change: '16% Pending',
      subtext: '57 of 68 Teachers submitted',
      icon: FileCheck,
      color: 'bg-purple-50 text-purple-700 border-purple-200',
    },
    {
      title: locale === 'am' ? 'የመሰናዶ ተማሪዎች የዘርፍ ምደባ' : 'Prep Stream Balance',
      value: '725',
      change: '58% / 42%',
      subtext: '420 Nat. Sci • 305 Soc. Sci',
      icon: Layers,
      color: 'bg-amber-50 text-amber-700 border-amber-200',
    },
  ];

  const syllabusProgress = [
    { subject: 'Mathematics (Advanced & General)', lead: 'Ato Girma Wolde', progress: 74, status: 'On Schedule' },
    { subject: 'Physics (Grades 11 & 12)', lead: 'Teacher Birhanu Kebede', progress: 72, status: 'On Schedule' },
    { subject: 'Chemistry (Grades 9–12)', lead: 'W/ro Tigist Mengistu', progress: 65, status: 'Needs Lab Booster' },
    { subject: 'English (National Curriculum)', lead: 'W/ro Marta Solomon', progress: 76, status: 'Ahead of Target' },
    { subject: 'History & Geography (Social Stream)', lead: 'Ato Kassahun Belay', progress: 69, status: 'On Schedule' },
    { subject: 'Economics & General Business', lead: 'Ato Daniel Assefa', progress: 71, status: 'On Schedule' },
  ];

  const upcomingDeadlines = [
    {
      title: 'Grade 12 ESSLCE First Midterm Assessment Mark Submission',
      deadline: 'Tikimt 23, 2017 E.C. (In 3 Days)',
      responsible: 'All Grade 12 Instructors',
      status: 'URGENT',
    },
    {
      title: 'Grade 11 Stream Allocation Revision Appeal Window Closure',
      deadline: 'Tikimt 25, 2017 E.C.',
      responsible: 'Guidance & Academic Committee',
      status: 'PENDING',
    },
    {
      title: 'Semester 1 Mid-Term Examination Timetable Publication',
      deadline: 'Hidar 02, 2017 E.C.',
      responsible: 'Timetable Committee',
      status: 'DRAFTING',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-accent-300 text-xs font-semibold mb-3 border border-white/10">
            <BookOpen className="h-3.5 w-3.5" />
            <span>{locale === 'am' ? 'የትምህርት አስተባባሪ ኮክፒት' : 'Academic & Curriculum Cockpit'} • 2017 E.C.</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {t('dashboard.welcome')}, {locale === 'am' ? profile.nameAm : profile.name}
          </h1>
          <p className="mt-2 text-sm text-slate-200 leading-relaxed">
            {locale === 'am'
              ? 'የትምህርት መርሃ-ግብር አፈጻጸምን፣ የመምህራን ተከታታይ ምዘና ውጤት ምዝገባን እና የ11ኛ እና 12ኛ ክፍል የዘርፍ ምደባዎችን ይቆጣጠሩ።'
              : 'Direct syllabus adherence across all subject departments, manage master room schedules, and verify continuous assessment mark locking.'}
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className="px-2.5 py-1 bg-white/10 rounded-md border border-white/10 text-slate-200">
              {profile.schoolName}
            </span>
            <span className="px-2.5 py-1 bg-teal-500 text-slate-950 font-bold rounded-md">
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
                <span className="inline-flex items-center text-xs font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                  {kpi.change}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-400">{kpi.subtext}</p>
            </div>
          );
        })}
      </div>

      {/* Subject Syllabi Coverage & Assessment Windows */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Syllabi Progress */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {locale === 'am' ? 'የትምህርት አይነቶች ስርዓተ-ትምህርት ሽፋን' : 'Departmental Syllabus Coverage'}
              </h2>
              <p className="text-xs text-slate-500">Ministry of Education Standard Milestones (Semester 1)</p>
            </div>
            <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md border border-teal-200">
              6 Departments
            </span>
          </div>

          <div className="mt-5 space-y-4">
            {syllabusProgress.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-800">{item.subject}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500 font-normal text-[11px]">{item.lead}</span>
                    <span className="font-mono font-bold text-slate-900">{item.progress}%</span>
                  </div>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      item.progress >= 70 ? 'bg-teal-600' : 'bg-amber-500'
                    }`}
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
            <Link href="/academics" className="text-xs font-bold text-primary-600 hover:underline">
              Inspect Academic Curriculum Units →
            </Link>
            <span className="text-[11px] text-slate-400">Reviewed Weekly</span>
          </div>
        </div>

        {/* Assessment Deadlines & Window Locking */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900">
                {locale === 'am' ? 'የምዘና ውጤት ምዝገባ ቀነ-ገደቦች' : 'Assessment Windows & Milestones'}
              </h2>
              <span className="text-xs font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                Action Required
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {upcomingDeadlines.map((dl, i) => (
                <div key={i} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">{dl.title}</span>
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                        dl.status === 'URGENT' ? 'bg-rose-100 text-rose-800' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {dl.status}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-primary-700">{dl.deadline}</p>
                  <p className="text-[11px] text-slate-400">Audited by: {dl.responsible}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex gap-2">
            <button
              type="button"
              className="flex-1 text-xs font-bold bg-primary-600 hover:bg-primary-700 text-white py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 shadow-xs"
            >
              <Lock className="h-3.5 w-3.5" />
              Lock Assessment Window
            </button>
            <Link
              href="/timetable"
              className="text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 px-3 rounded-lg flex items-center justify-center"
            >
              Master Timetable
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
