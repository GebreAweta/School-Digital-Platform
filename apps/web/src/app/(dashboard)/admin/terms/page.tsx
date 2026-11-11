"use client";

import React, { useState, useEffect } from "react";
import { getTerms } from "@/lib/api/calendar";
import { useCalendarStore } from "@/lib/calendar-store";
import { formatEthiopianDate, gregorianToEthiopian } from "@edunexus/shared";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Calendar,
  Clock,
  Layers,
  Building,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  ShieldCheck,
  Award,
  Sparkles,
  ArrowRight,
  Printer,
  Plus,
  Lock,
  Unlock,
  FileText,
  UserCheck,
  AlertTriangle,
  X
} from "lucide-react";

interface ExamWindow {
  id: string;
  title: string;
  titleAm: string;
  type: "Midterm" | "Lab" | "Mock" | "Final";
  cohorts: string;
  datesEc: string;
  datesGc: string;
  invigilationLead: string;
  papersStatus: "Printed & Vaulted" | "Draft Review" | "Scheduled";
  lockStatus: "Locked" | "Open (28d left)" | "Pending";
}

export default function TermsAndExamsPage() {
  const router = useRouter();

  const [filterType, setFilterType] = useState<"all" | "Midterm" | "Lab" | "Mock" | "Final">("all");
  const [isExamModalOpen, setIsExamModalOpen] = useState(false);

  // Modal State
  const [newExamTitle, setNewExamTitle] = useState("");
  const [newExamType, setNewExamType] = useState<"Midterm" | "Lab" | "Mock" | "Final">("Midterm");
  const [newExamCohorts, setNewExamCohorts] = useState("Grades 11 & 12");
  const { currentTerm } = useCalendarStore();
  const ethToday = gregorianToEthiopian(new Date());
  const [newExamDatesEc, setNewExamDatesEc] = useState(
    formatEthiopianDate(ethToday, 'en')
  );

  useEffect(() => {
    getTerms().then((terms) => {
      if (terms && terms.length > 0) {
        // sync terms
      }
    }).catch(console.warn);
  }, []);

  const [examWindows, setExamWindows] = useState<ExamWindow[]>([
    {
      id: "ex-1",
      title: "Semester II Midterm Assessment",
      titleAm: "የሁለተኛ መንፈቀ-ትምህርት አጋማሽ ፈተና",
      type: "Midterm",
      cohorts: "Grades 9 to 12 (All Streams)",
      datesEc: "Miazia 10 – 18, 2018 E.C.",
      datesGc: "Apr 18 – 26, 2026 G.C.",
      invigilationLead: "Dr. Ermias Kebede",
      papersStatus: "Printed & Vaulted",
      lockStatus: "Open (28d left)",
    },
    {
      id: "ex-2",
      title: "STEM Practical Wet Lab Practicum",
      titleAm: "የሳይንስ የተግባር ላቦራቶሪ ፈተና",
      type: "Lab",
      cohorts: "Grade 11 & 12 (Natural Science)",
      datesEc: "Ginbot 05 – 12, 2018 E.C.",
      datesGc: "May 13 – 20, 2026 G.C.",
      invigilationLead: "Ato Mulugeta Zenebe",
      papersStatus: "Draft Review",
      lockStatus: "Pending",
    },
    {
      id: "ex-3",
      title: "National EUEE Preparatory Mock Examination",
      titleAm: "የ12ኛ ክፍል የዩኒቨርሲቲ መግቢያ ሞዴል ፈተና",
      type: "Mock",
      cohorts: "Grade 12 Candidates (All 352)",
      datesEc: "Ginbot 20 – 25, 2018 E.C.",
      datesGc: "May 28 – Jun 02, 2026 G.C.",
      invigilationLead: "W/ro Rahel Solomon",
      papersStatus: "Draft Review",
      lockStatus: "Pending",
    },
    {
      id: "ex-4",
      title: "Annual Promotional Final Examination",
      titleAm: "የዓመቱ ማጠቃለያ የማስተላለፊያ ፈተና",
      type: "Final",
      cohorts: "Grades 9 to 11 (Promotion Candidates)",
      datesEc: "Sene 10 – 20, 2018 E.C.",
      datesGc: "Jun 17 – 27, 2026 G.C.",
      invigilationLead: "Ato Biruk Tadesse",
      papersStatus: "Scheduled",
      lockStatus: "Pending",
    },
  ]);

  const filteredExams = examWindows.filter((ex) => filterType === "all" || ex.type === filterType);

  const handleCreateExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExamTitle) return;
    const newEx: ExamWindow = {
      id: `ex-${examWindows.length + 1}`,
      title: newExamTitle,
      titleAm: "አዲስ የፈተና መርሃ-ግብር",
      type: newExamType,
      cohorts: newExamCohorts,
      datesEc: newExamDatesEc,
      datesGc: "May 2026 G.C.",
      invigilationLead: "Faculty Committee",
      papersStatus: "Draft Review",
      lockStatus: "Pending",
    };
    setExamWindows([...examWindows, newEx]);
    setIsExamModalOpen(false);
    setNewExamTitle("");
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24">
      {/* Top Header & Breadcrumbs */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-20 px-4 sm:px-8 py-3.5 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/admin/academic-years"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            >
              <Calendar className="w-5 h-5 text-blue-600" />
            </Link>
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span>Operations</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span>Academic Lifecycle</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-slate-800 font-semibold">Terms & Exams</span>
              </div>
              <h1 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
                Terms & Examination Lifecycle Governance
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
                  Semester II Active
                </span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => alert("Downloading Official Examination Window Master Schedule PDF")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-sm transition-colors"
            >
              <Printer className="w-3.5 h-3.5 text-slate-500" />
              <span>Print Exam Schedule</span>
            </button>
            <button
              onClick={() => setIsExamModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Schedule Exam Window</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-6">
        {/* Executive Metrics Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Current Active Term</span>
              <Calendar className="w-4 h-4 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-blue-600 font-mono">Semester II</p>
            <p className="text-[11px] text-slate-500 mt-1">Yakatit 15 – Sene 30, 2018 E.C.</p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Examination Windows</span>
              <Award className="w-4 h-4 text-purple-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900 font-mono">4 Windows</p>
            <p className="text-[11px] text-purple-600 font-medium mt-1">Midterm, Lab, Mock, Finals</p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Invigilation Sessions</span>
              <UserCheck className="w-4 h-4 text-teal-600" />
            </div>
            <p className="text-2xl font-bold text-teal-700 font-mono">38 Blocks</p>
            <p className="text-[11px] text-slate-500 mt-1">Faculty Invigilators Assigned</p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Gradebook Lockdown</span>
              <Lock className="w-4 h-4 text-amber-500" />
            </div>
            <p className="text-2xl font-bold text-amber-700 font-mono">28 Days Left</p>
            <p className="text-[11px] text-slate-500 mt-1">Midterm Continuous Lock Timer</p>
          </div>
        </div>

        {/* Semester Architecture Bento: Semester I & Semester II Side-by-Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Semester I Card (Concluded / Sealed) */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Term 1 (Finished)</span>
                <h3 className="text-base font-bold text-slate-900">Semester I (መንፈቀ-ትምህርት 1)</h3>
                <p className="text-xs text-slate-500 font-mono">15 Meskerem – 30 Tir, 2018 E.C.</p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold flex items-center gap-1">
                <Lock className="w-3.5 h-3.5 text-slate-500" /> Sealed & Vaulted
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                <span className="text-slate-600">Continuous Assessment (40%):</span>
                <span className="font-bold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 100% Locked
                </span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                <span className="text-slate-600">Semester I Final Exam (60%):</span>
                <span className="font-bold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Completed & Certified
                </span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                <span className="text-slate-600">Archived Official Marksheets:</span>
                <span className="font-mono font-bold text-slate-800">1,408 Enrollees</span>
              </div>
            </div>

            <div className="pt-1 text-[11px] text-slate-400 font-mono flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>INSA PKI Cryptographic Stamp: e3b0c442...9921f</span>
            </div>
          </div>

          {/* Semester II Card (Active In-Progress) */}
          <div className="bg-gradient-to-br from-blue-900 to-indigo-950 text-white rounded-2xl p-5 shadow-sm space-y-4 relative overflow-hidden">
            <div className="absolute right-0 top-0 w-64 h-64 bg-blue-500/20 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between border-b border-blue-800/80 pb-3 relative">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-300">Term 2 (Active)</span>
                <h3 className="text-base font-bold text-white">Semester II (መንፈቀ-ትምህርት 2)</h3>
                <p className="text-xs text-blue-200 font-mono">15 Yakatit – 30 Sene, 2018 E.C.</p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Active Term
              </span>
            </div>

            <div className="space-y-2 text-xs relative">
              <div className="flex items-center justify-between p-2 rounded-lg bg-white/10 backdrop-blur-sm">
                <span className="text-slate-200">Current Phase:</span>
                <span className="font-bold text-white">Instruction & Pre-Midterm Review</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-white/10 backdrop-blur-sm">
                <span className="text-slate-200">Next Major Milestone:</span>
                <span className="font-bold text-amber-300">Miazia Midterms (Apr 18)</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-white/10 backdrop-blur-sm">
                <span className="text-slate-200">EUEE Mock Window:</span>
                <span className="font-mono font-bold text-white">Ginbot 20 – 25, 2018 E.C.</span>
              </div>
            </div>

            <div className="pt-1 text-[11px] text-blue-300 flex items-center justify-between relative">
              <span>Instructional Days Elapsed: 38 / 102</span>
              <span className="font-mono text-emerald-300">Progress: 37%</span>
            </div>
          </div>
        </div>

        {/* Examination Windows Schedule Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-6">
          <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/70">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Scheduled Examination Windows (Semester II)
              </h3>
              <p className="text-xs text-slate-500">
                Standardized MoE examination periods and invigilation protocols
              </p>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto">
              <button
                onClick={() => setFilterType("all")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  filterType === "all" ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                All Windows ({examWindows.length})
              </button>
              <button
                onClick={() => setFilterType("Midterm")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  filterType === "Midterm" ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                Midterms
              </button>
              <button
                onClick={() => setFilterType("Lab")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  filterType === "Lab" ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                Lab Practicums
              </button>
              <button
                onClick={() => setFilterType("Mock")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  filterType === "Mock" ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                EUEE Mocks
              </button>
              <button
                onClick={() => setFilterType("Final")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  filterType === "Final" ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                Finals
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-100/70 text-slate-600 font-semibold uppercase tracking-wider text-[11px] border-b border-slate-200">
                  <th className="py-3 px-4">Examination Window</th>
                  <th className="py-3 px-4">Targeted Cohorts</th>
                  <th className="py-3 px-3">Ethiopian Calendar</th>
                  <th className="py-3 px-3">Gregorian Period</th>
                  <th className="py-3 px-3">Invigilator Lead</th>
                  <th className="py-3 px-3 text-center">Security Status</th>
                  <th className="py-3 px-3 text-center">Gradebook Lock</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-800">
                {filteredExams.map((ex) => (
                  <tr key={ex.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3.5 px-4">
                      <p className="font-bold text-slate-900 text-sm">{ex.title}</p>
                      <p className="text-[11px] text-slate-500 font-title">{ex.titleAm}</p>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-700">{ex.cohorts}</td>
                    <td className="py-3.5 px-3 font-mono font-medium text-slate-900">{ex.datesEc}</td>
                    <td className="py-3.5 px-3 font-mono text-slate-500">{ex.datesGc}</td>
                    <td className="py-3.5 px-3 font-medium text-slate-700">{ex.invigilationLead}</td>
                    <td className="py-3.5 px-3 text-center">
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold border border-blue-200">
                        {ex.papersStatus}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-center">
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-200">
                        {ex.lockStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-3 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex items-center justify-between">
            <span>MoE Examination Directive Standard 2018/11 Compliant</span>
            <span className="font-mono text-slate-400">Lock Window: 14 Days Post-Exam</span>
          </div>
        </div>
      </div>

      {/* Modal: Schedule Exam Window */}
      {isExamModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  Schedule Examination Window
                </h3>
                <p className="text-xs text-slate-500">
                  Register standardized testing block for Semester II.
                </p>
              </div>
              <button
                onClick={() => setIsExamModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateExam} className="space-y-3.5">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Exam Window Title</label>
                <input
                  type="text"
                  required
                  value={newExamTitle}
                  onChange={(e) => setNewExamTitle(e.target.value)}
                  placeholder="e.g. Midterm Assessment"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Exam Type</label>
                  <select
                    value={newExamType}
                    onChange={(e) => setNewExamType(e.target.value as "Midterm" | "Lab" | "Mock" | "Final")}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs bg-white outline-none"
                  >
                    <option value="Midterm">Midterm (20%)</option>
                    <option value="Lab">Lab Practicum</option>
                    <option value="Mock">EUEE Mock</option>
                    <option value="Final">Promotional Final (40%)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Target Cohorts</label>
                  <input
                    type="text"
                    value={newExamCohorts}
                    onChange={(e) => setNewExamCohorts(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Ethiopian Calendar Date Range</label>
                <input
                  type="text"
                  value={newExamDatesEc}
                  onChange={(e) => setNewExamDatesEc(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-mono outline-none"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsExamModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-colors"
                >
                  Schedule Window
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
