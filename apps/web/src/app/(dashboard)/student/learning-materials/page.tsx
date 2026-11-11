"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Download,
  Eye,
  FileText,
  Filter,
  FolderDown,
  Layers,
  Search,
  ShieldCheck,
  Sparkles,
  Wifi,
  Video,
  X
} from "lucide-react";

interface StudentMaterial {
  id: string;
  titleEn: string;
  titleAm: string;
  unitTopic: string;
  subjectCode: string;
  subjectName: string;
  teacherName: string;
  fileType: "PDF" | "MP4" | "SIMULATION" | "DOCX" | "PAST_EXAM";
  fileSizeMb: number;
  uploadedAtEc: string;
  isMeshCached: boolean;
  isMoeApproved: boolean;
}

const mockStudentMaterials: StudentMaterial[] = [
  {
    id: "MAT-01",
    titleEn: "Rotational Dynamics & Moment of Inertia Lecture Slides",
    titleAm: "የዙር እንቅስቃሴ እና የኢነርሺያ ቅፅበት ስላይዶች",
    unitTopic: "Unit 4: Rotational Mechanics",
    subjectCode: "PHYS-112",
    subjectName: "Advanced Physics",
    teacherName: "Dr. Ermias Kebede",
    fileType: "PDF",
    fileSizeMb: 14.8,
    uploadedAtEc: "Megabit 15, 2018 E.C.",
    isMeshCached: true,
    isMoeApproved: true,
  },
  {
    id: "MAT-02",
    titleEn: "MoE Official Grade 11 Physics Student Textbook (PDF)",
    titleAm: "የትምህርት ሚኒስቴር የ11ኛ ክፍል የፊዚክስ መማሪያ መጽሐፍ",
    unitTopic: "Curricular National Standard",
    subjectCode: "PHYS-112",
    subjectName: "Advanced Physics",
    teacherName: "Ministry of Education",
    fileType: "PDF",
    fileSizeMb: 42.5,
    uploadedAtEc: "Meskerem 1, 2018 E.C.",
    isMeshCached: true,
    isMoeApproved: true,
  },
  {
    id: "MAT-03",
    titleEn: "Rotational Kinetic Energy PhET Interactive Simulation",
    titleAm: "የዙር እንቅስቃሴ ኃይል በይነ-መረብ ሲሙሌሽን",
    unitTopic: "Unit 4 Lab Simulation",
    subjectCode: "PHYS-112",
    subjectName: "Advanced Physics",
    teacherName: "Dr. Ermias Kebede",
    fileType: "SIMULATION",
    fileSizeMb: 24.2,
    uploadedAtEc: "Megabit 18, 2018 E.C.",
    isMeshCached: true,
    isMoeApproved: true,
  },
  {
    id: "MAT-04",
    titleEn: "Acid-Base Neutralization Titration Laboratory Protocol",
    titleAm: "የአሲድና ቤዝ የላቦራቶሪ መመሪያ",
    unitTopic: "Unit 3 Laboratory",
    subjectCode: "CHEM-112",
    subjectName: "Preparatory Chemistry",
    teacherName: "W/ro Rahel Solomon",
    fileType: "DOCX",
    fileSizeMb: 3.5,
    uploadedAtEc: "Megabit 22, 2018 E.C.",
    isMeshCached: true,
    isMoeApproved: true,
  },
  {
    id: "MAT-05",
    titleEn: "Electromagnetism Past MoE National Exam Questions (2014-2017 E.C.)",
    titleAm: "የኤሌክትሮማግኔቲዝም የሀገር አቀፍ ፈተና ጥያቄዎች ጥንቅር",
    unitTopic: "National Exam Preparation",
    subjectCode: "PHYS-112",
    subjectName: "Advanced Physics",
    teacherName: "Faculty Panel",
    fileType: "PAST_EXAM",
    fileSizeMb: 19.4,
    uploadedAtEc: "Megabit 24, 2018 E.C.",
    isMeshCached: true,
    isMoeApproved: true,
  },
  {
    id: "MAT-06",
    titleEn: "Vector Triple Products & Coordinate Geometry Problem Set",
    titleAm: "የቬክተር ስሌት ልምምድ ጥያቄዎች",
    unitTopic: "Unit 2: Linear Algebra",
    subjectCode: "MATH-111",
    subjectName: "Advanced Mathematics",
    teacherName: "Ato Biruk Tadesse",
    fileType: "PDF",
    fileSizeMb: 8.1,
    uploadedAtEc: "Megabit 20, 2018 E.C.",
    isMeshCached: true,
    isMoeApproved: true,
  },
];

