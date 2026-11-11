"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Calendar,
  Clock,
  Layers,
  Building,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  ShieldCheck,
  Award,
  Sparkles,
  Printer,
  Download,
  Filter,
  Users,
  BookOpen,
  ArrowRight,
  MapPin,
  RefreshCw,
  X,
  AlertOctagon
} from "lucide-react";

interface TimetableSlot {
  subject: string;
  code: string;
  teacher: string;
  room: string;
  category: "stem" | "language" | "social" | "lab";
  conflict?: boolean;
}

interface TimetableRow {
  section: string;
  stream: string;
  advisor: string;
  slots: Record<string, TimetableSlot>;
}

export default function MasterTimetablePage() {
  const router = useRouter();

  const [activeDay, setActiveDay] = useState<"Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday">("Monday");
  const [selectedGrade, setSelectedGrade] = useState("Grade 11");
  const [selectedStream, setSelectedStream] = useState("all");
  const [showConflictDrawer, setShowConflictDrawer] = useState(false);

  const timetableRows: TimetableRow[] = [
    {
      section: "Section 11-A",
      stream: "Natural Science",
      advisor: "Dr. Ermias Kebede",
      slots: {
        p1: { subject: "Advanced Physics", code: "PHY-11", teacher: "Dr. Ermias", room: "Lab B-02", category: "stem" },
        p2: { subject: "Pure Mathematics", code: "MAT-11", teacher: "Ato Biruk", room: "B-201", category: "stem" },
        p3: { subject: "English Rhetoric", code: "ENG-11", teacher: "W/t Senait", room: "B-201", category: "language" },
        p4: { subject: "Cellular Biology", code: "BIO-11", teacher: "W/ro Martha", room: "B-201", category: "stem" },
        p5: { subject: "Chemistry Practicum", code: "CHM-11", teacher: "Ato Mulugeta", room: "Lab B-03", category: "lab" },
        p6: { subject: "Chemistry Practicum", code: "CHM-11", teacher: "Ato Mulugeta", room: "Lab B-03", category: "lab" },
        p7: { subject: "Civics & Ethics", code: "CIV-11", teacher: "Ato Yohannes", room: "B-201", category: "social" },
      },
    },
    {
      section: "Section 11-B",
      stream: "Natural Science",
      advisor: "W/ro Rahel Solomon",
      slots: {
        p1: { subject: "Analytical Chemistry", code: "CHM-11", teacher: "Ato Mulugeta", room: "B-204", category: "stem" },
        p2: { subject: "Cellular Biology", code: "BIO-11", teacher: "W/ro Martha", room: "B-204", category: "stem" },
        p3: { subject: "Physics Practicum", code: "PHY-11", teacher: "Dr. Ermias", room: "Lab B-02", category: "lab" },
        p4: { subject: "Pure Mathematics", code: "MAT-11", teacher: "Ato Biruk", room: "B-204", category: "stem" },
        p5: { subject: "Amharic Literature", code: "AMH-11", teacher: "W/ro Rahel", room: "B-204", category: "language" },
        p6: { subject: "English Rhetoric", code: "ENG-11", teacher: "W/t Senait", room: "B-204", category: "language" },
        p7: { subject: "Technical Drawing", code: "TDR-11", teacher: "Ato Tsegaye", room: "Draft Hall", category: "stem" },
      },
    },
    {
      section: "Section 11-C",
      stream: "Natural Science",
      advisor: "Ato Biruk Tadesse",
      slots: {
        p1: { subject: "Python Coding", code: "ICT-11", teacher: "Ms. Bethlehem", room: "ICT Lab 1", category: "lab" },
        p2: { subject: "Advanced Physics", code: "PHY-11", teacher: "Dr. Ermias", room: "B-205", category: "stem" },
        p3: { subject: "Pure Mathematics", code: "MAT-11", teacher: "Ato Biruk", room: "B-205", category: "stem" },
        p4: { subject: "Civics & Ethics", code: "CIV-11", teacher: "Ato Yohannes", room: "B-205", category: "social" },
        p5: { subject: "English Rhetoric", code: "ENG-11", teacher: "W/t Senait", room: "B-205", category: "language" },
        p6: { subject: "Analytical Chemistry", code: "CHM-11", teacher: "Ato Mulugeta", room: "B-205", category: "stem" },
        p7: { subject: "Cellular Biology", code: "BIO-11", teacher: "W/ro Martha", room: "B-205", category: "stem" },
      },
    },
    {
      section: "Section 11-D",
      stream: "Natural Science",
      advisor: "Ato Mulugeta Zenebe",
      slots: {
        p1: { subject: "Cellular Biology", code: "BIO-11", teacher: "W/ro Martha", room: "B-206", category: "stem" },
        p2: { subject: "English Rhetoric", code: "ENG-11", teacher: "W/t Senait", room: "B-206", category: "language" },
        p3: { subject: "Analytical Chemistry", code: "CHM-11", teacher: "Ato Mulugeta", room: "B-206", category: "stem" },
        p4: { subject: "Advanced Physics", code: "PHY-11", teacher: "Dr. Ermias", room: "B-206", category: "stem" },
        p5: { subject: "Pure Mathematics", code: "MAT-11", teacher: "Ato Biruk", room: "B-206", category: "stem", conflict: true },
        p6: { subject: "Civics & Ethics", code: "CIV-11", teacher: "Ato Yohannes", room: "B-206", category: "social" },
        p7: { subject: "Amharic Literature", code: "AMH-11", teacher: "W/ro Rahel", room: "B-206", category: "language" },
      },
    },
    {
      section: "Section 11-E",
      stream: "Social Science",
      advisor: "Ato Yohannes Alemu",
      slots: {
        p1: { subject: "Geography of Ethiopia", code: "GEO-11", teacher: "Ato Daniel", room: "C-101", category: "social" },
        p2: { subject: "Ethiopian History", code: "HIS-11", teacher: "Ato Yohannes", room: "C-101", category: "social" },
        p3: { subject: "Economics Foundations", code: "ECO-11", teacher: "W/ro Tigist", room: "C-101", category: "social" },
        p4: { subject: "English Rhetoric", code: "ENG-11", teacher: "W/t Senait", room: "C-101", category: "language" },
        p5: { subject: "Civics & Heritage", code: "CIV-11", teacher: "Ato Yohannes", room: "C-101", category: "social" },
        p6: { subject: "Social Mathematics", code: "MAT-11-S", teacher: "Ato Biruk", room: "C-101", category: "stem" },
        p7: { subject: "Amharic Literature", code: "AMH-11", teacher: "W/ro Rahel", room: "C-101", category: "language" },
      },
    },
  ];

  const filteredRows = timetableRows.filter(
    (row) => selectedStream === "all" || row.stream === selectedStream
  );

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
                <span>Operations</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span>Academic Timetable</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-slate-800 font-semibold">Master Matrix</span>
              </div>
              <h1 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
                Master Secondary Timetable Grid & Period Allocation Matrix
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
                  99.8% Conflict-Free
                </span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => alert("Printing Complete School Master Timetable Grid (PDF)")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-sm transition-colors"
            >
              <Printer className="w-3.5 h-3.5 text-slate-500" />
              <span>Print Timetable Matrix</span>
            </button>
            <button
              onClick={() => setShowConflictDrawer(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-amber-500 hover:bg-amber-600 text-white shadow-sm transition-colors"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Conflict Inspector (1 Flag)</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-6">
        {/* KPI Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Scheduled Periods</span>
              <Calendar className="w-4 h-4 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900 font-mono">224 Periods</p>
            <p className="text-[11px] text-slate-500 mt-1">Across 32 Secondary Cohorts</p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Statutory Workload</span>
              <Clock className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-2xl font-bold text-emerald-700 font-mono">100% Compliant</p>
            <p className="text-[11px] text-emerald-600 font-medium mt-1">18.4 hrs/wk Faculty Average</p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Conflict Health Index</span>
              <ShieldCheck className="w-4 h-4 text-teal-600" />
            </div>
            <p className="text-2xl font-bold text-teal-700 font-mono">99.8%</p>
            <p className="text-[11px] text-amber-600 font-medium mt-1">1 Double-Booking Flagged</p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Lab & ICT Utilization</span>
              <Sparkles className="w-4 h-4 text-purple-600" />
            </div>
            <p className="text-2xl font-bold text-purple-700 font-mono">87.5%</p>
            <p className="text-[11px] text-slate-500 mt-1">4 Science Labs • 2 ICT Labs</p>
          </div>
        </div>

        {/* Top Filter Toolbar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm mb-6 flex flex-wrap items-center justify-between gap-4">
          {/* Day Navigator */}
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] as const).map((day) => (
              <button
                key={day}
                onClick={() => setActiveDay(day)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  activeDay === day
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          {/* Stream and Grade Filter */}
          <div className="flex items-center gap-2">
            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 bg-white"
            >
              <option value="Grade 9">Grade 9</option>
              <option value="Grade 10">Grade 10</option>
              <option value="Grade 11">Grade 11</option>
              <option value="Grade 12">Grade 12</option>
            </select>

            <select
              value={selectedStream}
              onChange={(e) => setSelectedStream(e.target.value)}
              className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 bg-white"
            >
              <option value="all">All Streams</option>
              <option value="Natural Science">Natural Science</option>
              <option value="Social Science">Social Science</option>
            </select>
          </div>
        </div>

        {/* Legend Toolbar */}
        <div className="flex items-center gap-3 overflow-x-auto pb-3 text-xs">
          <span className="text-slate-400 font-medium">Discipline Legend:</span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-blue-800 font-semibold border border-blue-200 text-[11px]">
            <span className="w-2 h-2 rounded-full bg-blue-600" /> STEM Lecture
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200 text-[11px]">
            <span className="w-2 h-2 rounded-full bg-emerald-600" /> Lab Practicum
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-purple-50 text-purple-800 font-semibold border border-purple-200 text-[11px]">
            <span className="w-2 h-2 rounded-full bg-purple-600" /> Languages
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 text-amber-800 font-semibold border border-amber-200 text-[11px]">
            <span className="w-2 h-2 rounded-full bg-amber-600" /> Social & Civics
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-rose-50 text-rose-800 font-semibold border border-rose-200 text-[11px]">
            <span className="w-2 h-2 rounded-full bg-rose-600" /> Conflict Flag
          </span>
        </div>

        {/* Main High-Density Timetable Matrix */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-6">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-100/80 text-slate-700 font-semibold text-[11px] border-b border-slate-200">
                  <th className="py-3 px-3 w-32">Cohort Section</th>
                  <th className="py-3 px-2 text-center">P1<br/><span className="text-[10px] text-slate-400 font-mono">08:30-09:15</span></th>
                  <th className="py-3 px-2 text-center">P2<br/><span className="text-[10px] text-slate-400 font-mono">09:20-10:05</span></th>
                  <th className="py-3 px-1.5 text-center bg-slate-200/50 text-[10px] text-slate-500 w-12 font-medium">Tea<br/>Break</th>
                  <th className="py-3 px-2 text-center">P3<br/><span className="text-[10px] text-slate-400 font-mono">10:20-11:05</span></th>
                  <th className="py-3 px-2 text-center">P4<br/><span className="text-[10px] text-slate-400 font-mono">11:10-11:55</span></th>
                  <th className="py-3 px-1.5 text-center bg-slate-200/50 text-[10px] text-slate-500 w-12 font-medium">Lunch<br/>Break</th>
                  <th className="py-3 px-2 text-center">P5<br/><span className="text-[10px] text-slate-400 font-mono">13:00-13:45</span></th>
                  <th className="py-3 px-2 text-center">P6<br/><span className="text-[10px] text-slate-400 font-mono">13:50-14:35</span></th>
                  <th className="py-3 px-2 text-center">P7<br/><span className="text-[10px] text-slate-400 font-mono">14:40-15:25</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredRows.map((row) => (
                  <tr key={row.section} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-3 font-bold text-slate-900 bg-slate-50/50">
                      <p>{row.section}</p>
                      <p className="text-[10px] text-slate-500 font-normal">{row.stream}</p>
                      <p className="text-[9px] text-blue-600 font-normal">{row.advisor}</p>
                    </td>

                    {/* Period 1 */}
                    <td className="p-1.5">
                      <div className={`p-2 rounded-lg border text-center ${getCategoryStyle(row.slots.p1.category, row.slots.p1.conflict)}`}>
                        <p className="font-bold text-[11px] leading-tight">{row.slots.p1.code}</p>
                        <p className="text-[10px] text-slate-500 truncate">{row.slots.p1.teacher}</p>
                        <span className="text-[9px] font-mono text-slate-400 block">{row.slots.p1.room}</span>
                      </div>
                    </td>

                    {/* Period 2 */}
                    <td className="p-1.5">
                      <div className={`p-2 rounded-lg border text-center ${getCategoryStyle(row.slots.p2.category, row.slots.p2.conflict)}`}>
                        <p className="font-bold text-[11px] leading-tight">{row.slots.p2.code}</p>
                        <p className="text-[10px] text-slate-500 truncate">{row.slots.p2.teacher}</p>
                        <span className="text-[9px] font-mono text-slate-400 block">{row.slots.p2.room}</span>
                      </div>
                    </td>

                    {/* Tea Break */}
                    <td className="p-1 bg-slate-100/60 text-center text-[10px] text-slate-400 font-mono">
                      ☕
                    </td>

                    {/* Period 3 */}
                    <td className="p-1.5">
                      <div className={`p-2 rounded-lg border text-center ${getCategoryStyle(row.slots.p3.category, row.slots.p3.conflict)}`}>
                        <p className="font-bold text-[11px] leading-tight">{row.slots.p3.code}</p>
                        <p className="text-[10px] text-slate-500 truncate">{row.slots.p3.teacher}</p>
                        <span className="text-[9px] font-mono text-slate-400 block">{row.slots.p3.room}</span>
                      </div>
                    </td>

                    {/* Period 4 */}
                    <td className="p-1.5">
                      <div className={`p-2 rounded-lg border text-center ${getCategoryStyle(row.slots.p4.category, row.slots.p4.conflict)}`}>
                        <p className="font-bold text-[11px] leading-tight">{row.slots.p4.code}</p>
                        <p className="text-[10px] text-slate-500 truncate">{row.slots.p4.teacher}</p>
                        <span className="text-[9px] font-mono text-slate-400 block">{row.slots.p4.room}</span>
                      </div>
                    </td>

                    {/* Lunch Break */}
                    <td className="p-1 bg-slate-100/60 text-center text-[10px] text-slate-400 font-mono">
                      🍽️
                    </td>

                    {/* Period 5 */}
                    <td className="p-1.5">
                      <div className={`p-2 rounded-lg border text-center ${getCategoryStyle(row.slots.p5.category, row.slots.p5.conflict)}`}>
                        {row.slots.p5.conflict && (
                          <span className="inline-block px-1 rounded bg-rose-600 text-white text-[8px] font-bold uppercase mb-0.5">
                            Collision
                          </span>
                        )}
                        <p className="font-bold text-[11px] leading-tight">{row.slots.p5.code}</p>
                        <p className="text-[10px] text-slate-500 truncate">{row.slots.p5.teacher}</p>
                        <span className="text-[9px] font-mono text-slate-400 block">{row.slots.p5.room}</span>
                      </div>
                    </td>

                    {/* Period 6 */}
                    <td className="p-1.5">
                      <div className={`p-2 rounded-lg border text-center ${getCategoryStyle(row.slots.p6.category, row.slots.p6.conflict)}`}>
                        <p className="font-bold text-[11px] leading-tight">{row.slots.p6.code}</p>
                        <p className="text-[10px] text-slate-500 truncate">{row.slots.p6.teacher}</p>
                        <span className="text-[9px] font-mono text-slate-400 block">{row.slots.p6.room}</span>
                      </div>
                    </td>

                    {/* Period 7 */}
                    <td className="p-1.5">
                      <div className={`p-2 rounded-lg border text-center ${getCategoryStyle(row.slots.p7.category, row.slots.p7.conflict)}`}>
                        <p className="font-bold text-[11px] leading-tight">{row.slots.p7.code}</p>
                        <p className="text-[10px] text-slate-500 truncate">{row.slots.p7.teacher}</p>
                        <span className="text-[9px] font-mono text-slate-400 block">{row.slots.p7.room}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-3 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex items-center justify-between">
            <span>Showing {filteredRows.length} section schedules for {activeDay}</span>
            <span className="font-mono text-slate-400">Addis Model Timetable Engine v4.1</span>
          </div>
        </div>
      </div>

      {/* Conflict Resolver Drawer / Modal */}
      {showConflictDrawer && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <AlertOctagon className="w-5 h-5 text-rose-600" />
                  Timetable Collision Resolver
                </h3>
                <p className="text-xs text-slate-500">
                  1 double-booking conflict detected in Period 5 on Monday.
                </p>
              </div>
              <button
                onClick={() => setShowConflictDrawer(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3.5 bg-rose-50 rounded-xl border border-rose-200 text-xs space-y-2">
              <div className="flex items-center gap-2 font-bold text-rose-900">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                Instructor Double-Booking Collision
              </div>
              <p className="text-rose-800">
                <strong>Ato Biruk Tadesse</strong> is assigned to both <strong>Section 11-D (Room B-206)</strong> and <strong>Section 11-E (Room C-101)</strong> during Period 5 (13:00 – 13:45).
              </p>
              <div className="flex items-center gap-2 pt-1 text-[11px] text-rose-700">
                <span>Suggested Auto-Fix: Reassign 11-E Period 5 to Period 7</span>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowConflictDrawer(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900"
              >
                Dismiss
              </button>
              <button
                type="button"
                onClick={() => {
                  alert("Applied Algorithmic Swap: Period 5 conflict resolved!");
                  setShowConflictDrawer(false);
                }}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition-colors"
              >
                Apply Algorithmic Swap
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function getCategoryStyle(category: string, conflict?: boolean): string {
  if (conflict) {
    return "bg-rose-50 border-rose-300 text-rose-900 ring-2 ring-rose-400/50";
  }
  switch (category) {
    case "stem":
      return "bg-blue-50/70 border-blue-200 text-blue-950";
    case "lab":
      return "bg-emerald-50/70 border-emerald-200 text-emerald-950";
    case "language":
      return "bg-purple-50/70 border-purple-200 text-purple-950";
    case "social":
      return "bg-amber-50/70 border-amber-200 text-amber-950";
    default:
      return "bg-slate-50 border-slate-200 text-slate-800";
  }
}
