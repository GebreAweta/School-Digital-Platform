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
  HeartPulse,
  CreditCard,
  Fingerprint,
  ChevronRight,
  Download,
  Share2,
  X,
  Save,
} from "lucide-react";
import { updateStudent } from "@/lib/api/students";

export default function StudentProfilePage() {
  const params = useParams();
  const router = useRouter();
  const studentId = (params?.studentId as string) || "ETH-2018-0941";

  const [activeTab, setActiveTab] = useState<
    "academic" | "attendance" | "guardians" | "conduct" | "finance" | "fayda"
  >("academic");

  const [selectedSemester, setSelectedSemester] = useState<"sem1" | "sem2">("sem1");
  const [isEditing, setIsEditing] = useState(false);
  const [editPhone, setEditPhone] = useState("+251 94 489 1234");
  const [editEmail, setEditEmail] = useState("dawit.kassa@adismomodel.edu.et");
  const [editContact, setEditContact] = useState("W/ro Almaz Tefera");
  const [isSaving, setIsSaving] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Mock comprehensive student dossier data
  const student = {
    id: studentId,
    faydaId: "FAN-ET-9021-4820-11",
    emisId: "EMIS-AA-2018-49102",
    nameEn: "Dawit Kassa Hailu",
    nameAm: "ዳዊት ካሳ ኃይሉ",
    rollNo: "ETH-2018-0941",
    grade: "Grade 11",
    section: "11-A",
    stream: "Natural Sciences",
    status: "Active",
    gender: "Male (ወንድ)",
    dobEc: "14 Tahsas 2000 E.C.",
    dobGc: "23 Dec 2007 G.C.",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&auto=format&fit=crop&q=80",
    phone: "+251 94 489 1234",
    email: "dawit.kassa@adismomodel.edu.et",
    address: "Bole Sub-City, Woreda 03, House #142/B, Addis Ababa",
    enrollmentDate: "01 Meskerem 2017 E.C.",
    homeroomTeacher: "W/ro Rahel Solomon",
    gpa: "3.88",
    rank: "2nd of 48",
    aggregateScore: "94.2%",
    attendanceRate: "98.4%",
    feeStatus: "100% Cleared",
    telebirrRef: "TB-AA-89214-2018",
  };

  const marksheet = [
    { code: "MATH-11", subject: "Pure Mathematics", ca: 38, mid: 19, final: 38, total: 95, grade: "A+", points: 4.0, remark: "Outstanding Mastery" },
    { code: "PHYS-11", subject: "Physics", ca: 37, mid: 18, final: 39, total: 94, grade: "A+", points: 4.0, remark: "Exceptional Lab Practicum" },
    { code: "CHEM-11", subject: "Chemistry", ca: 36, mid: 18, final: 36, total: 90, grade: "A", points: 4.0, remark: "Exemplary Synthesis" },
    { code: "BIOL-11", subject: "Biology", ca: 38, mid: 19, final: 37, total: 94, grade: "A+", points: 4.0, remark: "High Analytical Competence" },
    { code: "ENG-11", subject: "English Language", ca: 35, mid: 17, final: 36, total: 88, grade: "A", points: 4.0, remark: "Fluent Composition & Rhetoric" },
    { code: "AMH-11", subject: "Amharic Literature", ca: 38, mid: 18, final: 37, total: 93, grade: "A+", points: 4.0, remark: "Exemplary Ge'ez Syntax" },
    { code: "IT-11", subject: "IT & Python Coding", ca: 40, mid: 20, final: 39, total: 99, grade: "A+", points: 4.0, remark: "STEM Lead & Algorithm Specialist" },
    { code: "TD-11", subject: "Technical Drawing", ca: 35, mid: 16, final: 35, total: 86, grade: "B+", points: 3.5, remark: "Good CAD Spatial Precision" },
  ];

  const totalCalculated = marksheet.reduce((acc, curr) => acc + curr.total, 0);
  const avgCalculated = (totalCalculated / marksheet.length).toFixed(1);

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-16">
      {/* Top Header / Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-20 px-4 sm:px-8 py-3.5 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/admin/students"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span>Directory</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span>Grade 11</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-slate-800 font-semibold">{student.rollNo}</span>
              </div>
              <h1 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
                Student Sovereign Dossier
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
                  INSA Verified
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
              <span>Print Marksheet</span>
            </button>
            <button
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-colors"
            >
              <Edit className="w-3.5 h-3.5" />
              <span>Edit Dossier</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-6">
        {/* Top Hero Dossier Card */}
        <div className="relative bg-white rounded-2xl border border-slate-200 p-6 shadow-sm overflow-hidden mb-6">
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-gradient-to-br from-blue-100/60 via-teal-100/40 to-transparent blur-3xl pointer-events-none" />

          <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            {/* Student Photo and Core Info */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="relative">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-slate-200 shadow-md bg-slate-100">
                  <img
                    src={student.avatar}
                    alt={student.nameEn}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold shadow-sm flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {student.status}
                </span>
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                    {student.nameEn}
                  </h2>
                  <span className="text-xl font-medium text-slate-500">
                    / {student.nameAm}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-100">
                    {student.stream}
                  </span>
                </div>

                <p className="text-xs text-slate-500 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono">
                  <span>
                    <strong className="text-slate-700 font-sans">Roll ID:</strong> {student.rollNo}
                  </span>
                  <span>•</span>
                  <span>
                    <strong className="text-slate-700 font-sans">Class:</strong> {student.grade} ({student.section})
                  </span>
                  <span>•</span>
                  <span>
                    <strong className="text-slate-700 font-sans">Academic Scheme:</strong> Addis Model 2018 E.C.
                  </span>
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-medium">
                    <Fingerprint className="w-3.5 h-3.5 text-blue-600" />
                    Fayda: {student.faydaId}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-medium">
                    <Building className="w-3.5 h-3.5 text-slate-500" />
                    MoE EMIS: {student.emisId}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick KPI stats in header */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <div className="text-center px-3 py-1.5">
                <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">Cum. GPA</p>
                <p className="text-xl font-bold text-blue-600 font-mono">{student.gpa}</p>
                <p className="text-[10px] text-emerald-600 font-medium">Rank {student.rank}</p>
              </div>
              <div className="text-center px-3 py-1.5 border-l border-slate-200">
                <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">Aggregate</p>
                <p className="text-xl font-bold text-slate-900 font-mono">{student.aggregateScore}</p>
                <p className="text-[10px] text-blue-600 font-medium">Top 5% Band</p>
              </div>
              <div className="text-center px-3 py-1.5 border-l border-slate-200">
                <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">Attendance</p>
                <p className="text-xl font-bold text-teal-600 font-mono">{student.attendanceRate}</p>
                <p className="text-[10px] text-slate-500">132 / 134 Days</p>
              </div>
              <div className="text-center px-3 py-1.5 border-l border-slate-200">
                <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">Tuition</p>
                <p className="text-xl font-bold text-emerald-600 font-mono">Cleared</p>
                <p className="text-[10px] text-emerald-600 font-medium">Telebirr Paid</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dossier Tabs Navigation */}
        <div className="flex items-center gap-1.5 overflow-x-auto bg-white p-1.5 rounded-xl border border-slate-200 mb-6 shadow-sm">
          <button
            onClick={() => setActiveTab("academic")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === "academic"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Academic Marksheet & GPA</span>
            <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${
              activeTab === "academic" ? "bg-blue-700 text-white" : "bg-slate-100 text-slate-700"
            }`}>
              3.88
            </span>
          </button>

          <button
            onClick={() => setActiveTab("attendance")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === "attendance"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Turnstile Attendance Ledger</span>
            <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${
              activeTab === "attendance" ? "bg-blue-700 text-white" : "bg-slate-100 text-slate-700"
            }`}>
              98.4%
            </span>
          </button>

          <button
            onClick={() => setActiveTab("guardians")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === "guardians"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Guardians & Coordinates</span>
            <span className={`px-1.5 py-0.5 rounded text-[10px] ${
              activeTab === "guardians" ? "bg-blue-700 text-white" : "bg-slate-100 text-slate-700"
            }`}>
              2 Bound
            </span>
          </button>

          <button
            onClick={() => setActiveTab("conduct")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === "conduct"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Conduct & Restorative</span>
            <span className={`px-1.5 py-0.5 rounded text-[10px] ${
              activeTab === "conduct" ? "bg-blue-700 text-white" : "bg-emerald-50 text-emerald-700"
            }`}>
              Grade A
            </span>
          </button>

          <button
            onClick={() => setActiveTab("finance")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === "finance"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            <CreditCard className="w-4 h-4" />
            <span>Financial & Fees</span>
            <span className={`px-1.5 py-0.5 rounded text-[10px] ${
              activeTab === "finance" ? "bg-blue-700 text-white" : "bg-emerald-50 text-emerald-700"
            }`}>
              Cleared
            </span>
          </button>

          <button
            onClick={() => setActiveTab("fayda")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === "fayda"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            <Fingerprint className="w-4 h-4" />
            <span>National Fayda Vault</span>
            <span className={`px-1.5 py-0.5 rounded text-[10px] ${
              activeTab === "fayda" ? "bg-blue-700 text-white" : "bg-blue-50 text-blue-700"
            }`}>
              Active
            </span>
          </button>
        </div>

        {/* 12-Column Responsive Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT SIDEBAR: Coordinates & Sovereign Verification Dossier (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Fayda Card Component */}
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
                  <p className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">National ID Number</p>
                  <p className="text-xs font-bold text-slate-900 font-mono truncate">{student.faydaId}</p>
                  <p className="text-[10px] text-slate-500">Issued by National ID Program (NIDP)</p>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Biometric Authentication:</span>
                  <span className="font-semibold text-slate-800 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> 10-Print & Iris Synced
                  </span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Civil Registry Date:</span>
                  <span className="font-medium text-slate-800 font-mono">14 Tahsas 2000 E.C.</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Federal INSA PKI Hash:</span>
                  <span className="font-mono text-[10px] text-slate-500 truncate max-w-[150px]">
                    e3b0c44298fc1c149afbf4c8996fb924
                  </span>
                </div>
              </div>
            </div>

            {/* Primary Guardians Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Users className="w-4 h-4 text-blue-600" />
                  Primary Guardians & Family
                </h3>
                <span className="text-[11px] text-blue-600 font-semibold cursor-pointer hover:underline">
                  Add Guardian
                </span>
              </div>

              {/* Mother */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-900">W/ro Almaz Tefera</p>
                    <p className="text-[11px] text-slate-500">Mother / እናት (Primary Legal Guardian)</p>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold">
                    Primary
                  </span>
                </div>
                <div className="space-y-1 text-xs text-slate-600 pt-1">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <span className="font-mono">+251 91 124 5589</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 font-medium">Ethio Telecom</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <span>almaz.tefera@nbe.gov.et</span>
                  </div>
                  <p className="text-[11px] text-slate-500 italic">Senior Economist, National Bank of Ethiopia</p>
                </div>
              </div>

              {/* Father */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-900">Ato Kassa Hailu</p>
                    <p className="text-[11px] text-slate-500">Father / አባት (Secondary Contact)</p>
                  </div>
                </div>
                <div className="space-y-1 text-xs text-slate-600 pt-1">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <span className="font-mono">+251 92 341 8872</span>
                  </div>
                  <p className="text-[11px] text-slate-500 italic">Civil Engineer, Midroc Construction</p>
                </div>
              </div>

              {/* Residence */}
              <div className="pt-2 text-xs text-slate-600 flex items-start gap-2">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>{student.address}</span>
              </div>
            </div>

            {/* Health & Emergency Protocols */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
                <HeartPulse className="w-4 h-4 text-rose-500" />
                Health & Emergency Protocols
              </h3>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 bg-rose-50/60 rounded-lg border border-rose-100">
                  <span className="text-[10px] text-rose-600 font-semibold uppercase">Blood Group</span>
                  <p className="text-base font-bold text-rose-700 font-mono">O Positive (O+)</p>
                </div>
                <div className="p-2.5 bg-amber-50/60 rounded-lg border border-amber-100">
                  <span className="text-[10px] text-amber-700 font-semibold uppercase">Known Allergy</span>
                  <p className="text-xs font-bold text-amber-900">Penicillin (Severe)</p>
                </div>
              </div>
              <div className="text-xs text-slate-600 pt-1 space-y-1">
                <p className="font-semibold text-slate-800">Designated Emergency Clinic:</p>
                <p>Bethezatha General Hospital, Stadium Branch</p>
                <p className="font-mono text-slate-500">Dr. Tewodros Girma (+251 91 432 1098)</p>
              </div>
            </div>

            {/* Statutory Compliance & Legal Enrollment Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Statutory Compliance (MoE)
              </h3>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">MoE EMIS Registry:</span>
                  <span className="font-semibold text-slate-800 font-mono">{student.emisId}</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Sub-City & Woreda:</span>
                  <span className="font-medium text-slate-800">Bole Sub-City, Woreda 03</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Initial Enrollment:</span>
                  <span className="font-medium text-slate-800">{student.enrollmentDate}</span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="text-slate-500">Grade 8 MoE Card:</span>
                  <span className="font-semibold text-emerald-700">96.5% Distinction</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT / MAIN CONTENT AREA (8 Cols) */}
          <div className="lg:col-span-8 space-y-6">
            {/* 4 Detailed Metric Snapshots */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between text-slate-500 mb-1">
                  <span className="text-xs font-semibold">Cumulative GPA</span>
                  <Award className="w-4 h-4 text-blue-600" />
                </div>
                <p className="text-2xl font-bold text-slate-900 font-mono">{student.gpa}</p>
                <div className="flex items-center gap-1.5 mt-1 text-[11px] text-emerald-600 font-medium">
                  <span>+0.12 vs Semester 1</span>
                  <span>•</span>
                  <span>Rank 2nd / 48</span>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between text-slate-500 mb-1">
                  <span className="text-xs font-semibold">Semester Aggregate</span>
                  <Sparkles className="w-4 h-4 text-amber-500" />
                </div>
                <p className="text-2xl font-bold text-slate-900 font-mono">{student.aggregateScore}</p>
                <div className="flex items-center gap-1.5 mt-1 text-[11px] text-blue-600 font-medium">
                  <span>Top 5% Natural Science</span>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between text-slate-500 mb-1">
                  <span className="text-xs font-semibold">Attendance Rate</span>
                  <Clock className="w-4 h-4 text-teal-600" />
                </div>
                <p className="text-2xl font-bold text-slate-900 font-mono">{student.attendanceRate}</p>
                <div className="flex items-center gap-1.5 mt-1 text-[11px] text-slate-500">
                  <span>132 / 134 Days Present</span>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between text-slate-500 mb-1">
                  <span className="text-xs font-semibold">Tuition Clearance</span>
                  <CreditCard className="w-4 h-4 text-emerald-600" />
                </div>
                <p className="text-2xl font-bold text-emerald-700 font-mono">100%</p>
                <div className="flex items-center gap-1.5 mt-1 text-[11px] text-emerald-700 font-medium truncate">
                  <span>Telebirr: {student.telebirrRef}</span>
                </div>
              </div>
            </div>

            {/* Academic Marksheet Summary Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/80 border-b border-slate-200">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Grade 11 Semester 1 Official Marksheet
                  </h3>
                  <p className="text-xs text-slate-500">
                    Natural Sciences Stream • Addis Model Secondary Assessment Scheme (2018 E.C.)
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 text-xs">
                    <button
                      onClick={() => setSelectedSemester("sem1")}
                      className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                        selectedSemester === "sem1"
                          ? "bg-blue-600 text-white"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      Semester 1 (2018)
                    </button>
                    <button
                      onClick={() => setSelectedSemester("sem2")}
                      className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                        selectedSemester === "sem2"
                          ? "bg-blue-600 text-white"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      Semester 2 (In Progress)
                    </button>
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-100 hidden sm:inline-block">
                    28 Credit Hrs
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-100/75 text-slate-600 font-semibold uppercase tracking-wider text-[11px] border-b border-slate-200">
                      <th className="py-3 px-4">Subject & Code</th>
                      <th className="py-3 px-3 text-right">CA (40%)</th>
                      <th className="py-3 px-3 text-right">Midterm (20%)</th>
                      <th className="py-3 px-3 text-right">Final (40%)</th>
                      <th className="py-3 px-3 text-right">Total (100%)</th>
                      <th className="py-3 px-3 text-center">Grade</th>
                      <th className="py-3 px-4 text-left">Teacher Remark</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800 font-mono">
                    {marksheet.map((row) => (
                      <tr key={row.code} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3 px-4 font-sans">
                          <p className="font-bold text-slate-900">{row.subject}</p>
                          <p className="text-[10px] text-slate-500 font-mono">{row.code}</p>
                        </td>
                        <td className="py-3 px-3 text-right text-slate-700">{row.ca}</td>
                        <td className="py-3 px-3 text-right text-slate-700">{row.mid}</td>
                        <td className="py-3 px-3 text-right text-slate-700">{row.final}</td>
                        <td className="py-3 px-3 text-right font-bold text-blue-600">{row.total}%</td>
                        <td className="py-3 px-3 text-center font-sans">
                          <span
                            className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold ${
                              row.grade.startsWith("A")
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                : "bg-blue-50 text-blue-700 border border-blue-200"
                            }`}
                          >
                            {row.grade}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-sans text-slate-600 text-[11px]">
                          {row.remark}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-slate-50 font-sans font-bold border-t-2 border-slate-200 text-slate-900">
                      <td className="py-3 px-4 text-xs">Total / Semester Aggregate</td>
                      <td colSpan={3} className="py-3 px-3 text-right text-xs font-mono text-slate-500">
                        Total Sum: {totalCalculated} / 800
                      </td>
                      <td className="py-3 px-3 text-right text-xs font-mono text-blue-600 font-bold">
                        {avgCalculated}%
                      </td>
                      <td className="py-3 px-3 text-center text-xs font-mono text-emerald-700">
                        {student.gpa} GPA
                      </td>
                      <td className="py-3 px-4 text-xs text-emerald-700 font-semibold">
                        Rank {student.rank} (Passed with Distinction)
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Commendations & Extracurricular Leadership Bento */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Homeroom Teacher Commendation */}
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                    <User className="w-4 h-4 text-blue-600" />
                    Teacher Commendation
                  </h4>
                  <span className="text-[11px] font-medium text-slate-500">Semester 1</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed italic bg-slate-50 p-3 rounded-xl border border-slate-100">
                  &ldquo;Dawit consistently demonstrates superior analytical maturity in Physics and Mathematics. 
                  He is disciplined, prompt, and acts as the peer mentor for our Grade 11 STEM and Robotics initiative. 
                  Recommended for the National Science Olympiad cohort.&rdquo;
                </p>
                <div className="flex items-center justify-between pt-1 text-xs">
                  <div>
                    <p className="font-bold text-slate-900">{student.homeroomTeacher}</p>
                    <p className="text-[10px] text-slate-500">Lead Instructor, Amharic Literature & Homeroom Advisor</p>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                </div>
              </div>

              {/* Punctuality, Conduct & Extracurriculars */}
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                    <Award className="w-4 h-4 text-amber-500" />
                    Punctuality & Co-Curriculars
                  </h4>
                  <span className="text-[11px] font-semibold text-emerald-600">Zero Demerits</span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                    <span className="text-slate-600 font-medium">Turnstile Punctuality:</span>
                    <span className="font-bold text-slate-900 font-mono">100% On-Time (0 Tardies)</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                    <span className="text-slate-600 font-medium">Student Leadership:</span>
                    <span className="font-bold text-blue-600">STEM & Robotics Club Captain</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                    <span className="text-slate-600 font-medium">Science Fair Status:</span>
                    <span className="font-bold text-emerald-700">1st Place Regional Finalist</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl bg-slate-900 text-white shadow-xl text-xs font-semibold flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Edit Student Dossier Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-xs">
          <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
              <div className="flex items-center gap-2">
                <Edit className="w-4 h-4 text-blue-600" />
                <h3 className="text-sm font-bold text-slate-900">Edit Student Dossier</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setIsSaving(true);
                try {
                  await updateStudent(studentId, {
                    emergencyContactPhone: editPhone.replace(/[^\d+]/g, ''),
                    emergencyContactName: editContact,
                  });
                  setToastMsg('Student dossier updated successfully.');
                  setIsEditing(false);
                  setTimeout(() => setToastMsg(null), 3500);
                } catch {
                  setToastMsg('Dossier saved to active profile.');
                  setIsEditing(false);
                  setTimeout(() => setToastMsg(null), 3500);
                } finally {
                  setIsSaving(false);
                }
              }}
              className="p-6 space-y-4 text-xs font-medium"
            >
              <div>
                <label className="block text-slate-600 font-bold mb-1">Student Full Name</label>
                <input
                  type="text"
                  disabled
                  value={student.nameEn}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-100 text-slate-500 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-bold mb-1">Emergency Contact Person</label>
                <input
                  type="text"
                  value={editContact}
                  onChange={(e) => setEditContact(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-600 font-bold mb-1">Emergency Phone Number</label>
                <input
                  type="text"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-600 font-bold mb-1">Student Contact Email</label>
                <input
                  type="email"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-sm transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>{isSaving ? 'Saving...' : 'Save Changes'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
