"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Download,
  FileText,
  UploadCloud,
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
  ChevronRight,
  BookOpen,
  Award,
  Sparkles,
  ExternalLink
} from "lucide-react";

export default function StudentAssignmentDetailsPage() {
  const params = useParams();
  const assignmentId = (params?.assignmentId as string) || "ASG-PHY-112";

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#0F172A] p-4 lg:p-8 space-y-6 font-sans">
      {/* Header and Back navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EAEDFF] pb-4">
        <div>
          <nav className="text-xs text-slate-500 flex items-center gap-1.5 mb-1">
            <Link href="/student" className="hover:text-[#1D4ED8]">
              Student Portal
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <Link href="/student/assignments" className="hover:text-[#1D4ED8]">
              Assignments Locker
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="font-semibold text-slate-800">
              Screen 57: Assignment Specification
            </span>
          </nav>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Task 04: Rotational Mechanics &amp; Inertia
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 border border-rose-200">
              Due Tonight (23:59 EAT)
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Advanced Physics (PHYS-112) • Lead Instructor: Dr. Ermias Kebede • Grade 11-B Natural
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href={`/student/assignments/${assignmentId}/submit`}
            className="px-4 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-sm transition-colors"
          >
            <UploadCloud className="w-4 h-4" />
            Go to Submission Desk
          </Link>
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Assignment Specification & Instructions (7 Cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Overview & Instructions Card */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-base font-extrabold text-slate-900">Task Overview &amp; Prompt</h2>
              <span className="text-xs font-mono font-bold text-[#1D4ED8] bg-blue-50 px-2.5 py-1 rounded-lg">
                25 Evaluative Points
              </span>
            </div>

            <div className="prose prose-slate text-xs leading-relaxed space-y-3">
              <p>
                <strong>Learning Objective:</strong> Synthesize the concepts of continuous mass
                distribution, radial density gradients, and parallel axis theorems to derive exact
                analytical expressions for moment of inertia and time-dependent angular acceleration.
              </p>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-1 text-xs">Problem Specification:</h3>
                <p className="text-slate-700 italic">
                  &quot;Consider a thin circular disc of radius R whose mass density varies radially from
                  the center according to ρ(r) = ρ₀(1 - r/R). The disc is subjected to an external
                  retarding torque τ(t) = τ₀·e^(–λt). Derive the moment of inertia I about the central
                  perpendicular axis and formulate α(t). Validate your derivation using dimensional
                  analysis.&quot;
                </p>
              </div>

              <h4 className="font-bold text-slate-900 pt-2 text-xs">Submission Requirements:</h4>
              <ul className="list-disc pl-5 space-y-1 text-slate-700">
                <li>Handwritten derivations scanned as a clear single PDF document.</li>
                <li>SI units must be explicitly stated in each step.</li>
                <li>
                  Individual work only. Solutions will be screened via MoE Turnitin plagiarism hash.
                </li>
              </ul>
            </div>

            {/* Official Worksheet Attachment */}
            <div className="mt-4 p-4 rounded-xl border border-blue-200 bg-blue-50/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="w-8 h-8 text-[#1D4ED8]" />
                <div>
                  <div className="font-bold text-slate-900 text-xs">
                    PHYS112_Task04_Rotational_Mechanics_Brief.pdf
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Official MoE Curriculum Worksheet • 2.4 MB
                  </div>
                </div>
              </div>
              <button className="px-3 py-1.5 rounded-lg bg-white border border-blue-200 text-[#1D4ED8] hover:bg-blue-50 font-bold text-xs inline-flex items-center gap-1 shadow-sm">
                <Download className="w-3.5 h-3.5" />
                Download Brief
              </button>
            </div>
          </div>

          {/* Curricular Rubric Preview */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6">
            <h2 className="text-base font-extrabold text-slate-900 mb-1">
              Assessment Rubric Breakdown
            </h2>
            <p className="text-xs text-slate-500 mb-4">
              Your instructor will grade this task according to the following verified criteria:
            </p>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex justify-between font-bold text-slate-900 mb-1">
                  <span>1. Conceptual Derivation &amp; Integral Limits</span>
                  <span className="text-[#1D4ED8]">Max 10 Pts</span>
                </div>
                <p className="text-slate-600 text-[11px]">
                  Proper formulation of dm = 2π·r·ρ(r)·dr and rigorous integration from r=0 to R.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex justify-between font-bold text-slate-900 mb-1">
                  <span>2. Physical Theorem Application (Parallel Axis Theorem)</span>
                  <span className="text-[#1D4ED8]">Max 10 Pts</span>
                </div>
                <p className="text-slate-600 text-[11px]">
                  Application of Newton&apos;s second law for rotation and asymptotic damping behavior.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex justify-between font-bold text-slate-900 mb-1">
                  <span>3. Mathematical Notation &amp; Dimensional Precision</span>
                  <span className="text-[#1D4ED8]">Max 5 Pts</span>
                </div>
                <p className="text-slate-600 text-[11px]">
                  Dimensional homogeneity and correct SI units throughout algebraic steps.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Timeline & Submission Status (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4">
            <h2 className="text-base font-extrabold text-slate-900 border-b border-slate-100 pb-3">
              Submission Status
            </h2>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Submission State:</span>
                <span className="font-bold text-rose-600">Pending Submission</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Grading Status:</span>
                <span className="text-slate-700 font-medium">Not Graded</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Final Deadline:</span>
                <span className="font-bold text-slate-900">Megabit 27 (23:59 EAT)</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Late Policy:</span>
                <span className="text-slate-700 font-medium">-10% / day without clinic excusal</span>
              </div>
            </div>

            <Link
              href={`/student/assignments/${assignmentId}/submit`}
              className="w-full py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs inline-flex items-center justify-center gap-2 shadow-sm transition-colors mt-2"
            >
              <UploadCloud className="w-4 h-4" />
              Upload &amp; Submit Document
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
