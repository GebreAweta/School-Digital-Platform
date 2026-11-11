"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  Download,
  Eye,
  FileCheck2,
  FileText,
  Filter,
  FolderDown,
  Layers,
  Lock,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  Video,
  Wifi,
  ChevronRight,
  X,
  FileCode,
  HardDrive,
  Share2,
  Trash2,
  Globe,
  Radio,
  FileSpreadsheet,
  AlertCircle
} from "lucide-react";

interface TeacherMaterial {
  id: string;
  titleEn: string;
  titleAm: string;
  unitTopic: string;
  subjectCode: string;
  subjectName: string;
  targetClass: string;
  gradeLevel: string;
  stream: "NATURAL_SCIENCE" | "SOCIAL_SCIENCE" | "COMMON";
  fileType: "PDF" | "MP4" | "SIMULATION" | "DOCX" | "PAST_EXAM";
  fileSizeMb: number;
  uploadedAtEc: string;
  uploadedAtGc: string;
  downloadCount: number;
  isPublished: boolean;
  isMoeApproved: boolean;
  isMeshCached: boolean;
  sha256Checksum: string;
}

const initialMaterials: TeacherMaterial[] = [
  {
    id: "MAT-PHY-112-01",
    titleEn: "Rotational Dynamics & Moment of Inertia Lecture Slides",
    titleAm: "የዙር እንቅስቃሴ እና የኢነርሺያ ቅፅበት የትምህርት ስላይዶች",
    unitTopic: "Unit 4: Rotational Mechanics",
    subjectCode: "PHYS-112",
    subjectName: "Advanced Physics",
    targetClass: "Grade 11-B",
    gradeLevel: "Grade 11",
    stream: "NATURAL_SCIENCE",
    fileType: "PDF",
    fileSizeMb: 14.8,
    uploadedAtEc: "Megabit 15, 2018 E.C.",
    uploadedAtGc: "March 24, 2026",
    downloadCount: 142,
    isPublished: true,
    isMoeApproved: true,
    isMeshCached: true,
    sha256Checksum: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
  },
  {
    id: "MAT-PHY-112-02",
    titleEn: "Rotational Kinetic Energy PhET Interactive Simulation",
    titleAm: "የዙር እንቅስቃሴ ኃይል በይነ-መረብ ሲሙሌሽን",
    unitTopic: "Unit 4: Interactive Lab Experiment",
    subjectCode: "PHYS-112",
    subjectName: "Advanced Physics",
    targetClass: "Grade 11-A, 11-B",
    gradeLevel: "Grade 11",
    stream: "NATURAL_SCIENCE",
    fileType: "SIMULATION",
    fileSizeMb: 24.2,
    uploadedAtEc: "Megabit 18, 2018 E.C.",
    uploadedAtGc: "March 27, 2026",
    downloadCount: 98,
    isPublished: true,
    isMoeApproved: true,
    isMeshCached: true,
    sha256Checksum: "ca978112ca1bbdcafac231b39a23dc4da786eff8147c4e72b9807785afee48bb",
  },
  {
    id: "MAT-PHY-112-03",
    titleEn: "Angular Momentum Laboratory Protocol & Worksheet",
    titleAm: "የአንጉላር ሞመንተም የላቦራቶሪ መመሪያ እና መመዝገቢያ",
    unitTopic: "Lab Experiment #06",
    subjectCode: "PHYS-112",
    subjectName: "Advanced Physics",
    targetClass: "Grade 11-B",
    gradeLevel: "Grade 11",
    stream: "NATURAL_SCIENCE",
    fileType: "DOCX",
    fileSizeMb: 3.5,
    uploadedAtEc: "Megabit 22, 2018 E.C.",
    uploadedAtGc: "March 31, 2026",
    downloadCount: 84,
    isPublished: true,
    isMoeApproved: false,
    isMeshCached: true,
    sha256Checksum: "185f8db32271fe25f561a6fc938b2e264306ec304eda518007d1764826381969",
  },
  {
    id: "MAT-PHY-121-04",
    titleEn: "Electromagnetism Past MoE National Exam Compendium (2014-2017 E.C.)",
    titleAm: "የኤሌክትሮማግኔቲዝም የሀገር አቀፍ ፈተና ጥያቄዎች ጥንቅር",
    unitTopic: "National Exam Preparation",
    subjectCode: "PHYS-121",
    subjectName: "Preparatory Physics",
    targetClass: "Grade 12-A",
    gradeLevel: "Grade 12",
    stream: "NATURAL_SCIENCE",
    fileType: "PAST_EXAM",
    fileSizeMb: 19.4,
    uploadedAtEc: "Megabit 24, 2018 E.C.",
    uploadedAtGc: "April 2, 2026",
    downloadCount: 312,
    isPublished: true,
    isMoeApproved: true,
    isMeshCached: true,
    sha256Checksum: "3a92b67f1b25f44820a40f8ee96f4b0051e967a57a8a18355bb0a394ecda8118",
  },
  {
    id: "MAT-PHY-112-05",
    titleEn: "Torque & Equilibrium Video Lecture Demonstration",
    titleAm: "የቶርክ እና የክብደት ሚዛን ቪዲዮ ማብራሪያ",
    unitTopic: "Unit 4 Demonstration",
    subjectCode: "PHYS-112",
    subjectName: "Advanced Physics",
    targetClass: "Grade 11-B, 11-C",
    gradeLevel: "Grade 11",
    stream: "NATURAL_SCIENCE",
    fileType: "MP4",
    fileSizeMb: 68.2,
    uploadedAtEc: "Megabit 25, 2018 E.C.",
    uploadedAtGc: "April 3, 2026",
    downloadCount: 165,
    isPublished: false,
    isMoeApproved: true,
    isMeshCached: false,
    sha256Checksum: "5f4dcc3b5aa765d61d8327deb882cf99",
  },
];

