'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Calendar,
  Clock,
  BookOpen,
  Award,
  Users,
  CheckCircle2,
  FilePlus,
  Sparkles,
  Upload,
  ArrowRight,
  TrendingDown,
  Save,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { ROLE_PROFILES } from '@/lib/role-store';

export function TeacherDashboard() {
  const { locale, t } = useI18n();
  const profile = ROLE_PROFILES.TEACHER;
  const [savedSuccess, setSavedSuccess] = useState(false);

  const kpis = [
    {
      title: locale === 'am' ? 'የተመደቡ የማስተማሪያ ክፍሎች' : 'Assigned Sections',
      value: '4 Sections',
      change: '168 Students',
      subtext: '11A, 11B, 12A, 12C',
      icon: Users,
      color: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      title: locale === 'am' ? 'የሳምንታዊ ክፍለ-ጊዜ ጫና' : 'Weekly Teaching Load',
      value: '18 Periods',
      change: '4 Today',
      subtext: 'Physics (Grades 11 & 12)',
      icon: Clock,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      title: locale === 'am' ? 'ያልተመዘገቡ የፈተና ውጤቶች' : 'Pending Marks to Enter',
      value: '42 Papers',
      change: 'Due in 2 days',
      subtext: 'Grade 12A Midterm Exam',
      icon: Award,
      color: 'bg-amber-50 text-amber-700 border-amber-200',
    },
    {
      title: locale === 'am' ? 'አማካይ የተማሪዎች ውጤት' : 'Average Class Mastery',
      value: '74.2%',
      change: '+2.4%',
      subtext: 'Highest: 12A (78.5%)',
      icon: BookOpen,
      color: 'bg-purple-50 text-purple-700 border-purple-200',
    },
  ];

  const todaySchedule = [
    { period: 'Period 1', time: '8:30 – 9:15 AM', section: 'Grade 12A', topic: 'Electromagnetism & Faraday’s Law', room: 'Room 204', status: 'COMPLETED' },
    { period: 'Period 3', time: '10:15 – 11:00 AM', section: 'Grade 11B', topic: 'Newtonian Dynamics Lab Experiment', room: 'Science Lab 2', status: 'IN_PROGRESS' },
    { period: 'Period 5', time: '1:30 – 2:15 PM', section: 'Grade 12C', topic: 'Wave Optics & Interference Slits', room: 'Room 208', status: 'UPCOMING' },
    { period: 'Period 7', time: '3:05 – 3:50 PM', section: 'Grade 11A', topic: 'Kinematics & Projectile Motion Review', room: 'Room 102', status: 'UPCOMING' },
  ];

  const [marks, setMarks] = useState([
    { id: 'st-01', name: 'Abel Tadesse', roll: '12A-01', score: '78' },
    { id: 'st-02', name: 'Bethlehem Haile', roll: '12A-02', score: '92' },
    { id: 'st-03', name: 'Dawit Solomon', roll: '12A-03', score: '84' },
    { id: 'st-04', name: 'Eleni Kebede', roll: '12A-04', score: '88' },
  ]);

  const handleScoreChange = (id: string, val: string) => {
    setMarks(marks.map((m) => (m.id === id ? { ...m, score: val } : m)));
  };

  const handleSaveMarks = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-indigo-950 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-accent-300 text-xs font-semibold mb-3 border border-white/10">
            <Award className="h-3.5 w-3.5" />
            <span>{locale === 'am' ? 'የመምህር የስራ ገበታ' : 'Subject Teacher Workspace'} • Natural Science Faculty</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {t('dashboard.welcome')}, {locale === 'am' ? profile.nameAm : profile.name}
          </h1>
          <p className="mt-2 text-sm text-slate-200 leading-relaxed">
            {locale === 'am'
              ? 'የዕለቱን የክፍል መርሃ-ግብር ይመልከቱ፣ የተከታታይ ምዘና ውጤቶችን ይመዝግቡ እና የትምህርት አጋዥ ማስታወሻዎችን ለተማሪዎች ያጋሩ።'
              : 'Review your daily lecture roster, record continuous assessment marks, take section roll call, and upload student handouts.'}
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className="px-2.5 py-1 bg-white/10 rounded-md border border-white/10 text-slate-200">
              {profile.schoolName}
            </span>
            <span className="px-2.5 py-1 bg-indigo-500 text-white font-bold rounded-md">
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

      {/* Middle Grid: Today's Teaching Schedule & Quick Mark Entry */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Schedule */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {locale === 'am' ? 'የዛሬው የክፍለ-ጊዜ መርሃ-ግብር' : 'Today’s Lecture & Lab Schedule'}
              </h2>
              <p className="text-xs text-slate-500">4 Teaching Periods Assigned for Today</p>
            </div>
            <Link
              href="/timetable"
              className="text-xs font-bold text-primary-600 hover:text-primary-800 flex items-center gap-1"
            >
              Full Timetable →
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {todaySchedule.map((item, idx) => (
              <div
                key={idx}
                className={`p-3.5 rounded-xl border transition-all ${
                  item.status === 'IN_PROGRESS'
                    ? 'border-indigo-300 bg-indigo-50/70 shadow-xs'
                    : item.status === 'COMPLETED'
                    ? 'border-slate-200 bg-slate-50/60 opacity-80'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold text-slate-900">{item.period}</span>
                    <span className="text-xs font-semibold text-slate-500">({item.time})</span>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      item.status === 'IN_PROGRESS'
                        ? 'bg-indigo-600 text-white animate-pulse'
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
                    <span className="text-xs font-bold text-primary-700">{item.section}</span>
                    <p className="text-xs text-slate-600 mt-0.5">{item.topic}</p>
                  </div>
                  <span className="text-xs font-semibold font-mono bg-white px-2 py-1 rounded border border-slate-200 text-slate-700">
                    {item.room}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Marks Entry */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  {locale === 'am' ? 'ፈጣን የፈተና ውጤት ምዝገባ' : 'Quick Assessment Scoring'}
                </h2>
                <p className="text-xs text-slate-500">Grade 12A • Physics Midterm (Max: 100)</p>
              </div>
              <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                Draft
              </span>
            </div>

            <div className="mt-4 divide-y divide-slate-100">
              {marks.map((student) => (
                <div key={student.id} className="py-2.5 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-900">{student.name}</span>
                    <span className="block text-[10px] text-slate-400 font-mono">{student.roll}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={student.score}
                      onChange={(e) => handleScoreChange(student.id, e.target.value)}
                      className="w-16 px-2 py-1 text-xs font-bold text-center border border-slate-300 rounded focus:outline-none focus:border-primary-500 font-mono"
                    />
                    <span className="text-xs text-slate-400">/ 100</span>
                  </div>
                </div>
              ))}
            </div>

            {savedSuccess && (
              <div className="mt-3 p-2 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Scores saved successfully to student records!</span>
              </div>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={handleSaveMarks}
              className="text-xs font-bold bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg flex items-center gap-1.5 shadow-xs"
            >
              <Save className="h-3.5 w-3.5" />
              Save Scores
            </button>
            <Link href="/grades" className="text-xs font-bold text-primary-600 hover:underline">
              Open Full Marksheet →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
