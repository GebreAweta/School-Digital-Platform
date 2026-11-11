"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Users,
  ShieldCheck,
  Calendar,
  Clock,
  Award,
  CreditCard,
  Bell,
  MessageSquare,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Download,
  Phone,
  Plus,
  Receipt,
  FileText,
  UserCheck
} from "lucide-react";

interface ChildSummary {
  id: string;
  nameEn: string;
  nameAm: string;
  grade: string;
  section: string;
  stream: string;
  studentId: string;
  faydaId: string;
  homeroomTeacher: string;
  attendancePct: number;
  unexcusedAbsences: number;
  termGpa: number;
  classRank: string;
  pendingAssignments: number;
  tuitionDueEtb: number;
  lastCheckIn: string;
  gateLocation: string;
  avatarUrl: string;
}

const mockChildren: ChildSummary[] = [
  {
    id: "child-1",
    nameEn: "Abebe Bekele",
    nameAm: "አበበ በቀለ",
    grade: "Grade 10",
    section: "10-A",
    stream: "General Secondary",
    studentId: "AMPSS-2026-0412",
    faydaId: "FIN-3312-9904",
    homeroomTeacher: "Tr. Meron Tesfaye",
    attendancePct: 98.2,
    unexcusedAbsences: 0,
    termGpa: 3.88,
    classRank: "1st of 48",
    pendingAssignments: 1,
    tuitionDueEtb: 3450,
    lastCheckIn: "07:54 AM (Lower Gate A)",
    gateLocation: "Lower Gate A • Turnstile #03",
    avatarUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: "child-2",
    nameEn: "Bilen Bekele",
    nameAm: "ቢለን በቀለ",
    grade: "Grade 12",
    section: "12-A",
    stream: "Natural Sciences",
    studentId: "AMPSS-2024-0105",
    faydaId: "FIN-1124-7718",
    homeroomTeacher: "Dr. Solomon Kebede",
    attendancePct: 99.1,
    unexcusedAbsences: 0,
    termGpa: 3.94,
    classRank: "3rd of 42",
    pendingAssignments: 0,
    tuitionDueEtb: 0,
    lastCheckIn: "07:42 AM (Main Campus Gate)",
    gateLocation: "Main Campus Gate • Turnstile #01",
    avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
  },
];

