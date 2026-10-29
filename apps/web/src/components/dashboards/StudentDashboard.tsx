'use client';

import React from 'react';
import Link from 'next/link';
import {
  GraduationCap,
  CalendarCheck,
  Award,
  BookOpen,
  Clock,
  FileText,
  Sparkles,
  QrCode,
  CheckCircle2,
  AlertCircle,
  Download,
  Library,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';

export function StudentDashboard() {
  const { locale, t } = useI18n();

  const kpis = [
    {
      title: locale === 'am' ? 'የወሰነ ትምህርት አማካይ ውጤት' : 'Term Academic Average',
      value: '84.6%',
      change: 'Rank 4 / 45',
      subtext: 'Section 11-Natural-A',
      icon: Award,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      title: locale === 'am' ? 'የተማሪ ተገኝነት ምጣኔ' : 'My Attendance Rate',
      value: '98.4%',
      change: '1 Excused',
      subtext: '62 of 63 Sessions Present',
      icon: CalendarCheck,
      color: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      title: locale === 'am' ? 'የተመዘገቡ የትምህርት አይነቶች' : 'Enrolled Subjects',
      value: '7 Subjects',
      change: 'Natural Sci',
      subtext: 'Physics, Chem, Bio, Math...',
      icon: BookOpen,
      color: 'bg-purple-50 text-purple-700 border-purple-200',
    },
    {
      title: locale === 'am' ? 'የሚጠበቁ የቤት ስራዎች' : 'Pending Assignments',
      value: '2 Due',
      change: 'This Week',
      subtext: 'Physics Lab & Math HW #4',
      icon: FileText,
      color: 'bg-amber-50 text-amber-700 border-amber-200',
    },
  ];

  const todayClasses = [
    { period: 'Period 1', time: '8:30 – 9:15 AM', subject: 'Advanced Mathematics', teacher: 'Ato Girma Wolde', room: 'Room 204', status: 'COMPLETED' },
    { period: 'Period 2', time: '9:20 – 10:05 AM', subject: 'Physics (Mechanics)', teacher: 'Teacher Birhanu Kebede', room: 'Science Lab 2', status: 'IN_PROGRESS' },
    { period: 'Period 3', time: '10:20 – 11:05 AM', subject: 'Chemistry (Organic)', teacher: 'W/ro Tigist Mengistu', room: 'Room 204', status: 'UPCOMING' },
    { period: 'Period 4', time: '11:10 – 11:55 AM', subject: 'English Communication', teacher: 'W/ro Marta Solomon', room: 'Room 204', status: 'UPCOMING' },
  ];

  const assessments = [
    { subject: 'Physics', assessment: 'Midterm Examination', score: '88 / 100', grade: 'A', date: 'Tikimt 14' },
    { subject: 'Mathematics', assessment: 'Quiz #2 (Calculus)', score: '19 / 20', grade: 'A+', date: 'Tikimt 17' },
    { subject: 'Chemistry', assessment: 'Lab Practical Report', score: '9 / 10', grade: 'A', date: 'Tikimt 18' },
    { subject: 'Biology', assessment: 'Continuous Test #1', score: '26 / 30', grade: 'B+', date: 'Tikimt 10' },
  ];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-teal-900 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-accent-300 text-xs font-semibold mb-3 border border-white/10">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{locale === 'am' ? 'የተማሪ ፖርታል' : 'Student Learning Portal'} • Grade 11 Natural Science</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {t('dashboard.welcome')}, Abebe Bikila Worku
          </h1>
          <p className="mt-2 text-sm text-slate-200 leading-relaxed">
            {locale === 'am'
              ? 'የዛሬ ክፍለ-ጊዜዎችን፣ የቤት ስራዎችን፣ የተከታታይ ምዘና ውጤቶችን እና የዲጂታል መታወቂያዎን ይመልከቱ።'
              : 'Review your daily class lectures, track continuous assessment marks, view assignments, and access your digital school ID.'}
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className="px-2.5 py-1 bg-white/10 rounded-md border border-white/10 text-slate-200">
              Admission: ADM/2017/001
            </span>
            <span className="px-2.5 py-1 bg-accent-400 text-slate-950 font-bold rounded-md">
              Section 11-A (Natural Science)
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

      {/* Middle Grid: Today's Schedule & Recent Grades */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Schedule */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {locale === 'am' ? 'የዛሬው የክፍል መርሃ-ግብር' : 'Today’s Period Schedule'}
              </h2>
              <p className="text-xs text-slate-500">4 Classes Scheduled for Today</p>
            </div>
            <Link href="/timetable" className="text-xs font-bold text-primary-600 hover:underline">
              Weekly Timetable →
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {todayClasses.map((item, idx) => (
              <div
                key={idx}
                className={`p-3.5 rounded-xl border transition-all ${
                  item.status === 'IN_PROGRESS'
                    ? 'border-emerald-300 bg-emerald-50/60 shadow-xs'
                    : item.status === 'COMPLETED'
                    ? 'border-slate-200 bg-slate-50/60 opacity-80'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold text-slate-900">{item.period}</span>
                    <span className="text-xs text-slate-500">({item.time})</span>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      item.status === 'IN_PROGRESS'
                        ? 'bg-emerald-600 text-white animate-pulse'
                        : item.status === 'COMPLETED'
                        ? 'bg-slate-200 text-slate-700'
                        : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {item.status.replace('_', ' ')}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-900">{item.subject}</span>
                    <p className="text-[11px] text-slate-500 mt-0.5">{item.teacher}</p>
                  </div>
                  <span className="text-xs font-semibold font-mono bg-white px-2 py-1 rounded border border-slate-200 text-slate-700">
                    {item.room}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Assessment Marks */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900">
                {locale === 'am' ? 'የቅርብ ጊዜ የምዘና ውጤቶች' : 'Recent Assessment Marks'}
              </h2>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                Semester 1
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {assessments.map((item, idx) => (
                <div key={idx} className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-900">{item.subject}</span>
                    <p className="text-[11px] text-slate-500">{item.assessment} • {item.date}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-extrabold font-mono text-slate-900">{item.score}</span>
                    <span className="block text-[10px] font-bold text-emerald-600">{item.grade}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
            <Link href="/grades" className="text-xs font-bold text-primary-600 hover:underline">
              View Complete Marksheet →
            </Link>
            <span className="text-[11px] text-slate-400">Continuous Assessment (40%)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
