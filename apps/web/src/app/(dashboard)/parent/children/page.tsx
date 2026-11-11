"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Users,
  ShieldCheck,
  ChevronRight,
  ArrowRight,
  Plus,
  Calendar,
  Award,
  BookOpen,
  Phone,
  CheckCircle2,
  X
} from "lucide-react";

interface ChildRecord {
  id: string;
  nameEn: string;
  nameAm: string;
  grade: string;
  section: string;
  stream: string;
  studentId: string;
  faydaId: string;
  homeroomTeacher: string;
  attendancePct: number;
  termGpa: number;
  status: "ENROLLED" | "ALUMNI" | "SUSPENDED";
  avatarUrl: string;
}

const initialChildren: ChildRecord[] = [
  {
    id: "child-1",
    nameEn: "Abebe Bekele",
    nameAm: "አበበ በቀለ",
    grade: "Grade 10",
    section: "10-A",
    stream: "General Secondary",
    studentId: "AMPSS-2026-0412",
    faydaId: "FIN-3312-9904",
    homeroomTeacher: "Tr. Meron Tesfaye",
    attendancePct: 98.2,
    termGpa: 3.88,
    status: "ENROLLED",
    avatarUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: "child-2",
    nameEn: "Bilen Bekele",
    nameAm: "ቢለን በቀለ",
    grade: "Grade 12",
    section: "12-A",
    stream: "Natural Sciences",
    studentId: "AMPSS-2024-0105",
    faydaId: "FIN-1124-7718",
    homeroomTeacher: "Dr. Solomon Kebede",
    attendancePct: 99.1,
    termGpa: 3.94,
    status: "ENROLLED",
    avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
  },
];

export default function ParentChildrenPage() {
  const [children, setChildren] = useState<ChildRecord[]>(initialChildren);
  const [isLinkModalOpen, setIsLinkModalOpen] = useState(false);
  const [faydaInput, setFaydaInput] = useState("");
  const [notification, setNotification] = useState<string | null>(null);

  const handleLinkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!faydaInput) return;

    setNotification(
      `Biometric verification request for Fayda ID ${faydaInput} dispatched to National ID Authority (NIDP).`
    );
    setIsLinkModalOpen(false);
    setFaydaInput("");
    setTimeout(() => setNotification(null), 4000);
  };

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
            <span className="font-semibold text-slate-800">
              Screen 65: Verified Children &amp; Wards Directory
            </span>
          </nav>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              My Children &amp; Wards
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
              {children.length} Enrolled Scholars
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Guardian: Ato Bekele Wolde • National Fayda Verified Family Registry
          </p>
        </div>

        <button
          onClick={() => setIsLinkModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          Link Child via Biometric Fayda ID
        </button>
      </div>

      {notification && (
        <div className="bg-emerald-600 text-white text-xs font-medium py-2.5 px-4 rounded-xl flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            {notification}
          </div>
          <button onClick={() => setNotification(null)} className="text-white hover:text-emerald-100">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Children Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {children.map((child) => (
          <div
            key={child.id}
            className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 flex flex-col justify-between hover:shadow-md transition-shadow"
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-4">
                  <img
                    src={child.avatarUrl}
                    alt={child.nameEn}
                    className="w-16 h-16 rounded-full object-cover ring-4 ring-blue-50"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {child.nameEn}
                    </h3>
                    <p className="text-xs text-slate-500 font-semibold">{child.nameAm}</p>
                    <div className="mt-1 flex items-center gap-2 text-xs">
                      <span className="font-bold text-[#1D4ED8] bg-blue-50 px-2 py-0.5 rounded">
                        {child.grade} • {child.section}
                      </span>
                      <span className="text-slate-500">{child.stream}</span>
                    </div>
                  </div>
                </div>

                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {child.status}
                </span>
              </div>

              {/* Data attributes table */}
              <div className="p-4 bg-[#FAF8FF] rounded-xl border border-[#EAEDFF] text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Student ID:</span>
                  <span className="font-mono font-bold text-slate-800">{child.studentId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">National Fayda ID:</span>
                  <span className="font-mono font-bold text-emerald-700">{child.faydaId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Homeroom Teacher:</span>
                  <span className="font-semibold text-slate-800">{child.homeroomTeacher}</span>
                </div>
              </div>

              {/* Vital metrics */}
              <div className="grid grid-cols-2 gap-3 mt-4 text-center">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="text-xl font-black text-[#1D4ED8]">
                    {child.termGpa.toFixed(2)}
                  </div>
                  <div className="text-[10px] text-slate-500 uppercase font-semibold mt-0.5">
                    Cumulative GPA
                  </div>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="text-xl font-black text-emerald-600">
                    {child.attendancePct}%
                  </div>
                  <div className="text-[10px] text-slate-500 uppercase font-semibold mt-0.5">
                    Attendance Record
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Navigation shortcuts */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
              <Link
                href={`/parent/children/${child.id}/attendance`}
                className="text-xs font-semibold text-slate-600 hover:text-[#1D4ED8]"
              >
                Attendance
              </Link>
              <Link
                href={`/parent/children/${child.id}/grades`}
                className="text-xs font-semibold text-slate-600 hover:text-[#1D4ED8]"
              >
                Grades
              </Link>
              <Link
                href={`/parent/children/${child.id}/report-cards`}
                className="text-xs font-semibold text-slate-600 hover:text-[#1D4ED8]"
              >
                Report Cards
              </Link>
              <Link
                href={`/parent/children/${child.id}`}
                className="px-3.5 py-1.5 rounded-lg bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs inline-flex items-center gap-1 shadow-sm transition-colors"
              >
                <span>Full Dossier</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Link Child Modal */}
      {isLinkModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">
                Link Ward via National Fayda ID
              </h3>
              <button
                onClick={() => setIsLinkModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleLinkSubmit} className="space-y-4 mt-4 text-xs">
              <p className="text-slate-600 leading-relaxed">
                Enter your child&apos;s 12-digit Ethiopian National Fayda ID (FIN). A one-time
                biometric verification passcode will be sent to the guardian phone on file with NIDP.
              </p>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  National Fayda ID (FIN) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. FIN-4421-9908"
                  value={faydaInput}
                  onChange={(e) => setFaydaInput(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-white font-mono"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsLinkModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold shadow-sm"
                >
                  Verify &amp; Link
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
