"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  UploadCloud,
  FileText,
  CheckCircle2,
  X,
  AlertTriangle,
  Clock,
  ShieldCheck,
  Send,
  ChevronRight,
  Eye,
  Info,
  Check
} from "lucide-react";

export default function StudentAssignmentSubmitPage() {
  const params = useParams();
  const router = useRouter();
  const assignmentId = (params?.assignmentId as string) || "ASG-PHY-112";

  const [selectedFile, setSelectedFile] = useState<{
    name: string;
    sizeMb: number;
    type: string;
  } | null>({
    name: "PHYS112_Task04_DawitKassa.pdf",
    sizeMb: 3.8,
    type: "application/pdf",
  });
  const [studentNotes, setStudentNotes] = useState("");
  const [honorCodeChecked, setHonorCodeChecked] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile || !honorCodeChecked) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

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
            <Link href="/student/assignments" className="hover:text-[#1D4ED8]">
              Assignments Locker
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="font-semibold text-slate-800">
              Screen 36: Assignment Submission Desk
            </span>
          </nav>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Submit Task 04: Rotational Mechanics
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 border border-rose-200">
              Deadline: Tonight 23:59 EAT
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Student: Dawit Kassa Hailu (ዳዊት ካሣ ኃይሉ) • ID: AMPSS-2018-0442 • Grade 11-B Natural
          </p>
        </div>

        <Link
          href={`/student/assignments/${assignmentId}`}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs shadow-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Review Task Brief
        </Link>
      </div>

      {isSubmitted ? (
        <div className="max-w-xl mx-auto bg-white rounded-3xl border border-emerald-200 shadow-lg p-8 text-center space-y-4 animate-in fade-in zoom-in-95">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-xl font-extrabold text-slate-900">
            Work Submitted Successfully!
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Your script has been securely deposited to the institutional vault and queued for
            Dr. Ermias Kebede&apos;s evaluation. A cryptographic timestamp has been logged.
          </p>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-left text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-500">File Name:</span>
              <span className="font-mono text-slate-800 font-semibold">
                {selectedFile?.name}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Submitted Timestamp:</span>
              <span className="text-slate-800 font-semibold">
                Megabit 27, 2018 E.C. (18:42 EAT)
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">MoE Integrity Hash:</span>
              <span className="font-mono text-[11px] text-emerald-700 font-semibold">
                #9FA-4421-B882-VERIFIED
              </span>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-center gap-3">
            <Link
              href="/student/assignments"
              className="px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs transition-colors shadow-sm"
            >
              Return to Assignments Locker
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="max-w-3xl mx-auto space-y-6">
          {/* File Upload Zone */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4">
            <h2 className="text-base font-extrabold text-slate-900">
              1. Document Upload (PDF / High-Resolution Scan)
            </h2>
            <p className="text-xs text-slate-500">
              Upload your complete handwritten derivation or typed report. PDF format preferred (Max
              50MB).
            </p>

            {selectedFile ? (
              <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#1D4ED8] flex items-center justify-center font-bold">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 text-xs">{selectedFile.name}</div>
                    <div className="text-[11px] text-slate-500">
                      {selectedFile.sizeMb} MB • Ready for submission
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedFile(null)}
                    className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors"
                    title="Remove file"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div
                onClick={() =>
                  setSelectedFile({
                    name: "PHYS112_Task04_DawitKassa.pdf",
                    sizeMb: 3.8,
                    type: "application/pdf",
                  })
                }
                className="border-2 border-dashed border-slate-300 hover:border-[#1D4ED8] rounded-2xl p-8 text-center bg-slate-50 hover:bg-blue-50/30 transition-all cursor-pointer"
              >
                <UploadCloud className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                <span className="font-bold text-slate-800 text-xs block">
                  Click to choose file or drag &amp; drop scan
                </span>
                <span className="text-[11px] text-slate-400 mt-1 block">
                  Supported formats: PDF, DOCX, JPG, PNG (Max 50MB)
                </span>
              </div>
            )}
          </div>

          {/* Student Commentary Notes */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-3">
            <h2 className="text-base font-extrabold text-slate-900">
              2. Student Submission Notes (Optional)
            </h2>
            <textarea
              rows={4}
              value={studentNotes}
              onChange={(e) => setStudentNotes(e.target.value)}
              placeholder="Provide any additional comments, clarification on intermediate integration assumptions, or references used..."
              className="w-full text-xs text-slate-800 bg-[#FAF8FF] border border-[#EAEDFF] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-white"
            />
          </div>

          {/* Honor Code & Plagiarism Declaration */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4">
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="honorCode"
                checked={honorCodeChecked}
                onChange={(e) => setHonorCodeChecked(e.target.checked)}
                className="w-4 h-4 mt-0.5 rounded border-slate-300 text-[#1D4ED8] focus:ring-[#1D4ED8]"
              />
              <label htmlFor="honorCode" className="text-xs text-slate-700 leading-relaxed cursor-pointer">
                <strong>Academic Integrity &amp; Sovereign Honor Pledge:</strong> I declare that
                this work represents my individual mathematical derivation and academic effort. I
                have not engaged in unauthorized plagiarism or illicit AI-assisted code injection. I
                understand that scripts are verified via national MoE Turnitin hashing.
              </label>
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-slate-100">
              <span className="text-[11px] text-slate-400 flex items-center gap-1 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                FDRE MoE Secure Gateway Enabled
              </span>

              <button
                type="submit"
                disabled={!selectedFile || !honorCodeChecked || isSubmitting}
                className="px-6 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs inline-flex items-center gap-2 shadow-md disabled:opacity-50 disabled:pointer-events-none transition-all"
              >
                {isSubmitting ? (
                  <span>Encrypting &amp; Uploading...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Assignment Final</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