export default function TeacherLearningMaterialsPage() {
  const [materials, setMaterials] = useState<TeacherMaterial[]>(initialMaterials);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClass, setSelectedClass] = useState("ALL");
  const [selectedType, setSelectedType] = useState("ALL");
  const [previewMaterial, setPreviewMaterial] = useState<TeacherMaterial | null>(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  // New Material form state
  const [newTitleEn, setNewTitleEn] = useState("");
  const [newTitleAm, setNewTitleAm] = useState("");
  const [newTopic, setNewTopic] = useState("");
  const [newClass, setNewClass] = useState("Grade 11-B");
  const [newFileType, setNewFileType] = useState<TeacherMaterial["fileType"]>("PDF");

  const togglePublish = (id: string) => {
    setMaterials((prev) =>
      prev.map((m) => {
        if (m.id === id) {
          const nextState = !m.isPublished;
          setNotification(
            `"${m.titleEn}" is now ${nextState ? "Published to Students" : "Unpublished (Draft)"}.`
          );
          setTimeout(() => setNotification(null), 3000);
          return { ...m, isPublished: nextState };
        }
        return m;
      })
    );
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitleEn) return;

    const created: TeacherMaterial = {
      id: `MAT-PHY-${Date.now().toString().slice(-4)}`,
      titleEn: newTitleEn,
      titleAm: newTitleAm || newTitleEn,
      unitTopic: newTopic || "Curricular Module",
      subjectCode: "PHYS-112",
      subjectName: "Advanced Physics",
      targetClass: newClass,
      gradeLevel: newClass.startsWith("Grade 12") ? "Grade 12" : "Grade 11",
      stream: "NATURAL_SCIENCE",
      fileType: newFileType,
      fileSizeMb: 8.5,
      uploadedAtEc: "Megabit 28, 2018 E.C.",
      uploadedAtGc: "April 6, 2026",
      downloadCount: 0,
      isPublished: true,
      isMoeApproved: true,
      isMeshCached: true,
      sha256Checksum: "fa82910ba711094da55bcf9822a104",
    };

    setMaterials([created, ...materials]);
    setIsUploadOpen(false);
    setNewTitleEn("");
    setNewTitleAm("");
    setNewTopic("");
    setNotification(`Successfully deposited "${created.titleEn}" to Campus Vault!`);
    setTimeout(() => setNotification(null), 3500);
  };

  const filteredMaterials = materials.filter((m) => {
    const matchesSearch =
      m.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.titleAm.includes(searchQuery) ||
      m.unitTopic.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesClass = selectedClass === "ALL" || m.targetClass.includes(selectedClass);
    const matchesType = selectedType === "ALL" || m.fileType === selectedType;
    return matchesSearch && matchesClass && matchesType;
  });

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#0F172A] p-4 lg:p-8 space-y-6 font-sans">
      {/* Breadcrumb & Institutional Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EAEDFF] pb-4">
        <div>
          <nav className="text-xs text-slate-500 flex items-center gap-1.5 mb-1">
            <Link href="/teacher" className="hover:text-[#1D4ED8]">
              Teacher Hub
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span>Curriculum Vault</span>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="font-semibold text-slate-800">
              Screen 34: Lecture Materials &amp; Vault Desk
            </span>
          </nav>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Course Materials &amp; Lecture Vault
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-[#1D4ED8] border border-blue-200">
              PHYS-112 &amp; PHYS-121
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Publish syllabi, lecture slides, PhET interactive simulations, and MoE past national exam
            keys for your assigned classes.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsUploadOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs shadow-sm transition-colors"
          >
            <UploadCloud className="w-4 h-4" />
            Upload Curricular Material
          </button>
        </div>
      </div>

      {/* Notification Toast */}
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

      {/* Vault Telemetry Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1D4ED8] flex items-center justify-center font-bold">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xl font-extrabold text-slate-900">{materials.length}</div>
            <div className="text-[11px] font-semibold text-slate-500 uppercase">
              Total Vault Assets
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <FolderDown className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xl font-extrabold text-slate-900">
              {materials.reduce((acc, m) => acc + m.downloadCount, 0)}
            </div>
            <div className="text-[11px] font-semibold text-slate-500 uppercase">
              Student Downloads
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
            <Wifi className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xl font-extrabold text-slate-900">
              {materials.filter((m) => m.isMeshCached).length} / {materials.length}
            </div>
            <div className="text-[11px] font-semibold text-slate-500 uppercase">
              Offline Mesh Cached
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xl font-extrabold text-slate-900">
              {materials.filter((m) => m.isMoeApproved).length}
            </div>
            <div className="text-[11px] font-semibold text-slate-500 uppercase">
              MoE Compliant
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Search Ribbon */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-1 min-w-[280px]">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by topic, unit, or title (English / Amharic)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-white transition-all"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Class Filter */}
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
          >
            <option value="ALL">All Assigned Classes</option>
            <option value="Grade 11-A">Grade 11-A</option>
            <option value="Grade 11-B">Grade 11-B</option>
            <option value="Grade 12-A">Grade 12-A</option>
          </select>

          {/* Type Filter */}
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
          >
            <option value="ALL">All Formats</option>
            <option value="PDF">PDF Documents</option>
            <option value="SIMULATION">PhET Simulations</option>
            <option value="MP4">Video Lectures</option>
            <option value="PAST_EXAM">Past MoE Exams</option>
            <option value="DOCX">Lab Protocols (DOCX)</option>
          </select>
        </div>
      </div>

      {/* Materials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredMaterials.map((mat) => (
          <div
            key={mat.id}
            className={`bg-white rounded-2xl border p-5 shadow-sm transition-all flex flex-col justify-between ${
              mat.isPublished ? "border-slate-200/90" : "border-dashed border-slate-300 opacity-80"
            }`}
          >
            <div>
              {/* Card Badges */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                    mat.fileType === "PDF"
                      ? "bg-red-50 text-red-700 border border-red-200"
                      : mat.fileType === "SIMULATION"
                      ? "bg-purple-50 text-purple-700 border border-purple-200"
                      : mat.fileType === "MP4"
                      ? "bg-blue-50 text-blue-700 border border-blue-200"
                      : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  }`}
                >
                  {mat.fileType} • {mat.fileSizeMb} MB
                </span>
                <span className="text-[11px] font-medium text-slate-500">
                  {mat.targetClass}
                </span>
              </div>

              {/* Title & Amharic Title */}
              <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">
                {mat.titleEn}
              </h3>
              <p className="text-xs text-slate-500 mt-1 font-medium line-clamp-1">{mat.titleAm}</p>

              {/* Module Tag */}
              <div className="mt-3 py-1 px-2.5 rounded-lg bg-slate-50 border border-slate-100 text-[11px] text-slate-600 font-medium flex items-center justify-between">
                <span>{mat.unitTopic}</span>
                <span className="font-mono text-slate-400">{mat.subjectCode}</span>
              </div>

              {/* Badges strip: Mesh & MoE */}
              <div className="mt-3 flex items-center gap-2 text-[11px]">
                {mat.isMeshCached && (
                  <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold">
                    <Wifi className="w-3 h-3" />
                    Mesh Cached
                  </span>
                )}
                {mat.isMoeApproved && (
                  <span className="inline-flex items-center gap-1 text-blue-600 font-semibold">
                    <CheckCircle2 className="w-3 h-3" />
                    MoE Validated
                  </span>
                )}
              </div>
            </div>

            {/* Bottom Actions & Publish Toggle */}
            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
              {/* Publish Toggle Button */}
              <button
                onClick={() => togglePublish(mat.id)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all ${
                  mat.isPublished
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                    : "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100"
                }`}
              >
                {mat.isPublished ? "● Published" : "○ Draft (Unpublished)"}
              </button>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setPreviewMaterial(mat)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors"
                  title="Quick Preview"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  className="p-1.5 rounded-lg hover:bg-slate-100 text-[#1D4ED8] transition-colors"
                  title="Download File"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Modal Dialog */}
      {isUploadOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <UploadCloud className="w-5 h-5 text-[#1D4ED8]" />
                <h3 className="text-base font-bold text-slate-900">
                  Deposit Curricular Material to Vault
                </h3>
              </div>
              <button
                onClick={() => setIsUploadOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="space-y-4 mt-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Title (English) *
                </label>
                <input
                  type="text"
                  required
                  value={newTitleEn}
                  onChange={(e) => setNewTitleEn(e.target.value)}
                  placeholder="e.g. Unit 5 Thermodynamics Problem Solving Guide"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-white"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Title (Amharic / አማርኛ)
                </label>
                <input
                  type="text"
                  value={newTitleAm}
                  onChange={(e) => setNewTitleAm(e.target.value)}
                  placeholder="e.g. ምዕራፍ 5 ቴርሞዳይናሚክስ የልምምድ ጥያቄዎች"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Target Class</label>
                  <select
                    value={newClass}
                    onChange={(e) => setNewClass(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                  >
                    <option value="Grade 11-A">Grade 11-A</option>
                    <option value="Grade 11-B">Grade 11-B</option>
                    <option value="Grade 11-C">Grade 11-C</option>
                    <option value="Grade 12-A">Grade 12-A</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Resource Format</label>
                  <select
                    value={newFileType}
                    onChange={(e) => setNewFileType(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                  >
                    <option value="PDF">PDF Document</option>
                    <option value="SIMULATION">PhET Simulation</option>
                    <option value="MP4">Video Recording</option>
                    <option value="PAST_EXAM">Past Exam</option>
                    <option value="DOCX">Worksheet (DOCX)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Unit / Curricular Topic</label>
                <input
                  type="text"
                  value={newTopic}
                  onChange={(e) => setNewTopic(e.target.value)}
                  placeholder="e.g. Unit 5: Heat & Thermodynamics"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-white"
                />
              </div>

              {/* Drag and drop mock dropzone */}
              <div className="border-2 border-dashed border-slate-300 rounded-2xl p-6 text-center bg-slate-50 hover:bg-slate-100/60 transition-colors cursor-pointer">
                <UploadCloud className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <span className="font-semibold text-slate-700 block">
                  Click to select file or drag &amp; drop
                </span>
                <span className="text-[11px] text-slate-400">
                  PDF, MP4, PhET HTML5, ZIP, DOCX up to 100MB
                </span>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsUploadOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold shadow-sm"
                >
                  Confirm &amp; Deposit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Preview Modal Dialog */}
      {previewMaterial && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-100">
            <div className="flex items-start justify-between pb-4 border-b border-slate-100">
              <div>
                <span className="text-[11px] font-bold text-[#1D4ED8] uppercase tracking-wider">
                  {previewMaterial.subjectCode} • {previewMaterial.targetClass}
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

            <div className="py-6 space-y-4 text-xs">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Curricular Unit:</span>
                  <span className="font-semibold text-slate-800">
                    {previewMaterial.unitTopic}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">File Payload:</span>
                  <span className="font-mono text-slate-800">
                    {previewMaterial.fileType} ({previewMaterial.fileSizeMb} MB)
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Uploaded Date:</span>
                  <span className="text-slate-800 font-medium">
                    {previewMaterial.uploadedAtEc} ({previewMaterial.uploadedAtGc})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">SHA-256 Checksum:</span>
                  <span className="font-mono text-[11px] text-slate-600 break-all">
                    {previewMaterial.sha256Checksum}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-blue-50 text-blue-900 rounded-xl text-xs">
                <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0" />
                <span>
                  This item is certified under Ethiopian General Secondary Education Curriculum
                  Framework for Grades 11–12.
                </span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                onClick={() => setPreviewMaterial(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 text-xs"
              >
                Close Preview
              </button>
              <button className="px-4 py-2 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs inline-flex items-center gap-2 shadow-sm">
                <Download className="w-4 h-4" />
                Download ({previewMaterial.fileSizeMb} MB)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
