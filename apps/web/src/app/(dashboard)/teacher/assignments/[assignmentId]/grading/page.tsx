"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  FileCheck2,
  FileText,
  Filter,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Sparkles,
  ShieldCheck,
  Save,
  Send,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Highlighter,
  MessageSquare,
  Check,
  Search,
  Sliders,
  Award,
  Layers,
  ArrowLeft,
  ExternalLink,
  Info
} from "lucide-react";

interface Submission {
  id: string;
  studentId: string;
  studentNameEn: string;
  studentNameAm: string;
  nationalFaydaId: string;
  avatarUrl: string;
  submittedAtEc: string;
  submittedAtGc: string;
  status: "SUBMITTED" | "GRADED" | "LATE" | "REVISION_REQUESTED" | "MISSING";
  similarityScore: number;
  scriptHash: string;
  fileUrl: string;
  fileName: string;
  pageCount: number;
  criteriaScores: {
    derivation: number;
    theorems: number;
    precision: number;
  };
  feedback: string;
  grade: string;
  totalScore: number;
  isPublished: boolean;
}

const mockSubmissions: Submission[] = [
  {
    id: "SUB-001",
    studentId: "AMS-2018-0442",
    studentNameEn: "Dawit Kassa Hailu",
    studentNameAm: "ዳዊት ካሣ ኃይሉ",
    nationalFaydaId: "FIN-8821-4402",
    avatarUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
    submittedAtEc: "Megabit 26, 18:42 E.C.",
    submittedAtGc: "April 4, 2026, 6:42 PM",
    status: "GRADED",
    similarityScore: 4,
    scriptHash: "#9FA-4421-B882",
    fileUrl: "#",
    fileName: "PHYS112_Task04_DawitKassa.pdf",
    pageCount: 4,
    criteriaScores: {
      derivation: 10,
      theorems: 9,
      precision: 5,
    },
    feedback: "Excellent execution of parallel axis theorem! Rigorous radial density handling aligns directly with Ethiopian Higher Education Entrance Examination (EHEEE) Level 4 mechanics standards.",
    grade: "A",
    totalScore: 24,
    isPublished: true,
  },
  {
    id: "SUB-002",
    studentId: "AMS-2018-0443",
    studentNameEn: "Bethlehem Tadesse Girma",
    studentNameAm: "ቤተልሔም ታደሰ ግርማ",
    nationalFaydaId: "FIN-7734-1920",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    submittedAtEc: "Megabit 27, 09:15 E.C.",
    submittedAtGc: "April 5, 2026, 9:15 AM",
    status: "SUBMITTED",
    similarityScore: 8,
    scriptHash: "#9FA-4422-C119",
    fileUrl: "#",
    fileName: "PHYS112_Task04_BethlehemT.pdf",
    pageCount: 3,
    criteriaScores: {
      derivation: 8,
      theorems: 8,
      precision: 4,
    },
    feedback: "Clear integration boundary calculations. Watch out for unit consistency in the final angular acceleration expression.",
    grade: "A-",
    totalScore: 20,
    isPublished: false,
  },
  {
    id: "SUB-003",
    studentId: "AMS-2018-0444",
    studentNameEn: "Hanan Mohammed Abdi",
    studentNameAm: "ሃናን መሐመድ አብዲ",
    nationalFaydaId: "FIN-9924-8812",
    avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    submittedAtEc: "Megabit 27, 11:40 E.C.",
    submittedAtGc: "April 5, 2026, 11:40 AM",
    status: "SUBMITTED",
    similarityScore: 2,
    scriptHash: "#9FA-4423-D304",
    fileUrl: "#",
    fileName: "PHYS112_Task04_HananM.pdf",
    pageCount: 4,
    criteriaScores: {
      derivation: 9,
      theorems: 7,
      precision: 4,
    },
    feedback: "Very thorough diagrammatic representations and step-by-step substitution for the moment of inertia.",
    grade: "B+",
    totalScore: 20,
    isPublished: false,
  },
  {
    id: "SUB-004",
    studentId: "AMS-2018-0445",
    studentNameEn: "Yonas Girma Belay",
    studentNameAm: "ዮናስ ግርማ በላይ",
    nationalFaydaId: "FIN-6612-9904",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    submittedAtEc: "Megabit 28, 14:10 E.C.",
    submittedAtGc: "April 6, 2026, 2:10 PM",
    status: "LATE",
    similarityScore: 12,
    scriptHash: "#9FA-4424-E551",
    fileUrl: "#",
    fileName: "PHYS112_Task04_YonasGirma.pdf",
    pageCount: 3,
    criteriaScores: {
      derivation: 6,
      theorems: 6,
      precision: 3,
    },
    feedback: "Late submission due to clinic excusal note #PET-8812. Makeup deduction waived per departmental policy.",
    grade: "C+",
    totalScore: 15,
    isPublished: false,
  },
];

