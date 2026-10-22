'use client';

import React, { useState } from 'react';
import {
  Users,
  UserCheck,
  CreditCard,
  CalendarCheck,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { EthiopianDatePicker } from '@/components/calendar/ethiopian-date-picker';
import { AcademicStream } from '@edunexus/shared';

export default function DashboardOverviewPage() {
  const { locale, t } = useI18n();
  const [selectedEthDate, setSelectedEthDate] = useState<any>(null);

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

  return (
    <div className="space-y-6">
      {/* Top Banner Greeting */}
      <div className="bg-gradient-to-r from-primary-900 via-primary-800 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial from-accent-400/10 to-transparent pointer-events-none" />
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-accent-300 text-xs font-semibold mb-3 border border-white/10">
            <Sparkles className="h-3.5 w-3.5" />
            <span>EduNexus Academic Portal • 2017 E.C.</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {t('dashboard.welcome')}, Ato Yohannes Haile
          </h1>
          <p className="mt-2 text-sm text-slate-200 leading-relaxed">
            {locale === 'am'
              ? 'የትምህርት ቤቱን የተማሪዎች ተገኝነት፣ የትምህርት ክፍለ-ጊዜያት እና የውጤት ሪፖርቶችን ከዚህ ዳሽቦርድ ይቆጣጠሩ።'
              : 'Monitor attendance, timetables, preparatory stream assignments, and fee reconciliation from your unified institutional cockpit.'}
          </p>
        </div>
      </div>

      {/* KPI Cards Grid */}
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

      {/* Main Grid: Stream Distribution & Dual Ethiopian Calendar Picker */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Stream Breakdown (Grades 9-12) */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900">{t('dashboard.streamOverview')}</h2>
              <p className="text-xs text-slate-500">Preparatory specialization streams</p>
            </div>
            <span className="text-xs font-bold text-primary-700 bg-primary-50 px-2.5 py-1 rounded-md border border-primary-200">
              Grade 11 & 12
            </span>
          </div>

          <div className="mt-6 space-y-5">
            {/* Natural Science */}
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

            {/* Social Science */}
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

            {/* General Secondary */}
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

        {/* Dual Ethiopian Calendar Interactive Widget */}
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
