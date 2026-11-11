"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Award,
  BookOpen,
  ChevronRight,
  Download,
  Printer,
  Sparkles,
  TrendingUp,
  FileText
} from "lucide-react";

export default function ParentChildGradesPage() {
  const params = useParams();
  const childId = (params?.childId as string) || "child-1";

  const grades = [
    {
      subject: "Advanced Mathematics (MATH-111)",
      teacher: "Ato Biruk Tadesse",
      quiz1: 9.5,
      lab: 14.5,
      task: 14.5,
      midterm: 19.5,
      total: 58.0,
      grade: "A+",
      remark: "High analytical proficiency.",
    },
    {
      subject: "Advanced Physics (PHYS-112)",
      teacher: "Dr. Ermias Kebede",
      quiz1: 9.5,
      lab: 14.5,
      task: 14.0,
      midterm: 19.0,
      total: 57.0,
      grade: "A",
      remark: "Outstanding physics modeling.",
    },
    {
      subject: "Preparatory Chemistry (CHEM-112)",
      teacher: "W/ro Rahel Solomon",
      quiz1: 8.5,
      lab: 13.5,
      task: 13.5,
      midterm: 17.5,
      total: 53.0,
      grade: "A",
      remark: "Strong lab report clarity.",
    },
    {
      subject: "English for Academic Purposes (ENG-111)",
      teacher: "W/ro Tigist Mengistu",
      quiz1: 9.0,
      lab: 14.0,
      task: 14.0,
      midterm: 18.0,
      total: 55.0,
      grade: "A",
      remark: "Excellent essay structure.",
    },
  ];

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
            <Link href={`/parent/children/${childId}`} className="hover:text-[#1D4ED8]">
              Child Dossier
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="font-semibold text-slate-800">
              Screen 68: Continuous Marks &amp; Assessment Report
            </span>
          </nav>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Academic Marks &amp; Progress
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
              GPA 3.88 / 4.00
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Official Semester II continuous assessment marks certified by faculty panel.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href={`/parent/children/${childId}/report-cards`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs transition-colors shadow-sm"
          >
            <Download className="w-4 h-4 text-slate-500" />
            Download Report Card (.pdf)
          </Link>
        </div>
      </div>

      {/* Grade Ledger */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-[#EAEDFF] bg-[#FAF8FF] flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-slate-900">
            Continuous Evaluative Assessments (Out of 60.0)
          </h2>
          <span className="text-xs text-slate-500 font-semibold">
            Final Exam (40%) scheduled for Ginbot 2018 E.C.
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                <th className="py-3 px-4">Subject &amp; Teacher</th>
                <th className="py-3 px-3 text-center">Quiz 1 (10)</th>
                <th className="py-3 px-3 text-center">Mid Lab (15)</th>
                <th className="py-3 px-3 text-center">Task/Proj (15)</th>
                <th className="py-3 px-3 text-center">Midterm (20)</th>
                <th className="py-3 px-3 text-center bg-blue-50/60 font-bold text-[#1D4ED8]">
                  Total (60)
                </th>
                <th className="py-3 px-3 text-center">Grade</th>
                <th className="py-3 px-4">Teacher Remark</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {grades.map((g, idx) => (
                <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-bold text-slate-900">{g.subject}</div>
                    <div className="text-[11px] text-slate-500">Instructor: {g.teacher}</div>
                  </td>
                  <td className="py-3 px-3 text-center font-mono">{g.quiz1.toFixed(1)}</td>
                  <td className="py-3 px-3 text-center font-mono">{g.lab.toFixed(1)}</td>
                  <td className="py-3 px-3 text-center font-mono">{g.task.toFixed(1)}</td>
                  <td className="py-3 px-3 text-center font-mono">{g.midterm.toFixed(1)}</td>
                  <td className="py-3 px-3 text-center font-mono font-bold text-[#1D4ED8] bg-blue-50/20">
                    {g.total.toFixed(1)}
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className="px-2 py-0.5 rounded font-extrabold text-xs bg-emerald-100 text-emerald-800">
                      {g.grade}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-600 italic">&quot;{g.remark}&quot;</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
