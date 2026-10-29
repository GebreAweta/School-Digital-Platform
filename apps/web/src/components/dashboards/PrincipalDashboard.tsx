'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Users,
  UserCheck,
  CreditCard,
  CalendarCheck,
  ArrowUpRight,
  Sparkles,
  ShieldAlert,
  Award,
  FileCheck2,
  Bell,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { EthiopianDatePicker } from '@/components/calendar/ethiopian-date-picker';
import { AcademicStream } from '@edunexus/shared';
import { ROLE_PROFILES } from '@/lib/role-store';

export function PrincipalDashboard() {
  const { locale, t } = useI18n();
  const [selectedEthDate, setSelectedEthDate] = useState<any>(null);
  const profile = ROLE_PROFILES.PRINCIPAL;

  const kpis = [
    {
      title: t('dashboard.totalStudents'),
      value: '1,420',
      change: '+4.2%',
      subtext: 'Grades 9–12 Enrolled',
      icon: Users,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      title: t('dashboard.activeTeachers'),
      value: '68',
      change: '100%',
      subtext: 'Qualified Subject Faculty',
      icon: UserCheck,
      color: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      title: t('dashboard.todayAttendance'),
      value: '96.4%',
      change: '+1.1%',
      subtext: '1,369 present today',
      icon: CalendarCheck,
      color: 'bg-primary-50 text-primary-700 border-primary-200',
    },
    {
      title: t('dashboard.feeCollection'),
      value: '88.5%',
      change: 'ETB 1.84M',
      subtext: 'Collected via Telebirr/CBE',
      icon: CreditCard,
      color: 'bg-amber-50 text-amber-700 border-amber-200',
    },
  ];

  const pendingApprovals = [
    {
      id: 'appr-01',
      title: 'Emergency Biology Lab Chemical Reagents Procurement',
      submitter: 'Ato Birhanu Kebede (Science Dept)',
      amount: 'ETB 45,000',
      priority: 'HIGH',
      date: '2017 Tikimt 18',
    },
    {
      id: 'appr-02',
      title: '3-Day Medical Sick Leave — W/ro Marta Solomon',
      submitter: 'Dept of English',
      amount: 'Substitute Assigned',
      priority: 'MEDIUM',
      date: '2017 Tikimt 19',
    },
    {
      id: 'appr-03',
      title: 'Parent-Teacher Association Emergency General Assembly',
      submitter: 'PTA Executive Council',
      amount: 'Main Auditorium',
      priority: 'MEDIUM',
      date: '2017 Tikimt 20',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-primary-950 via-primary-900 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial from-accent-400/10 to-transparent pointer-events-none" />
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-accent-300 text-xs font-semibold mb-3 border border-white/10">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{locale === 'am' ? 'የርዕሰ-መምህር አመራር ኮክፒት' : 'Executive Leadership Cockpit'} • 2017 E.C.</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {t('dashboard.welcome')}, {locale === 'am' ? profile.nameAm : profile.name}
          </h1>
          <p className="mt-2 text-sm text-slate-200 leading-relaxed">
            {locale === 'am'
              ? 'የትምህርት ቤቱን አጠቃላይ እንቅስቃሴ፣ የተማሪዎች ውጤት፣ የሰራተኞች ተገኝነት እና የበጀት አጠቃቀም ከዚህ ዋና አመራር ዳሽቦርድ ይቆጣጠሩ።'
              : 'Direct institutional strategy, supervise preparatory stream distribution, monitor board budgets, and oversee National ESSLCE readiness across all grades.'}
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className="px-2.5 py-1 bg-white/10 rounded-md border border-white/10 text-slate-200">
              {profile.schoolName}
            </span>
            <span className="px-2.5 py-1 bg-accent-400 text-slate-950 font-bold rounded-md">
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
                  <ArrowUpRight className="h-3 w-3 mr-0.5" />
                  {kpi.change}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-400">{kpi.subtext}</p>
            </div>
          );
        })}
      </div>

      {/* Middle Grid: Stream Distribution & National Exam Readiness */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Stream Breakdown */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {locale === 'am' ? 'የመሰናዶ ቅርንጫፎች ምደባ (11 እና 12ኛ ክፍል)' : 'Preparatory Specialization Streams (Grades 11–12)'}
              </h2>
              <p className="text-xs text-slate-500">Addis Ababa Education Bureau Curriculum Roster</p>
            </div>
            <span className="text-xs font-bold text-primary-700 bg-primary-50 px-2.5 py-1 rounded-md border border-primary-200">
              Grade 11 & 12
            </span>
          </div>

          <div className="mt-6 space-y-5">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1.5">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
                  {t('dashboard.naturalScience')} ({AcademicStream.NATURAL_SCIENCE})
                </span>
                <span className="font-mono text-slate-900">420 Students (58%)</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-emerald-600 h-full rounded-full" style={{ width: '58%' }} />
              </div>
              <p className="text-[11px] text-slate-400 mt-1">Physics, Chemistry, Biology, Technical Drawing</p>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1.5">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                  {t('dashboard.socialScience')} ({AcademicStream.SOCIAL_SCIENCE})
                </span>
                <span className="font-mono text-slate-900">305 Students (42%)</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-blue-600 h-full rounded-full" style={{ width: '42%' }} />
              </div>
              <p className="text-[11px] text-slate-400 mt-1">Economics, Geography, History, General Business</p>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1.5">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                  {t('dashboard.generalStream')} ({AcademicStream.GENERAL})
                </span>
                <span className="font-mono text-slate-900">695 Students (Grades 9 & 10)</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-slate-600 h-full rounded-full" style={{ width: '100%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* National Exam Readiness Card */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-amber-500" />
                <h2 className="text-base font-bold text-slate-900">
                  {locale === 'am' ? 'የ12ኛ ክፍል ብሄራዊ ፈተና ዝግጁነት' : 'Grade 12 ESSLCE Readiness'}
                </h2>
              </div>
              <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                Target: 90%+
              </span>
            </div>

            <div className="mt-4 space-y-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>First Round Mock Examination Pass Rate</span>
                  <span className="font-bold text-emerald-700">87.4%</span>
                </div>
                <div className="w-full bg-slate-200 h-2 rounded-full mt-2 overflow-hidden">
                  <div className="bg-emerald-600 h-full rounded-full" style={{ width: '87.4%' }} />
                </div>
                <p className="text-[11px] text-slate-500 mt-2">
                  342 candidates assessed in Natural & Social streams. 28 students assigned to tutorial sessions.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-3 bg-blue-50/70 border border-blue-200 rounded-lg">
                  <span className="text-[11px] font-semibold text-blue-700 uppercase">STEM Labs Active</span>
                  <p className="text-xl font-bold text-blue-900 mt-0.5">4 Labs</p>
                </div>
                <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-lg">
                  <span className="text-[11px] font-semibold text-emerald-700 uppercase">Tutorial Attendance</span>
                  <p className="text-xl font-bold text-emerald-900 mt-0.5">94.8%</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
            <Link
              href="/grades"
              className="text-xs font-bold text-primary-600 hover:text-primary-800 flex items-center gap-1"
            >
              <span>{locale === 'am' ? 'ሙሉ የውጤት ሪፖርት ተመልከት' : 'View Complete Analytics'}</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <span className="text-[11px] text-slate-400 font-mono">Ministry Standards 2017</span>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Approvals Queue & Calendar Widget */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Urgent Executive Approvals */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-rose-500" />
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  {locale === 'am' ? 'የአመራር ማረጋገጫ የሚጠብቁ ጉዳዮች' : 'Executive Board Approvals'}
                </h2>
                <p className="text-xs text-slate-500">Pending Principal sign-off and authorization</p>
              </div>
            </div>
            <span className="text-xs font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
              3 Pending
            </span>
          </div>

          <div className="mt-4 divide-y divide-slate-100">
            {pendingApprovals.map((item) => (
              <div key={item.id} className="py-3.5 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900">{item.title}</span>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-100 text-rose-800">
                      {item.priority}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Submitter: <span className="font-semibold">{item.submitter}</span> • {item.date}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold font-mono text-slate-700 bg-slate-100 px-2.5 py-1 rounded">
                    {item.amount}
                  </span>
                  <button
                    type="button"
                    className="text-xs font-bold bg-primary-600 hover:bg-primary-700 text-white px-3 py-1.5 rounded-lg shadow-xs"
                  >
                    Approve
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dual Ethiopian Calendar Widget */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-base font-bold text-slate-900">{t('calendar.title')}</h2>
                <p className="text-xs text-slate-500">{t('calendar.switchCalendar')}</p>
              </div>
              <span className="text-xs font-semibold text-accent-700 bg-accent-50 px-2 py-0.5 rounded border border-accent-200">
                13 Months
              </span>
            </div>

            <div className="mt-4 flex justify-center">
              <EthiopianDatePicker
                inline={true}
                onChange={(res) => setSelectedEthDate(res)}
              />
            </div>
          </div>

          {selectedEthDate && (
            <div className="mt-4 p-3 rounded-lg bg-primary-50 border border-primary-200 text-xs">
              <span className="font-bold text-primary-900">Selected: </span>
              <span className="text-primary-800 font-semibold">{selectedEthDate.formattedAm}</span>
              <span className="text-slate-500 font-mono ml-2">({selectedEthDate.formattedEn})</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
