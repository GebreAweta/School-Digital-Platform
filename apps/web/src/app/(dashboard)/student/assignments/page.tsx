"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  UploadCloud,
  Download,
  Filter,
  Search,
  Sparkles,
  Award,
  Layers,
  ArrowUpRight,
  BookOpen
} from "lucide-react";

interface StudentAssignment {
  id: string;
  titleEn: string;
  titleAm: string;
  subjectCode: string;
  subjectName: string;
  teacherName: string;
  dueAtEc: string;
  dueAtGc: string;
  maxPoints: number;
  status: "PENDING" | "SUBMITTED" | "GRADED" | "LATE";
  earnedPoints?: number;
  grade?: string;
  feedback?: string;
  isUrgent?: boolean;
}

const mockAssignments: StudentAssignment[] = [
  {
    id: "ASG-PHY-112",
    titleEn: "Evaluative Task 04: Rotational Mechanics & Moment of Inertia",
    titleAm: "የዙር እንቅስቃሴ እና የኢነርሺያ ቅፅበት ስሌት ተግባር",
    subjectCode: "PHYS-112",
    subjectName: "Advanced Physics",
    teacherName: "Dr. Ermias Kebede",
    dueAtEc: "Megabit 27, 23:59 E.C.",
    dueAtGc: "April 5, 2026, 11:59 PM",
    maxPoints: 25,
    status: "PENDING",
    isUrgent: true,
  },
  {
    id: "ASG-CHEM-112",
    titleEn: "Acid-Base Titration & pH Curve Mathematical Analysis",
    titleAm: "የአሲድና ቤዝ ንጽጽር የላቦራቶሪ ትንተና",
    subjectCode: "CHEM-112",
    subjectName: "Preparatory Chemistry",
    teacherName: "W/ro Rahel Solomon",
    dueAtEc: "Megabit 29, 17:00 E.C.",
    dueAtGc: "April 7, 2026, 5:00 PM",
    maxPoints: 20,
    status: "PENDING",
  },
  {
    id: "ASG-MATH-111",
    titleEn: "Vector Spaces & Triple Scalar Product Applications",
    titleAm: "የቬክተር ስሌት እና አጠቃቀሞች",
    subjectCode: "MATH-111",
    subjectName: "Advanced Mathematics",
    teacherName: "Ato Biruk Tadesse",
    dueAtEc: "Megabit 24, 23:59 E.C.",
    dueAtGc: "April 2, 2026, 11:59 PM",
    maxPoints: 30,
    status: "GRADED",
    earnedPoints: 29,
    grade: "A+",
    feedback: "Exceptional geometric proofs for orthogonality in 3D Euclidean space.",
  },
  {
    id: "ASG-BIO-112",
    titleEn: "Mendelian Genetics & Punnett Square Dihybrid Crosses",
    titleAm: "የጄኔቲክስ ስሌት እና ዳይሃይብሪድ ክሮስ",
    subjectCode: "BIO-112",
    subjectName: "Molecular Biology",
    teacherName: "Ato Yohannes Alemu",
    dueAtEc: "Megabit 20, 18:00 E.C.",
    dueAtGc: "March 29, 2026, 6:00 PM",
    maxPoints: 15,
    status: "GRADED",
    earnedPoints: 14,
    grade: "A",
    feedback: "Accurate probability distribution across F2 phenotypic ratios.",
  },
  {
    id: "ASG-ENG-111",
    titleEn: "Comparative Synthesis: Technological Transformation in East Africa",
    titleAm: "የምስራቅ አፍሪካ የቴክኖሎጂ ሽግግር ድርሰት",
    subjectCode: "ENG-111",
    subjectName: "English for Academic Purposes",
    teacherName: "W/ro Tigist Mengistu",
    dueAtEc: "Megabit 26, 12:00 E.C.",
    dueAtGc: "April 4, 2026, 12:00 PM",
    maxPoints: 20,
    status: "SUBMITTED",
  },
];

