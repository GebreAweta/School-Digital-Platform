"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Award,
  Calendar,
  Clock,
  Layers,
  Building,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  ShieldCheck,
  Printer,
  Download,
  Users,
  BookOpen,
  Lock,
  Save,
  Check,
  HelpCircle
} from "lucide-react";

interface StudentMark {
  id: string;
  nameEn: string;
  nameAm: string;
  rollNo: string;
  quiz: number;
  hw: number;
  midterm: number;
  lab: number;
  final: number;
  avatar: string;
}

export default function MarksEntryPage() {
  const params = useParams();
  const router = useRouter();
  const examId = (params?.examId as string) || "sess-1";

  const [isLocked, setIsLocked] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const [marks, setMarks] = useState<StudentMark[]>([
    {
      id: "1",
      nameEn: "Dawit Kassa Hailu",
      nameAm: "ዳዊት ካሳ ኃይሉ",
      rollNo: "ETH-2018-0941",
      quiz: 10,
      hw: 10,
      midterm: 19,
      lab: 19,
      final: 38,
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80",
    },
    {
      id: "2",
      nameEn: "Bethlehem Daniel Tadesse",
      nameAm: "ቤተልሔም ዳንኤል ታደሰ",
      rollNo: "ETH-2018-0942",
      quiz: 9,
      hw: 10,
      midterm: 18,
      lab: 19,
      final: 36,
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80",
    },
    {
      id: "3",
      nameEn: "Hanan Mohammed Ahmed",
      nameAm: "ሀናን መሀመድ አህመድ",
      rollNo: "ETH-2018-0943",
      quiz: 9,
      hw: 9,
      midterm: 17,
      lab: 18,
      final: 35,
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80",
    },
    {
      id: "4",
      nameEn: "Yonas Fikru Tefera",
      nameAm: "ዮናስ ፍቅሩ ተፈራ",
      rollNo: "ETH-2018-0944",
      quiz: 8,
      hw: 8,
      midterm: 16,
      lab: 17,
      final: 33,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
    },
    {
      id: "5",
      nameEn: "Natnael Girma Kebede",
      nameAm: "ናትናኤል ግርማ ከበደ",
      rollNo: "ETH-2018-0945",
      quiz: 8,
      hw: 9,
      midterm: 15,
      lab: 16,
      final: 32,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
    },
    {
      id: "6",
      nameEn: "Meron Tesfaye Alemu",
      nameAm: "ሜሮን ተስፋዬ አለሙ",
      rollNo: "ETH-2018-0946",
      quiz: 6,
      hw: 7,
      midterm: 12,
      lab: 14,
      final: 28,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
    },
  ]);

  const updateMark = (id: string, field: "quiz" | "hw" | "midterm" | "lab" | "final", val: number) => {
    if (isLocked) return;
    setMarks(
      marks.map((m) => (m.id === id ? { ...m, [field]: val } : m))
    );
  };

  const calculateTotal = (m: StudentMark) => m.quiz + m.hw + m.midterm + m.lab + m.final;

  const getLetterGrade = (total: number) => {
    if (total >= 90) return { grade: "A+", points: 4.0, color: "text-emerald-700 bg-emerald-50 border-emerald-200" };
    if (total >= 85) return { grade: "A", points: 4.0, color: "text-emerald-700 bg-emerald-50 border-emerald-200" };
    if (total >= 80) return { grade: "B+", points: 3.5, color: "text-blue-700 bg-blue-50 border-blue-200" };
    if (total >= 70) return { grade: "B", points: 3.0, color: "text-blue-700 bg-blue-50 border-blue-200" };
    if (total >= 60) return { grade: "C", points: 2.0, color: "text-amber-800 bg-amber-50 border-amber-200" };
    if (total >= 50) return { grade: "D", points: 1.0, color: "text-amber-800 bg-amber-50 border-amber-200" };
    return { grade: "F", points: 0.0, color: "text-rose-700 bg-rose-50 border-rose-200" };
  };

  const handleSave = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const handleLock = () => {
    if (confirm("Are you sure you want to permanently submit and lock this marksheet with INSA signature? This action will freeze grades.")) {
      setIsLocked(true);
      alert("Marksheet permanently locked and transmitted to Central EMIS!");
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24">
      {/* Top Header & Breadcrumbs */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-20 px-4 sm:px-8 py-3.5 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/admin/examinations"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span>Examinations</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span>Grade 11-B</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-slate-800 font-semibold">Marksheet Entry</span>
              </div>
              <h1 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
                Secondary Gradebook & Continuous Assessment Matrix
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold border ${
                  isLocked
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                    : "bg-blue-50 text-blue-700 border-blue-200"
                }`}>
                  {isLocked ? "Locked & INSA Synced" : "Open for Grading"}
                </span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-sm transition-colors"
            >
              <Save className="w-3.5 h-3.5 text-slate-500" />
              <span>Save Draft</span>
            </button>
            <button
              onClick={handleLock}
              disabled={isLocked}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg shadow-sm transition-colors ${
                isLocked
                  ? "bg-emerald-600 text-white cursor-default"
                  : "bg-blue-600 hover:bg-blue-700 text-white"
              }`}
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{isLocked ? "Gradebook Sealed" : "Submit & Lock Marksheet"}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-6">
        {saveSuccess && (
          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2 mb-4">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            Draft marks saved to local cache.
          </div>
        )}

        {/* MoE Regulatory Weighting Ribbon */}
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-2xl p-5 shadow-sm mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold border border-blue-400/30">
                PHYS-11: Advanced Physics
              </span>
              <span className="text-xs text-slate-300">Grade 11-B • Natural Sciences</span>
            </div>
            <h2 className="text-xl font-bold text-white mt-1">
              የ11ኛ-ለ የፊዚክስ ትምህርት ውጤት መዝገብ
            </h2>
            <p className="text-xs text-slate-300">
              Instructor: Dr. Ermias Kebede • Framework 2018 E.C.
            </p>
          </div>

          {/* Weighting Pills */}
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/10 text-xs shrink-0">
            <div className="text-center px-2">
              <span className="text-[10px] text-slate-300 block">Quiz</span>
              <span className="font-bold text-white font-mono">10%</span>
            </div>
            <span className="text-slate-400">+</span>
            <div className="text-center px-2">
              <span className="text-[10px] text-slate-300 block">HW</span>
              <span className="font-bold text-white font-mono">10%</span>
            </div>
            <span className="text-slate-400">+</span>
            <div className="text-center px-2">
              <span className="text-[10px] text-slate-300 block">Midterm</span>
              <span className="font-bold text-white font-mono">20%</span>
            </div>
            <span className="text-slate-400">+</span>
            <div className="text-center px-2">
              <span className="text-[10px] text-slate-300 block">Lab</span>
              <span className="font-bold text-white font-mono">20%</span>
            </div>
            <span className="text-slate-400">+</span>
            <div className="text-center px-2">
              <span className="text-[10px] text-slate-300 block">Final</span>
              <span className="font-bold text-white font-mono">40%</span>
            </div>
            <span className="text-slate-400">=</span>
            <div className="text-center px-2 bg-blue-500/20 rounded py-0.5">
              <span className="text-[10px] text-blue-300 block font-bold">Total</span>
              <span className="font-bold text-emerald-400 font-mono">100%</span>
            </div>
          </div>
        </div>

        {/* Gradebook Grid Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-6">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-100/70 text-slate-600 font-semibold uppercase tracking-wider text-[11px] border-b border-slate-200">
                  <th className="py-3 px-4 w-48">Student Candidate</th>
                  <th className="py-3 px-3">Roll ID</th>
                  <th className="py-3 px-3 text-center w-20">Quiz<br/><span className="text-[9px] text-slate-400">(Max 10)</span></th>
                  <th className="py-3 px-3 text-center w-20">HW/Proj<br/><span className="text-[9px] text-slate-400">(Max 10)</span></th>
                  <th className="py-3 px-3 text-center w-20">Midterm<br/><span className="text-[9px] text-slate-400">(Max 20)</span></th>
                  <th className="py-3 px-3 text-center w-20">Lab Wet<br/><span className="text-[9px] text-slate-400">(Max 20)</span></th>
                  <th className="py-3 px-3 text-center w-20">Final Exam<br/><span className="text-[9px] text-slate-400">(Max 40)</span></th>
                  <th className="py-3 px-3 text-center w-24">Total (100)</th>
                  <th className="py-3 px-3 text-center w-16">Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-800">
                {marks.map((m) => {
                  const total = calculateTotal(m);
                  const lg = getLetterGrade(total);
                  return (
                    <tr key={m.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-2.5 px-4">
                        <div className="flex items-center gap-2.5">
                          <img
                            src={m.avatar}
                            alt={m.nameEn}
                            className="w-7 h-7 rounded-lg object-cover border border-slate-200 shrink-0"
                          />
                          <div>
                            <p className="font-bold text-slate-900 text-xs">{m.nameEn}</p>
                            <p className="text-[10px] text-slate-500 font-title">{m.nameAm}</p>
                          </div>
                        </div>
                      </td>

                      <td className="py-2.5 px-3 font-mono text-slate-500">{m.rollNo}</td>

                      {/* Quiz Input */}
                      <td className="py-2.5 px-2 text-center">
                        <input
                          type="number"
                          min={0}
                          max={10}
                          disabled={isLocked}
                          value={m.quiz}
                          onChange={(e) => updateMark(m.id, "quiz", Number(e.target.value))}
                          className="w-14 text-center py-1 border border-slate-200 rounded font-mono font-bold text-xs outline-none focus:ring-1 focus:ring-blue-600 bg-white"
                        />
                      </td>

                      {/* HW Input */}
                      <td className="py-2.5 px-2 text-center">
                        <input
                          type="number"
                          min={0}
                          max={10}
                          disabled={isLocked}
                          value={m.hw}
                          onChange={(e) => updateMark(m.id, "hw", Number(e.target.value))}
                          className="w-14 text-center py-1 border border-slate-200 rounded font-mono font-bold text-xs outline-none focus:ring-1 focus:ring-blue-600 bg-white"
                        />
                      </td>

                      {/* Midterm Input */}
                      <td className="py-2.5 px-2 text-center">
                        <input
                          type="number"
                          min={0}
                          max={20}
                          disabled={isLocked}
                          value={m.midterm}
                          onChange={(e) => updateMark(m.id, "midterm", Number(e.target.value))}
                          className="w-14 text-center py-1 border border-slate-200 rounded font-mono font-bold text-xs outline-none focus:ring-1 focus:ring-blue-600 bg-white"
                        />
                      </td>

                      {/* Lab Input */}
                      <td className="py-2.5 px-2 text-center">
                        <input
                          type="number"
                          min={0}
                          max={20}
                          disabled={isLocked}
                          value={m.lab}
                          onChange={(e) => updateMark(m.id, "lab", Number(e.target.value))}
                          className="w-14 text-center py-1 border border-slate-200 rounded font-mono font-bold text-xs outline-none focus:ring-1 focus:ring-blue-600 bg-white"
                        />
                      </td>

                      {/* Final Input */}
                      <td className="py-2.5 px-2 text-center">
                        <input
                          type="number"
                          min={0}
                          max={40}
                          disabled={isLocked}
                          value={m.final}
                          onChange={(e) => updateMark(m.id, "final", Number(e.target.value))}
                          className="w-14 text-center py-1 border border-slate-200 rounded font-mono font-bold text-xs outline-none focus:ring-1 focus:ring-blue-600 bg-white"
                        />
                      </td>

                      {/* Total */}
                      <td className="py-2.5 px-3 text-center font-mono font-bold text-blue-600 text-sm">
                        {total}%
                      </td>

                      {/* Letter Grade */}
                      <td className="py-2.5 px-3 text-center">
                        <span className={`px-2 py-0.5 rounded text-xs font-bold border ${lg.color}`}>
                          {lg.grade}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="p-3 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex items-center justify-between">
            <span>Class Cohort Size: {marks.length} candidates</span>
            <span className="font-mono text-slate-400">Lock Window: MoE 14-Day Mandatory Policy</span>
          </div>
        </div>
      </div>
    </div>
  );
}
