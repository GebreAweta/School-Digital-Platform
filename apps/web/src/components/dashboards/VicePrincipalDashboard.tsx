'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  UserX,
  AlertTriangle,
  Clock,
  GraduationCap,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  FileWarning,
  UserCheck,
  PhoneCall,
  UserPlus,
  Send,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { ROLE_PROFILES } from '@/lib/role-store';

export function VicePrincipalDashboard() {
  const { locale, t } = useI18n();
  const profile = ROLE_PROFILES.VICE_PRINCIPAL;

  const kpis = [
    {
      title: locale === 'am' ? 'ያልተፈቀደ ቀሪዎች ዛሬ' : 'Unexcused Absences Today',
      value: '18',
      change: '1.2%',
      subtext: 'SMS notices sent to parents',
      icon: UserX,
      color: 'bg-rose-50 text-rose-700 border-rose-200',
    },
    {
      title: locale === 'am' ? 'ንቁ የዲሲፕሊን መዝገቦች' : 'Active Disciplinary Cases',
      value: '5',
      change: '2 Pending',
      subtext: 'Hearings with counselors',
      icon: AlertTriangle,
      color: 'bg-amber-50 text-amber-700 border-amber-200',
    },
    {
      title: locale === 'am' ? 'የክፍለ-ጊዜ ሽፋን ምጣኔ' : 'Class Period Coverage',
      value: '41 / 42',
      change: '97.6%',
      subtext: '1 Substitute deployed (Period 4)',
      icon: Clock,
      color: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      title: locale === 'am' ? 'የአካዳሚክ ማስጠንቀቂያ ዝርዝር' : 'Academic Warning List',
      value: '14',
      change: '< 50.0%',
      subtext: 'Mandatory remedial clinics',
      icon: GraduationCap,
      color: 'bg-purple-50 text-purple-700 border-purple-200',
    },
  ];

  const rollCalls = [
    { grade: 'Grade 9', enrolled: 350, present: 340, absent: 10, rate: '97.1%', status: 'COMPLETE' },
    { grade: 'Grade 10', enrolled: 345, present: 331, absent: 14, rate: '95.9%', status: 'COMPLETE' },
    { grade: 'Grade 11 (Nat & Soc)', enrolled: 365, present: 352, absent: 13, rate: '96.4%', status: 'COMPLETE' },
    { grade: 'Grade 12 (Prep)', enrolled: 360, present: 354, absent: 6, rate: '98.3%', status: 'COMPLETE' },
  ];

  const disciplinaryQueue = [
    {
      id: 'disp-01',
      studentName: 'Yonas Getachew (11A)',
      infraction: 'Repeated unauthorized campus exit during Period 3',
      severity: 'MAJOR',
      date: 'Today, 9:45 AM',
      status: 'Parent Summoned',
    },
    {
      id: 'disp-02',
      studentName: 'Blen Tesfaye (10C)',
      infraction: 'Classroom disturbance & refusal to submit Physics assignment',
      severity: 'MODERATE',
      date: 'Yesterday, 2:15 PM',
      status: 'Counseling Assigned',
    },
    {
      id: 'disp-03',
      studentName: 'Kaleb Worku (12B)',
      infraction: 'Vandalism of Chemistry laboratory glassware',
      severity: 'CRITICAL',
      date: 'Tikimt 17',
      status: 'Hearing Tomorrow',
    },
  ];

  const dutyRoster = [
    { shift: 'Morning Gate Inspection (7:30 - 8:15 AM)', teachers: 'Teacher Hailu & Teacher Marta', location: 'Main Campus Gate' },
    { shift: 'Lunch Hall & Cafeteria (12:15 - 1:15 PM)', teachers: 'Teacher Dawit & Teacher Betelhem', location: 'Dining Hall' },
    { shift: 'Afternoon Bus Boarding (3:45 - 4:30 PM)', teachers: 'Teacher Senait & Transport Staff', location: 'Bus Terminal' },
  ];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-primary-950 to-blue-950 rounded-2xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-accent-300 text-xs font-semibold mb-3 border border-white/10">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{locale === 'am' ? 'የምክትል ርዕሰ-መምህር ዳሽቦርድ' : 'Vice Principal Cockpit'} • Discipline & Operations</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {t('dashboard.welcome')}, {locale === 'am' ? profile.nameAm : profile.name}
          </h1>
          <p className="mt-2 text-sm text-slate-200 leading-relaxed">
            {locale === 'am'
              ? 'የዕለቱን የተማሪዎች ዲሲፕሊን፣ የክፍለ-ጊዜዎች ሽፋን፣ የመምህራን ተረኛነት እና ያልተፈቀደ ቀሪዎችን ከዚህ የስራ ገበታ ይከታተሉ።'
              : 'Maintain campus decorum, verify morning roll calls, monitor teacher period coverages, and process student pastoral escalations.'}
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className="px-2.5 py-1 bg-white/10 rounded-md border border-white/10 text-slate-200">
              {profile.schoolName}
            </span>
            <span className="px-2.5 py-1 bg-blue-500 text-white font-bold rounded-md">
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

      {/* Middle Grid: Morning Roll Call by Grade & Disciplinary Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Roll Call Overview */}
        <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {locale === 'am' ? 'የዛሬው የክፍል መገኘት ማጠቃለያ በደረጃ' : 'Today’s Section Attendance Verification'}
              </h2>
              <p className="text-xs text-slate-500">All 32 sections submitted morning registers</p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              <CheckCircle2 className="h-3.5 w-3.5" />
              100% In
            </span>
          </div>

          <div className="mt-5 space-y-4">
            {rollCalls.map((item, i) => (
              <div key={i} className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/60 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-slate-900">{item.grade}</span>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {item.present} Present • <span className="text-rose-600 font-semibold">{item.absent} Absent</span> of {item.enrolled}
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-sm font-extrabold font-mono text-slate-900">{item.rate}</span>
                  <span className="block text-[10px] font-bold text-emerald-600 uppercase">{item.status}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
            <Link href="/attendance" className="text-xs font-bold text-primary-600 hover:underline">
              Inspect Detailed Section Roll-Calls →
            </Link>
            <span className="text-[11px] text-slate-400">Recorded via Homeroom Portal</span>
          </div>
        </div>

        {/* Active Disciplinary Queue */}
        <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {locale === 'am' ? 'የተማሪዎች ዲሲፕሊንና ክትትል ዝርዝር' : 'Disciplinary & Counseling Escalations'}
              </h2>
              <p className="text-xs text-slate-500">Requires deputy approval or parent summon</p>
            </div>
            <span className="text-xs font-bold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-md border border-rose-200">
              3 Under Review
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {disciplinaryQueue.map((item) => (
              <div key={item.id} className="p-3 rounded-lg border border-slate-200 bg-white space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">{item.studentName}</span>
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                      item.severity === 'CRITICAL'
                        ? 'bg-rose-100 text-rose-800'
                        : item.severity === 'MAJOR'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {item.severity}
                  </span>
                </div>
                <p className="text-xs text-slate-600">{item.infraction}</p>
                <div className="flex items-center justify-between text-[11px] pt-1 text-slate-400">
                  <span>{item.date}</span>
                  <span className="font-semibold text-primary-700 bg-primary-50 px-2 py-0.5 rounded">
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Campus Duty Roster & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
          <h2 className="text-base font-bold text-slate-900 pb-3 border-b border-slate-100">
            {locale === 'am' ? 'የዛሬው የጊቢና የአዳራሽ ተረኛ መምህራን' : 'Today’s Campus Patrol & Duty Roster'}
          </h2>
          <div className="mt-4 space-y-3">
            {dutyRoster.map((duty, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div>
                  <span className="text-xs font-bold text-slate-800">{duty.shift}</span>
                  <p className="text-[11px] text-slate-500 mt-0.5">Faculty on duty: {duty.teachers}</p>
                </div>
                <span className="text-xs font-semibold text-slate-700 bg-white px-2.5 py-1 rounded border border-slate-200 font-mono">
                  {duty.location}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
          <h2 className="text-base font-bold text-slate-900 pb-3 border-b border-slate-100">
            {locale === 'am' ? 'ፈጣን የአሰራር እርምጃዎች' : 'Deputy Quick Operations'}
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              className="p-3 rounded-xl border border-rose-200 bg-rose-50/60 hover:bg-rose-100 text-left transition-colors"
            >
              <FileWarning className="h-5 w-5 text-rose-600 mb-1" />
              <span className="block text-xs font-bold text-slate-900">Log Incident</span>
              <span className="text-[10px] text-slate-500">Record infraction</span>
            </button>
            <button
              type="button"
              className="p-3 rounded-xl border border-blue-200 bg-blue-50/60 hover:bg-blue-100 text-left transition-colors"
            >
              <UserPlus className="h-5 w-5 text-blue-600 mb-1" />
              <span className="block text-xs font-bold text-slate-900">Deploy Substitute</span>
              <span className="text-[10px] text-slate-500">Assign coverage</span>
            </button>
            <button
              type="button"
              className="p-3 rounded-xl border border-amber-200 bg-amber-50/60 hover:bg-amber-100 text-left transition-colors"
            >
              <PhoneCall className="h-5 w-5 text-amber-600 mb-1" />
              <span className="block text-xs font-bold text-slate-900">Summon Parent</span>
              <span className="text-[10px] text-slate-500">Send hearing letter</span>
            </button>
            <button
              type="button"
              className="p-3 rounded-xl border border-primary-200 bg-primary-50/60 hover:bg-primary-100 text-left transition-colors"
            >
              <Send className="h-5 w-5 text-primary-600 mb-1" />
              <span className="block text-xs font-bold text-slate-900">Issue Gate Pass</span>
              <span className="text-[10px] text-slate-500">Authorized student leave</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