export default function StudentAssignmentsPage() {
  const [filterStatus, setFilterStatus] = useState<"ALL" | "PENDING" | "SUBMITTED" | "GRADED">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = mockAssignments.filter((a) => {
    const matchesSearch =
      a.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.titleAm.includes(searchQuery) ||
      a.subjectCode.toLowerCase().includes(searchQuery.toLowerCase());
    if (filterStatus === "PENDING") return matchesSearch && a.status === "PENDING";
    if (filterStatus === "SUBMITTED") return matchesSearch && a.status === "SUBMITTED";
    if (filterStatus === "GRADED") return matchesSearch && a.status === "GRADED";
    return matchesSearch;
  });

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
              Screen 56: Assignment Locker &amp; Submission Hub
            </span>
          </nav>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Assignments &amp; Evaluative Tasks
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 border border-rose-200">
              1 Task Due Tonight
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            View course coursework prompts, download syllabus problem sheets, and submit assignments.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/student/grades"
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs shadow-sm transition-colors"
          >
            Continuous Gradebook →
          </Link>
        </div>
      </div>

      {/* Filter and Search Ribbon */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search assignment title, topic, or course code..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-1.5 text-xs font-semibold">
          {(["ALL", "PENDING", "SUBMITTED", "GRADED"] as const).map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                filterStatus === st
                  ? "bg-[#1D4ED8] text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {st === "ALL" ? "All Tasks" : st}
            </button>
          ))}
        </div>
      </div>

      {/* Assignments List Cards */}
      <div className="space-y-4">
        {filtered.map((item) => {
          const isPending = item.status === "PENDING";
          const isGraded = item.status === "GRADED";

          return (
            <div
              key={item.id}
              className={`bg-white rounded-2xl border p-5 shadow-sm transition-all hover:shadow-md ${
                item.isUrgent
                  ? "border-rose-300 ring-1 ring-rose-300/40"
                  : "border-slate-200/90"
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#1D4ED8] bg-blue-50 px-2 py-0.5 rounded-lg border border-blue-200">
                      {item.subjectCode}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">
                      {item.subjectName}
                    </span>
                    <span>•</span>
                    <span className="text-xs text-slate-600">
                      Instructor: <strong>{item.teacherName}</strong>
                    </span>

                    {item.isUrgent && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-800 animate-pulse">
                        Due Tonight (23:59 EAT)
                      </span>
                    )}

                    {isGraded && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        Graded: {item.earnedPoints} / {item.maxPoints} ({item.grade})
                      </span>
                    )}

                    {item.status === "SUBMITTED" && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800">
                        Submitted • Under Faculty Review
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {item.titleEn}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">{item.titleAm}</p>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-1">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      Deadline: <strong>{item.dueAtEc}</strong> ({item.dueAtGc})
                    </span>
                    <span>•</span>
                    <span>
                      Evaluation Weight: <strong>{item.maxPoints} Points</strong>
                    </span>
                  </div>

                  {item.feedback && (
                    <div className="mt-2.5 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
                      <strong>Teacher Feedback:</strong> &quot;{item.feedback}&quot;
                    </div>
                  )}
                </div>

                {/* Right Action Buttons */}
                <div className="flex items-center gap-2.5 shrink-0">
                  <Link
                    href={`/student/assignments/${item.id}`}
                    className="px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs shadow-sm transition-colors"
                  >
                    View Brief
                  </Link>

                  {isPending ? (
                    <Link
                      href={`/student/assignments/${item.id}/submit`}
                      className="px-4 py-2 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-sm transition-colors"
                    >
                      <UploadCloud className="w-3.5 h-3.5" />
                      Submit Work
                    </Link>
                  ) : (
                    <Link
                      href={`/student/assignments/${item.id}`}
                      className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
                    >
                      View Submission
                    </Link>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