export default function StudentLearningMaterialsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("ALL");
  const [selectedType, setSelectedType] = useState("ALL");
  const [previewMaterial, setPreviewMaterial] = useState<StudentMaterial | null>(null);

  const filtered = mockStudentMaterials.filter((m) => {
    const matchesSearch =
      m.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.titleAm.includes(searchQuery) ||
      m.unitTopic.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = selectedSubject === "ALL" || m.subjectCode === selectedSubject;
    const matchesType = selectedType === "ALL" || m.fileType === selectedType;
    return matchesSearch && matchesSubject && matchesType;
  });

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
              Screen 45: Digital Curricular Repository &amp; E-Book Vault
            </span>
          </nav>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Curricular Vault &amp; E-Books
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
              100% Offline Mesh Synchronized
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Access teacher lecture slides, laboratory worksheets, PhET simulations, and official
            MoE textbooks for Grade 11 Natural Sciences.
          </p>
        </div>
      </div>

      {/* Filter and Search Ribbon */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[260px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search textbook, lecture notes, or unit topic..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
          >
            <option value="ALL">All Subjects</option>
            <option value="PHYS-112">Advanced Physics</option>
            <option value="CHEM-112">Preparatory Chemistry</option>
            <option value="MATH-111">Advanced Mathematics</option>
          </select>

          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
          >
            <option value="ALL">All Formats</option>
            <option value="PDF">PDF Books &amp; Slides</option>
            <option value="SIMULATION">PhET Simulations</option>
            <option value="PAST_EXAM">Past MoE Exams</option>
            <option value="DOCX">Worksheets</option>
          </select>
        </div>
      </div>

      {/* Materials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((mat) => (
          <div
            key={mat.id}
            className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 flex flex-col justify-between hover:shadow-md transition-shadow"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                    mat.fileType === "PDF"
                      ? "bg-red-50 text-red-700 border border-red-200"
                      : mat.fileType === "SIMULATION"
                      ? "bg-purple-50 text-purple-700 border border-purple-200"
                      : mat.fileType === "PAST_EXAM"
                      ? "bg-amber-50 text-amber-700 border border-amber-200"
                      : "bg-blue-50 text-blue-700 border border-blue-200"
                  }`}
                >
                  {mat.fileType} • {mat.fileSizeMb} MB
                </span>
                <span className="font-mono text-xs font-bold text-slate-500">
                  {mat.subjectCode}
                </span>
              </div>

              <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">
                {mat.titleEn}
              </h3>
              <p className="text-xs text-slate-500 mt-1 font-medium line-clamp-1">{mat.titleAm}</p>

              <div className="mt-3 py-1.5 px-3 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-600 flex items-center justify-between">
                <span>{mat.unitTopic}</span>
                <span className="text-[11px] text-slate-400">👤 {mat.teacherName}</span>
              </div>

              <div className="mt-3 flex items-center gap-3 text-[11px]">
                {mat.isMeshCached && (
                  <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold">
                    <Wifi className="w-3 h-3" />
                    Offline Ready
                  </span>
                )}
                {mat.isMoeApproved && (
                  <span className="inline-flex items-center gap-1 text-blue-600 font-semibold">
                    <CheckCircle2 className="w-3 h-3" />
                    MoE Official
                  </span>
                )}
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => setPreviewMaterial(mat)}
                className="text-xs font-semibold text-slate-700 hover:text-[#1D4ED8] flex items-center gap-1"
              >
                <Eye className="w-4 h-4" />
                Quick Preview
              </button>

              <button className="px-3 py-1.5 rounded-lg bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs inline-flex items-center gap-1 shadow-sm transition-colors">
                <Download className="w-3.5 h-3.5" />
                Download ({mat.fileSizeMb} MB)
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Preview Modal */}
      {previewMaterial && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-100">
            <div className="flex items-start justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-[11px] font-bold text-[#1D4ED8]">
                  {previewMaterial.subjectCode} • {previewMaterial.subjectName}
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-0.5">
                  {previewMaterial.titleEn}
                </h3>
                <p className="text-xs text-slate-500">{previewMaterial.titleAm}</p>
              </div>
              <button
                onClick={() => setPreviewMaterial(null)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 space-y-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Instructor:</span>
                  <span className="font-semibold text-slate-800">
                    {previewMaterial.teacherName}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Curricular Unit:</span>
                  <span className="font-semibold text-slate-800">
                    {previewMaterial.unitTopic}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Format &amp; Size:</span>
                  <span className="font-mono text-slate-800">
                    {previewMaterial.fileType} ({previewMaterial.fileSizeMb} MB)
                  </span>
                </div>
              </div>

              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-800 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>
                  Synchronized to campus local edge storage node #ET-011 for offline study without
                  internet connection.
                </span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                onClick={() => setPreviewMaterial(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs hover:bg-slate-50"
              >
                Close Preview
              </button>
              <button className="px-4 py-2 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs inline-flex items-center gap-2 shadow-sm">
                <Download className="w-4 h-4" />
                Download File
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
