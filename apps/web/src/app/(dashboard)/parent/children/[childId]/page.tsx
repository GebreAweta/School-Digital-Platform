"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  User,
  ShieldCheck,
  Calendar,
  Clock,
  Award,
  CreditCard,
  FileText,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  Download,
  MessageSquare,
  ArrowRight,
  TrendingUp,
  BookOpen,
  MapPin
} from "lucide-react";

export default function ParentChildOverviewPage() {
  const params = useParams();
  const childId = (params?.childId as string) || "child-1";

  // Mock child data based on childId
  const isSecondChild = childId === "child-2";
  const child = isSecondChild
    ? {
        nameEn: "Bilen Bekele",
        nameAm: "ቢለን በቀለ",
        grade: "Grade 12",
        section: "12-A",
        stream: "Natural Sciences",
        studentId: "AMPSS-2024-0105",
        faydaId: "FIN-1124-7718",
        homeroomTeacher: "Dr. Solomon Kebede",
        attendancePct: 99.1,
        termGpa: 3.94,
        rank: "3rd of 42",
        tuitionBalance: 0,
        avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
      }
    : {
        nameEn: "Abebe Bekele",
        nameAm: "አበበ በቀለ",
        grade: "Grade 10",
        section: "10-A",
        stream: "General Secondary",
        studentId: "AMPSS-2026-0412",
        faydaId: "FIN-3312-9904",
        homeroomTeacher: "Tr. Meron Tesfaye",
        attendancePct: 98.2,
        termGpa: 3.88,
        rank: "1st of 48",
        tuitionBalance: 3450,
        avatarUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=150&auto=format&fit=crop&q=80",
      };

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#0F172A] p-4 lg:p-8 space-y-6 font-sans">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EAEDFF] pb-4">
        <div>
          <nav className="text-xs text-slate-500 flex items-center gap-1.5 mb-1">
            <Link href="/parent" className="hover:text-[#1D4ED8]">
              Guardian Portal
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <Link href="/parent/children" className="hover:text-[#1D4ED8]">
              Children Directory
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="font-semibold text-slate-800">
              Screen 66: Child Comprehensive Dossier
            </span>
          </nav>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              {child.nameEn} ({child.nameAm})
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-[#1D4ED8] border border-blue-200">
              {child.grade} • {child.section}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            ID: {child.studentId} • Fayda: {child.faydaId} • Homeroom: {child.homeroomTeacher}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href={`/parent/children/${childId}/report-cards`}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs shadow-sm transition-colors flex items-center gap-1.5"
          >
            <Download className="w-4 h-4 text-slate-500" />
            Report Card (PDF)
          </Link>
          <Link
            href="/parent/messages"
            className="px-4 py-2 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs shadow-sm transition-colors flex items-center gap-1.5"
          >
            <MessageSquare className="w-4 h-4" />
            Message Teacher
          </Link>
        </div>
      </div>

      {/* Overview Cards Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Term GPA
            </div>
            <div className="text-2xl font-black text-[#1D4ED8] mt-1">
              {child.termGpa.toFixed(2)}
            </div>
            <div className="text-[11px] font-semibold text-emerald-600 mt-0.5">
              Rank: {child.rank}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1D4ED8] flex items-center justify-center font-bold">
            <Award className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Attendance Tier
            </div>
            <div className="text-2xl font-black text-emerald-600 mt-1">
              {child.attendancePct}%
            </div>
            <div className="text-[11px] font-medium text-slate-500 mt-0.5">
              0 Unexcused Absences
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Tuition Balance
            </div>
            <div className="text-2xl font-black text-slate-900 mt-1">
              {child.tuitionBalance.toLocaleString()} ETB
            </div>
            <div className="text-[11px] font-medium text-slate-500 mt-0.5">
              {child.tuitionBalance === 0 ? "Settled" : "Due Megabit 30"}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <CreditCard className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Gate Check-in
            </div>
            <div className="text-lg font-black text-slate-900 mt-1">07:54 AM</div>
            <div className="text-[11px] font-semibold text-emerald-600 mt-0.5">
              ● Lower Campus Gate A
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
            <Clock className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs font-bold">
        <Link
          href={`/parent/children/${childId}/attendance`}
          className="p-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl shadow-sm text-slate-800 transition-colors"
        >
          📅 Detailed Attendance Log
        </Link>
        <Link
          href={`/parent/children/${childId}/grades`}
          className="p-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl shadow-sm text-slate-800 transition-colors"
        >
          📊 Academic Marks Breakdown
        </Link>
        <Link
          href={`/parent/children/${childId}/assignments`}
          className="p-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl shadow-sm text-slate-800 transition-colors"
        >
          📝 Assignments &amp; Homework
        </Link>
        <Link
          href={`/parent/children/${childId}/report-cards`}
          className="p-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl shadow-sm text-slate-800 transition-colors"
        >
          📜 Term Report Cards &amp; Transcripts
        </Link>
      </div>
    </div>
  );
}
