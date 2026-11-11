"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  CheckCircle2,
  Clock,
  AlertTriangle,
  FileText,
  ChevronRight,
  ShieldCheck,
  UploadCloud,
  Filter,
  Check,
  X,
  Sparkles
} from "lucide-react";

interface AttendanceRecord {
  dateEc: string;
  dateGc: string;
  dayOfWeek: string;
  status: "PRESENT" | "LATE" | "EXCUSED" | "ABSENT";
  timeIn: string;
  homeroomTr: string;
  notes?: string;
  verifiedByFayda?: boolean;
}

const mockAttendance: AttendanceRecord[] = [
  {
    dateEc: "Megabit 27, 2018 E.C.",
    dateGc: "April 3, 2026",
    dayOfWeek: "Friday (አርብ)",
    status: "PRESENT",
    timeIn: "08:12 AM",
    homeroomTr: "Dr. Ermias Kebede",
    verifiedByFayda: true,
  },
  {
    dateEc: "Megabit 26, 2018 E.C.",
    dateGc: "April 2, 2026",
    dayOfWeek: "Thursday (ሐሙስ)",
    status: "PRESENT",
    timeIn: "08:08 AM",
    homeroomTr: "Dr. Ermias Kebede",
    verifiedByFayda: true,
  },
  {
    dateEc: "Megabit 25, 2018 E.C.",
    dateGc: "April 1, 2026",
    dayOfWeek: "Wednesday (ረቡዕ)",
    status: "PRESENT",
    timeIn: "08:15 AM",
    homeroomTr: "Dr. Ermias Kebede",
    verifiedByFayda: true,
  },
  {
    dateEc: "Megabit 24, 2018 E.C.",
    dateGc: "March 31, 2026",
    dayOfWeek: "Tuesday (ማክሰኞ)",
    status: "LATE",
    timeIn: "08:35 AM",
    homeroomTr: "Dr. Ermias Kebede",
    notes: "Traffic delay on Ring Road Bus #04",
  },
  {
    dateEc: "Megabit 23, 2018 E.C.",
    dateGc: "March 30, 2026",
    dayOfWeek: "Monday (ሰኞ)",
    status: "PRESENT",
    timeIn: "08:05 AM",
    homeroomTr: "Dr. Ermias Kebede",
    verifiedByFayda: true,
  },
  {
    dateEc: "Megabit 19, 2018 E.C.",
    dateGc: "March 26, 2026",
    dayOfWeek: "Thursday (ሐሙስ)",
    status: "EXCUSED",
    timeIn: "—",
    homeroomTr: "Dr. Ermias Kebede",
    notes: "Clinic excusal cert #PET-8812 verified by Dean",
  },
];

export default function StudentAttendancePage() {
  const [filter, setFilter] = useState<"ALL" | "PRESENT" | "LATE" | "EXCUSED">("ALL");

  const filtered = mockAttendance.filter((r) => (filter === "ALL" ? true : r.status === filter));

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#0F172A] p-4 lg:p-8 space-y-6 font-sans">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EAEDFF] pb-4">
        <div>
          <nav className="text-xs text-slate-500 flex items-center gap-1.5 mb-1">
            <Link href="/student" className="hover:text-[#1D4ED8]">
              Student Portal
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="font-semibold text-slate-800">
              Screen 60: Student Attendance &amp; Excusal Record
            </span>
          </nav>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Attendance Telemetry &amp; Roster
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
              96.8% Aggregate (Merit Tier)
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Dawit Kassa Hailu • Section 11-B Natural Sciences • Academic Year 2018 E.C.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs shadow-sm transition-colors flex items-center gap-1.5">
            <UploadCloud className="w-4 h-4 text-slate-500" />
            Upload Medical Excusal
          </button>
        </div>
      </div>

      {/* KPI Stats Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Total Recorded Days
            </div>
            <div className="text-2xl font-black text-slate-900 mt-1">42 Days</div>
            <div className="text-[11px] font-semibold text-emerald-600 mt-0.5">
              Semester II (Megabit Active)
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1D4ED8] flex items-center justify-center font-bold">
            <Calendar className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Present Days
            </div>
            <div className="text-2xl font-black text-emerald-600 mt-1">40 Days</div>
            <div className="text-[11px] font-medium text-slate-500 mt-0.5">
              95.2% On-time Arrival
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Late Arrivals
            </div>
            <div className="text-2xl font-black text-amber-600 mt-1">1 Day</div>
            <div className="text-[11px] font-medium text-slate-500 mt-0.5">
              Transit delay excused
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Excused Absences
            </div>
            <div className="text-2xl font-black text-blue-600 mt-1">1 Day</div>
            <div className="text-[11px] font-medium text-slate-500 mt-0.5">
              Hospital note verified
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Filter Tabs & History Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-[#EAEDFF] bg-[#FAF8FF] flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-extrabold text-slate-900">
            Daily Attendance Log History
          </h2>

          <div className="flex items-center gap-1.5 text-xs font-semibold">
            {(["ALL", "PRESENT", "LATE", "EXCUSED"] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setFilter(mode)}
                className={`px-3 py-1.5 rounded-xl transition-all ${
                  filter === mode
                    ? "bg-[#1D4ED8] text-white shadow-sm"
                    : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {mode === "ALL" ? "All Logs" : mode}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                <th className="py-3 px-4">Date (Ge&apos;ez / Gregorian)</th>
                <th className="py-3 px-3">Day of Week</th>
                <th className="py-3 px-3 text-center">Arrival Time</th>
                <th className="py-3 px-3 text-center">Status</th>
                <th className="py-3 px-4">Notes &amp; Excusal Reference</th>
                <th className="py-3 px-3 text-center">Turnstile Stamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-bold text-slate-900">{row.dateEc}</div>
                    <div className="text-[11px] text-slate-500">{row.dateGc}</div>
                  </td>

                  <td className="py-3 px-3 font-medium text-slate-700">{row.dayOfWeek}</td>

                  <td className="py-3 px-3 text-center font-mono font-bold text-slate-800">
                    {row.timeIn}
                  </td>

                  <td className="py-3 px-3 text-center">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full font-bold text-[11px] ${
                        row.status === "PRESENT"
                          ? "bg-emerald-100 text-emerald-800"
                          : row.status === "LATE"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>

                  <td className="py-3 px-4 text-xs text-slate-600">
                    {row.notes ? <span>{row.notes}</span> : <span className="text-slate-400">—</span>}
                  </td>

                  <td className="py-3 px-3 text-center">
                    {row.verifiedByFayda ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Verified
                      </span>
                    ) : (
                      <span className="text-[11px] text-slate-400">Manual Entry</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
