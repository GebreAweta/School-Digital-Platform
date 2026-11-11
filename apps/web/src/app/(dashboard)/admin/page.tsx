'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Users,
  GraduationCap,
  Calendar,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ArrowUpRight,
  TrendingUp,
  FileText,
  CreditCard,
  Building2,
  BookOpen,
  Send,
  Download,
  Plus,
  RefreshCw,
  Bell,
  Search,
  Check,
  ChevronRight,
  Activity,
  Layers,
  School,
  ShieldAlert,
  Flame,
  Radio,
  UserCheck,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';

export default function AdminExecutiveDashboardPage() {
  const { locale, setLocale } = useI18n();
  const isAm = locale === 'am';

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      setToastMessage(isAm ? 'የካምፓስ መረጃዎች ታድሰዋል' : 'Campus telemetry refreshed');
      setTimeout(() => setToastMessage(null), 3000);
    }, 800);
  };

  const handleQuickAction = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <div className="space-y-6 pb-12 font-sans text-[#131B2E]">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl bg-[#001551] text-white shadow-xl text-xs font-semibold flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-4 h-4 text-[#89F5E7]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* =======================================================================
          TOP CONTEXT BANNER & EXECUTIVE GREETING
          ======================================================================= */}
      <div className="rounded-2xl bg-gradient-to-r from-[#0037B0] via-[#1D4ED8] to-[#001551] text-white p-6 sm:p-8 shadow-md relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute -top-12 -right-12 w-80 h-80 rounded-full bg-white/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2.5 py-0.5 rounded-full bg-white/20 font-semibold backdrop-blur-sm">
                የካቲት 2018 E.C. • Feb 2026 G.C.
              </span>
              <span className="text-blue-200">•</span>
              <span className="text-blue-100 font-medium">Senie Matriculation Prep Phase</span>
              <span className="text-blue-200">•</span>
              <span className="font-mono text-blue-200">Campus ID: ET-AA-0941</span>
            </div>

            <h1 className="font-headline font-bold text-2xl sm:text-3xl text-white tracking-tight">
              {isAm ? 'እንኳን ደህና መጡ፣ ወ/ሮ ቤተልሔም' : 'Welcome back, W/ro Bethlehem'}
            </h1>
            <p className="text-xs sm:text-sm text-blue-100/90 font-medium">
              {isAm
                ? '(ርዕሰ-መምህር • ዋና ስራ አስፈፃሚ) — አዲስ ሞዴል አጠቃላይ ሁለተኛ እና መሰናዶ ትምህርት ቤት'
                : '(Principal • Executive Director) — Addis Model Preparatory & Comprehensive Secondary School'}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-blue-100">
              <div className="flex items-center gap-1.5 font-semibold text-white">
                <Users className="w-4 h-4 text-[#89F5E7]" />
                <span className="font-mono">1,842</span> {isAm ? 'ተማሪዎች' : 'Active Students'}
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5 font-semibold text-white">
                <GraduationCap className="w-4 h-4 text-[#89F5E7]" />
                <span className="font-mono">94</span> {isAm ? 'መምህራን' : 'Teaching Faculty'}
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5 font-semibold text-white">
                <Building2 className="w-4 h-4 text-[#89F5E7]" />
                <span>48 {isAm ? 'ክፍሎች (9–12)' : 'Sections (Grades 9–12)'}</span>
              </div>
              <span>•</span>
              <button
                type="button"
                onClick={handleRefresh}
                className="inline-flex items-center gap-1 text-[11px] text-blue-200 hover:text-white cursor-pointer transition-colors"
              >
                <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin' : ''}`} />
                <span>{isRefreshing ? 'Syncing...' : 'Refreshed 2m ago'}</span>
              </button>
            </div>
          </div>

          {/* Quick Action CTAs */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
            <Link
              href="/students"
              className="px-3.5 py-2 rounded-xl bg-white text-[#1D4ED8] hover:bg-[#F2F3FF] font-semibold text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{isAm ? '+ አዲስ ተማሪ መዝግብ' : '+ Enroll Student'}</span>
            </Link>

            <Link
              href="/announcements"
              className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/20 text-white font-semibold text-xs flex items-center gap-1.5 border border-white/20 transition-all cursor-pointer"
            >
              <Radio className="w-4 h-4 text-[#89F5E7]" />
              <span>{isAm ? '+ ማስታወቂያ' : '+ Announcement'}</span>
            </Link>

            <button
              type="button"
              onClick={() => handleQuickAction('Exporting Master Ledger PDF & Excel broadsheet...')}
              className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/20 text-white font-semibold text-xs flex items-center gap-1.5 border border-white/20 transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{isAm ? 'ማስተር ፋይል አውርድ' : 'Export Master'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickAction('Opening Ethio Telecom SMPP bulk broadcast console...')}
              className="px-3.5 py-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-semibold text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{isAm ? 'ኤስኤምኤስ ላክ' : 'Broadcast SMS'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* =======================================================================
          TOP KPI METRIC CARDS ROW (4 CARDS)
          ======================================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Enrollment */}
        <div className="p-5 rounded-2xl bg-white border border-[#DAE2FD] shadow-[0_1px_3px_rgba(15,23,42,0.04)] space-y-3">
          <div className="flex items-center justify-between text-xs text-[#747686]">
            <span className="font-semibold uppercase tracking-wider text-[11px]">
              {isAm ? 'ጠቅላላ የተማሪዎች ቁጥር' : 'Total Enrollment'}
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#E2E7FF] text-[#1D4ED8] flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-headline font-bold text-2xl text-[#131B2E]">1,842</span>
              <span className="text-xs text-[#747686]">/ 1,870 Cap</span>
            </div>
            <div className="w-full bg-[#EAEDFF] h-1.5 rounded-full mt-2 overflow-hidden">
              <div className="bg-[#1D4ED8] h-full rounded-full" style={{ width: '98.4%' }} />
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#434655] pt-1">
            <span className="font-semibold text-emerald-700 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              +38 vs Term 1
            </span>
            <span>98.4% Capacity</span>
          </div>
        </div>

        {/* Card 2: Daily Attendance */}
        <div className="p-5 rounded-2xl bg-white border border-[#DAE2FD] shadow-[0_1px_3px_rgba(15,23,42,0.04)] space-y-3">
          <div className="flex items-center justify-between text-xs text-[#747686]">
            <span className="font-semibold uppercase tracking-wider text-[11px]">
              {isAm ? 'የዕለት ተገኝነት ምጣኔ' : 'Daily Attendance'}
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#CCFBF1] text-[#0D9488] flex items-center justify-center">
              <UserCheck className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-headline font-bold text-2xl text-[#131B2E]">96.2%</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#DCFCE7] text-[#15803D]">
                Normal
              </span>
            </div>
            <div className="flex items-center gap-1 mt-2 text-[10px] font-mono font-medium text-[#747686]">
              <span className="px-1.5 py-0.5 rounded bg-[#F2F3FF]">M: 95.8%</span>
              <span className="px-1.5 py-0.5 rounded bg-[#F2F3FF]">T: 96.1%</span>
              <span className="px-1.5 py-0.5 rounded bg-[#F2F3FF]">W: 96.4%</span>
              <span className="px-1.5 py-0.5 rounded bg-[#F2F3FF]">T: 95.9%</span>
              <span className="px-1.5 py-0.5 rounded bg-[#CCFBF1] text-[#0F766E] font-bold">F: 96.2%</span>
            </div>
          </div>
          <div className="text-[11px] text-[#434655] pt-1">
            <span className="font-medium text-[#131B2E]">1,772 Present</span> • 48 Absent • 22 Excused
          </div>
        </div>

        {/* Card 3: Faculty Coverage */}
        <div className="p-5 rounded-2xl bg-white border border-[#DAE2FD] shadow-[0_1px_3px_rgba(15,23,42,0.04)] space-y-3">
          <div className="flex items-center justify-between text-xs text-[#747686]">
            <span className="font-semibold uppercase tracking-wider text-[11px]">
              {isAm ? 'የመምህራን ሽፋን' : 'Faculty Coverage'}
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#FEF3C7] text-[#D97706] flex items-center justify-center">
              <GraduationCap className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-headline font-bold text-2xl text-[#131B2E]">91 / 94</span>
              <span className="text-xs text-emerald-700 font-semibold">96.8% active</span>
            </div>
            <p className="text-xs text-[#747686] mt-2">Active Classroom Duty</p>
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#434655] pt-1">
            <span className="text-[#D97706] font-medium">3 on Approved Leave</span>
            <Link href="/timetable" className="text-[#1D4ED8] font-semibold hover:underline">
              Sub Rosters →
            </Link>
          </div>
        </div>

        {/* Card 4: Term 2 Tuition Pace */}
        <div className="p-5 rounded-2xl bg-white border border-[#DAE2FD] shadow-[0_1px_3px_rgba(15,23,42,0.04)] space-y-3">
          <div className="flex items-center justify-between text-xs text-[#747686]">
            <span className="font-semibold uppercase tracking-wider text-[11px]">
              {isAm ? 'የትምህርት ክፍያ አሰባሰብ' : 'Term 2 Tuition Pace'}
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#E2E7FF] text-[#1D4ED8] flex items-center justify-center">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-headline font-bold text-2xl text-[#131B2E]">88.5%</span>
              <span className="font-mono text-xs text-[#1D4ED8] font-semibold">ETB 4.12M</span>
            </div>
            <div className="w-full bg-[#EAEDFF] h-1.5 rounded-full mt-2 overflow-hidden">
              <div className="bg-[#0D9488] h-full rounded-full" style={{ width: '88.5%' }} />
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#434655] pt-1">
            <span>Outstanding: ETB 534K</span>
            <Link href="/fees" className="text-[#1D4ED8] font-semibold hover:underline">
              Ledger →
            </Link>
          </div>
        </div>
      </div>

      {/* =======================================================================
          MIDDLE SECTION: ATTENDANCE RHYTHM + ACADEMIC PERFORMANCE (2 COLS)
          ======================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Attendance Rhythm (7 Cols) */}
        <div className="lg:col-span-7 rounded-2xl bg-white border border-[#DAE2FD] p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-headline font-bold text-lg text-[#131B2E]">
                {isAm ? 'ሳምንታዊ የተገኝነት ምልከታ' : 'Weekly Attendance Rhythm'}
              </h3>
              <p className="text-xs text-[#747686] mt-0.5">
                Term 2 • Week 8 • Biometric gate sync across Lower & Upper Campus blocks
              </p>
            </div>
            <Link
              href="/attendance"
              className="text-xs text-[#1D4ED8] font-semibold hover:underline flex items-center gap-1"
            >
              <span>{isAm ? 'ሙሉ ዝርዝር' : 'Full Attendance Sheet'}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Bar Chart Simulation */}
          <div className="space-y-3 pt-2">
            {[
              { day: 'Mon 16', sec: 96.5, prep: 95.1, total: 95.8 },
              { day: 'Tue 17', sec: 96.8, prep: 95.4, total: 96.1 },
              { day: 'Wed 18', sec: 97.2, prep: 95.6, total: 96.4 },
              { day: 'Thu 19', sec: 96.7, prep: 95.1, total: 95.9 },
              { day: 'Fri 20 (Today)', sec: 97.1, prep: 95.3, total: 96.2, isToday: true },
            ].map((d, i) => (
              <div key={i} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className={`font-semibold ${d.isToday ? 'text-[#1D4ED8]' : 'text-[#131B2E]'}`}>
                    {d.day}
                  </span>
                  <div className="flex items-center gap-3 text-[11px] text-[#747686]">
                    <span>Gr. 9–10: <b className="text-[#131B2E]">{d.sec}%</b></span>
                    <span>Gr. 11–12: <b className="text-[#131B2E]">{d.prep}%</b></span>
                    <span className="font-bold text-[#1D4ED8] font-mono">{d.total}%</span>
                  </div>
                </div>
                <div className="w-full h-3 bg-[#F2F3FF] rounded-full overflow-hidden flex">
                  <div className="bg-[#1D4ED8] h-full" style={{ width: `${d.sec / 2}%` }} />
                  <div className="bg-[#0D9488] h-full" style={{ width: `${d.prep / 2}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[#EAEDFF] text-xs text-[#747686]">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-[#1D4ED8]" />
                <span>Secondary (Gr. 9–10): 97.1%</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-[#0D9488]" />
                <span>Preparatory (Gr. 11–12): 95.3%</span>
              </div>
            </div>
            <span className="font-medium">Normal Fluctuations</span>
          </div>
        </div>

        {/* Academic Performance & Distinction (5 Cols) */}
        <div className="lg:col-span-5 rounded-2xl bg-white border border-[#DAE2FD] p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-headline font-bold text-lg text-[#131B2E]">
                {isAm ? 'የትምህርት ውጤት ደረጃዎች' : 'Academic Performance'}
              </h3>
              <p className="text-xs text-[#747686] mt-0.5">Overall Distinction: 72% (A/B) • Ethiopian Framework</p>
            </div>
            <Link href="/grades" className="text-xs text-[#1D4ED8] font-semibold hover:underline">
              Grades →
            </Link>
          </div>

          {/* Cohort Grade Distribution */}
          <div className="space-y-3 pt-1">
            {[
              { grade: 'Grade 9 (Sections A–F)', count: 490, a: 38, b: 35, pass: 27 },
              { grade: 'Grade 10 (Sections A–F)', count: 476, a: 41, b: 33, pass: 26 },
              { grade: 'Grade 11 Natural Science', count: 265, a: 45, b: 31, pass: 24 },
              { grade: 'Grade 11 Social Science', count: 188, a: 34, b: 36, pass: 30 },
              { grade: 'Grade 12 EUEE Candidates', count: 423, a: 49, b: 30, pass: 21 },
            ].map((cohort, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-[#F8FAFC] border border-[#EAEDFF] space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#131B2E]">{cohort.grade}</span>
                  <span className="text-[11px] font-mono text-[#747686]">{cohort.count} Students</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden flex">
                  <div className="bg-[#1D4ED8] h-full" style={{ width: `${cohort.a}%` }} title={`A: ${cohort.a}%`} />
                  <div className="bg-[#0D9488] h-full" style={{ width: `${cohort.b}%` }} title={`B: ${cohort.b}%`} />
                  <div className="bg-[#D97706] h-full" style={{ width: `${cohort.pass}%` }} title={`Pass: ${cohort.pass}%`} />
                </div>
                <div className="flex items-center justify-between text-[10px] text-[#747686]">
                  <span>{cohort.a}% Distinction (A)</span>
                  <span>{cohort.b}% Commended (B)</span>
                  <span>{cohort.pass}% Pass</span>
                </div>
              </div>
            ))}
          </div>

          <p className="text-[11px] text-[#747686] pt-1 italic">
            * Minimum Promotion Threshold: 50% cumulative with passing English & Mathematics.
          </p>
        </div>
      </div>

      {/* =======================================================================
          URGENT INTERVENTIONS & ACCREDITATION BANNER
          ======================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Urgent Interventions (8 Cols) */}
        <div className="lg:col-span-8 rounded-2xl bg-white border border-[#DAE2FD] p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-red-100 text-[#DC2626] flex items-center justify-center">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <h3 className="font-headline font-bold text-lg text-[#131B2E]">
                {isAm ? 'አፋጣኝ እርምጃ የሚሹ ጉዳዮች' : 'Urgent Interventions'}
              </h3>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-100 text-[#DC2626]">
              3 Pending
            </span>
          </div>

          <div className="space-y-3">
            {/* Item 1 */}
            <div className="p-4 rounded-xl bg-[#FFF8F8] border border-red-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xs text-[#DC2626]">Unsubmitted Midterm Marks</span>
                  <span className="px-1.5 py-0.2 rounded text-[10px] bg-red-200 text-red-900 font-bold uppercase">
                    High
                  </span>
                </div>
                <p className="text-xs text-[#434655]">
                  Grade 12 Physics (Section C & D). Course Instructor: Ato Dawit Mengistu.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleQuickAction('SMS & Email Reminder sent to Ato Dawit')}
                  className="px-3 py-1.5 rounded-lg bg-white border border-red-300 text-red-700 hover:bg-red-50 text-xs font-semibold cursor-pointer"
                >
                  Send Reminder
                </button>
                <Link
                  href="/grades"
                  className="px-3 py-1.5 rounded-lg bg-[#DC2626] hover:bg-red-700 text-white text-xs font-semibold cursor-pointer"
                >
                  Inspect Section
                </Link>
              </div>
            </div>

            {/* Item 2 */}
            <div className="p-4 rounded-xl bg-[#FFFBEB] border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xs text-[#D97706]">Attendance &lt; 80% Warning</span>
                  <span className="px-1.5 py-0.2 rounded text-[10px] bg-amber-200 text-amber-900 font-bold uppercase">
                    14 Students
                  </span>
                </div>
                <p className="text-xs text-[#434655]">
                  14 matriculation candidates are at risk of disqualification for national exam hall tickets.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleQuickAction('Dispatched automated truancy warning letters to 14 parents')}
                  className="px-3 py-1.5 rounded-lg bg-[#D97706] hover:bg-amber-700 text-white text-xs font-semibold cursor-pointer"
                >
                  Parent Notice Batch
                </button>
                <Link
                  href="/attendance"
                  className="px-3 py-1.5 rounded-lg bg-white border border-amber-300 text-amber-900 text-xs font-semibold cursor-pointer"
                >
                  View Roster
                </Link>
              </div>
            </div>

            {/* Item 3 */}
            <div className="p-4 rounded-xl bg-[#F0FDFA] border border-[#99F6E4] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xs text-[#0D9488]">Grade 11 Mock Exam Schedule</span>
                  <span className="px-1.5 py-0.2 rounded text-[10px] bg-[#CCFBF1] text-[#0F766E] font-bold uppercase">
                    Awaiting Admin Sign-off
                  </span>
                </div>
                <p className="text-xs text-[#434655]">
                  Prepared by Academic Committee. Room allocations and invigilation matrix ready.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Link
                  href="/timetable"
                  className="px-3 py-1.5 rounded-lg bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold cursor-pointer"
                >
                  Review & Approve
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 2026 Ministry Accreditation Visit Banner (4 Cols) */}
        <div className="lg:col-span-4 rounded-2xl bg-gradient-to-br from-[#1E293B] to-[#0F172A] text-white p-6 shadow-md flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-[#89F5E7] text-[11px] font-semibold">
              <School className="w-3.5 h-3.5" />
              <span>Addis Ababa Bureau Audit</span>
            </div>
            <h4 className="font-headline font-bold text-xl text-white">
              2026 Ministry Accreditation Visit
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Scheduled for Megabit 04. Laboratory readiness checklist is 94% satisfied across Physics, Chemistry, and Biology hubs.
            </p>
          </div>

          <div className="space-y-2 pt-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Readiness Target</span>
              <span className="text-[#89F5E7] font-bold">12 Days Remaining</span>
            </div>
            <button
              type="button"
              onClick={() => handleQuickAction('Opening Ministry of Education Audit Preparation Dossier')}
              className="w-full py-2.5 rounded-xl bg-white text-[#0F172A] hover:bg-slate-100 text-xs font-bold transition-all cursor-pointer shadow-sm"
            >
              Readiness Brief →
            </button>
          </div>
        </div>
      </div>

      {/* =======================================================================
          BOTTOM ROW: LIVE CAMPUS AUDIT LOG + KEY CALENDAR MILESTONES
          ======================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Live Campus Audit Log (7 Cols) */}
        <div className="lg:col-span-7 rounded-2xl bg-white border border-[#DAE2FD] p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#1D4ED8]" />
              <h3 className="font-headline font-bold text-lg text-[#131B2E]">
                {isAm ? 'የቀጥታ ካምፓስ የኦዲት መዝገብ' : 'Live Campus Audit Log'}
              </h3>
            </div>
            <span className="text-xs text-[#747686]">Real-time Event Stream</span>
          </div>

          <div className="space-y-3">
            {[
              {
                actor: 'Ato Solomon Kebede',
                time: '12 min ago',
                action: 'Published Term 2 Biology Midterm Marks',
                detail: 'Grade 11 Natural (Section A, 44 students). Class Avg: 81.4%',
                icon: CheckCircle2,
                color: 'text-emerald-600 bg-emerald-50',
              },
              {
                actor: 'Registrar Office (W/rt Senait)',
                time: '48 min ago',
                action: 'Admitted lateral transfer student Tsion Hailu',
                detail: 'Assigned to Grade 10B. Transfer clearance records verified.',
                icon: UserCheck,
                color: 'text-[#1D4ED8] bg-[#E2E7FF]',
              },
              {
                actor: 'Automated Gateway • Ethio Telecom',
                time: '08:45 AM',
                action: 'Morning Absence SMS broadcast dispatched',
                detail: 'Delivered to 48 guardian phones. Gateway SLA: 100%.',
                icon: Radio,
                color: 'text-[#0D9488] bg-[#CCFBF1]',
              },
              {
                actor: 'W/ro Rahel Tilahun',
                time: 'Yesterday 04:15 PM',
                action: 'Submitted Lab Requisition for Chemistry reagents',
                detail: 'Reagents allocated for Grade 12 National Practicals.',
                icon: Layers,
                color: 'text-[#D97706] bg-[#FEF3C7]',
              },
            ].map((log, i) => {
              const Icon = log.icon;
              return (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-[#F8FAFC] border border-[#EAEDFF]">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${log.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#131B2E]">{log.actor}</span>
                      <span className="text-[11px] text-[#747686]">{log.time}</span>
                    </div>
                    <p className="font-medium text-[#1D4ED8] mt-0.5">{log.action}</p>
                    <p className="text-[#434655] text-[11px] mt-0.5">{log.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Key Milestones (Ethiopian Calendar) (5 Cols) */}
        <div className="lg:col-span-5 rounded-2xl bg-white border border-[#DAE2FD] p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#D97706]" />
              <h3 className="font-headline font-bold text-lg text-[#131B2E]">
                {isAm ? 'ቁልፍ የትምህርት ካላንደር ቀናት' : 'Key Milestones'}
              </h3>
            </div>
            <span className="text-xs text-[#D97706] font-semibold">Term 2</span>
          </div>

          <div className="space-y-3">
            {[
              {
                day: '15',
                month: 'መጋቢት',
                title: 'National Exam (EGSECE) Final Rosters',
                desc: 'Submission to Ministry of Education portal.',
                badge: 'Critical Deadline • 423 candidates',
              },
              {
                day: '28',
                month: 'መጋቢት',
                title: 'Parent-Teacher Consultative Assembly',
                desc: 'Auditorium Hall • Discussion on Student Progress.',
                badge: '1,200 RSVPs expected',
              },
              {
                day: '09',
                month: 'ሚያዝያ',
                title: 'Addis Ababa Inter-School Science Fair',
                desc: '12 Student Robotics & Agritech projects entered.',
                badge: 'School Host Campus',
              },
            ].map((m, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-[#F8FAFC] border border-[#EAEDFF]">
                <div className="w-12 h-12 rounded-xl bg-[#E2E7FF] text-[#1D4ED8] flex flex-col items-center justify-center shrink-0 border border-[#DAE2FD]">
                  <span className="font-headline font-bold text-sm leading-none">{m.day}</span>
                  <span className="text-[10px] font-semibold mt-0.5">{m.month}</span>
                </div>
                <div className="flex-1 text-xs">
                  <h4 className="font-semibold text-[#131B2E]">{m.title}</h4>
                  <p className="text-[#434655] text-[11px] mt-0.5">{m.desc}</p>
                  <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-[#F2F3FF] text-[#1D4ED8]">
                    {m.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[#EAEDFF] text-[11px] text-[#747686]">
            <span>Server: et-addis-central-1</span>
            <span className="flex items-center gap-1 text-emerald-700 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              Cloud State: Synchronized
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
