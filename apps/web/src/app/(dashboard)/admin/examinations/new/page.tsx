"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
  Sparkles,
  Users,
  BookOpen,
  ArrowRight,
  FileText,
  MapPin,
  Lock
} from "lucide-react";

export default function CreateExamPage() {
  const router = useRouter();

  const [titleEn, setTitleEn] = useState("Semester II Promotional Final Examination");
  const [titleAm, setTitleAm] = useState("የሁለተኛ መንፈቀ-ትምህርት ማጠቃለያ ፈተና");
  const [examType, setExamType] = useState<"Midterm" | "Final" | "Lab" | "Mock">("Final");
  const [academicYear, setAcademicYear] = useState("2018 E.C. (2025/2026)");
  const [term, setTerm] = useState("Semester II");
  const [targetGrade, setTargetGrade] = useState("Grade 11");
  const [targetStream, setTargetStream] = useState("Natural Science");
  const [maxScore, setMaxScore] = useState(100);
  const [passScore, setPassScore] = useState(50);
  const [dateEc, setDateEc] = useState("10 - 20 Sene 2018 E.C.");
  const [dateGc, setDateGc] = useState("17 - 27 June 2026 G.C.");
  const [chiefInvigilator, setChiefInvigilator] = useState("Dr. Ermias Kebede");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      setTimeout(() => {
        router.push("/admin/examinations");
      }, 1500);
    }, 1000);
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
                <span>Scheduling</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-slate-800 font-semibold">New Exam Window</span>
              </div>
              <h1 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
                Examination Provisioning Protocol
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-semibold border border-blue-200">
                  MoE Scheme 2018
                </span>
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-8 pt-6">
        {success && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-3 mb-6">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <div>
              <p className="text-sm font-bold">Examination Window Successfully Scheduled!</p>
              <p className="text-xs text-emerald-700">
                Invigilation matrix updated. Redirecting to examinations dashboard...
              </p>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-900">Configure Examination Session</h2>
            <p className="text-xs text-slate-500">
              Establish standardized assessment windows, weightings, and security invigilation leads.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Examination Name (English)</label>
                <input
                  type="text"
                  required
                  value={titleEn}
                  onChange={(e) => setTitleEn(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Examination Name (Amharic) / የፈተና ስም</label>
                <input
                  type="text"
                  value={titleAm}
                  onChange={(e) => setTitleAm(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-xs font-title outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Assessment Type</label>
                <select
                  value={examType}
                  onChange={(e) => setExamType(e.target.value as "Midterm" | "Final" | "Lab" | "Mock")}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-xs bg-white outline-none"
                >
                  <option value="Final">Promotional Final Examination (40% Weight)</option>
                  <option value="Midterm">Midterm Assessment (20% Weight)</option>
                  <option value="Lab">STEM Wet Lab Practicum</option>
                  <option value="Mock">EUEE National Preparatory Mock</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Target Cohort Grade</label>
                <select
                  value={targetGrade}
                  onChange={(e) => setTargetGrade(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-xs bg-white outline-none"
                >
                  <option value="Grade 9">Grade 9</option>
                  <option value="Grade 10">Grade 10</option>
                  <option value="Grade 11">Grade 11</option>
                  <option value="Grade 12">Grade 12 (EUEE Candidates)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Curriculum Stream Track</label>
                <select
                  value={targetStream}
                  onChange={(e) => setTargetStream(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-xs bg-white outline-none"
                >
                  <option value="Natural Science">Natural Sciences (የተፈጥሮ ሳይንስ)</option>
                  <option value="Social Science">Social Sciences (የማህበራዊ ሳይንስ)</option>
                  <option value="All Streams">All Streams (Common Examination)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Lead Chief Invigilator</label>
                <input
                  type="text"
                  value={chiefInvigilator}
                  onChange={(e) => setChiefInvigilator(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-xs outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Maximum Marks Scale</label>
                <input
                  type="number"
                  value={maxScore}
                  onChange={(e) => setMaxScore(Number(e.target.value))}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-xs font-mono outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Statutory Passing Mark (%)</label>
                <input
                  type="number"
                  value={passScore}
                  onChange={(e) => setPassScore(Number(e.target.value))}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-xs font-mono outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Ethiopian Calendar Dates</label>
                <input
                  type="text"
                  value={dateEc}
                  onChange={(e) => setDateEc(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-xs font-mono outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Gregorian Equivalent Window</label>
                <input
                  type="text"
                  value={dateGc}
                  onChange={(e) => setDateGc(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-xs font-mono outline-none"
                />
              </div>
            </div>

            <div className="p-3.5 bg-blue-50/70 rounded-xl border border-blue-200 text-xs text-blue-900 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-700 shrink-0" />
              <span>
                All scheduled examinations generate encrypted anti-collusion desk seatings under INSA security protocols.
              </span>
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => router.push("/admin/examinations")}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold shadow-sm transition-colors flex items-center gap-2"
              >
                {isSubmitting ? "Provisioning..." : "Schedule Examination Session"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
