"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  User,
  ShieldCheck,
  Calendar,
  Phone,
  Mail,
  MapPin,
  Award,
  BookOpen,
  Lock,
  ChevronRight,
  Download,
  CheckCircle2,
  AlertCircle,
  FileText,
  Printer,
  Sparkles,
  Layers
} from "lucide-react";

export default function StudentProfilePage() {
  const [notification, setNotification] = useState<string | null>(null);

  const handleUpdateContactRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setNotification(
      "Contact information update request submitted to Institutional Registrar for verification."
    );
    setTimeout(() => setNotification(null), 4000);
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
            <span className="font-semibold text-slate-800">
              Screen 08 / Screen 63: Student Academic Dossier &amp; Registry
            </span>
          </nav>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Scholar Dossier &amp; Verified Registry
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
              FDRE Fayda NIDP Verified
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Official secondary educational registry profile under Addis Model Preparatory &amp; Secondary School.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs transition-colors shadow-sm"
          >
            <Printer className="w-4 h-4 text-slate-500" />
            Print Official Dossier
          </button>
        </div>
      </div>

      {notification && (
        <div className="bg-emerald-600 text-white text-xs font-medium py-2.5 px-4 rounded-xl flex items-center gap-2 shadow-sm">
          <CheckCircle2 className="w-4 h-4" />
          {notification}
        </div>
      )}

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Identity & Guardian Profile (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Scholar ID Card */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 text-center space-y-4">
            <div className="relative inline-block mx-auto">
              <img
                src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=240&auto=format&fit=crop&q=80"
                alt="Dawit Kassa Hailu"
                className="w-28 h-28 rounded-full object-cover mx-auto ring-4 ring-blue-100 shadow-md"
              />
              <span className="absolute bottom-1 right-1 p-1.5 rounded-full bg-emerald-600 text-white ring-2 ring-white">
                <ShieldCheck className="w-4 h-4" />
              </span>
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Dawit Kassa Hailu
              </h2>
              <p className="text-sm text-slate-500 font-semibold">ዳዊት ካሣ ኃይሉ</p>
              <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#1D4ED8] font-bold text-xs">
                Grade 11-B Natural Sciences
              </div>
            </div>

            <div className="p-4 bg-[#FAF8FF] rounded-2xl border border-[#EAEDFF] text-left text-xs space-y-2.5">
              <div className="flex justify-between">
                <span className="text-slate-500">Student ID:</span>
                <span className="font-mono font-bold text-slate-900">AMPSS-2018-0442</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">National Fayda ID:</span>
                <span className="font-mono font-bold text-emerald-700">FIN-8821-4402</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Birthdate:</span>
                <span className="font-medium text-slate-800">
                  Tikimt 14, 2002 E.C. (Oct 24, 2009 G.C.)
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Gender:</span>
                <span className="font-medium text-slate-800">Male (ወንድ)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Academic Cohort:</span>
                <span className="font-medium text-slate-800">2018 E.C. Matriculation</span>
              </div>
            </div>
          </div>

          {/* Guardian & Emergency Contacts */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4">
            <h3 className="text-sm font-extrabold text-slate-900 border-b border-slate-100 pb-2">
              Parent &amp; Guardian Association
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div className="font-bold text-slate-900">W/ro Almaz Worku (ወ/ሮ አልማዝ ወርቁ)</div>
                <div className="text-[11px] text-slate-500 font-medium">
                  Primary Guardian • Mother
                </div>
                <div className="mt-2 text-slate-700 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  +251 91 190 4452
                </div>
                <div className="mt-1 text-slate-700 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  Bole Sub-City, Woreda 03, House #412
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div className="font-bold text-slate-900">Ato Kassa Hailu (አቶ ካሣ ኃይሉ)</div>
                <div className="text-[11px] text-slate-500 font-medium">
                  Secondary Contact • Father
                </div>
                <div className="mt-2 text-slate-700 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  +251 92 411 9904
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Academic Ledger & Security Boundaries (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Academic Overview */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-extrabold text-slate-900">
                Academic Standing &amp; Honors
              </h3>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg">
                Dean&apos;s Honor List
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 bg-[#FAF8FF] rounded-xl border border-[#EAEDFF]">
                <div className="text-2xl font-black text-[#1D4ED8]">3.92</div>
                <div className="text-[11px] font-semibold text-slate-500 uppercase mt-0.5">
                  Cumulative GPA
                </div>
              </div>
              <div className="p-3 bg-[#FAF8FF] rounded-xl border border-[#EAEDFF]">
                <div className="text-2xl font-black text-purple-600">2nd</div>
                <div className="text-[11px] font-semibold text-slate-500 uppercase mt-0.5">
                  Cohort Rank (40)
                </div>
              </div>
              <div className="p-3 bg-[#FAF8FF] rounded-xl border border-[#EAEDFF]">
                <div className="text-2xl font-black text-emerald-600">96.8%</div>
                <div className="text-[11px] font-semibold text-slate-500 uppercase mt-0.5">
                  Attendance Tier
                </div>
              </div>
            </div>

            <div className="space-y-2 text-xs pt-2">
              <h4 className="font-bold text-slate-800">MoE Curriculum Prequisites:</h4>
              <div className="p-3 bg-slate-50 rounded-xl space-y-1 text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Grade 10 National EGSECE Examination Passed (GPA 3.86)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Natural Sciences Stream Placement Certified by Regional Education Bureau</span>
                </div>
              </div>
            </div>
          </div>

          {/* Security & Access Protection Notice */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
              <Lock className="w-4 h-4 text-[#1D4ED8]" />
              Institutional Security &amp; Access Boundary
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              In compliance with Federal Democratic Republic of Ethiopia Ministry of Education
              regulations, core academic records (enrollment status, grades, exam transcripts, and
              disciplinary ledger) are cryptographically immutable and cannot be altered by student
              accounts.
            </p>

            <form onSubmit={handleUpdateContactRequest} className="pt-2 border-t border-slate-100 space-y-3">
              <h4 className="text-xs font-bold text-slate-800">
                Request Contact Information Update
              </h4>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="text-slate-500 block mb-1">New Mobile Number</label>
                  <input
                    type="tel"
                    placeholder="+251 9..."
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                  />
                </div>
                <div>
                  <label className="text-slate-500 block mb-1">Residential Sub-City / Woreda</label>
                  <input
                    type="text"
                    placeholder="e.g. Yeka Sub-City"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs shadow-sm transition-colors"
                >
                  Submit Update Request
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
