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
  FileSpreadsheet
} from "lucide-react";

interface LearningMaterial {
  id: string;
  titleEn: string;
  titleAm: string;
  unitTopic: string;
  subjectCode: string;
  subjectName: string;
  gradeLevel: string;
  stream: string;
  fileType: "PDF" | "MP4" | "SIMULATION" | "DOCX" | "PAST_EXAM";
  fileSizeMb: number;
  uploadedBy: string;
  uploadedAtEc: string;
  uploadedAtGc: string;
  downloadCount: number;
  permissionScope: "ALL_STUDENTS" | "FACULTY_ONLY" | "RESTRICTED_SECTION";
  isMoeApproved: boolean;
  isMeshCached: boolean;
  signedStorageUrl: string;
  sha256Checksum: string;
}

const mockMaterials: LearningMaterial[] = [
  {
    id: "MAT-PHY-001",
    titleEn: "Rotational Dynamics, Angular Momentum & Gyroscopic Precession",
    titleAm: "የዙር እንቅስቃሴ፣ አንጉላር ሞመንተም እና የጋይሮስኮፕ ህግጋት ማብራሪያ",
    unitTopic: "Unit 2: Rotational Mechanics",
    subjectCode: "PHY-110",
    subjectName: "Physics",
    gradeLevel: "Grade 11",
    stream: "Natural Sciences",
    fileType: "PDF",
    fileSizeMb: 14.8,
    uploadedBy: "Ato Dawit Kassa (Senior Physics Master)",
    uploadedAtEc: "Tikimt 18, 2017 E.C.",
    uploadedAtGc: "Oct 28, 2024",
    downloadCount: 342,
    permissionScope: "ALL_STUDENTS",
    isMoeApproved: true,
    isMeshCached: true,
    signedStorageUrl: "https://storage.edunexus.gov.et/signed/phy-11-rotational-v2.pdf?token=exp9921",
    sha256Checksum: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
  },
  {
    id: "MAT-PHY-002",
    titleEn: "Lec 14: Parallel Axis Theorem & Rigid Body Rotation Video Masterclass",
    titleAm: "ትምህርት 14፡ የፓራላል አክሲስ ቴዎረም እና የጠጣር አካላት ዙር (ቪዲዮ ማስተር ክላስ)",
    unitTopic: "Unit 2: Rigid Bodies Demonstration",
    subjectCode: "PHY-110",
    subjectName: "Physics",
    gradeLevel: "Grade 11",
    stream: "Natural Sciences",
    fileType: "MP4",
    fileSizeMb: 85.2,
    uploadedBy: "Addis Model Media Studio",
    uploadedAtEc: "Tikimt 22, 2017 E.C.",
    uploadedAtGc: "Nov 01, 2024",
    downloadCount: 289,
    permissionScope: "ALL_STUDENTS",
    isMoeApproved: true,
    isMeshCached: true,
    signedStorageUrl: "https://storage.edunexus.gov.et/signed/phy-lec-14-hd.mp4?token=exp9922",
    sha256Checksum: "4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a"
  },
  {
    id: "MAT-CHM-003",
    titleEn: "Acid-Base Equilibria & Buffer Solution Titration Laboratory Protocol",
    titleAm: "የአሲድ-ቤዝ ሚዛን እና የባፈር መፍትሄ የላብራቶሪ መመሪያ",
    unitTopic: "Unit 3: Chemical Equilibrium & Ionic Reactions",
    subjectCode: "CHM-110",
    subjectName: "Chemistry",
    gradeLevel: "Grade 11",
    stream: "Natural Sciences",
    fileType: "PDF",
    fileSizeMb: 6.4,
    uploadedBy: "W/ro Martha Getachew",
    uploadedAtEc: "Hidar 02, 2017 E.C.",
    uploadedAtGc: "Nov 11, 2024",
    downloadCount: 412,
    permissionScope: "ALL_STUDENTS",
    isMoeApproved: true,
    isMeshCached: true,
    signedStorageUrl: "https://storage.edunexus.gov.et/signed/chm-11-acid-base.pdf?token=exp9923",
    sha256Checksum: "ef2d127de37b942baad06145e54b0c619a1f22327b2ebbcfbec78f5564afe39d"
  },
  {
    id: "MAT-BIO-004",
    titleEn: "PhET Interactive Lab: Gene Expression, Translation & Protein Folding",
    titleAm: "ኢንተራክቲቭ የጄኔቲክስ እና ፕሮቲን ውህደት ሲሙሌሽን",
    unitTopic: "Unit 4: Molecular Genetics",
    subjectCode: "BIO-110",
    subjectName: "Biology",
    gradeLevel: "Grade 11",
    stream: "Natural Sciences",
    fileType: "SIMULATION",
    fileSizeMb: 12.1,
    uploadedBy: "Dr. Yohannes Tsegaye",
    uploadedAtEc: "Hidar 08, 2017 E.C.",
    uploadedAtGc: "Nov 17, 2024",
    downloadCount: 198,
    permissionScope: "ALL_STUDENTS",
    isMoeApproved: true,
    isMeshCached: true,
    signedStorageUrl: "https://storage.edunexus.gov.et/signed/bio-phet-genetics.zip?token=exp9924",
    sha256Checksum: "8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4"
  },
  {
    id: "MAT-MAT-005",
    titleEn: "National University Entrance Examination (EUEE) 10-Year Mathematics Vault",
    titleAm: "የኢትዮጵያ ዩኒቨርሲቲ መግቢያ ፈተና (EUEE) የ10 ዓመታት የሒሳብ ፈተናዎች ማጠቃለያ",
    unitTopic: "Matriculation Exam Preparation",
    subjectCode: "MAT-110",
    subjectName: "Mathematics",
    gradeLevel: "Grade 11 & 12",
    stream: "Natural Sciences",
    fileType: "PAST_EXAM",
    fileSizeMb: 32.5,
    uploadedBy: "Academic Coordination Office",
    uploadedAtEc: "Meskerem 24, 2017 E.C.",
    uploadedAtGc: "Oct 04, 2024",
    downloadCount: 890,
    permissionScope: "ALL_STUDENTS",
    isMoeApproved: true,
    isMeshCached: true,
    signedStorageUrl: "https://storage.edunexus.gov.et/signed/euee-math-10yr.pdf?token=exp9925",
    sha256Checksum: "cd2eb0837c9b4c962c22d2ff8b5441b7b45805887f051d39bf133b583baf6860"
  },
  {
    id: "MAT-CIV-006",
    titleEn: "Faculty Lesson Planning & Curricular Alignment Blueprint (Confidential)",
    titleAm: "የመምህራን የማስተማሪያ እቅድ እና የትምህርት ሚኒስቴር ሥርዓተ-ትምህርት መመሪያ",
    unitTopic: "Pedagogical Administration",
    subjectCode: "CIV-110",
    subjectName: "Civics & Ethics",
    gradeLevel: "All Grades",
    stream: "General Faculty",
    fileType: "DOCX",
    fileSizeMb: 3.2,
    uploadedBy: "Vice Principal Academic",
    uploadedAtEc: "Meskerem 12, 2017 E.C.",
    uploadedAtGc: "Sep 22, 2024",
    downloadCount: 46,
    permissionScope: "FACULTY_ONLY",
    isMoeApproved: false,
    isMeshCached: false,
    signedStorageUrl: "https://storage.edunexus.gov.et/signed/faculty-curriculum-guide.docx?token=exp9926",
    sha256Checksum: "a591a6d40bf420404a011733cfb7b190d62c65bf0bcda32b57b277d9ad9f146e"
  }
];

