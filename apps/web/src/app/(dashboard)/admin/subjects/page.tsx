"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Search,
  Filter,
  Plus,
  Printer,
  Download,
  Building,
  GraduationCap,
  Users,
  CheckCircle2,
  Clock,
  ChevronRight,
  Layers,
  Sparkles,
  Award,
  ArrowRight,
  User,
  ShieldCheck,
  FileText,
  PieChart,
  X
} from "lucide-react";

interface Subject {
  code: string;
  titleEn: string;
  titleAm: string;
  grade: string;
  stream: "Natural Science" | "Social Science" | "Common Core";
  credits: number;
  leadTeacher: string;
  hasLab: boolean;
  status: "Accredited" | "Under Review";
  units: string[];
  textbook: string;
}

export default function SubjectsRegistryPage() {
  const router = useRouter();

  const [selectedStreamTab, setSelectedStreamTab] = useState<"all" | "Natural Science" | "Social Science" | "Common Core">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubjectCode, setSelectedSubjectCode] = useState<string>("PHYS-11");

  // Create subject modal
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newCode, setNewCode] = useState("");
  const [newTitleEn, setNewTitleEn] = useState("");
  const [newTitleAm, setNewTitleAm] = useState("");
  const [newGrade, setNewGrade] = useState("Grade 11");
  const [newStream, setNewStream] = useState<"Natural Science" | "Social Science" | "Common Core">("Natural Science");
  const [newCredits, setNewCredits] = useState(5);
  const [newLead, setNewLead] = useState("Dr. Ermias Kebede");

  const [subjects, setSubjects] = useState<Subject[]>([
    {
      code: "PHYS-11",
      titleEn: "Advanced Physics",
      titleAm: "የላቀ ፊዚክስ",
      grade: "Grade 11",
      stream: "Natural Science",
      credits: 6,
      leadTeacher: "Dr. Ermias Kebede",
      hasLab: true,
      status: "Accredited",
      units: [
        "Unit 1: Kinematics, 2D Vectors & Projectiles",
        "Unit 2: Classical Mechanics & Work-Energy Theorem",
        "Unit 3: Thermal Dynamics & Heat Capacities",
        "Unit 4: Electromagnetism & AC Circuit Theory",
        "Unit 5: Wave Optics & Nuclear Radiation Basics",
      ],
      textbook: "MoE National Secondary Physics Grade 11 (2018 E.C. Edition)",
    },
    {
      code: "MATH-11",
      titleEn: "Pure Mathematics",
      titleAm: "የላቀ ሂሳብ",
      grade: "Grade 11",
      stream: "Natural Science",
      credits: 6,
      leadTeacher: "Ato Biruk Tadesse",
      hasLab: false,
      status: "Accredited",
      units: [
        "Unit 1: Advanced Coordinate Geometry",
        "Unit 2: Differential Calculus Foundations",
        "Unit 3: Trigonometric Identities & Polar Systems",
        "Unit 4: Sequence, Series & Mathematical Induction",
      ],
      textbook: "Ethiopian General Curriculum Pure Mathematics (2018 E.C.)",
    },
    {
      code: "CHEM-11",
      titleEn: "Analytical Chemistry",
      titleAm: "ኬሚስትሪ",
      grade: "Grade 11",
      stream: "Natural Science",
      credits: 5,
      leadTeacher: "Ato Mulugeta Zenebe",
      hasLab: true,
      status: "Accredited",
      units: [
        "Unit 1: Atomic Structure & Chemical Periodicity",
        "Unit 2: Stoichiometry & Gas Laws",
        "Unit 3: Chemical Equilibrium & Acid-Base Equilibria",
        "Unit 4: Electrochemistry & RedOx Processes",
      ],
      textbook: "National Secondary Chemistry Grade 11 (MoE Certified)",
    },
    {
      code: "BIOL-11",
      titleEn: "Cellular & Molecular Biology",
      titleAm: "ስነ-ህይወት (ባዮሎጂ)",
      grade: "Grade 11",
      stream: "Natural Science",
      credits: 5,
      leadTeacher: "W/ro Martha Tefera",
      hasLab: true,
      status: "Accredited",
      units: [
        "Unit 1: Cytology & Subcellular Structures",
        "Unit 2: Bioenergetics, Glycolysis & Photosynthesis",
        "Unit 3: Mendelian Genetics & Molecular Inheritance",
        "Unit 4: Human Physiology & Nervous Transmission",
      ],
      textbook: "Ethiopian Curriculum Biology Grade 11 (2018 E.C.)",
    },
    {
      code: "ENG-11",
      titleEn: "English for Academic Purposes",
      titleAm: "እንግሊዝኛ ቋንቋ",
      grade: "Grade 11",
      stream: "Common Core",
      credits: 4,
      leadTeacher: "W/t Senait Desta",
      hasLab: false,
      status: "Accredited",
      units: [
        "Unit 1: Academic Argumentation & Essay Composition",
        "Unit 2: Advanced Syntactic Structures & Rhetoric",
        "Unit 3: Scientific Text Comprehension & Analysis",
        "Unit 4: Public Discourse & Oral Exposition",
      ],
      textbook: "MoE Senior English Language Arts (2018 E.C.)",
    },
    {
      code: "AMH-11",
      titleEn: "Amharic Literature & Ge'ez",
      titleAm: "አማርኛ ስነ-ጽሁፍ እና ግዕዝ",
      grade: "Grade 11",
      stream: "Common Core",
      credits: 4,
      leadTeacher: "W/ro Rahel Solomon",
      hasLab: false,
      status: "Accredited",
      units: [
        "ምዕራፍ 1: የኢትዮጵያ ስነ-ጽሁፍ ታሪክና ዕድገት",
        "ምዕራፍ 2: የግዕዝ ቋንቋ ሰዋስው መሠረታት",
        "ምዕራፍ 3: ግጥም፣ ቅኔ እና የአነጋገር ስልቶች",
        "ምዕራፍ 4: ዘመናዊ ድርሰቶች እና ትችቶች",
      ],
      textbook: "የአማርኛ ቋንቋና ስነ-ጽሁፍ የ11ኛ ክፍል መማሪያ መጽሐፍ (2018 ዓ.ም)",
    },
    {
      code: "IT-11",
      titleEn: "IT & Python Coding",
      titleAm: "ኢንፎርሜሽን ቴክኖሎጂ",
      grade: "Grade 11",
      stream: "Natural Science",
      credits: 4,
      leadTeacher: "Ms. Bethlehem Daniel",
      hasLab: true,
      status: "Accredited",
      units: [
        "Unit 1: Python Programming Foundations",
        "Unit 2: Data Structures & Algorithms",
        "Unit 3: Relational Database Modeling (SQL)",
        "Unit 4: Ethiopian e-Government & Cyber Ethics",
      ],
      textbook: "MoE National STEM Computer Science Grade 11",
    },
    {
      code: "HIST-11",
      titleEn: "Ethiopian & World History",
      titleAm: "የኢትዮጵያና የዓለም ታሪክ",
      grade: "Grade 11",
      stream: "Social Science",
      credits: 5,
      leadTeacher: "Ato Yohannes Alemu",
      hasLab: false,
      status: "Accredited",
      units: [
        "Unit 1: Medieval Ethiopian State Formation",
        "Unit 2: The Age of Princes & Re-unification",
        "Unit 3: The Battle of Adwa & Modern Sovereignty",
        "Unit 4: World Wars and Post-Colonial Africa",
      ],
      textbook: "MoE Ethiopian & Pan-African History Grade 11",
    },
  ]);

  const filteredSubjects = subjects.filter((s) => {
    const matchesTab = selectedStreamTab === "all" || s.stream === selectedStreamTab;
    const matchesSearch =
      s.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.titleAm.includes(searchQuery) ||
      s.leadTeacher.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const activeSubject = subjects.find((s) => s.code === selectedSubjectCode) || subjects[0];

  const handleCreateSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCode || !newTitleEn) return;
    const newSub: Subject = {
      code: newCode,
      titleEn: newTitleEn,
      titleAm: newTitleAm || "አዲስ የትምህርት ዓይነት",
      grade: newGrade,
      stream: newStream,
      credits: newCredits,
      leadTeacher: newLead,
      hasLab: false,
      status: "Accredited",
      units: ["Unit 1: Foundations", "Unit 2: Intermediate Synthesis"],
      textbook: "MoE Ethiopian Curriculum Framework (2018 E.C.)",
    };
    setSubjects([...subjects, newSub]);
    setSelectedSubjectCode(newSub.code);
    setIsCreateModalOpen(false);
    setNewCode("");
    setNewTitleEn("");
    setNewTitleAm("");
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24">
      {/* Top Header & Breadcrumbs */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-20 px-4 sm:px-8 py-3.5 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            >
              <Building className="w-5 h-5 text-blue-600" />
            </Link>
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span>Governance</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span>Curriculum Management</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-slate-800 font-semibold">Subjects Registry</span>
              </div>
              <h1 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
                Ethiopian National Curriculum Subject Catalog
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
                  MoE Framework 2018 E.C.
                </span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => alert("Downloading Complete Curriculum Catalog PDF")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-sm transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-slate-500" />
              <span>Export Catalog PDF</span>
            </button>
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Register Subject</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-6">
        {/* Statistical KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Total Accredited Courses</span>
              <BookOpen className="w-4 h-4 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900 font-mono">24</p>
            <p className="text-[11px] text-slate-500 mt-1">Secondary & Preparatory Framework</p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Weekly Credit Units</span>
              <Clock className="w-4 h-4 text-teal-600" />
            </div>
            <p className="text-2xl font-bold text-teal-700 font-mono">34 hrs/wk</p>
            <p className="text-[11px] text-teal-600 font-medium mt-1">Full Curriculum Load</p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Practical Lab Courses</span>
              <Sparkles className="w-4 h-4 text-amber-500" />
            </div>
            <p className="text-2xl font-bold text-amber-700 font-mono">8 Practicums</p>
            <p className="text-[11px] text-slate-500 mt-1">Physics, Chemistry, Biology, IT</p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Syllabus Accreditation</span>
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-2xl font-bold text-emerald-700 font-mono">100%</p>
            <p className="text-[11px] text-emerald-600 font-medium mt-1">MoE Verified (2018 E.C.)</p>
          </div>
        </div>

        {/* Bento Grid: Left Table (8 cols) + Right Drawer (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT COLUMN: Catalog List & Filter Tabs (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            {/* Filter Tabs & Search */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 overflow-x-auto">
                <button
                  onClick={() => setSelectedStreamTab("all")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                    selectedStreamTab === "all"
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  All Subjects ({subjects.length})
                </button>
                <button
                  onClick={() => setSelectedStreamTab("Natural Science")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                    selectedStreamTab === "Natural Science"
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  Natural Sciences
                </button>
                <button
                  onClick={() => setSelectedStreamTab("Social Science")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                    selectedStreamTab === "Social Science"
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  Social Sciences
                </button>
                <button
                  onClick={() => setSelectedStreamTab("Common Core")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                    selectedStreamTab === "Common Core"
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  Common Core
                </button>
              </div>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search code or subject..."
                  className="pl-8 pr-3 py-1.5 border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-blue-600 w-full sm:w-56"
                />
              </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-100/70 text-slate-600 font-semibold uppercase tracking-wider text-[11px] border-b border-slate-200">
                      <th className="py-3 px-4">Code</th>
                      <th className="py-3 px-4">Subject Title</th>
                      <th className="py-3 px-3">Grade</th>
                      <th className="py-3 px-3">Stream Track</th>
                      <th className="py-3 px-3 text-right">Periods / Wk</th>
                      <th className="py-3 px-4">Department Lead</th>
                      <th className="py-3 px-3 text-center">Practicum</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800">
                    {filteredSubjects.map((s) => {
                      const isSelected = s.code === activeSubject.code;
                      return (
                        <tr
                          key={s.code}
                          onClick={() => setSelectedSubjectCode(s.code)}
                          className={`cursor-pointer transition-colors ${
                            isSelected ? "bg-blue-50/80 font-medium" : "hover:bg-slate-50"
                          }`}
                        >
                          <td className="py-3 px-4 font-mono font-bold text-blue-600">
                            {s.code}
                          </td>
                          <td className="py-3 px-4">
                            <p className="font-bold text-slate-900">{s.titleEn}</p>
                            <p className="text-[11px] text-slate-500 font-title">{s.titleAm}</p>
                          </td>
                          <td className="py-3 px-3 font-medium text-slate-700">{s.grade}</td>
                          <td className="py-3 px-3">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                s.stream === "Natural Science"
                                  ? "bg-blue-100 text-blue-800"
                                  : s.stream === "Social Science"
                                  ? "bg-amber-100 text-amber-800"
                                  : "bg-slate-100 text-slate-700"
                              }`}
                            >
                              {s.stream}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-right font-mono font-bold text-slate-900">
                            {s.credits} hrs
                          </td>
                          <td className="py-3 px-4 text-slate-700">{s.leadTeacher}</td>
                          <td className="py-3 px-3 text-center">
                            {s.hasLab ? (
                              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                                Lab Req.
                              </span>
                            ) : (
                              <span className="text-[10px] text-slate-400">Lecture</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="p-3 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex items-center justify-between">
                <span>Showing {filteredSubjects.length} of {subjects.length} subjects</span>
                <span className="text-slate-400 font-mono">Framework: MoE-CURR-2018-ET</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Curriculum Specification Detail Panel (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-5">
              {/* Detail Header */}
              <div className="border-b border-slate-100 pb-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 text-xs font-mono font-bold">
                    {activeSubject.code}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Accredited
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900">{activeSubject.titleEn}</h3>
                <p className="text-xs text-slate-500 font-title">{activeSubject.titleAm}</p>
              </div>

              {/* Lead Teacher & Allocation */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Curriculum Lead:</span>
                  <span className="font-bold text-slate-900">{activeSubject.leadTeacher}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Weekly Contact Hours:</span>
                  <span className="font-mono font-bold text-blue-600">{activeSubject.credits} Periods / Wk</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Laboratory Practicum:</span>
                  <span className="font-semibold text-slate-800">
                    {activeSubject.hasLab ? "Yes (Science Wing Lab B-02)" : "Classroom Theoretical"}
                  </span>
                </div>
              </div>

              {/* Competency Units Breakdown */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-blue-600" />
                  Syllabus Competency Units
                </h4>
                <div className="space-y-1.5 text-xs">
                  {activeSubject.units.map((unit, idx) => (
                    <div key={idx} className="p-2 bg-slate-50 rounded-lg text-slate-700 text-[11px] leading-snug">
                      {unit}
                    </div>
                  ))}
                </div>
              </div>

              {/* Assessment Policy Breakdown */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                  <PieChart className="w-3.5 h-3.5 text-amber-500" />
                  MoE Assessment Policy (Scheme 2018)
                </h4>
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2 rounded-lg bg-blue-50 border border-blue-100">
                    <p className="text-[10px] text-blue-700 font-semibold uppercase">Continuous</p>
                    <p className="text-base font-bold text-blue-900 font-mono">40%</p>
                  </div>
                  <div className="p-2 rounded-lg bg-purple-50 border border-purple-100">
                    <p className="text-[10px] text-purple-700 font-semibold uppercase">Midterm</p>
                    <p className="text-base font-bold text-purple-900 font-mono">20%</p>
                  </div>
                  <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-100">
                    <p className="text-[10px] text-emerald-700 font-semibold uppercase">Final</p>
                    <p className="text-base font-bold text-emerald-900 font-mono">40%</p>
                  </div>
                </div>
              </div>

              {/* Textbook & Materials */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1 text-xs">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Official Textbook</span>
                <p className="font-semibold text-slate-800 text-[11px]">{activeSubject.textbook}</p>
              </div>

              {/* Action Buttons in Drawer */}
              <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                <button
                  onClick={() => alert(`Editing syllabus for ${activeSubject.code}`)}
                  className="flex-1 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-colors text-center"
                >
                  Edit Syllabus
                </button>
                <button
                  onClick={() => alert(`Exporting syllabus PDF for ${activeSubject.code}`)}
                  className="px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-sm transition-colors"
                >
                  PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal: Register Subject */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                  Register New Subject Course
                </h3>
                <p className="text-xs text-slate-500">
                  MoE Secondary Curriculum Framework 2018 E.C.
                </p>
              </div>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubject} className="space-y-3.5">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Course Code (e.g. ECON-11)</label>
                <input
                  type="text"
                  required
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value)}
                  placeholder="e.g. ECON-11"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-mono outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Course Title (English)</label>
                  <input
                    type="text"
                    required
                    value={newTitleEn}
                    onChange={(e) => setNewTitleEn(e.target.value)}
                    placeholder="e.g. Economics"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Course Title (Amharic)</label>
                  <input
                    type="text"
                    value={newTitleAm}
                    onChange={(e) => setNewTitleAm(e.target.value)}
                    placeholder="e.g. ኢኮኖሚክስ"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-title outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Grade Level</label>
                  <select
                    value={newGrade}
                    onChange={(e) => setNewGrade(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs bg-white outline-none"
                  >
                    <option value="Grade 9">Grade 9</option>
                    <option value="Grade 10">Grade 10</option>
                    <option value="Grade 11">Grade 11</option>
                    <option value="Grade 12">Grade 12</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Stream Track</label>
                  <select
                    value={newStream}
                    onChange={(e) => setNewStream(e.target.value as "Natural Science" | "Social Science" | "Common Core")}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs bg-white outline-none"
                  >
                    <option value="Natural Science">Natural Science</option>
                    <option value="Social Science">Social Science</option>
                    <option value="Common Core">Common Core</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Weekly Contact Hours</label>
                  <input
                    type="number"
                    min={1}
                    max={8}
                    value={newCredits}
                    onChange={(e) => setNewCredits(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Department Lead</label>
                  <input
                    type="text"
                    value={newLead}
                    onChange={(e) => setNewLead(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-colors"
                >
                  Accredit Subject
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
