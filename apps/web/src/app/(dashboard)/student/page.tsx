"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  BookOpen,
  Award,
  CheckCircle2,
  AlertCircle,
  FileText,
  ChevronRight,
  UploadCloud,
  FileCheck2,
  Sparkles,
  TrendingUp,
  MapPin,
  ExternalLink,
  Layers,
  ArrowUpRight,
  ShieldCheck,
  Video,
  Download
} from "lucide-react";

export default function StudentDashboardPage() {
  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#0F172A] p-4 lg:p-8 space-y-6 font-sans">
      {/* Student Profile Hero Banner */}
      <div className="bg-gradient-to-r from-[#0037B0] via-[#1D4ED8] to-[#2563EB] rounded-3xl p-6 lg:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-white/5 pointer-events-none transform skew-x-12" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-1 flex items-center justify-center font-extrabold text-2xl text-white shadow-inner">
              DK
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black tracking-tight">Salam, Dawit! ሰላም ዳዊት</h1>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-200 border border-emerald-400/30">
                  Active Scholar
                </span>
              </div>
              <p className="text-xs text-blue-100 font-medium mt-1">
                Grade 11-B Natural Sciences Stream • ID: <strong className="text-white">AMPSS-2018-0442</strong>
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-blue-200 mt-2">
                <span>Academic Year: 2018 E.C. (2025/26 G.C.)</span>
                <span>•</span>
                <span>Semester II (Megabit Active)</span>
                <span>•</span>
                <span>Homeroom: Dr. Ermias Kebede</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/student/profile"
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs transition-colors backdrop-blur-sm"
            >
              Academic Dossier
            </Link>
            <Link
              href="/student/assignments"
              className="px-4 py-2.5 rounded-xl bg-white text-[#1D4ED8] hover:bg-blue-50 font-extrabold text-xs transition-colors shadow-md flex items-center gap-1.5"
            >
              Assignments Locker
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Performance Cards Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Next Exam */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">
              <span>Next Examination</span>
              <Calendar className="w-4 h-4 text-[#1D4ED8]" />
            </div>
            <div className="text-lg font-extrabold text-slate-900 leading-tight">
              Midterm Physics
            </div>
            <div className="text-xs text-[#1D4ED8] font-bold mt-1">
              In 4 days (Megabit 26)
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
            <span className="text-slate-500">Hall 3 • P2 (09:20)</span>
            <Link href="/student/timetable" className="font-bold text-[#1D4ED8] hover:underline">
              Syllabus →
            </Link>
          </div>
        </div>

        {/* Term Attendance */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">
              <span>Term Attendance</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-black text-slate-900">96.8%</div>
            <div className="text-xs text-emerald-600 font-bold mt-1">
              ● Merit Tier Standard
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span>38 Present</span>
            <span>•</span>
            <span>1 Excused</span>
            <span>•</span>
            <span>0 Truant</span>
          </div>
        </div>

        {/* Cumulative GPA */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">
              <span>Cumulative GPA</span>
              <Award className="w-4 h-4 text-amber-500" />
            </div>
            <div className="text-2xl font-black text-slate-900">3.92 / 4.00</div>
            <div className="text-xs text-emerald-600 font-bold mt-1 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              +0.12 vs Semester I
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
            <span className="text-slate-500">Cohort Rank: 2nd of 40</span>
            <Link href="/student/grades" className="font-bold text-[#1D4ED8] hover:underline">
              Marks →
            </Link>
          </div>
        </div>

        {/* Due Assignments */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">
              <span>Due Tasks</span>
              <Clock className="w-4 h-4 text-rose-500" />
            </div>
            <div className="text-2xl font-black text-slate-900">2 Pending</div>
            <div className="text-xs text-rose-600 font-bold mt-1">
              1 Due Tonight (23:59 EAT)
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
            <span className="text-slate-500">PHYS-112 &amp; CHEM-112</span>
            <Link href="/student/assignments" className="font-bold text-[#1D4ED8] hover:underline">
              Submit →
            </Link>
          </div>
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Today's Schedule & Interactive Stream (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Today's Schedule Timeline Card */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">Today&apos;s Class Schedule</h2>
                <p className="text-xs text-slate-500">
                  Wednesday, Megabit 25, 2018 E.C. (April 1, 2026 G.C.)
                </p>
              </div>
              <Link
                href="/student/timetable"
                className="text-xs font-bold text-[#1D4ED8] hover:underline flex items-center gap-1"
              >
                Full Week
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-3">
              {[
                {
                  period: "P1",
                  time: "08:30 - 09:15",
                  subject: "Advanced Mathematics (MATH-111)",
                  teacher: "Ato Biruk Tadesse",
                  room: "Room 204",
                  status: "COMPLETED",
                  topic: "Vector Decomposition & Triple Products",
                },
                {
                  period: "P2-P3",
                  time: "09:20 - 10:55",
                  subject: "Physics Laboratory (PHYS-112)",
                  teacher: "Dr. Ermias Kebede",
                  room: "Physics Lab 2",
                  status: "LIVE_NOW",
                  topic: "Rotational Dynamics & Flywheel Moment of Inertia",
                  hasSmartboard: true,
                },
                {
                  period: "P4",
                  time: "11:15 - 12:00",
                  subject: "Preparatory Chemistry (CHEM-112)",
                  teacher: "W/ro Rahel Solomon",
                  room: "Room 102",
                  status: "UPCOMING",
                  topic: "Chemical Equilibrium & Le Chatelier's Principle",
                },
              ].map((slot, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border transition-all ${
                    slot.status === "LIVE_NOW"
                      ? "bg-blue-50/70 border-[#1D4ED8] shadow-sm"
                      : "bg-[#FAF8FF] border-slate-100"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-xs text-[#1D4ED8]">
                          {slot.period} ({slot.time})
                        </span>
                        {slot.status === "LIVE_NOW" && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-600 text-white animate-pulse">
                            ● Live Session
                          </span>
                        )}
                        {slot.status === "COMPLETED" && (
                          <span className="text-[10px] font-semibold text-emerald-600 flex items-center gap-0.5">
                            <CheckCircle2 className="w-3 h-3" />
                            Finished
                          </span>
                        )}
                      </div>
                      <h3 className="font-bold text-slate-900 text-sm mt-1">{slot.subject}</h3>
                      <p className="text-xs text-slate-600 mt-0.5 font-medium">
                        Instructor: {slot.teacher} • 📍 {slot.room}
                      </p>
                      <p className="text-xs text-slate-500 mt-1 italic">
                        Topic: {slot.topic}
                      </p>
                    </div>

                    {slot.hasSmartboard && (
                      <div className="flex flex-col items-end gap-1.5">
                        <Link
                          href="/student/learning-materials"
                          className="px-2.5 py-1 rounded-lg bg-white border border-blue-200 text-[#1D4ED8] hover:bg-blue-50 text-[11px] font-bold inline-flex items-center gap-1"
                        >
                          <FileText className="w-3 h-3" />
                          Lab Protocol PDF
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* MoE National Curriculum Milestone Progress */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6">
            <h2 className="text-base font-extrabold text-slate-900 mb-1">
              MoE STEM Curriculum Pacing (Grade 11 Natural)
            </h2>
            <p className="text-xs text-slate-500 mb-4">
              Pacing against FDRE Ministry of Education Semester II standard syllabus.
            </p>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span>Advanced Physics (PHYS-112)</span>
                  <span className="text-[#1D4ED8]">84% Completed (+4% ahead)</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                  <div className="bg-[#1D4ED8] h-2.5 rounded-full" style={{ width: "84%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span>Preparatory Chemistry (CHEM-112)</span>
                  <span className="text-emerald-600">79% Completed</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                  <div className="bg-emerald-600 h-2.5 rounded-full" style={{ width: "79%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span>Advanced Mathematics (MATH-111)</span>
                  <span className="text-indigo-600">82% Completed</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                  <div className="bg-indigo-600 h-2.5 rounded-full" style={{ width: "82%" }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Assignments Action Center & Recent Grades (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Action Required: Assignments Card */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h2 className="text-base font-extrabold text-slate-900">
                Assignments &amp; Projects
              </h2>
              <Link
                href="/student/assignments"
                className="text-xs font-bold text-[#1D4ED8] hover:underline"
              >
                View Locker →
              </Link>
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/40">
                <div className="flex items-start justify-between">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-800">
                    Urgent • Due Tonight (23:59 EAT)
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-500">PHYS-112</span>
                </div>
                <h3 className="font-bold text-slate-900 text-sm mt-1.5">
                  Task 04: Rotational Mechanics &amp; Inertia
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Analytical derivation of continuous disc moment of inertia and angular torque.
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[11px] text-slate-500 font-medium">Max 25 Pts</span>
                  <Link
                    href="/student/assignments/ASG-PHY-112/submit"
                    className="px-3 py-1.5 rounded-lg bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs inline-flex items-center gap-1 shadow-sm transition-colors"
                  >
                    <UploadCloud className="w-3.5 h-3.5" />
                    Submit Work
                  </Link>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
                <div className="flex items-start justify-between">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-[#1D4ED8]">
                    Due Megabit 28 (April 6)
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-500">CHEM-112</span>
                </div>
                <h3 className="font-bold text-slate-900 text-sm mt-1.5">
                  Acid-Base Titration Laboratory Analysis
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Equivalence point titration curves &amp; Henderson-Hasselbalch derivations.
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[11px] text-slate-500 font-medium">Max 20 Pts</span>
                  <Link
                    href="/student/assignments"
                    className="text-xs font-bold text-[#1D4ED8] hover:underline"
                  >
                    View Brief →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Evaluative Marks */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h2 className="text-base font-extrabold text-slate-900">
                Recent Marks &amp; Feedback
              </h2>
              <Link
                href="/student/grades"
                className="text-xs font-bold text-[#1D4ED8] hover:underline"
              >
                All Grades →
              </Link>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-900">Quiz 1: Advanced Physics</div>
                  <div className="text-slate-500 text-[11px]">Tr. Dr. Ermias Kebede</div>
                </div>
                <div className="text-right">
                  <div className="font-mono font-extrabold text-emerald-600 text-sm">
                    9.5 / 10.0 (A)
                  </div>
                  <div className="text-[10px] text-slate-400">Honors Band</div>
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-900">Mid Lab: Organic Synthesis</div>
                  <div className="text-slate-500 text-[11px]">W/ro Rahel Solomon</div>
                </div>
                <div className="text-right">
                  <div className="font-mono font-extrabold text-emerald-600 text-sm">
                    14.5 / 15.0 (A)
                  </div>
                  <div className="text-[10px] text-slate-400">Exemplary</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
