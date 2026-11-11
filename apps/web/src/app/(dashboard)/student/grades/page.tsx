"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Download,
  FileText,
  Printer,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Filter
} from "lucide-react";

interface SubjectGrade {
  code: string;
  nameEn: string;
  nameAm: string;
  credits: number;
  quiz1: number; // max 10
  midLab: number; // max 15
  assignProj: number; // max 15
  midterm: number; // max 20
  finalExam?: number; // max 40
  currentTotal: number; // max 60 currently
  grade: string;
  feedback: string;
}

const mockGrades: SubjectGrade[] = [
  {
    code: "PHYS-112",
    nameEn: "Advanced Physics",
    nameAm: "የላቀ ፊዚክስ",
    credits: 4,
    quiz1: 9.5,
    midLab: 14.5,
    assignProj: 14.0,
    midterm: 19.0,
    currentTotal: 57.0,
    grade: "A",
    feedback: "Exceptional mastery of analytical mechanics and radial density integrals.",
  },
  {
    code: "MATH-111",
    nameEn: "Advanced Mathematics",
    nameAm: "የላቀ ሂሳብ",
    credits: 4,
    quiz1: 10.0,
    midLab: 15.0,
    assignProj: 14.5,
    midterm: 19.5,
    currentTotal: 59.0,
    grade: "A+",
    feedback: "Near-flawless proof construction in linear algebra and 3D coordinate geometry.",
  },
  {
    code: "CHEM-112",
    nameEn: "Preparatory Chemistry",
    nameAm: "የመሰናዶ ኬሚስትሪ",
    credits: 4,
    quiz1: 8.5,
    midLab: 13.5,
    assignProj: 13.5,
    midterm: 17.5,
    currentTotal: 53.0,
    grade: "A",
    feedback: "Sound experimental technique in quantitative neutralization titrations.",
  },
  {
    code: "BIO-112",
    nameEn: "Molecular Biology",
    nameAm: "ሞለኪዩላር ባዮሎጂ",
    credits: 3,
    quiz1: 8.5,
    midLab: 12.5,
    assignProj: 13.0,
    midterm: 16.5,
    currentTotal: 50.5,
    grade: "B+",
    feedback: "Good grasp of cellular reproduction pathways; expand diagrammatic detail.",
  },
  {
    code: "ENG-111",
    nameEn: "English for Academic Purposes",
    nameAm: "እንግሊዝኛ ቋንቋ",
    credits: 3,
    quiz1: 9.0,
    midLab: 14.0,
    assignProj: 14.0,
    midterm: 18.0,
    currentTotal: 55.0,
    grade: "A",
    feedback: "High structural cohesion and vocabulary depth in synthesis essays.",
  },
  {
    code: "ICT-112",
    nameEn: "Information Technology",
    nameAm: "ኢንፎርሜሽን ቴክኖሎጂ",
    credits: 3,
    quiz1: 10.0,
    midLab: 15.0,
    assignProj: 15.0,
    midterm: 19.0,
    currentTotal: 59.0,
    grade: "A+",
    feedback: "Exemplary Python data manipulation scripts and computational modeling.",
  },
];

export default function StudentGradesPage() {
  const [selectedTerm, setSelectedTerm] = useState("SEM_2_2018");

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
              Screen 31: Cumulative Transcript &amp; Continuous Assessment
            </span>
          </nav>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Academic Gradebook &amp; Performance
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
              GPA 3.92 / 4.00 (Honors)
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Student: Dawit Kassa Hailu • Section 11-B Natural Sciences • National Fayda: FIN-8821-4402
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs transition-colors shadow-sm"
          >
            <Printer className="w-4 h-4 text-slate-500" />
            Print Transcript (.pdf)
          </button>
        </div>
      </div>

      {/* Overview Cards Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Cumulative GPA
            </div>
            <div className="text-2xl font-black text-[#1D4ED8] mt-1">3.92</div>
            <div className="text-[11px] font-semibold text-emerald-600 mt-0.5">
              ● High Honors Band
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1D4ED8] flex items-center justify-center font-bold">
            <Award className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Cohort Rank
            </div>
            <div className="text-2xl font-black text-slate-900 mt-1">2nd of 40</div>
            <div className="text-[11px] font-medium text-slate-500 mt-0.5">
              Top 5% of Natural Stream
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
            <Sparkles className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Continuous Mean
            </div>
            <div className="text-2xl font-black text-emerald-600 mt-1">92.6%</div>
            <div className="text-[11px] font-semibold text-emerald-600 mt-0.5">
              +4.2% vs Semester I
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Enrolled Credits
            </div>
            <div className="text-2xl font-black text-slate-900 mt-1">21 Credits</div>
            <div className="text-[11px] font-medium text-slate-500 mt-0.5">
              6 Core &amp; Lab Subjects
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <BookOpen className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Grade Ledger Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-[#EAEDFF] bg-[#FAF8FF] flex items-center justify-between">
          <h2 className="text-base font-extrabold text-slate-900">
            Semester II Continuous Assessment Breakdown (Out of 60.0)
          </h2>
          <span className="text-xs font-semibold text-slate-500">
            Final Exams scheduled for Ginbot 2018 E.C.
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                <th className="py-3 px-4">Subject</th>
                <th className="py-3 px-3 text-center">Quiz 1 (10)</th>
                <th className="py-3 px-3 text-center">Mid Lab (15)</th>
                <th className="py-3 px-3 text-center">Task/Proj (15)</th>
                <th className="py-3 px-3 text-center">Midterm (20)</th>
                <th className="py-3 px-3 text-center bg-blue-50/60 font-extrabold text-[#1D4ED8]">
                  Total (60)
                </th>
                <th className="py-3 px-3 text-center">Score %</th>
                <th className="py-3 px-3 text-center">Grade</th>
                <th className="py-3 px-4 min-w-[240px]">Instructor Evaluation Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mockGrades.map((sub) => {
                const pct = ((sub.currentTotal / 60) * 100).toFixed(1);

                return (
                  <tr key={sub.code} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{sub.nameEn}</div>
                      <div className="text-[11px] text-slate-500 font-medium">
                        {sub.code} • {sub.nameAm}
                      </div>
                    </td>

                    <td className="py-3 px-3 text-center font-mono font-semibold text-slate-800">
                      {sub.quiz1.toFixed(1)}
                    </td>

                    <td className="py-3 px-3 text-center font-mono font-semibold text-slate-800">
                      {sub.midLab.toFixed(1)}
                    </td>

                    <td className="py-3 px-3 text-center font-mono font-semibold text-slate-800">
                      {sub.assignProj.toFixed(1)}
                    </td>

                    <td className="py-3 px-3 text-center font-mono font-semibold text-slate-800">
                      {sub.midterm.toFixed(1)}
                    </td>

                    <td className="py-3 px-3 text-center font-mono font-black text-sm text-[#1D4ED8] bg-blue-50/30">
                      {sub.currentTotal.toFixed(1)}
                    </td>

                    <td className="py-3 px-3 text-center font-mono font-bold text-slate-700">
                      {pct}%
                    </td>

                    <td className="py-3 px-3 text-center">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded font-extrabold text-xs ${
                          sub.grade.startsWith("A")
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-blue-100 text-blue-800"
                        }`}
                      >
                        {sub.grade}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-[11px] text-slate-600 italic">
                      &quot;{sub.feedback}&quot;
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
