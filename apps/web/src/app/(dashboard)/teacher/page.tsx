"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  GraduationCap,
  Calendar,
  Clock,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  Users,
  ChevronRight,
  Sparkles,
  Layers,
  FileCheck2,
  Bell,
  MessageSquare,
  Plus,
  ArrowUpRight,
  Check,
  Send,
  Video,
  ExternalLink,
  ShieldAlert,
  BarChart2
} from "lucide-react";

export default function TeacherDashboardPage() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-6 rounded-2xl border border-primary/20 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl shadow-md">
            MT
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black tracking-tight text-foreground">
                Salam, Teacher Meron Tesfaye
              </h1>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 font-semibold font-mono">
                Active Faculty
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5 font-ethiopic">
              ሰላም መምህር መሮን ተስፋዬ • Senior Physics Master &amp; Homeroom Lead (Section 11-B)
            </p>
            <div className="text-[11px] text-muted-foreground mt-1 flex items-center gap-3 font-mono">
              <span>Hidar 14, 2017 E.C.</span>
              <span>•</span>
              <span>Wednesday • Addis Ababa (EAT)</span>
            </div>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/teacher/attendance"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-md"
          >
            <CheckCircle2 className="h-4 w-4" />
            Take Period Attendance
          </Link>

          <Link
            href="/teacher/assignments"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
          >
            <Plus className="h-4 w-4" />
            Create Assignment
          </Link>

          <Link
            href="/teacher/marks"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
          >
            <FileCheck2 className="h-4 w-4" />
            Enter Midterm Marks
          </Link>
        </div>
      </div>

      {/* Toast Alert */}
      {toastMessage && (
        <div className="p-3.5 rounded-xl bg-primary/10 border border-primary/20 text-foreground flex items-center justify-between text-xs animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-4 w-4 text-primary shrink-0" />
            <span>{toastMessage}</span>
          </div>
          <button onClick={() => setToastMessage(null)} className="text-muted-foreground hover:text-foreground font-semibold">
            Dismiss
          </button>
        </div>
      )}

      {/* Faculty Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-card border border-border shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-muted-foreground uppercase font-semibold">
            <span>Today&apos;s Periods</span>
            <Clock className="h-4 w-4 text-primary" />
          </div>
          <div className="text-2xl font-black text-foreground font-mono">4 Periods</div>
          <p className="text-[11px] text-muted-foreground">3 Completed • 1 Remaining</p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-muted-foreground uppercase font-semibold">
            <span>Enrolled Students</span>
            <Users className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-foreground font-mono">164 Scholars</div>
          <p className="text-[11px] text-muted-foreground">Across Sections 11A, 11B, 12A</p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-muted-foreground uppercase font-semibold">
            <span>Pending Evaluation</span>
            <FileCheck2 className="h-4 w-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-amber-500 font-mono">23 Submissions</div>
          <p className="text-[11px] text-muted-foreground">Physics Lab Synthesis</p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-muted-foreground uppercase font-semibold">
            <span>Homeroom Attendance</span>
            <CheckCircle2 className="h-4 w-4 text-blue-500" />
          </div>
          <div className="text-2xl font-black text-emerald-600 font-mono">97.6%</div>
          <p className="text-[11px] text-muted-foreground">Section 11-B verified</p>
        </div>
      </div>

      {/* Main Instructional Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Today's Schedule & Active Queue */}
        <div className="lg:col-span-2 space-y-6">
          {/* Today's Teaching Schedule & Live Tracker */}
          <div className="p-5 rounded-2xl bg-card border border-border shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-foreground">Today&apos;s Timetable &amp; Live Period Tracker</h2>
                <p className="text-xs text-muted-foreground">Daily instructional schedule aligned with Master Timetable</p>
              </div>
              <Link href="/teacher/timetable" className="text-xs text-primary hover:underline font-semibold flex items-center gap-1">
                Full Week Matrix <ChevronRight className="h-3 w-3" />
              </Link>
            </div>

            <div className="space-y-3 pt-1">
              {[
                {
                  period: "Period 1 (08:30 – 09:15)",
                  subject: "Physics (Natural Sciences)",
                  classCohort: "Grade 11 - Section B",
                  room: "Lab 02 (Optics)",
                  status: "COMPLETED",
                  topic: "Snell's Law & Refraction Index Experiments"
                },
                {
                  period: "Period 2 (09:20 – 10:05)",
                  subject: "Physics (Natural Sciences)",
                  classCohort: "Grade 11 - Section A",
                  room: "Room 204",
                  status: "COMPLETED",
                  topic: "Electromagnetic Induction & Faraday's Law"
                },
                {
                  period: "Period 4 (11:15 – 12:00)",
                  subject: "Advanced Physics Preparatory",
                  classCohort: "Grade 12 - Section A",
                  room: "Hall 03",
                  status: "ACTIVE_NOW",
                  topic: "Special Relativity & Lorentz Transformations"
                },
                {
                  period: "Period 6 (14:30 – 15:15)",
                  subject: "Homeroom Pastoral Consultation",
                  classCohort: "Grade 11 - Section B",
                  room: "Room 204",
                  status: "UPCOMING",
                  topic: "Midterm Study Review & University Choice Guidance"
                }
              ].map((slot, i) => (
                <div
                  key={i}
                  className={`p-4 rounded-xl border transition-all ${
                    slot.status === "ACTIVE_NOW"
                      ? "border-primary/50 bg-primary/[0.03] shadow-sm"
                      : "border-border bg-card"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] text-muted-foreground font-semibold">{slot.period}</span>
                        {slot.status === "ACTIVE_NOW" && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.2 rounded-full bg-emerald-500/10 text-emerald-600 font-bold font-mono text-[10px] animate-pulse">
                            ● In Progress
                          </span>
                        )}
                        {slot.status === "COMPLETED" && (
                          <span className="px-2 py-0.2 rounded bg-muted text-muted-foreground font-mono text-[10px]">
                            Completed
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm font-bold text-foreground">{slot.subject}</h3>
                      <div className="text-xs text-muted-foreground flex items-center gap-2">
                        <span className="font-semibold text-foreground">{slot.classCohort}</span>
                        <span>•</span>
                        <span>{slot.room}</span>
                      </div>
                      <p className="text-xs text-muted-foreground italic pt-0.5">Topic: {slot.topic}</p>
                    </div>

                    <div className="shrink-0 flex flex-col gap-1.5 items-end">
                      <Link
                        href="/teacher/attendance"
                        className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 text-xs font-semibold transition-colors flex items-center gap-1"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Attendance
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active Grading Backlog */}
          <div className="p-5 rounded-2xl bg-card border border-border shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-foreground">Active Continuous Assessment Grading Queue</h2>
                <p className="text-xs text-muted-foreground">Student lab write-ups and assignments awaiting marks</p>
              </div>
              <Link href="/teacher/assignments" className="text-xs text-primary hover:underline font-semibold flex items-center gap-1">
                View All Assignments <ChevronRight className="h-3 w-3" />
              </Link>
            </div>

            <div className="space-y-3">
              {[
                {
                  id: "ASN-2017-001",
                  title: "Electromagnetism & Snell's Law Lab Analysis",
                  cohort: "Grade 11 - Section B",
                  dueEc: "Hidar 14, 2017 E.C.",
                  submitted: 39,
                  total: 42,
                  graded: 32,
                  pending: 7
                },
                {
                  id: "ASN-2017-003",
                  title: "Quantum Mechanics & Photoelectric Effect Worksheet",
                  cohort: "Grade 12 - Section A",
                  dueEc: "Hidar 18, 2017 E.C.",
                  submitted: 28,
                  total: 40,
                  graded: 12,
                  pending: 16
                }
              ].map((task) => (
                <div key={task.id} className="p-4 rounded-xl border border-border bg-muted/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="font-mono text-[10px] text-primary font-bold">{task.id}</span>
                    <h3 className="font-bold text-foreground text-sm mt-0.5">{task.title}</h3>
                    <div className="text-muted-foreground mt-0.5">
                      {task.cohort} • Due: {task.dueEc}
                    </div>
                    <div className="text-muted-foreground font-mono mt-1">
                      {task.graded}/{task.submitted} Graded • <strong className="text-amber-500">{task.pending} Awaiting Review</strong>
                    </div>
                  </div>

                  <Link
                    href={`/teacher/assignments/${task.id}/grading`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold text-xs shadow-sm hover:bg-primary/90 transition-colors shrink-0"
                  >
                    <FileCheck2 className="h-3.5 w-3.5" />
                    Open Grading Desk
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Homeroom Affairs & Notices */}
        <div className="space-y-6">
          {/* Homeroom Section 11-B Fast Status */}
          <div className="p-5 rounded-2xl bg-card border border-border shadow-sm space-y-3">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <h3 className="text-sm font-bold text-foreground">Homeroom: Section 11-B</h3>
                <p className="text-[11px] text-muted-foreground">Class Teacher Pastoral Oversight</p>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 font-mono text-[10px] font-bold">
                42 Students
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Today&apos;s Attendance:</span>
                <span className="font-mono font-bold text-emerald-600">41 Present (97.6%)</span>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Excused Absence:</span>
                <span className="font-mono text-foreground">1 (Bethlehem A. - Clinic)</span>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Unexcused Truancy:</span>
                <span className="font-mono text-foreground">0 Students</span>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Cohort Average:</span>
                <span className="font-mono font-bold text-primary">87.4%</span>
              </div>
            </div>

            <div className="pt-2 border-t border-border flex flex-col gap-2">
              <Link
                href="/teacher/classes"
                className="w-full py-2 rounded-lg border border-border bg-background hover:bg-muted text-center text-xs font-semibold text-foreground transition-colors"
              >
                View 11-B Student Roster
              </Link>
            </div>
          </div>

          {/* Quick Noticeboard for Faculty */}
          <div className="p-5 rounded-2xl bg-card border border-border shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-1.5">
                <Bell className="h-4 w-4 text-primary" />
                Faculty Announcements
              </h3>
              <span className="text-[10px] font-mono text-muted-foreground">Dean Office</span>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded-xl bg-muted/40 border border-border space-y-1">
                <div className="font-bold text-foreground">Semester II Midterm Schedule Published</div>
                <p className="text-[11px] text-muted-foreground">
                  Exam papers must be submitted for departmental moderation before Friday afternoon.
                </p>
                <div className="text-[10px] text-primary font-mono pt-1">Hidar 18 Window</div>
              </div>

              <div className="p-3 rounded-xl bg-muted/40 border border-border space-y-1">
                <div className="font-bold text-foreground">Digital Rubric Grading Training</div>
                <p className="text-[11px] text-muted-foreground">
                  Session scheduled in Computer Lab 01 at 04:00 PM for all STEM department heads.
                </p>
                <div className="text-[10px] text-muted-foreground font-mono pt-1">Hidar 15 E.C.</div>
              </div>
            </div>
          </div>

          {/* Fast Messaging Link */}
          <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 space-y-2 text-xs">
            <div className="font-bold text-foreground flex items-center gap-1.5">
              <MessageSquare className="h-4 w-4 text-primary" />
              Direct Guardian Messages
            </div>
            <p className="text-muted-foreground text-[11px]">
              You have 2 new messages from registered guardians regarding Section 11-B students.
            </p>
            <Link
              href="/teacher/messages"
              className="inline-flex items-center gap-1 text-primary hover:underline font-semibold text-xs"
            >
              Open Message Inbox <ChevronRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