export default function AssignmentGradingPage() {
  const params = useParams();
  const assignmentId = (params?.assignmentId as string) || "ASG-PHY-112";

  const [submissions, setSubmissions] = useState<Submission[]>(mockSubmissions);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(125);
  const [activeTab, setActiveTab] = useState<"RUBRIC" | "FEEDBACK" | "SIMILARITY">("RUBRIC");
  const [notification, setNotification] = useState<string | null>(null);

  const current = submissions[selectedIndex];

  const updateCurrentScore = (field: keyof Submission["criteriaScores"], val: number) => {
    setSubmissions((prev) =>
      prev.map((sub, idx) => {
        if (idx !== selectedIndex) return sub;
        const newScores = { ...sub.criteriaScores, [field]: val };
        const total = newScores.derivation + newScores.theorems + newScores.precision;
        let grade = "F";
        if (total >= 23) grade = "A";
        else if (total >= 20) grade = "A-";
        else if (total >= 18) grade = "B+";
        else if (total >= 15) grade = "B";
        else if (total >= 12) grade = "C";
        return {
          ...sub,
          criteriaScores: newScores,
          totalScore: total,
          grade,
        };
      })
    );
  };

  const updateCurrentFeedback = (text: string) => {
    setSubmissions((prev) =>
      prev.map((sub, idx) => (idx === selectedIndex ? { ...sub, feedback: text } : sub))
    );
  };

  const handleSaveDraft = () => {
    setNotification(`Draft scores saved locally for ${current.studentNameEn}.`);
    setTimeout(() => setNotification(null), 3000);
  };

  const handlePublishGrade = () => {
    setSubmissions((prev) =>
      prev.map((sub, idx) =>
        idx === selectedIndex ? { ...sub, isPublished: true, status: "GRADED" } : sub
      )
    );
    setNotification(
      `Grade published for ${current.studentNameEn}! Synced to Screen 28 Multi-Subject Marks Matrix.`
    );
    setTimeout(() => setNotification(null), 4000);
  };

  const handleNextCandidate = () => {
    if (selectedIndex < submissions.length - 1) {
      setSelectedIndex((prev) => prev + 1);
    }
  };

  const handlePrevCandidate = () => {
    if (selectedIndex > 0) {
      setSelectedIndex((prev) => prev - 1);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#0F172A] flex flex-col font-sans">
      {/* Top Banner / Breadcrumb Bar */}
      <div className="bg-white border-b border-[#EAEDFF] px-4 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/teacher/assignments"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:text-[#0037B0] transition-colors bg-[#EAEDFF] px-2.5 py-1.5 rounded-lg"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Assignments
          </Link>
          <div className="h-4 w-px bg-slate-200" />
          <nav className="text-xs text-slate-500 flex items-center gap-1.5">
            <span>Faculty Hub</span>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span>Rotational Mechanics (PHYS-112)</span>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="font-semibold text-slate-800">
              Screen 37: Grading &amp; Rubric Desk
            </span>
          </nav>
        </div>

        {/* Sync state badge */}
        <div className="flex items-center gap-3 text-xs">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-medium border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            MoE Curriculum Ledger Auto-Sync Active
          </div>
          <span className="text-slate-400">|</span>
          <span className="text-slate-600 font-medium">Megabit 2018 E.C.</span>
        </div>
      </div>

      {/* Main Workspace Navigation: Candidate Selector Strip */}
      <div className="bg-[#FAF8FF] border-b border-[#EAEDFF] px-4 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Candidate Info Card */}
        <div className="flex items-center gap-3.5">
          <img
            src={current.avatarUrl}
            alt={current.studentNameEn}
            className="w-11 h-11 rounded-full object-cover ring-2 ring-[#1D4ED8]"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold text-slate-900 tracking-tight">
                {current.studentNameEn}
              </h1>
              <span className="text-xs text-slate-500 font-medium">
                ({current.studentNameAm})
              </span>
              <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                Grade 11-B Natural
              </span>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-500 mt-0.5">
              <span>
                ID: <strong className="text-slate-700">{current.studentId}</strong>
              </span>
              <span>•</span>
              <span>
                Fayda: <span className="font-mono text-slate-700">{current.nationalFaydaId}</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-slate-600">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                Submitted: {current.submittedAtEc}
              </span>
              <span>•</span>
              <span
                className={`font-semibold flex items-center gap-1 ${
                  current.similarityScore <= 10 ? "text-emerald-600" : "text-amber-600"
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Turnitin Similarity: {current.similarityScore}%
              </span>
            </div>
          </div>
        </div>

        {/* Candidate Switcher Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrevCandidate}
            disabled={selectedIndex === 0}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition-colors shadow-sm"
          >
            <ChevronLeft className="w-4 h-4" />
            Prev Candidate
          </button>
          <div className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 shadow-sm">
            Candidate {selectedIndex + 1} of {submissions.length}
          </div>
          <button
            onClick={handleNextCandidate}
            disabled={selectedIndex === submissions.length - 1}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition-colors shadow-sm"
          >
            Next Candidate
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Notification Toast */}
      {notification && (
        <div className="bg-emerald-600 text-white text-xs font-medium py-2 px-4 text-center flex items-center justify-center gap-2 transition-all">
          <CheckCircle2 className="w-4 h-4" />
          {notification}
        </div>
      )}

      {/* Dual Panel Layout: Left Script Canvas / Right Rubric Desk */}
      <div className="flex-1 grid grid-cols-1 xl:grid-cols-12 gap-0 overflow-hidden">
        {/* Left Side: Script Previewer & Annotation Canvas (7 Cols) */}
        <div className="xl:col-span-7 bg-[#EAEDFF]/40 border-r border-[#EAEDFF] flex flex-col p-4 lg:p-6 overflow-y-auto">
          {/* Canvas Toolbar */}
          <div className="bg-white rounded-xl border border-slate-200/80 p-2.5 mb-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 text-slate-600">
              <span className="text-xs font-semibold text-slate-500 px-2 uppercase tracking-wider">
                Tools
              </span>
              <button
                title="Highlight"
                className="p-1.5 rounded hover:bg-slate-100 text-slate-700 text-xs flex items-center gap-1"
              >
                <Highlighter className="w-4 h-4 text-amber-600" />
                <span className="hidden sm:inline">Highlight</span>
              </button>
              <button
                title="Add Comment"
                className="p-1.5 rounded hover:bg-slate-100 text-slate-700 text-xs flex items-center gap-1"
              >
                <MessageSquare className="w-4 h-4 text-blue-600" />
                <span className="hidden sm:inline">Comment</span>
              </button>
              <button
                title="Formula Check"
                className="p-1.5 rounded hover:bg-slate-100 text-slate-700 text-xs flex items-center gap-1"
              >
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span className="hidden sm:inline">Formula Check</span>
              </button>
            </div>

            {/* Zoom & Page Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setZoomLevel((z) => Math.max(75, z - 25))}
                className="p-1.5 rounded hover:bg-slate-100 text-slate-600"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono font-medium text-slate-600 w-12 text-center">
                {zoomLevel}%
              </span>
              <button
                onClick={() => setZoomLevel((z) => Math.min(200, z + 25))}
                className="p-1.5 rounded hover:bg-slate-100 text-slate-600"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <div className="h-4 w-px bg-slate-200 mx-1" />
              <span className="text-xs text-slate-500 font-medium">Page 2 of 4</span>
              <button className="p-1.5 rounded hover:bg-slate-100 text-slate-600" title="Download">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Student Script Render Canvas */}
          <div
            className="flex-1 bg-white rounded-xl border border-slate-200/90 shadow-md p-6 lg:p-8 flex flex-col justify-start relative overflow-x-auto"
            style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: "top center" }}
          >
            {/* Script Official Header */}
            <div className="border-b-2 border-slate-900 pb-4 mb-6 flex items-start justify-between">
              <div>
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest">
                  Addis Model Preparatory &amp; Secondary School
                </h3>
                <h2 className="text-base font-extrabold text-slate-900 mt-0.5">
                  Department of Physics • Evaluative Task 04
                </h2>
                <p className="text-xs text-slate-600 font-medium mt-0.5">
                  Module: Rotational Mechanics (Rigid Body Dynamics &amp; Inertia)
                </p>
              </div>
              <div className="text-right">
                <span className="inline-block px-2.5 py-1 rounded bg-slate-100 text-slate-800 font-mono text-[11px] font-bold border border-slate-300">
                  VERIFIED SCRIPT
                </span>
                <p className="text-[11px] font-mono text-slate-500 mt-1">
                  Hash: {current.scriptHash}
                </p>
              </div>
            </div>

            {/* Handwritten / LaTeX Mathematical Problem Prompt & Student Solution */}
            <div className="space-y-6 text-sm text-slate-800 leading-relaxed font-serif">
              {/* Problem Prompt */}
              <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 text-xs font-sans">
                <strong className="text-slate-900">Problem 2 (10 Pts):</strong> Derive the angular
                acceleration <span className="font-mono font-bold">α(t)</span> for a continuous disc
                where mass density varies radially as{" "}
                <span className="font-mono font-semibold">ρ(r) = ρ₀(1 - r/R)</span>, subject to
                damping torque <span className="font-mono">τ(t) = τ₀·e^(–λt)</span>.
              </div>

              {/* Student Derivation Steps */}
              <div className="space-y-3 font-mono text-xs">
                <p className="font-semibold text-slate-700 font-sans">
                  Step 1: Elementary mass ring of thickness dr
                </p>
                <div className="p-2.5 bg-slate-50/80 rounded border border-slate-200">
                  <code>dm = 2π·r·ρ(r)·dr = 2π·ρ₀·(r - r²/R)·dr</code>
                </div>

                <p className="font-semibold text-slate-700 font-sans mt-3">
                  Step 2: Moment of Inertia integral from r=0 to R
                </p>
                <div className="p-2.5 bg-slate-50/80 rounded border border-slate-200">
                  <code>
                    I = ∫ r² dm = 2π·ρ₀ ∫₀ᴿ (r³ - r⁴/R) dr = 2π·ρ₀ [ R⁴/4 - R⁴/5 ] = (π·ρ₀·R⁴) / 10
                  </code>
                </div>

                {/* Inline Teacher Sticky Annotation */}
                <div className="p-3 bg-amber-50 border-l-4 border-amber-500 rounded-r-lg text-xs font-sans text-amber-900 flex items-start gap-2 shadow-sm my-2">
                  <MessageSquare className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                  <div>
                    <div className="font-bold text-amber-950">
                      Teacher Remark — Dr. Ermias Kebede:
                    </div>
                    <div>
                      &quot;Rigorous radial density integration. Notice that integrating directly
                      produces the exact factor (π·ρ₀·R⁴)/10. Exemplary standard.&quot;
                    </div>
                  </div>
                </div>

                <p className="font-semibold text-slate-700 font-sans mt-3">
                  Step 3: Angular Acceleration Formula Extension
                </p>
                <div className="p-2.5 bg-slate-50/80 rounded border border-slate-200 text-slate-900">
                  <code>
                    τ_net = I · α(t) ⟹ α(t) = [ τ₀ · e^(–λt) ] / [ (π·ρ₀·R⁴) / 10 ] = (10·τ₀ /
                    π·ρ₀·R⁴) · e^(–λt)
                  </code>
                </div>
              </div>

              {/* Signature stamp */}
              <div className="pt-6 border-t border-slate-200 flex items-center justify-between text-xs font-sans text-slate-500">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>MoE Level 4 Rigorous Proof Verified</span>
                </div>
                <div>Submitted via EduNexus Secure Student Portal</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Rubric Assessment & Grading Terminal (5 Cols) */}
        <div className="xl:col-span-5 bg-white flex flex-col p-4 lg:p-6 overflow-y-auto">
          {/* Header & Tabs */}
          <div className="flex items-center justify-between border-b border-[#EAEDFF] pb-3 mb-5">
            <div>
              <h2 className="text-base font-bold text-slate-900">Assessment Desk</h2>
              <p className="text-xs text-slate-500">
                Curricular Rubric: Continuous Assessment (Formative 25 Pts)
              </p>
            </div>
            <div className="flex rounded-lg bg-slate-100 p-0.5 text-xs font-medium">
              <button
                onClick={() => setActiveTab("RUBRIC")}
                className={`px-3 py-1.5 rounded-md transition-all ${
                  activeTab === "RUBRIC"
                    ? "bg-white text-[#1D4ED8] font-bold shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Rubric
              </button>
              <button
                onClick={() => setActiveTab("FEEDBACK")}
                className={`px-3 py-1.5 rounded-md transition-all ${
                  activeTab === "FEEDBACK"
                    ? "bg-white text-[#1D4ED8] font-bold shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Feedback
              </button>
              <button
                onClick={() => setActiveTab("SIMILARITY")}
                className={`px-3 py-1.5 rounded-md transition-all ${
                  activeTab === "SIMILARITY"
                    ? "bg-white text-[#1D4ED8] font-bold shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Integrity
              </button>
            </div>
          </div>

          {/* Tab 1: Rubric Scoring */}
          {activeTab === "RUBRIC" && (
            <div className="space-y-6">
              {/* Criterion 1 */}
              <div className="bg-[#FAF8FF] p-4 rounded-xl border border-[#EAEDFF]">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-900">
                    1. Conceptual Derivation &amp; Integral Limits
                  </label>
                  <span className="text-xs font-bold text-[#1D4ED8]">
                    {current.criteriaScores.derivation} / 10 Pts
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mb-3">
                  Evaluation of infinitesimal ring element definition, bounds of integration, and
                  radial density factoring.
                </p>
                <div className="grid grid-cols-4 gap-1.5 text-xs">
                  {[
                    { label: "Exemplary", val: 10 },
                    { label: "Proficient", val: 8 },
                    { label: "Developing", val: 5 },
                    { label: "Novice", val: 2 },
                  ].map((level) => (
                    <button
                      key={level.val}
                      onClick={() => updateCurrentScore("derivation", level.val)}
                      className={`py-2 px-1 text-center rounded-lg border text-[11px] font-semibold transition-all ${
                        current.criteriaScores.derivation === level.val
                          ? "bg-[#1D4ED8] text-white border-[#1D4ED8] shadow-sm"
                          : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {level.label} ({level.val})
                    </button>
                  ))}
                </div>
              </div>

              {/* Criterion 2 */}
              <div className="bg-[#FAF8FF] p-4 rounded-xl border border-[#EAEDFF]">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-900">
                    2. Physical Theorem Application (Parallel Axis &amp; Torque)
                  </label>
                  <span className="text-xs font-bold text-[#1D4ED8]">
                    {current.criteriaScores.theorems} / 10 Pts
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mb-3">
                  Correct correlation of net torque equation with exponential damping factor
                  asymptote.
                </p>
                <div className="grid grid-cols-4 gap-1.5 text-xs">
                  {[
                    { label: "Exemplary", val: 10 },
                    { label: "Proficient", val: 8 },
                    { label: "Developing", val: 5 },
                    { label: "Novice", val: 2 },
                  ].map((level) => (
                    <button
                      key={level.val}
                      onClick={() => updateCurrentScore("theorems", level.val)}
                      className={`py-2 px-1 text-center rounded-lg border text-[11px] font-semibold transition-all ${
                        current.criteriaScores.theorems === level.val
                          ? "bg-[#1D4ED8] text-white border-[#1D4ED8] shadow-sm"
                          : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {level.label} ({level.val})
                    </button>
                  ))}
                </div>
              </div>

              {/* Criterion 3 */}
              <div className="bg-[#FAF8FF] p-4 rounded-xl border border-[#EAEDFF]">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-900">
                    3. Mathematical Notation &amp; Dimensional Consistency
                  </label>
                  <span className="text-xs font-bold text-[#1D4ED8]">
                    {current.criteriaScores.precision} / 5 Pts
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mb-3">
                  Correct SI unit notation (rad/s², N·m, kg·m²) and clean algebraic reductions.
                </p>
                <div className="grid grid-cols-4 gap-1.5 text-xs">
                  {[
                    { label: "Exemplary", val: 5 },
                    { label: "Proficient", val: 4 },
                    { label: "Developing", val: 3 },
                    { label: "Novice", val: 1 },
                  ].map((level) => (
                    <button
                      key={level.val}
                      onClick={() => updateCurrentScore("precision", level.val)}
                      className={`py-2 px-1 text-center rounded-lg border text-[11px] font-semibold transition-all ${
                        current.criteriaScores.precision === level.val
                          ? "bg-[#1D4ED8] text-white border-[#1D4ED8] shadow-sm"
                          : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {level.label} ({level.val})
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Qualitative Feedback */}
          {activeTab === "FEEDBACK" && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-900 block mb-1.5">
                  Instructor Pedagogical Remarks (English / Amharic)
                </label>
                <textarea
                  rows={6}
                  value={current.feedback}
                  onChange={(e) => updateCurrentFeedback(e.target.value)}
                  placeholder="Enter constructive student feedback here..."
                  className="w-full text-xs text-slate-800 bg-[#FAF8FF] border border-[#EAEDFF] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent leading-relaxed"
                />
              </div>

              {/* Quick Preset Feedback Pills */}
              <div>
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-2">
                  Quick Commentary Templates
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Flawless integration methodology.",
                    "Check dimensional units in final formula.",
                    "Excellent application of parallel axis theorem.",
                    "Please review derivation of non-uniform density.",
                    "ትክክለኛ የሒሳብ ስሌት አካሄድ ነው፤ በዚሁ ቀጥልበት።",
                  ].map((preset, i) => (
                    <button
                      key={i}
                      onClick={() =>
                        updateCurrentFeedback(
                          current.feedback ? `${current.feedback} ${preset}` : preset
                        )
                      }
                      className="text-[11px] bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded-full transition-colors font-medium"
                    >
                      + {preset}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Similarity & AI Audit */}
          {activeTab === "SIMILARITY" && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs mb-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Original Work Verified (MoE EdTech Protocol)
                </div>
                <p className="text-xs text-emerald-700">
                  Similarity score is {current.similarityScore}%, well beneath the institutional 15%
                  scrutiny threshold.
                </p>
              </div>

              <div className="border border-slate-200 rounded-xl p-3 space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Document Fingerprint:</span>
                  <span className="font-mono text-slate-800">{current.scriptHash}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">National Fayda Match:</span>
                  <span className="font-mono text-emerald-700 font-semibold">100% Biometric Verified</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">AI Writing Probability:</span>
                  <span className="text-slate-700 font-semibold">1.2% (Likely Human Script)</span>
                </div>
              </div>
            </div>
          )}

          {/* Computed Score & Status Summary Banner */}
          <div className="mt-auto pt-6 border-t border-[#EAEDFF]">
            <div className="bg-[#FAF8FF] border border-[#EAEDFF] rounded-xl p-4 mb-4 flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500 block">
                  Weighted Evaluative Total
                </span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-2xl font-extrabold text-[#1D4ED8]">
                    {current.totalScore}
                  </span>
                  <span className="text-xs font-bold text-slate-400">/ 25 Pts</span>
                  <span className="text-xs font-bold text-emerald-600 ml-1">
                    ({Math.round((current.totalScore / 25) * 100)}%)
                  </span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-semibold text-slate-500 block">Letter Grade</span>
                <span className="inline-block mt-0.5 px-3 py-1 bg-blue-100 text-[#1D4ED8] rounded-lg font-extrabold text-lg">
                  {current.grade}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleSaveDraft}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs transition-colors shadow-sm"
              >
                <Save className="w-4 h-4 text-slate-500" />
                Save Draft
              </button>
              <button
                onClick={handlePublishGrade}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs transition-colors shadow-sm"
              >
                <Send className="w-4 h-4" />
                Publish to Gradebook
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
