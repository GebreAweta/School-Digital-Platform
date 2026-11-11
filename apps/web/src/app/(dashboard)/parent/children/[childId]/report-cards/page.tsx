"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  FileText,
  Printer,
  Download,
  Award,
  Calendar,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  Eye,
  X
} from "lucide-react";

export default function ParentChildReportCardsPage() {
  const params = useParams();
  const childId = (params?.childId as string) || "child-1";

  const [previewOpen, setPreviewOpen] = useState(false);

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
              Screen 30 / Screen 70: Official Term Report Cards
            </span>
          </nav>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Official Report Cards &amp; Transcripts
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
              MoE Verified Documents
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Certified digital transcripts bearing FDRE Ministry of Education cryptographic signature and QR verification.
          </p>
        </div>

        <button
          onClick={() => setPreviewOpen(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs shadow-sm transition-colors"
        >
          <Eye className="w-4 h-4" />
          Preview Latest Term Card
        </button>
      </div>

      {/* Available Report Cards Ledger */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          {
            term: "Academic Year 2018 E.C. — Semester I",
            termAm: "2018 ዓ.ም የመጀመሪያው ሰሚስተር",
            gpa: "3.90 / 4.00",
            rank: "1st of 48",
            conduct: "A (Exemplary)",
            status: "CERTIFIED",
            issuedAt: "Tir 28, 2018 E.C. (Feb 5, 2026)",
            docHash: "#MOE-7721-AMPSS",
          },
          {
            term: "Academic Year 2017 E.C. — Semester II (Grade 9)",
            termAm: "2017 ዓ.ም ሁለተኛው ሰሚስተር (9ኛ ክፍል)",
            gpa: "3.85 / 4.00",
            rank: "2nd of 48",
            conduct: "A (Exemplary)",
            status: "ARCHIVED",
            issuedAt: "Sene 30, 2017 E.C. (July 7, 2025)",
            docHash: "#MOE-6612-AMPSS",
          },
        ].map((rc, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 flex flex-col justify-between hover:shadow-md transition-shadow"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {rc.status}
                </span>
                <span className="font-mono text-xs text-slate-400">{rc.docHash}</span>
              </div>

              <h3 className="text-base font-bold text-slate-900">{rc.term}</h3>
              <p className="text-xs text-slate-500 font-medium">{rc.termAm}</p>

              <div className="grid grid-cols-3 gap-2 my-4 p-3 bg-slate-50 rounded-xl text-center text-xs">
                <div>
                  <div className="font-extrabold text-[#1D4ED8] text-base">{rc.gpa}</div>
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">GPA</div>
                </div>
                <div>
                  <div className="font-extrabold text-slate-900 text-base">{rc.rank}</div>
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Rank</div>
                </div>
                <div>
                  <div className="font-extrabold text-emerald-600 text-base">{rc.conduct}</div>
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Conduct</div>
                </div>
              </div>

              <p className="text-[11px] text-slate-400">Issued: {rc.issuedAt}</p>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => setPreviewOpen(true)}
                className="text-xs font-semibold text-[#1D4ED8] hover:underline flex items-center gap-1"
              >
                <Eye className="w-3.5 h-3.5" />
                View Gazette Preview
              </button>

              <button
                onClick={() => window.print()}
                className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs inline-flex items-center gap-1 shadow-sm transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-slate-500" />
                Download PDF
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Official Parchment Preview Modal */}
      {previewOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
            {/* Parchment Official Card Container */}
            <div className="border-4 border-double border-slate-800 p-6 rounded-xl bg-[#FFFDF9] text-slate-900 font-serif space-y-5">
              <div className="text-center border-b-2 border-slate-900 pb-4">
                <h3 className="text-xs uppercase tracking-widest font-sans font-bold text-slate-600">
                  Federal Democratic Republic of Ethiopia • Ministry of Education
                </h3>
                <h2 className="text-xl font-extrabold tracking-tight mt-1 text-slate-900">
                  Addis Model Preparatory &amp; Secondary School
                </h2>
                <p className="text-xs font-sans text-slate-500 mt-0.5">
                  Official Student Academic Record &amp; Term Report Card
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs font-sans">
                <div>
                  <span className="text-slate-500">Student Name:</span>{" "}
                  <strong>Abebe Bekele (አበበ በቀለ)</strong>
                </div>
                <div>
                  <span className="text-slate-500">Student ID:</span>{" "}
                  <strong>AMPSS-2026-0412</strong>
                </div>
                <div>
                  <span className="text-slate-500">Grade &amp; Section:</span>{" "}
                  <strong>Grade 10-A (General)</strong>
                </div>
                <div>
                  <span className="text-slate-500">Academic Year:</span>{" "}
                  <strong>2018 E.C. (Semester I)</strong>
                </div>
              </div>

              <div className="py-2 border-y border-slate-300 font-sans text-xs">
                <div className="flex justify-between py-1 border-b border-slate-100 font-bold">
                  <span>Cumulative Grade Point Average (GPA):</span>
                  <span className="text-[#1D4ED8]">3.90 / 4.00</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100 font-bold">
                  <span>Class Rank:</span>
                  <span>1st of 48 Enrolled Scholars</span>
                </div>
                <div className="flex justify-between py-1 font-bold">
                  <span>Student Behavioral Conduct Rating:</span>
                  <span className="text-emerald-700">A (Exemplary Moral Discipline)</span>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between text-xs font-sans text-slate-500">
                <div>
                  <div className="font-bold text-slate-800">Dr. Solomon Tefera</div>
                  <div>Principal / Academic Dean</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-[10px] text-slate-400">
                    QR Hash: #MOE-7721-AMPSS
                  </div>
                  <div className="text-emerald-700 font-bold">Official Seal Affixed</div>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 mt-4">
              <button
                onClick={() => setPreviewOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs hover:bg-slate-50"
              >
                Close Preview
              </button>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-sm"
              >
                <Printer className="w-4 h-4" />
                Print Official Transcript
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
