"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Printer,
  Edit,
  ShieldCheck,
  QrCode,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileText,
  User,
  Users,
  Building,
  GraduationCap,
  Sparkles,
  Fingerprint,
  ChevronRight,
  Briefcase,
  Layers,
  Check
} from "lucide-react";

export default function TeacherProfilePage() {
  const params = useParams();
  const router = useRouter();
  const teacherId = (params?.teacherId as string) || "TEA-ET-0412";

  const [activeTab, setActiveTab] = useState<"overview" | "schedule" | "assessments" | "credentials">("overview");

  // Mock comprehensive teacher profile
  const teacher = {
    id: teacherId,
    nameEn: "Dr. Ermias Kebede",
    nameAm: "ዶ/ር ኤርሚያስ ከበደ",
    staffId: "TEA-ET-0412",
    moeLicense: "LIC-ET-AA-9982",
    faydaId: "FAN-ET-4190-2210-99",
    faydaVerified: true,
    department: "Natural Sciences",
    role: "Head of Natural Sciences • Senior Physics Lecturer",
    employmentType: "Full-Time Tenured",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
    phone: "+251 91 140 2231",
    email: "ermias.kebede@adismomodel.edu.et",
    office: "Science Faculty Block B, Office Room 204",
    officeExt: "Ext. 2041",
    workloadHrs: 18,
    sectionsCount: 3,
    studentsCount: 138,
    punctualityRate: "99.2%",
    serviceYears: "8 Years at Addis Model",
    spouseContact: "W/ro Martha Tefera (+251 91 223 9988)",
  };

  const scheduleGrid = [
    { period: "Period 1 (08:30 - 09:15)", mon: "11-A Physics", tue: "12-A Adv. Physics", wed: "11-B Physics", thu: "12-A Adv. Physics", fri: "Dept. Assembly" },
    { period: "Period 2 (09:20 - 10:05)", mon: "11-A Physics", tue: "11-B Physics", wed: "Office Hours", thu: "11-A Lab Practicum", fri: "12-A Adv. Physics" },
    { period: "Period 3 (10:10 - 10:55)", mon: "Planning", tue: "11-A Physics", wed: "12-A Adv. Physics", thu: "11-B Lab Practicum", fri: "11-B Physics" },
    { period: "Period 4 (11:15 - 12:00)", mon: "12-A Adv. Physics", tue: "Office Hours", wed: "11-A Physics", thu: "Planning", fri: "STEM Club Mentoring" },
    { period: "Period 5 (13:30 - 14:15)", mon: "11-B Physics", tue: "Dept Admin", wed: "12-A Adv. Physics", thu: "12-A Adv. Physics", fri: "Faculty Senate" },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24">
      {/* Top Header & Breadcrumbs */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-20 px-4 sm:px-8 py-3.5 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/admin/teachers"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span>Faculty</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span>Natural Sciences</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-slate-800 font-semibold">{teacher.staffId}</span>
              </div>
              <h1 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
                Teacher Sovereign Dossier
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
                  MoE Licensed
                </span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-sm transition-colors"
            >
              <Printer className="w-3.5 h-3.5 text-slate-500" />
              <span>Print Teaching Dossier</span>
            </button>
            <button
              onClick={() => alert(`Editing profile for ${teacher.nameEn}`)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-colors"
            >
              <Edit className="w-3.5 h-3.5" />
              <span>Edit Faculty Record</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-6">
        {/* Profile Banner Card */}
        <div className="relative bg-white rounded-2xl border border-slate-200 p-6 shadow-sm overflow-hidden mb-6">
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-gradient-to-br from-blue-100/60 via-teal-100/40 to-transparent blur-3xl pointer-events-none" />

          <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="relative">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-slate-200 shadow-md bg-slate-100">
                  <img
                    src={teacher.avatar}
                    alt={teacher.nameEn}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold shadow-sm flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Active Faculty
                </span>
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                    {teacher.nameEn}
                  </h2>
                  <span className="text-xl font-medium text-slate-500 font-title">
                    / {teacher.nameAm}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-100">
                    {teacher.department}
                  </span>
                </div>

                <p className="text-xs text-slate-600 font-medium">
                  {teacher.role} • {teacher.employmentType}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-mono font-medium">
                    <Fingerprint className="w-3.5 h-3.5 text-blue-600" />
                    FAN: {teacher.faydaId}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-mono font-medium">
                    <Award className="w-3.5 h-3.5 text-amber-500" />
                    MoE License: {teacher.moeLicense}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick KPI stats in header */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <div className="text-center px-3 py-1.5">
                <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">Workload</p>
                <p className="text-xl font-bold text-blue-600 font-mono">{teacher.workloadHrs}h</p>
                <p className="text-[10px] text-slate-500">Cap: 22h / wk</p>
              </div>
              <div className="text-center px-3 py-1.5 border-l border-slate-200">
                <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">Sections</p>
                <p className="text-xl font-bold text-slate-900 font-mono">{teacher.sectionsCount}</p>
                <p className="text-[10px] text-blue-600 font-medium">11-A, 11-B, 12-A</p>
              </div>
              <div className="text-center px-3 py-1.5 border-l border-slate-200">
                <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">Students</p>
                <p className="text-xl font-bold text-teal-600 font-mono">{teacher.studentsCount}</p>
                <p className="text-[10px] text-slate-500">Enrolled</p>
              </div>
              <div className="text-center px-3 py-1.5 border-l border-slate-200">
                <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">Promptness</p>
                <p className="text-xl font-bold text-emerald-600 font-mono">{teacher.punctualityRate}</p>
                <p className="text-[10px] text-emerald-600 font-medium">Turnstile Synced</p>
              </div>
            </div>
          </div>
        </div>

        {/* 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT COLUMN: Identity, Verification & Institutional Station (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            {/* 1. Fayda National Biometric ID Card Preview */}
            <div className="relative bg-white rounded-2xl border border-slate-200 p-5 shadow-sm overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Fingerprint className="w-5 h-5 text-blue-600" />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-800">
                    National Fayda Digital ID
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold border border-emerald-200 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  INSA Validated
                </span>
              </div>

              <div className="bg-slate-50 rounded-xl p-3.5 flex items-center gap-4 mb-4 border border-slate-100">
                <div className="w-16 h-16 bg-white p-1 rounded-lg border border-slate-200 flex items-center justify-center shrink-0">
                  <QrCode className="w-14 h-14 text-slate-800" />
                </div>
                <div className="space-y-1 min-w-0">
                  <p className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">Teacher FAN ID</p>
                  <p className="text-xs font-bold text-slate-900 font-mono truncate">{teacher.faydaId}</p>
                  <p className="text-[10px] text-slate-500">Issued by National ID Program (NIDP)</p>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Civil Status:</span>
                  <span className="font-semibold text-slate-800">Verified Citizen</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Licensing Registry:</span>
                  <span className="font-mono text-emerald-700 font-bold">MoE-LIC-9982-A</span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="text-slate-500">INSA Signature:</span>
                  <span className="font-mono text-[10px] text-slate-400 truncate max-w-[150px]">
                    fa890123...491b
                  </span>
                </div>
              </div>
            </div>

            {/* 2. Official Academic Credentials */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2.5">
                <GraduationCap className="w-4 h-4 text-blue-600" />
                Academic Degrees & Certification
              </h3>

              <div className="space-y-3 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/70 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-slate-900">Ph.D. in Applied Physics</p>
                    <span className="text-[10px] font-mono text-slate-500">2014</span>
                  </div>
                  <p className="text-slate-600">Addis Ababa University • Faculty of Science</p>
                  <p className="text-[10px] text-emerald-700 font-medium">Dissertation on Quantum Semiconductor Systems</p>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/70 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-slate-900">M.Sc. in Solid State Physics</p>
                    <span className="text-[10px] font-mono text-slate-500">2009</span>
                  </div>
                  <p className="text-slate-600">Addis Ababa University</p>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/70 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-slate-900">B.Ed. in Secondary Physics Education</p>
                    <span className="text-[10px] font-mono text-slate-500">2005</span>
                  </div>
                  <p className="text-slate-600">Bahir Dar University • Distinction</p>
                </div>
              </div>
            </div>

            {/* 3. Duty Station & Emergency Contacts */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2.5">
                <Building className="w-4 h-4 text-blue-600" />
                Station & Contacts
              </h3>

              <div className="space-y-2 text-xs text-slate-600">
                <div className="flex items-center gap-2 py-1 border-b border-slate-100">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>{teacher.office} ({teacher.officeExt})</span>
                </div>
                <div className="flex items-center gap-2 py-1 border-b border-slate-100">
                  <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="font-mono text-slate-800 font-semibold">{teacher.phone}</span>
                </div>
                <div className="flex items-center gap-2 py-1 border-b border-slate-100">
                  <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>{teacher.email}</span>
                </div>
                <div className="py-1">
                  <p className="text-[11px] text-slate-500">Emergency Contact (Spouse):</p>
                  <p className="font-medium text-slate-800">{teacher.spouseContact}</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Teaching Workload, Timetable & Performance (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            {/* Subject Allocations Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 sm:p-5 flex items-center justify-between bg-slate-50/80 border-b border-slate-200">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Teaching Workload & Subject Allocations
                  </h3>
                  <p className="text-xs text-slate-500">
                    Academic Year 2018 E.C. • 18 Total Contact Periods
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                  Full Workload (100%)
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-100/70 text-slate-600 font-semibold uppercase tracking-wider text-[11px] border-b border-slate-200">
                      <th className="py-3 px-4">Subject & Code</th>
                      <th className="py-3 px-3">Class Section</th>
                      <th className="py-3 px-3 text-right">Periods / Wk</th>
                      <th className="py-3 px-3 text-right">Enrolled Students</th>
                      <th className="py-3 px-4">Room / Lab</th>
                      <th className="py-3 px-4 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800">
                    <tr className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-4">
                        <p className="font-bold text-slate-900">Physics (General)</p>
                        <p className="text-[10px] text-slate-500 font-mono">PHYS-11</p>
                      </td>
                      <td className="py-3 px-3 font-semibold text-blue-600">Grade 11-A</td>
                      <td className="py-3 px-3 text-right font-mono font-bold">6 hrs</td>
                      <td className="py-3 px-3 text-right font-mono">45</td>
                      <td className="py-3 px-4">Science Lab B-02</td>
                      <td className="py-3 px-4 text-center">
                        <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                          Active
                        </span>
                      </td>
                    </tr>

                    <tr className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-4">
                        <p className="font-bold text-slate-900">Physics (General)</p>
                        <p className="text-[10px] text-slate-500 font-mono">PHYS-11</p>
                      </td>
                      <td className="py-3 px-3 font-semibold text-blue-600">Grade 11-B</td>
                      <td className="py-3 px-3 text-right font-mono font-bold">6 hrs</td>
                      <td className="py-3 px-3 text-right font-mono">45</td>
                      <td className="py-3 px-4">Science Lab B-02</td>
                      <td className="py-3 px-4 text-center">
                        <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                          Active
                        </span>
                      </td>
                    </tr>

                    <tr className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-4">
                        <p className="font-bold text-slate-900">Advanced EUEE Physics</p>
                        <p className="text-[10px] text-slate-500 font-mono">PHYS-12</p>
                      </td>
                      <td className="py-3 px-3 font-semibold text-purple-700">Grade 12-A</td>
                      <td className="py-3 px-3 text-right font-mono font-bold">6 hrs</td>
                      <td className="py-3 px-3 text-right font-mono">48</td>
                      <td className="py-3 px-4">Lecture Hall 3</td>
                      <td className="py-3 px-4 text-center">
                        <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                          Active
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Weekly Timetable Grid */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  Weekly Teaching Schedule Micro-Grid
                </h3>
                <span className="text-xs text-slate-500 font-medium">Monday — Friday</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-600 font-semibold text-[11px] border-b border-slate-200">
                      <th className="py-2.5 px-3">Time Period</th>
                      <th className="py-2.5 px-3">Mon (ሰኞ)</th>
                      <th className="py-2.5 px-3">Tue (ማክሰኞ)</th>
                      <th className="py-2.5 px-3">Wed (ረቡዕ)</th>
                      <th className="py-2.5 px-3">Thu (ሐሙስ)</th>
                      <th className="py-2.5 px-3">Fri (አርብ)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-[11px]">
                    {scheduleGrid.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/60">
                        <td className="py-2.5 px-3 font-mono font-medium text-slate-500 whitespace-nowrap">
                          {row.period}
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-blue-700">{row.mon}</td>
                        <td className="py-2.5 px-3 font-semibold text-purple-700">{row.tue}</td>
                        <td className="py-2.5 px-3 font-semibold text-blue-700">{row.wed}</td>
                        <td className="py-2.5 px-3 font-semibold text-slate-700">{row.thu}</td>
                        <td className="py-2.5 px-3 font-semibold text-teal-700">{row.fri}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Assessment & Gradebook Submission Status */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Assessment & Gradebook Submission Governance
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 bg-emerald-50/70 rounded-xl border border-emerald-100 space-y-1">
                  <div className="flex items-center justify-between text-emerald-800 font-bold">
                    <span>Continuous Assessment (40%)</span>
                    <Check className="w-4 h-4 text-emerald-600" />
                  </div>
                  <p className="text-[11px] text-emerald-700">100% Submitted & Locked</p>
                  <p className="text-[10px] text-slate-500">138 / 138 entries locked</p>
                </div>

                <div className="p-3 bg-emerald-50/70 rounded-xl border border-emerald-100 space-y-1">
                  <div className="flex items-center justify-between text-emerald-800 font-bold">
                    <span>Midterm Exam (20%)</span>
                    <Check className="w-4 h-4 text-emerald-600" />
                  </div>
                  <p className="text-[11px] text-emerald-700">100% Evaluated</p>
                  <p className="text-[10px] text-slate-500">Average Score: 17.8 / 20</p>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                  <div className="flex items-center justify-between text-slate-800 font-bold">
                    <span>Final Exam (40%)</span>
                    <Clock className="w-4 h-4 text-amber-500" />
                  </div>
                  <p className="text-[11px] text-slate-600">Scheduled for Sene</p>
                  <p className="text-[10px] text-slate-400">Exam Window: Sene 10-18</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
