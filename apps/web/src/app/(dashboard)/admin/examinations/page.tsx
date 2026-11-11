"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Award,
  Calendar,
  Clock,
  Layers,
  Building,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  Printer,
  Plus,
  Users,
  BookOpen,
  ArrowRight,
  UserCheck,
  FileText,
  MapPin,
  Lock,
  Search,
  Filter
} from "lucide-react";

interface ExamSession {
  id: string;
  subject: string;
  code: string;
  grade: string;
  dateEc: string;
  dateGc: string;
  timeWindow: string;
  hall: string;
  candidatesCount: number;
  chiefInvigilator: string;
  papersSecurityStatus: "Vaulted" | "In-Transit" | "Completed";
}

interface DeskSlot {
  deskNo: string;
  studentName: string;
  rollNo: string;
  gradeSection: string;
  faydaVerified: boolean;
  subjectPaper: string;
}

export default function ExaminationsDashboardPage() {
  const router = useRouter();

  const [selectedHall, setSelectedHall] = useState<"Hall A" | "Science Lab B" | "ICT Center">("Hall A");
  const [selectedSessionId, setSelectedSessionId] = useState("sess-1");
  const [inspectedDesk, setInspectedDesk] = useState<DeskSlot | null>(null);

  const examSessions: ExamSession[] = [
    {
      id: "sess-1",
      subject: "Pure Mathematics",
      code: "MATH-11",
      grade: "Grade 11 & 12",
      dateEc: "16 Megabit 2018 E.C.",
      dateGc: "25 Mar 2026 G.C.",
      timeWindow: "08:30 – 11:30 AM",
      hall: "Main Auditorium Hall A",
      candidatesCount: 120,
      chiefInvigilator: "Dr. Ermias Kebede",
      papersSecurityStatus: "Vaulted",
    },
    {
      id: "sess-2",
      subject: "Amharic Literature",
      code: "AMH-11",
      grade: "Grade 11 All Streams",
      dateEc: "16 Megabit 2018 E.C.",
      dateGc: "25 Mar 2026 G.C.",
      timeWindow: "13:30 – 15:30 PM",
      hall: "Main Auditorium Hall A",
      candidatesCount: 120,
      chiefInvigilator: "W/ro Rahel Solomon",
      papersSecurityStatus: "Vaulted",
    },
    {
      id: "sess-3",
      subject: "Advanced Physics",
      code: "PHYS-11",
      grade: "Grade 11 Natural Science",
      dateEc: "17 Megabit 2018 E.C.",
      dateGc: "26 Mar 2026 G.C.",
      timeWindow: "08:30 – 11:30 AM",
      hall: "Science Lab B",
      candidatesCount: 90,
      chiefInvigilator: "Ato Biruk Tadesse",
      papersSecurityStatus: "In-Transit",
    },
    {
      id: "sess-4",
      subject: "Ethiopian History & Civics",
      code: "HIST-11",
      grade: "Grade 11 Social Science",
      dateEc: "17 Megabit 2018 E.C.",
      dateGc: "26 Mar 2026 G.C.",
      timeWindow: "13:30 – 15:30 PM",
      hall: "Main Auditorium Hall A",
      candidatesCount: 88,
      chiefInvigilator: "Ato Yohannes Alemu",
      papersSecurityStatus: "Vaulted",
    },
  ];

  // Anti-collusion alternating seating arrangement
  const deskMap: DeskSlot[] = [
    { deskNo: "Desk 01", studentName: "Dawit Kassa", rollNo: "ETH-2018-0941", gradeSection: "11-B", faydaVerified: true, subjectPaper: "MATH-11" },
    { deskNo: "Desk 02", studentName: "Kaleb Teshome", rollNo: "ETH-2017-0412", gradeSection: "12-A", faydaVerified: true, subjectPaper: "MATH-12-Adv" },
    { deskNo: "Desk 03", studentName: "Senait Desta", rollNo: "ETH-2019-0114", gradeSection: "10-C", faydaVerified: true, subjectPaper: "MATH-10" },
    { deskNo: "Desk 04", studentName: "Bethlehem Daniel", rollNo: "ETH-2018-0942", gradeSection: "11-B", faydaVerified: true, subjectPaper: "MATH-11" },
    { deskNo: "Desk 05", studentName: "Yonas Fikru", rollNo: "ETH-2018-0944", gradeSection: "11-B", faydaVerified: true, subjectPaper: "MATH-11" },
    { deskNo: "Desk 06", studentName: "Almaz Tefera", rollNo: "ETH-2017-0891", gradeSection: "12-A", faydaVerified: true, subjectPaper: "MATH-12-Adv" },
    { deskNo: "Desk 07", studentName: "Hanan Mohammed", rollNo: "ETH-2018-0943", gradeSection: "11-B", faydaVerified: true, subjectPaper: "MATH-11" },
    { deskNo: "Desk 08", studentName: "Natnael Girma", rollNo: "ETH-2018-0945", gradeSection: "11-B", faydaVerified: true, subjectPaper: "MATH-11" },
    { deskNo: "Desk 09", studentName: "Robel Solomon", rollNo: "ETH-2018-0947", gradeSection: "11-B", faydaVerified: true, subjectPaper: "MATH-11" },
    { deskNo: "Desk 10", studentName: "Meron Tesfaye", rollNo: "ETH-2018-0946", gradeSection: "11-B", faydaVerified: true, subjectPaper: "MATH-11" },
    { deskNo: "Desk 11", studentName: "Ephraim Bekele", rollNo: "ETH-2017-0902", gradeSection: "12-A", faydaVerified: true, subjectPaper: "MATH-12-Adv" },
    { deskNo: "Desk 12", studentName: "Tigist Worku", rollNo: "ETH-2019-0331", gradeSection: "10-C", faydaVerified: true, subjectPaper: "MATH-10" },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24">
      {/* Top Header & Breadcrumbs */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-20 px-4 sm:px-8 py-3.5 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            >
              <Building className="w-5 h-5 text-blue-600" />
            </Link>
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span>Governance</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span>Examination Directorate</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-slate-800 font-semibold">Live Invigilation Desk</span>
              </div>
              <h1 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
                Examination Scheduling & Live Invigilation Matrix
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
                  MoE Compliant
                </span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => router.push("/admin/examinations/new")}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Create Exam Session</span>
            </button>
            <button
              onClick={() => router.push("/admin/results")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-sm transition-colors"
            >
              <Award className="w-3.5 h-3.5 text-slate-500" />
              <span>Results & Curves</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-6">
        {/* 5 Telemetry Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
          <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-[10px] font-semibold text-slate-400 uppercase">Exam Sessions</p>
            <p className="text-xl font-bold text-blue-600 font-mono">38 Sessions</p>
            <p className="text-[10px] text-slate-500">Midterm Window</p>
          </div>

          <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-[10px] font-semibold text-purple-600 uppercase">Candidates</p>
            <p className="text-xl font-bold text-purple-700 font-mono">1,408 Enrollees</p>
            <p className="text-[10px] text-purple-600 font-medium">100% Fayda Synced</p>
          </div>

          <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-[10px] font-semibold text-teal-600 uppercase">Invigilators</p>
            <p className="text-xl font-bold text-teal-700 font-mono">42 Faculty</p>
            <p className="text-[10px] text-slate-500">2 per Hall Lead</p>
          </div>

          <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-[10px] font-semibold text-emerald-600 uppercase">Conflict Engine</p>
            <p className="text-xl font-bold text-emerald-700 font-mono">0 Clashes</p>
            <p className="text-[10px] text-emerald-600 font-medium">Zero Hall Overlaps</p>
          </div>

          <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-[10px] font-semibold text-amber-600 uppercase">Accommodations</p>
            <p className="text-xl font-bold text-amber-700 font-mono">6 Students</p>
            <p className="text-[10px] text-slate-500">Extra Time / Scribe</p>
          </div>
        </div>

        {/* Split View: Schedule Timeline (5 cols) + Granular Hall Seating Inspector (7 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT: Examination Schedule Timeline (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  Upcoming Examination Sessions
                </h3>
                <span className="text-[11px] font-semibold text-blue-600">Semester II</span>
              </div>

              <div className="space-y-3">
                {examSessions.map((sess) => {
                  const isSelected = sess.id === selectedSessionId;
                  return (
                    <div
                      key={sess.id}
                      onClick={() => setSelectedSessionId(sess.id)}
                      className={`p-3.5 rounded-xl border cursor-pointer transition-all space-y-2 ${
                        isSelected
                          ? "bg-blue-50/70 border-blue-600 shadow-sm ring-1 ring-blue-500"
                          : "bg-slate-50 border-slate-200/80 hover:bg-slate-100"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900 text-sm">{sess.subject}</span>
                            <span className="text-[10px] font-mono text-blue-700 bg-blue-100 px-1.5 py-0.2 rounded font-semibold">
                              {sess.code}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 font-medium">{sess.grade}</p>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                          {sess.papersSecurityStatus}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-xs text-slate-600 pt-1 border-t border-slate-200/60">
                        <span className="flex items-center gap-1 font-mono">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          {sess.timeWindow}
                        </span>
                        <span className="font-medium text-slate-800">{sess.hall}</span>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-slate-500 pt-0.5">
                        <span>Invigilator: <strong className="text-slate-700">{sess.chiefInvigilator}</strong></span>
                        <Link
                          href={`/admin/examinations/${sess.id}/marks`}
                          className="text-blue-600 hover:text-blue-800 font-bold"
                          onClick={(e) => e.stopPropagation()}
                        >
                          Marks Entry &rarr;
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: Granular Hall Seating & Invigilation Inspector (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-blue-600" />
                    Granular Seating Hall Inspector
                  </h3>
                  <p className="text-xs text-slate-500">
                    Anti-Collusion Multi-Cohort Distribution Matrix (No adjacent same-paper desks)
                  </p>
                </div>

                <div className="inline-flex rounded-lg border border-slate-200 p-1 text-xs bg-slate-50">
                  {(["Hall A", "Science Lab B", "ICT Center"] as const).map((h) => (
                    <button
                      key={h}
                      onClick={() => setSelectedHall(h)}
                      className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                        selectedHall === h
                          ? "bg-blue-600 text-white"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {h}
                    </button>
                  ))}
                </div>
              </div>

              {/* Invigilation Command Pair */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/70 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-blue-600" />
                  <span>Invigilation Pair: <strong>Dr. Ermias Kebede</strong> (Chief) & <strong>W/ro Rahel Solomon</strong> (Deputy)</span>
                </div>
                <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Station Confirmed
                </span>
              </div>

              {/* Rostrum Bar */}
              <div className="w-full py-1.5 rounded-lg bg-slate-800 text-white text-center text-[10px] font-bold tracking-widest uppercase">
                ▲ Podium / Invigilation Rostrum & Blackboard ▲
              </div>

              {/* Seating Grid Map */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                {deskMap.map((d) => (
                  <div
                    key={d.deskNo}
                    onClick={() => setInspectedDesk(d)}
                    className="p-2.5 rounded-xl border border-slate-200 bg-white hover:border-blue-500 hover:shadow-sm cursor-pointer transition-all space-y-1 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-800 text-[11px]">{d.deskNo}</span>
                      <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-blue-100 text-blue-800">
                        {d.gradeSection}
                      </span>
                    </div>
                    <p className="font-semibold text-slate-900 truncate text-[11px]">{d.studentName}</p>
                    <p className="text-[9px] text-slate-400 font-mono">{d.rollNo}</p>
                    <div className="flex items-center justify-between pt-1 border-t border-slate-100 text-[9px]">
                      <span className="font-mono text-purple-700 font-bold">{d.subjectPaper}</span>
                      <span className="text-emerald-700 font-bold">Fayda ✓</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desk Inspector Callout */}
              {inspectedDesk && (
                <div className="p-3.5 bg-blue-50/70 rounded-xl border border-blue-200 text-xs flex items-center justify-between gap-3 animate-in fade-in">
                  <div>
                    <p className="font-bold text-blue-950">
                      Inspecting {inspectedDesk.deskNo}: {inspectedDesk.studentName} ({inspectedDesk.rollNo})
                    </p>
                    <p className="text-[11px] text-blue-800">
                      Cohort: {inspectedDesk.gradeSection} • Assigned Examination Paper: {inspectedDesk.subjectPaper} • INSA Biometric Match Validated
                    </p>
                  </div>
                  <button
                    onClick={() => setInspectedDesk(null)}
                    className="text-xs text-blue-700 font-bold hover:underline"
                  >
                    Close
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
