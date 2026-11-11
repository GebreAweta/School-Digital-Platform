"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  Filter,
  Plus,
  Search,
  Users,
  ChevronRight,
  Sparkles,
  BarChart2,
  AlertCircle,
  ExternalLink,
  Layers,
  GraduationCap,
  ArrowUpRight,
  ShieldCheck,
  Check,
  FileCheck2,
  FolderDown,
  Archive,
  Eye,
  SlidersHorizontal,
  X
} from "lucide-react";

interface AssignmentItem {
  id: string;
  title: string;
  titleAm: string;
  subjectCode: string;
  subjectName: string;
  className: string;
  gradeLevel: string;
  stream: string;
  teacherName: string;
  dueDateEc: string;
  dueDateGc: string;
  isOverdue?: boolean;
  weightingPercent: number; // e.g. 10% of CA
  totalStudents: number;
  submittedCount: number;
  evaluatedCount: number;
  averageScore?: number;
  plagiarismFlagCount: number;
  status: "ACTIVE" | "EVALUATING" | "GRADED" | "DRAFT";
  attachmentCount: number;
  createdEc: string;
}

const mockAssignments: AssignmentItem[] = [
  {
    id: "ASN-2017-001",
    title: "Electromagnetism & Snell's Law Laboratory Synthesis",
    titleAm: "የኤሌክትሮማግኔቲዝም እና የብርሃን ስብራት ቤተ-ሙከራ ትንተና",
    subjectCode: "PHY-110",
    subjectName: "Physics",
    className: "Section 11-B",
    gradeLevel: "Grade 11",
    stream: "Natural Sciences",
    teacherName: "Ato Dawit Kassa",
    dueDateEc: "Hidar 14, 2017 E.C.",
    dueDateGc: "Nov 23, 2024",
    weightingPercent: 10,
    totalStudents: 42,
    submittedCount: 39,
    evaluatedCount: 32,
    averageScore: 88.5,
    plagiarismFlagCount: 1,
    status: "EVALUATING",
    attachmentCount: 2,
    createdEc: "Tikimt 28, 2017 E.C."
  },
  {
    id: "ASN-2017-002",
    title: "Stoichiometry & Acid-Base Equilibrium Report",
    titleAm: "የኬሚስትሪ ስቶይኪዮሜትሪ እና አሲድ-ቤዝ ሚዛን ጥናት",
    subjectCode: "CHM-110",
    subjectName: "Chemistry",
    className: "Section 11-B",
    gradeLevel: "Grade 11",
    stream: "Natural Sciences",
    teacherName: "W/ro Martha Getachew",
    dueDateEc: "Hidar 18, 2017 E.C.",
    dueDateGc: "Nov 27, 2024",
    weightingPercent: 10,
    totalStudents: 42,
    submittedCount: 41,
    evaluatedCount: 41,
    averageScore: 91.2,
    plagiarismFlagCount: 0,
    status: "GRADED",
    attachmentCount: 3,
    createdEc: "Hidar 02, 2017 E.C."
  },
  {
    id: "ASN-2017-003",
    title: "Cellular Mitosis & Genetic Recombination Portfolio",
    titleAm: "የሕዋስ ክፍፍል እና የጄኔቲክስ ቅንብር የፕሮጀክት ሰነድ",
    subjectCode: "BIO-110",
    subjectName: "Biology",
    className: "Section 11-A",
    gradeLevel: "Grade 11",
    stream: "Natural Sciences",
    teacherName: "Dr. Yohannes Tsegaye",
    dueDateEc: "Hidar 25, 2017 E.C.",
    dueDateGc: "Dec 04, 2024",
    weightingPercent: 15,
    totalStudents: 40,
    submittedCount: 28,
    evaluatedCount: 10,
    plagiarismFlagCount: 2,
    status: "ACTIVE",
    attachmentCount: 1,
    createdEc: "Hidar 10, 2017 E.C."
  },
  {
    id: "ASN-2017-004",
    title: "Differential Calculus & Rate of Change Modeling",
    titleAm: "ዲፈረንሻል ካልኩለስ እና የተለዋዋጭ ምጣኔ ሞዴሊንግ",
    subjectCode: "MAT-110",
    subjectName: "Mathematics",
    className: "Section 11-B",
    gradeLevel: "Grade 11",
    stream: "Natural Sciences",
    teacherName: "Ato Tesfaye Lemma",
    dueDateEc: "Hidar 30, 2017 E.C.",
    dueDateGc: "Dec 09, 2024",
    weightingPercent: 10,
    totalStudents: 42,
    submittedCount: 15,
    evaluatedCount: 0,
    plagiarismFlagCount: 0,
    status: "ACTIVE",
    attachmentCount: 2,
    createdEc: "Hidar 15, 2017 E.C."
  },
  {
    id: "ASN-2017-005",
    title: "Constitutional Federalism & Civic Rights Comparative Paper",
    titleAm: "ሕገ-መንግሥታዊ ፌዴራሊዝም እና የዜጎች መብቶች ንጽጽር ጥናት",
    subjectCode: "CIV-110",
    subjectName: "Civics & Ethics",
    className: "Section 11-C",
    gradeLevel: "Grade 11",
    stream: "Social Sciences",
    teacherName: "W/ro Selamawit Bekele",
    dueDateEc: "Tahsas 05, 2017 E.C.",
    dueDateGc: "Dec 14, 2024",
    weightingPercent: 10,
    totalStudents: 38,
    submittedCount: 0,
    evaluatedCount: 0,
    plagiarismFlagCount: 0,
    status: "DRAFT",
    attachmentCount: 1,
    createdEc: "Hidar 18, 2017 E.C."
  },
  {
    id: "ASN-2017-006",
    title: "Classical Ethiopian Literature & Ge'ez Metric Translation",
    titleAm: "የጥንታዊ ኢትዮጵያ ሥነ-ጽሑፍ እና የኪነ-ግጥም ትርጉም",
    subjectCode: "AMH-110",
    subjectName: "Amharic Literature",
    className: "Section 11-B",
    gradeLevel: "Grade 11",
    stream: "Natural Sciences",
    teacherName: "Ato Melaku Wolde",
    dueDateEc: "Tahsas 10, 2017 E.C.",
    dueDateGc: "Dec 19, 2024",
    weightingPercent: 10,
    totalStudents: 42,
    submittedCount: 36,
    evaluatedCount: 30,
    averageScore: 92.4,
    plagiarismFlagCount: 0,
    status: "EVALUATING",
    attachmentCount: 1,
    createdEc: "Hidar 16, 2017 E.C."
  }
];