export default function ParentDashboardPage() {
  const [selectedChildId, setSelectedChildId] = useState(mockChildren[0].id);

  const activeChild = mockChildren.find((c) => c.id === selectedChildId) || mockChildren[0];

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#0F172A] p-4 lg:p-8 space-y-6 font-sans">
      {/* Guardian Profile Header */}
      <div className="bg-gradient-to-r from-[#0037B0] via-[#1D4ED8] to-[#0D9488] rounded-3xl p-6 lg:p-8 text-white shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center font-extrabold text-2xl text-white shadow-inner">
            BW
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black tracking-tight">
                Ato Bekele Wolde (አቶ በቀለ ወልዴ)
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Fayda Verified
              </span>
            </div>
            <p className="text-xs text-blue-100 font-medium mt-1">
              Primary Guardian • Registered Phone: <strong className="text-white">+251 91 123 4567</strong> • Kirkos Sub-City
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs text-blue-200 mt-2">
              <span>{mockChildren.length} Linked Children Enrolled</span>
              <span>•</span>
              <span>Academic Year: 2018 E.C. (Semester II)</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/parent/children"
            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs transition-colors backdrop-blur-sm"
          >
            Manage Wards
          </Link>
          <Link
            href="/parent/fees"
            className="px-4 py-2.5 rounded-xl bg-white text-[#1D4ED8] hover:bg-blue-50 font-extrabold text-xs transition-colors shadow-md flex items-center gap-1.5"
          >
            <CreditCard className="w-4 h-4" />
            Fee Settlement
          </Link>
        </div>
      </div>

      {/* Multi-Child Selector Tabs Strip */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-4">
        <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
          Select Enrolled Child / Ward:
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockChildren.map((child) => {
            const isSelected = child.id === selectedChildId;

            return (
              <div
                key={child.id}
                onClick={() => setSelectedChildId(child.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                  isSelected
                    ? "bg-blue-50/70 border-[#1D4ED8] ring-2 ring-[#1D4ED8]/20 shadow-sm"
                    : "bg-slate-50/50 border-slate-200 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <img
                    src={child.avatarUrl}
                    alt={child.nameEn}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-slate-200"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-slate-900 text-sm">
                        {child.nameEn} ({child.nameAm})
                      </h3>
                      {isSelected && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#1D4ED8] text-white">
                          Active View
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {child.grade} • {child.section} ({child.stream})
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      ID: {child.studentId} • Homeroom: {child.homeroomTeacher}
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-extrabold text-slate-900 text-sm">
                    {child.termGpa.toFixed(2)} GPA
                  </div>
                  <div className="text-[11px] font-semibold text-emerald-600">
                    {child.attendancePct}% Attendance
                  </div>
                  <Link
                    href={`/parent/children/${child.id}`}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1D4ED8] hover:underline mt-1"
                  >
                    Full Dossier →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Immediate Status Alerts Banner */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Gate Presence Check */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-emerald-900">
                Today&apos;s Presence Verified: {activeChild.nameEn}
              </div>
              <div className="text-[11px] text-emerald-700 mt-0.5">
                Checked in at {activeChild.lastCheckIn} • 0 unexcused absences
              </div>
            </div>
          </div>
          <Link
            href={`/parent/children/${activeChild.id}/attendance`}
            className="text-xs font-bold text-emerald-800 hover:underline"
          >
            Roster →
          </Link>
        </div>

        {/* Tuition / Fee Alert */}
        {activeChild.tuitionDueEtb > 0 ? (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                <Receipt className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-amber-900">
                  Semester II Tuition Balance: {activeChild.tuitionDueEtb.toLocaleString()} ETB
                </div>
                <div className="text-[11px] text-amber-700 mt-0.5">
                  Due in 12 days (Megabit 30, 2018 E.C.) • Telebirr / CBE Birr
                </div>
              </div>
            </div>
            <Link
              href="/parent/fees"
              className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-sm transition-colors"
            >
              Pay Now
            </Link>
          </div>
        ) : (
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#1D4ED8] flex items-center justify-center font-bold">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-blue-900">
                  Tuition Account Fully Settled: {activeChild.nameEn}
                </div>
                <div className="text-[11px] text-blue-700 mt-0.5">
                  Receipt #TB-9481 Cleared • Zero outstanding balance
                </div>
              </div>
            </div>
            <Link
              href="/parent/fees"
              className="text-xs font-bold text-[#1D4ED8] hover:underline"
            >
              Receipts →
            </Link>
          </div>
        )}
      </div>

      {/* 4 Core Vital Health Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Attendance Health
            </div>
            <div className="text-2xl font-black text-slate-900 mt-1">
              {activeChild.attendancePct}%
            </div>
            <div className="text-[11px] font-semibold text-emerald-600 mt-0.5">
              ● 0 Unexcused • 1 Clinic Note
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Term GPA &amp; Standing
            </div>
            <div className="text-2xl font-black text-[#1D4ED8] mt-1">
              {activeChild.termGpa.toFixed(2)}
            </div>
            <div className="text-[11px] font-semibold text-slate-600 mt-0.5">
              Rank: {activeChild.classRank}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1D4ED8] flex items-center justify-center font-bold">
            <Award className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Due Course Tasks
            </div>
            <div className="text-2xl font-black text-slate-900 mt-1">
              {activeChild.pendingAssignments} Pending
            </div>
            <div className="text-[11px] font-semibold text-rose-600 mt-0.5">
              {activeChild.pendingAssignments > 0 ? "1 Due Tonight" : "All Tasks Submitted"}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
            <FileText className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Tuition Outstanding
            </div>
            <div className="text-2xl font-black text-slate-900 mt-1">
              {activeChild.tuitionDueEtb.toLocaleString()} ETB
            </div>
            <div className="text-[11px] font-medium text-slate-500 mt-0.5">
              {activeChild.tuitionDueEtb === 0 ? "Fully Cleared" : "Semester II Term 2"}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <Receipt className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Two Column Layout: Academic Feed & Quick Communications */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Recent Marks & Weekly Attendance Log (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Continuous Marks & Teacher Remarks */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  Continuous Assessment Feed: {activeChild.nameEn}
                </h2>
                <p className="text-xs text-slate-500">Live entries verified by faculty.</p>
              </div>
              <Link
                href={`/parent/children/${activeChild.id}/report-cards`}
                className="text-xs font-bold text-[#1D4ED8] hover:underline flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5" />
                Report Cards (PDF)
              </Link>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">
                    Mathematics Quiz 2: Quadratic Functions
                  </span>
                  <span className="font-mono font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded text-[11px]">
                    19.0 / 20.0 (A+)
                  </span>
                </div>
                <p className="text-slate-600 italic">
                  Teacher Remark: &quot;Top score in Section 10A. Active participation in advanced
                  problem-solving rounds.&quot; — Tr. Meron Tesfaye
                </p>
                <span className="text-[10px] text-slate-400 block pt-1">
                  Recorded: Megabit 12, 2018 E.C.
                </span>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">
                    Chemistry Mid Lab: Acid-Base Indicators
                  </span>
                  <span className="font-mono font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded text-[11px]">
                    14.5 / 15.0 (A)
                  </span>
                </div>
                <p className="text-slate-600 italic">
                  Teacher Remark: &quot;Rigorous observation notes and accurate volumetric titration
                  calculations.&quot; — W/ro Rahel Solomon
                </p>
                <span className="text-[10px] text-slate-400 block pt-1">
                  Recorded: Megabit 22, 2018 E.C.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Quick Guardian Messaging & Announcements (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Messaging Homeroom Teacher */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-base font-extrabold text-slate-900">
                Direct Teacher Communication
              </h2>
              <Link
                href="/parent/messages"
                className="text-xs font-bold text-[#1D4ED8] hover:underline"
              >
                All Messages →
              </Link>
            </div>

            <div className="p-4 bg-[#FAF8FF] rounded-xl border border-[#EAEDFF] text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">
                  {activeChild.homeroomTeacher}
                </span>
                <span className="text-[10px] text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
                  Homeroom Lead
                </span>
              </div>
              <p className="text-slate-600">
                Direct verified channel authenticated with Fayda. Send inquiries regarding academic
                pacing, excusals, or counseling.
              </p>
              <Link
                href="/parent/messages"
                className="w-full py-2 rounded-lg bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs inline-flex items-center justify-center gap-1.5 shadow-sm transition-colors mt-2"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                Message {activeChild.homeroomTeacher}
              </Link>
            </div>
          </div>

          {/* School Broadcast Events */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-3 text-xs">
            <h2 className="text-base font-extrabold text-slate-900 border-b border-slate-100 pb-2">
              Upcoming School Events
            </h2>
            <div className="space-y-2">
              <div className="p-3 bg-slate-50 rounded-xl">
                <div className="font-bold text-slate-900">Parent-Teacher Conference (PTC)</div>
                <div className="text-[11px] text-slate-500">
                  Megabit 29, 2018 E.C. (April 7, 2026 G.C.) • Main Auditorium
                </div>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <div className="font-bold text-slate-900">Semester II Midterm Exam Window</div>
                <div className="text-[11px] text-slate-500">
                  Megabit 26 – Megabit 28, 2018 E.C.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