export default function AdminLearningMaterialsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGrade, setSelectedGrade] = useState("ALL");
  const [selectedSubject, setSelectedSubject] = useState("ALL");
  const [selectedFileType, setSelectedFileType] = useState("ALL");
  const [selectedPermission, setSelectedPermission] = useState("ALL");
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [previewMaterial, setPreviewMaterial] = useState<LearningMaterial | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Upload Form State
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadSubject, setUploadSubject] = useState("Physics");
  const [uploadGrade, setUploadGrade] = useState("Grade 11");
  const [uploadScope, setUploadScope] = useState<"ALL_STUDENTS" | "FACULTY_ONLY">("ALL_STUDENTS");
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4500);
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadTitle) return;
    setIsUploading(true);

    // Simulate signed S3 / MinIO upload & SHA-256 verification
    setTimeout(() => {
      setIsUploading(false);
      setIsUploadModalOpen(false);
      showToast(
        `File "${uploadTitle}" successfully verified & encrypted via presigned object storage. Dispatched to local mesh cache!`
      );
      setUploadTitle("");
      setUploadFile(null);
    }, 1200);
  };

  const filteredMaterials = mockMaterials.filter((m) => {
    const matchesSearch =
      m.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.titleAm.includes(searchQuery) ||
      m.unitTopic.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.id.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesGrade = selectedGrade === "ALL" || m.gradeLevel.includes(selectedGrade);
    const matchesSubject = selectedSubject === "ALL" || m.subjectName === selectedSubject;
    const matchesType = selectedFileType === "ALL" || m.fileType === selectedFileType;
    const matchesPerm = selectedPermission === "ALL" || m.permissionScope === selectedPermission;

    return matchesSearch && matchesGrade && matchesSubject && matchesType && matchesPerm;
  });

  const totalSizeMb = mockMaterials.reduce((acc, curr) => acc + curr.fileSizeMb, 0).toFixed(1);
  const totalDownloads = mockMaterials.reduce((acc, curr) => acc + curr.downloadCount, 0);

  return (
    <div className="space-y-6 pb-20">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <Link href="/admin" className="hover:text-foreground transition-colors">
              Admin Console
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/admin/assignments" className="hover:text-foreground transition-colors">
              Curricular Management
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground font-medium">Learning Materials &amp; Lecture Vault</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                Curricular Vault &amp; Digital Materials
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-semibold font-mono">
                  MoE Syllabus v4 Aligned
                </span>
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                የትምህርት መርጃ መጻሕፍት፣ የቤተ-ሙከራ ሰነዶች እና የፈተናዎች ማከማቻ • Presigned object URLs &amp; local edge mesh broadcast
              </p>
            </div>
          </div>
        </div>

        {/* Action Header Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => showToast("Edge mesh topology synchronized: 148 learning assets available offline across school LAN!")}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
          >
            <Wifi className="h-3.5 w-3.5 text-emerald-500" />
            Sync Local Mesh Cache
          </button>

          <button
            onClick={() => setIsUploadModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-md"
          >
            <UploadCloud className="h-4 w-4" />
            + Upload Curricular Resource
          </button>
        </div>
      </div>

      {/* Toast Alert */}
      {toastMessage && (
        <div className="p-3.5 rounded-xl bg-primary/10 border border-primary/20 text-foreground flex items-center justify-between text-xs animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-4 w-4 text-primary shrink-0" />
            <span>{toastMessage}</span>
          </div>
          <button onClick={() => setToastMessage(null)} className="text-muted-foreground hover:text-foreground font-semibold">
            Dismiss
          </button>
        </div>
      )}

      {/* Metrics Highlights */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Vault Repository</span>
            <FileText className="h-4 w-4 text-primary" />
          </div>
          <div className="text-2xl font-black text-foreground">{mockMaterials.length} Files</div>
          <p className="text-[11px] text-muted-foreground mt-1">
            {totalSizeMb} MB encrypted curricular storage
          </p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Student Accesses</span>
            <HardDrive className="h-4 w-4 text-blue-500" />
          </div>
          <div className="text-2xl font-black text-foreground">{totalDownloads} Downloads</div>
          <p className="text-[11px] text-muted-foreground mt-1">
            Over low-bandwidth LAN &amp; 4G
          </p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">MoE Certified Textbooks</span>
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-emerald-600">
            {mockMaterials.filter((m) => m.isMoeApproved).length} Certified
          </div>
          <p className="text-[11px] text-muted-foreground mt-1">
            Compliant with federal curriculum
          </p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Edge Mesh Status</span>
            <Radio className="h-4 w-4 text-emerald-500 animate-pulse" />
          </div>
          <div className="text-2xl font-black text-emerald-600">100% Synced</div>
          <p className="text-[11px] text-muted-foreground mt-1">
            Zero Internet bandwidth required locally
          </p>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-card border border-border p-4 rounded-xl shadow-sm space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {/* Search Field */}
          <div className="relative md:col-span-2">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by topic, unit, title, or code..."
              className="w-full h-9 pl-9 pr-3 rounded-lg bg-background border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          {/* Grade Selector */}
          <div>
            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="ALL">All Grade Levels</option>
              <option value="Grade 11">Grade 11 (Preparatory)</option>
              <option value="Grade 12">Grade 12 (Preparatory)</option>
              <option value="Grade 10">Grade 10 (Secondary)</option>
              <option value="Grade 9">Grade 9 (Secondary)</option>
            </select>
          </div>

          {/* Subject Selector */}
          <div>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="ALL">All Curricular Subjects</option>
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
              <option value="Biology">Biology</option>
              <option value="Mathematics">Mathematics</option>
              <option value="Civics & Ethics">Civics &amp; Ethics</option>
            </select>
          </div>

          {/* File Type */}
          <div>
            <select
              value={selectedFileType}
              onChange={(e) => setSelectedFileType(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="ALL">All Media Types</option>
              <option value="PDF">PDF Textbooks &amp; Notes</option>
              <option value="MP4">MP4 Video Masterclasses</option>
              <option value="SIMULATION">Interactive Lab Sandboxes</option>
              <option value="PAST_EXAM">EUEE Past Exam Archives</option>
              <option value="DOCX">Word Documents</option>
            </select>
          </div>
        </div>
      </div>

      {/* Materials Inventory Table */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-muted/80 border-b border-border text-muted-foreground font-semibold text-[11px]">
                <th className="py-3 px-4">Curricular Material &amp; Unit</th>
                <th className="py-3 px-3">Subject &amp; Stream</th>
                <th className="py-3 px-3 text-center">Format</th>
                <th className="py-3 px-3">Uploaded By &amp; Date</th>
                <th className="py-3 px-3 text-center">Size</th>
                <th className="py-3 px-3 text-center">Permissions</th>
                <th className="py-3 px-3 text-center">Mesh Cache</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredMaterials.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-muted-foreground">
                    <BookOpen className="h-8 w-8 mx-auto mb-2 opacity-30" />
                    <p className="font-semibold text-foreground">No learning materials match your filters.</p>
                    <p className="text-xs mt-1">Try broadening your search term or grade level.</p>
                  </td>
                </tr>
              ) : (
                filteredMaterials.map((m) => (
                  <tr key={m.id} className="hover:bg-muted/30 transition-colors">
                    {/* Title & Unit */}
                    <td className="py-3 px-4 max-w-sm">
                      <div className="font-semibold text-foreground text-xs leading-snug">{m.titleEn}</div>
                      <div className="text-[10px] text-muted-foreground font-ethiopic mt-0.5">{m.titleAm}</div>
                      <div className="flex items-center gap-2 mt-1 text-[10px] text-primary/80 font-medium">
                        <span>{m.unitTopic}</span>
                        {m.isMoeApproved && (
                          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-600 font-mono text-[9px] font-bold">
                            <CheckCircle2 className="h-2.5 w-2.5" /> MoE Certified
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Subject & Stream */}
                    <td className="py-3 px-3">
                      <div className="font-semibold text-foreground">{m.subjectName}</div>
                      <div className="text-[10px] text-muted-foreground">{m.gradeLevel}</div>
                      <div className="text-[10px] text-muted-foreground font-mono">{m.subjectCode}</div>
                    </td>

                    {/* File Format Badge */}
                    <td className="py-3 px-3 text-center">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded font-mono text-[10px] font-bold ${
                          m.fileType === "PDF"
                            ? "bg-red-500/10 text-red-500 border border-red-500/20"
                            : m.fileType === "MP4"
                            ? "bg-purple-500/10 text-purple-500 border border-purple-500/20"
                            : m.fileType === "SIMULATION"
                            ? "bg-blue-500/10 text-blue-500 border border-blue-500/20"
                            : "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"
                        }`}
                      >
                        {m.fileType === "MP4" ? <Video className="h-3 w-3" /> : <FileText className="h-3 w-3" />}
                        {m.fileType}
                      </span>
                    </td>

                    {/* Uploader & Date */}
                    <td className="py-3 px-3">
                      <div className="font-medium text-foreground">{m.uploadedBy}</div>
                      <div className="text-[10px] text-muted-foreground font-mono">
                        {m.uploadedAtEc} ({m.uploadedAtGc})
                      </div>
                    </td>

                    {/* File Size */}
                    <td className="py-3 px-3 text-center font-mono text-muted-foreground text-[11px]">
                      {m.fileSizeMb} MB
                    </td>

                    {/* Permission Scope */}
                    <td className="py-3 px-3 text-center">
                      {m.permissionScope === "ALL_STUDENTS" ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/10 text-emerald-600">
                          <Globe className="h-3 w-3" /> All Enrolled
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-500/10 text-amber-600">
                          <Lock className="h-3 w-3" /> Faculty Only
                        </span>
                      )}
                    </td>

                    {/* Mesh Offline Cache */}
                    <td className="py-3 px-3 text-center">
                      {m.isMeshCached ? (
                        <span className="inline-flex items-center gap-1 text-[10px] text-emerald-600 font-medium">
                          <Check className="h-3.5 w-3.5" /> Cached LAN
                        </span>
                      ) : (
                        <span className="text-[10px] text-muted-foreground">Cloud Only</span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setPreviewMaterial(m)}
                          className="p-1.5 rounded-md hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
                          title="Interactive Preview"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() =>
                            showToast(`Presigned object storage token generated for ${m.titleEn}. Downloading encrypted stream...`)
                          }
                          className="p-1.5 rounded-md hover:bg-accent text-primary transition-colors"
                          title="Secure Download via Presigned URL"
                        >
                          <Download className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Upload Resource */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-card border border-border rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden animate-in zoom-in-95">
            <div className="p-5 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                  <UploadCloud className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground">Upload Learning Material</h3>
                  <p className="text-xs text-muted-foreground">Validated S3 presigned upload with SHA-256 integrity check</p>
                </div>
              </div>
              <button
                onClick={() => setIsUploadModalOpen(false)}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-foreground mb-1">
                  Resource Title (English &amp; Amharic)
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Unit 3: Chemical Bonding & Molecular Orbital Theory Notes"
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-foreground mb-1">Subject</label>
                  <select
                    value={uploadSubject}
                    onChange={(e) => setUploadSubject(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  >
                    <option value="Physics">Physics</option>
                    <option value="Chemistry">Chemistry</option>
                    <option value="Biology">Biology</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="ICT">ICT</option>
                    <option value="Civics & Ethics">Civics &amp; Ethics</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-foreground mb-1">Target Grade Level</label>
                  <select
                    value={uploadGrade}
                    onChange={(e) => setUploadGrade(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  >
                    <option value="Grade 11">Grade 11 (Preparatory)</option>
                    <option value="Grade 12">Grade 12 (Preparatory)</option>
                    <option value="Grade 10">Grade 10 (Secondary)</option>
                    <option value="Grade 9">Grade 9 (Secondary)</option>
                    <option value="All Grades">All Grades (General)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-foreground mb-1">Permission &amp; Visibility</label>
                <select
                  value={uploadScope}
                  onChange={(e) => setUploadScope(e.target.value as any)}
                  className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                >
                  <option value="ALL_STUDENTS">Public Student Body &amp; Parents</option>
                  <option value="FACULTY_ONLY">Restricted: Faculty &amp; Instructors Only</option>
                </select>
              </div>

              {/* Drag and Drop Zone */}
              <div>
                <label className="block font-semibold text-foreground mb-1">Upload File (Max 150 MB)</label>
                <div className="border-2 border-dashed border-border rounded-xl p-6 text-center hover:border-primary/50 transition-colors bg-muted/20">
                  <UploadCloud className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="font-semibold text-foreground">Click to browse or drag file here</p>
                  <p className="text-[11px] text-muted-foreground mt-1">
                    Allowed formats: .PDF, .MP4, .DOCX, .ZIP, .EPUB, .IPYNB
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-muted/40 border border-border text-[11px] text-muted-foreground space-y-1">
                <div className="font-semibold text-foreground flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                  Security Guarantee &amp; Storage Architecture
                </div>
                <p>
                  Files are stored in tenant-isolated S3 object storage with AES-256 server-side encryption. Downloads utilize temporary presigned URLs expiring in 60 minutes.
                </p>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(false)}
                  className="px-3.5 py-2 rounded-lg border border-border text-muted-foreground hover:bg-muted font-medium text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUploading}
                  className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 text-xs shadow-md disabled:opacity-50 flex items-center gap-2"
                >
                  {isUploading ? (
                    <>
                      <div className="h-3.5 w-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      Encrypting &amp; Uploading...
                    </>
                  ) : (
                    "Upload to Vault"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Interactive Document Preview */}
      {previewMaterial && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-card border border-border rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden animate-in zoom-in-95">
            <div className="p-5 border-b border-border flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-foreground">{previewMaterial.titleEn}</h3>
                <p className="text-xs text-muted-foreground">{previewMaterial.titleAm}</p>
              </div>
              <button
                onClick={() => setPreviewMaterial(null)}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              {/* Document Mock Viewer Header */}
              <div className="aspect-video bg-neutral-900 rounded-xl border border-neutral-800 flex flex-col items-center justify-center text-neutral-400 p-6 text-center space-y-2">
                {previewMaterial.fileType === "MP4" ? (
                  <Video className="h-12 w-12 text-primary animate-pulse" />
                ) : (
                  <FileText className="h-12 w-12 text-primary" />
                )}
                <div className="font-bold text-white text-sm">{previewMaterial.titleEn}</div>
                <div className="text-[11px] text-neutral-400 font-mono">
                  SHA-256: {previewMaterial.sha256Checksum}
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-neutral-800 text-neutral-300">
                  Interactive in-browser preview rendered via EduNexus Secure Viewer
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs bg-muted/40 p-3 rounded-xl border border-border">
                <div>
                  <span className="text-muted-foreground block text-[10px] uppercase font-semibold">Subject &amp; Stream</span>
                  <span className="font-bold text-foreground">{previewMaterial.subjectName} ({previewMaterial.gradeLevel})</span>
                </div>
                <div>
                  <span className="text-muted-foreground block text-[10px] uppercase font-semibold">Curricular Unit</span>
                  <span className="font-bold text-foreground">{previewMaterial.unitTopic}</span>
                </div>
                <div>
                  <span className="text-muted-foreground block text-[10px] uppercase font-semibold">File Format &amp; Size</span>
                  <span className="font-mono text-foreground">{previewMaterial.fileType} • {previewMaterial.fileSizeMb} MB</span>
                </div>
                <div>
                  <span className="text-muted-foreground block text-[10px] uppercase font-semibold">Uploader</span>
                  <span className="font-medium text-foreground">{previewMaterial.uploadedBy}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-[11px] text-muted-foreground font-mono">
                  Access Token Valid for 59m 42s
                </span>
                <button
                  onClick={() => {
                    setPreviewMaterial(null);
                    showToast(`Starting download: ${previewMaterial.titleEn}`);
                  }}
                  className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 text-xs shadow-md flex items-center gap-2"
                >
                  <Download className="h-4 w-4" />
                  Download File ({previewMaterial.fileSizeMb} MB)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