export default function AdminAssignmentsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("ALL");
  const [selectedClass, setSelectedClass] = useState("ALL");
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New assignment form state
  const [newTitle, setNewTitle] = useState("");
  const [newSubject, setNewSubject] = useState("Physics");
  const [newClass, setNewClass] = useState("Section 11-B");
  const [newWeight, setNewWeight] = useState("10");
  const [newDueDateEc, setNewDueDateEc] = useState("Tahsas 15, 2017 E.C.");

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;
    setIsCreateModalOpen(false);
    showToast(`Assignment "${newTitle}" successfully published to ${newClass} students with automated SMS alert!`);
    setNewTitle("");
  };

  const filteredAssignments = mockAssignments.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.titleAm.includes(searchQuery) ||
      item.teacherName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.id.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSubject = selectedSubject === "ALL" || item.subjectName === selectedSubject;
    const matchesClass = selectedClass === "ALL" || item.className === selectedClass;
    const matchesStatus = selectedStatus === "ALL" || item.status === selectedStatus;

    return matchesSearch && matchesSubject && matchesClass && matchesStatus;
  });

  const totalAssignments = mockAssignments.length;
  const totalSubmissions = mockAssignments.reduce((acc, curr) => acc + curr.submittedCount, 0);
  const totalStudentsEnrolled = mockAssignments.reduce((acc, curr) => acc + curr.totalStudents, 0);
  const overallSubmissionRate = ((totalSubmissions / totalStudentsEnrolled) * 100).toFixed(1);

  return (
    <div className="space-y-6 pb-20">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <Link href="/admin" className="hover:text-foreground transition-colors">
              Admin Console
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/admin/examinations" className="hover:text-foreground transition-colors">
              Academic Affairs
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground font-medium">Continuous Assessment &amp; Assignments</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                Assignments &amp; Assessment Builder
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-semibold font-mono">
                  MoE CA (40%) Standard
                </span>
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                የተማሪዎች የቤት ሥራ እና ቀጣይነት ያለው ምዘና • Rubrics, plagiarism monitoring &amp; Ethiopian calendar lifecycle
              </p>
            </div>
          </div>
        </div>

        {/* Action Header Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/admin/learning-materials"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
          >
            <Layers className="h-3.5 w-3.5 text-primary" />
            Curriculum Vault
          </Link>

          <button
            onClick={() => showToast("Bulk ZIP export initialized: 171 student submissions downloading...")}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
          >
            <FolderDown className="h-3.5 w-3.5 text-blue-500" />
            Bulk Download (.ZIP)
          </button>

          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-md"
          >
            <Plus className="h-4 w-4" />
            Create Assignment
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

      {/* Metric Highlights */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Active Tasks</span>
            <BookOpen className="h-4 w-4 text-primary" />
          </div>
          <div className="text-2xl font-black text-foreground">
            {mockAssignments.filter((a) => a.status === "ACTIVE" || a.status === "EVALUATING").length}
          </div>
          <p className="text-[11px] text-muted-foreground mt-1">
            Across Grades 9–12 preparatory streams
          </p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Submissions Received</span>
            <FileCheck2 className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-emerald-600">
            {totalSubmissions} <span className="text-sm font-normal text-muted-foreground">/ {totalStudentsEnrolled}</span>
          </div>
          <p className="text-[11px] text-muted-foreground mt-1">
            {overallSubmissionRate}% cohort submission rate
          </p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Awaiting Evaluation</span>
            <Clock className="h-4 w-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-amber-500">
            {mockAssignments.reduce((acc, curr) => acc + (curr.submittedCount - curr.evaluatedCount), 0)}
          </div>
          <p className="text-[11px] text-muted-foreground mt-1">
            Faculty grading backlog
          </p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Plagiarism &amp; AI Radar</span>
            <ShieldCheck className="h-4 w-4 text-blue-500" />
          </div>
          <div className="text-2xl font-black text-foreground">
            {mockAssignments.reduce((acc, curr) => acc + curr.plagiarismFlagCount, 0)} <span className="text-xs font-medium text-amber-500">Flags</span>
          </div>
          <p className="text-[11px] text-muted-foreground mt-1">
            Similarity checked via EduNexus Guard
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-card border border-border p-4 rounded-xl shadow-sm space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {/* Search Field */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, subject, instructor..."
              className="w-full h-9 pl-9 pr-3 rounded-lg bg-background border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          {/* Subject Filter */}
          <div>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="ALL">All Curricular Subjects</option>
              <option value="Physics">Physics (ፊዚክስ)</option>
              <option value="Chemistry">Chemistry (ኬሚስትሪ)</option>
              <option value="Biology">Biology (ባዮሎጂ)</option>
              <option value="Mathematics">Mathematics (ሒሳብ)</option>
              <option value="Civics & Ethics">Civics &amp; Ethics (ሥነ-ዜጋ)</option>
              <option value="Amharic Literature">Amharic Literature (አማርኛ)</option>
            </select>
          </div>

          {/* Class Cohort Filter */}
          <div>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="ALL">All Cohort Sections</option>
              <option value="Section 11-B">Section 11-B (Natural Sciences)</option>
              <option value="Section 11-A">Section 11-A (Natural Sciences)</option>
              <option value="Section 11-C">Section 11-C (Social Sciences)</option>
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="ALL">All Lifecycle Statuses</option>
              <option value="ACTIVE">Active / Open for Submission</option>
              <option value="EVALUATING">Evaluating &amp; Grading</option>
              <option value="GRADED">Graded &amp; Synced to CA</option>
              <option value="DRAFT">Administrative Draft</option>
            </select>
          </div>
        </div>

        {/* Quick Stream Badges */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs">
          <span className="text-muted-foreground mr-1 text-[11px] font-semibold uppercase tracking-wider">
            Quick Filter:
          </span>
          {["All Streams", "Grade 11 Nat Sci", "Grade 11 Soc Sci", "Grade 12 Nat Sci", "Grade 10 General"].map(
            (tag, i) => (
              <button
                key={tag}
                onClick={() => {
                  if (tag.includes("11 Nat Sci")) setSelectedClass("Section 11-B");
                  else if (tag.includes("11 Soc Sci")) setSelectedClass("Section 11-C");
                  else setSelectedClass("ALL");
                }}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all ${
                  (tag.includes("11 Nat Sci") && selectedClass === "Section 11-B") ||
                  (tag.includes("11 Soc Sci") && selectedClass === "Section 11-C") ||
                  (tag === "All Streams" && selectedClass === "ALL")
                    ? "bg-primary text-primary-foreground font-semibold shadow-sm"
                    : "bg-muted hover:bg-muted/80 text-muted-foreground"
                }`}
              >
                {tag}
              </button>
            )
          )}
        </div>
      </div>

      {/* Assignments Table & Management List */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-muted/80 border-b border-border text-muted-foreground font-semibold text-[11px]">
                <th className="py-3 px-4">Assignment &amp; Curricular Topic</th>
                <th className="py-3 px-3">Subject &amp; Cohort</th>
                <th className="py-3 px-3">Instructor</th>
                <th className="py-3 px-3">Due Date (E.C. &amp; G.C.)</th>
                <th className="py-3 px-3 text-center">CA Weight</th>
                <th className="py-3 px-4">Submissions Progress</th>
                <th className="py-3 px-3 text-center">Plagiarism</th>
                <th className="py-3 px-3 text-center">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredAssignments.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-muted-foreground">
                    <BookOpen className="h-8 w-8 mx-auto mb-2 opacity-30" />
                    <p className="font-semibold text-foreground">No assignments match your filter criteria.</p>
                    <p className="text-xs mt-1">Try adjusting the search query or status filter above.</p>
                  </td>
                </tr>
              ) : (
                filteredAssignments.map((a) => {
                  const submissionPercent = Math.round((a.submittedCount / a.totalStudents) * 100);
                  const isFullyEvaluated = a.evaluatedCount === a.submittedCount && a.submittedCount > 0;

                  return (
                    <tr key={a.id} className="hover:bg-muted/30 transition-colors">
                      {/* Title */}
                      <td className="py-3 px-4">
                        <div className="font-semibold text-foreground text-xs">{a.title}</div>
                        <div className="text-[10px] text-muted-foreground font-ethiopic mt-0.5">{a.titleAm}</div>
                        <div className="flex items-center gap-2 mt-1 text-[10px] text-muted-foreground font-mono">
                          <span>{a.id}</span>
                          <span>•</span>
                          <span>{a.attachmentCount} Attachment{a.attachmentCount > 1 ? "s" : ""}</span>
                        </div>
                      </td>

                      {/* Subject & Cohort */}
                      <td className="py-3 px-3">
                        <span className="font-semibold text-foreground">{a.subjectName}</span>
                        <div className="text-[10px] text-muted-foreground">
                          {a.gradeLevel} - {a.className}
                        </div>
                        <div className="text-[10px] text-primary/80 font-medium">{a.stream}</div>
                      </td>

                      {/* Instructor */}
                      <td className="py-3 px-3">
                        <div className="font-medium text-foreground">{a.teacherName}</div>
                        <div className="text-[10px] text-muted-foreground">Faculty In-Charge</div>
                      </td>

                      {/* Due Date */}
                      <td className="py-3 px-3">
                        <div className="font-medium text-foreground flex items-center gap-1">
                          <Calendar className="h-3 w-3 text-muted-foreground" />
                          {a.dueDateEc}
                        </div>
                        <div className="text-[10px] text-muted-foreground font-mono">{a.dueDateGc}</div>
                      </td>

                      {/* CA Weight */}
                      <td className="py-3 px-3 text-center">
                        <span className="inline-block px-2 py-0.5 rounded font-mono font-bold bg-primary/10 text-primary border border-primary/20 text-[11px]">
                          {a.weightingPercent}% CA
                        </span>
                      </td>

                      {/* Submissions Progress */}
                      <td className="py-3 px-4 min-w-[170px]">
                        <div className="flex items-center justify-between text-[11px] mb-1">
                          <span className="font-semibold text-foreground">
                            {a.submittedCount} / {a.totalStudents} ({submissionPercent}%)
                          </span>
                          <span className="text-[10px] text-muted-foreground">
                            {a.evaluatedCount} Graded
                          </span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${
                              submissionPercent === 100
                                ? "bg-emerald-500"
                                : submissionPercent > 60
                                ? "bg-primary"
                                : "bg-amber-500"
                            }`}
                            style={{ width: `${submissionPercent}%` }}
                          />
                        </div>
                      </td>

                      {/* Plagiarism Flags */}
                      <td className="py-3 px-3 text-center">
                        {a.plagiarismFlagCount > 0 ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded font-mono text-[10px] font-bold bg-amber-500/15 text-amber-600 border border-amber-500/20">
                            <AlertCircle className="h-3 w-3" />
                            {a.plagiarismFlagCount} Flag{a.plagiarismFlagCount > 1 ? "s" : ""}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded font-mono text-[10px] font-medium bg-emerald-500/10 text-emerald-600">
                            <Check className="h-3 w-3" /> Clean
                          </span>
                        )}
                      </td>

                      {/* Status */}
                      <td className="py-3 px-3 text-center">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider font-mono ${
                            a.status === "ACTIVE"
                              ? "bg-blue-500/10 text-blue-500 border border-blue-500/20"
                              : a.status === "EVALUATING"
                              ? "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                              : a.status === "GRADED"
                              ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"
                              : "bg-muted text-muted-foreground border border-border"
                          }`}
                        >
                          {a.status}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() =>
                              showToast(`Submissions vault opened for ${a.id}. Syncing scores to continuous assessment...`)
                            }
                            className="p-1.5 rounded-md hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
                            title="Review Submissions & Micro-marking"
                          >
                            <Eye className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() =>
                              showToast(`Exported ${a.submittedCount} submissions to Continuous Assessment Gradebook!`)
                            }
                            className="p-1.5 rounded-md hover:bg-accent text-primary transition-colors"
                            title="Sync to Continuous Assessment Gradebook"
                          >
                            <FileCheck2 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() =>
                              showToast(`Downloading ZIP archive containing ${a.submittedCount} lab submissions...`)
                            }
                            className="p-1.5 rounded-md hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
                            title="Download Batch ZIP"
                          >
                            <Download className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Create New Assignment */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-card border border-border rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden animate-in zoom-in-95">
            <div className="p-5 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                  <Plus className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground">Create Continuous Assessment Task</h3>
                  <p className="text-xs text-muted-foreground">Provision new homework, lab report, or midterm portfolio</p>
                </div>
              </div>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateAssignment} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-foreground mb-1">
                  Assignment Title (English &amp; Amharic)
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Thermodynamics & Heat Capacity Lab Analysis"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-foreground mb-1">Subject</label>
                  <select
                    value={newSubject}
                    onChange={(e) => setNewSubject(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  >
                    <option value="Physics">Physics</option>
                    <option value="Chemistry">Chemistry</option>
                    <option value="Biology">Biology</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="ICT">ICT</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-foreground mb-1">Target Class Cohort</label>
                  <select
                    value={newClass}
                    onChange={(e) => setNewClass(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  >
                    <option value="Section 11-B">Grade 11 - Section B</option>
                    <option value="Section 11-A">Grade 11 - Section A</option>
                    <option value="Section 11-C">Grade 11 - Section C</option>
                    <option value="Grade 12-A">Grade 12 - Section A</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-foreground mb-1">
                    Continuous Assessment Weight (%)
                  </label>
                  <select
                    value={newWeight}
                    onChange={(e) => setNewWeight(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  >
                    <option value="5">5% of CA</option>
                    <option value="10">10% of CA (Standard Lab/Quiz)</option>
                    <option value="15">15% of CA (Major Term Project)</option>
                    <option value="20">20% of CA (Midterm Practical)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-foreground mb-1">
                    Due Date (Ethiopian Calendar)
                  </label>
                  <input
                    type="text"
                    value={newDueDateEc}
                    onChange={(e) => setNewDueDateEc(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs font-mono"
                  />
                </div>
              </div>

              <div className="p-3 rounded-lg bg-muted/40 border border-border space-y-1.5">
                <div className="font-semibold text-foreground flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                  EduNexus Guard Settings
                </div>
                <label className="flex items-center gap-2 text-muted-foreground cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded border-border text-primary focus:ring-0" />
                  Enable automated plagiarism &amp; AI similarity scan on student uploads
                </label>
                <label className="flex items-center gap-2 text-muted-foreground cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded border-border text-primary focus:ring-0" />
                  Send SMS notification to parent guardian on assignment deadline
                </label>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-3.5 py-2 rounded-lg border border-border text-muted-foreground hover:bg-muted font-medium text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 text-xs shadow-md"
                >
                  Publish Assignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
