"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  FileCheck2,
  FileText,
  Filter,
  Plus,
  Search,
  Users,
  ChevronRight,
  Sparkles,
  Layers,
  ArrowRight,
  ShieldCheck,
  Eye,
  Check,
  X
} from "lucide-react";

interface TeacherAssignment {
  id: string;
  titleEn: string;
  titleAm: string;
  subjectName: string;
  className: string;
  dueDateEc: string;
  dueDateGc: string;
  weightingPercent: number; // e.g. 10% of CA
  totalStudents: number;
  submittedCount: number;
  gradedCount: number;
  status: "ACTIVE" | "EVALUATING" | "GRADED" | "DRAFT";
  attachmentName?: string;
}

const mockAssignments: TeacherAssignment[] = [
  {
    id: "ASN-2017-001",
    titleEn: "Electromagnetism & Snell's Law Laboratory Synthesis",
    titleAm: "የኤሌክትሮማግኔቲዝም እና የብርሃን ስብራት ቤተ-ሙከራ ትንተና",
    subjectName: "Physics",
    className: "Grade 11 - Section B",
    dueDateEc: "Hidar 14, 2017 E.C.",
    dueDateGc: "Nov 23, 2024",
    weightingPercent: 10,
    totalStudents: 42,
    submittedCount: 39,
    gradedCount: 32,
    status: "EVALUATING",
    attachmentName: "Snells_Law_Lab_Manual.pdf"
  },
  {
    id: "ASN-2017-002",
    titleEn: "Rotational Dynamics & Moment of Inertia Worksheet",
    titleAm: "የዙር እንቅስቃሴ እና የሞመንት ኦፍ ኢነርሺያ መልመጃ",
    subjectName: "Physics",
    className: "Grade 11 - Section A",
    dueDateEc: "Hidar 18, 2017 E.C.",
    dueDateGc: "Nov 27, 2024",
    weightingPercent: 10,
    totalStudents: 40,
    submittedCount: 40,
    gradedCount: 40,
    status: "GRADED"
  },
  {
    id: "ASN-2017-003",
    titleEn: "Quantum Mechanics & Photoelectric Effect Problem Set",
    titleAm: "የኳንተም ሜካኒክስ እና የፎቶ-ኤሌክትሪክ ኢፌክት ጥያቄዎች",
    subjectName: "Advanced Physics",
    className: "Grade 12 - Section A",
    dueDateEc: "Hidar 20, 2017 E.C.",
    dueDateGc: "Nov 29, 2024",
    weightingPercent: 15,
    totalStudents: 42,
    submittedCount: 28,
    gradedCount: 12,
    status: "ACTIVE"
  }
];

export default function TeacherAssignmentsPage() {
  const [assignments, setAssignments] = useState<TeacherAssignment[]>(mockAssignments);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClass, setSelectedClass] = useState("ALL");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Form State
  const [newTitleEn, setNewTitleEn] = useState("");
  const [newTitleAm, setNewTitleAm] = useState("");
  const [targetClass, setTargetClass] = useState("Grade 11 - Section B");
  const [dueDateEc, setDueDateEc] = useState("Tahsas 05, 2017 E.C.");
  const [weight, setWeight] = useState("10");

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitleEn) return;

    const newAsn: TeacherAssignment = {
      id: `ASN-2017-0${assignments.length + 1}`,
      titleEn: newTitleEn,
      titleAm: newTitleAm || newTitleEn,
      subjectName: "Physics",
      className: targetClass,
      dueDateEc,
      dueDateGc: "Dec 2024",
      weightingPercent: Number(weight) || 10,
      totalStudents: 42,
      submittedCount: 0,
      gradedCount: 0,
      status: "ACTIVE"
    };

    setAssignments((prev) => [newAsn, ...prev]);
    setIsCreateModalOpen(false);
    showToast(`Assignment "${newTitleEn}" published to ${targetClass} with automated student notifications!`);
    setNewTitleEn("");
    setNewTitleAm("");
  };

  const filteredAssignments = assignments.filter((a) => {
    const matchesSearch =
      a.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.titleAm.includes(searchQuery) ||
      a.id.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesClass = selectedClass === "ALL" || a.className === selectedClass;
    return matchesSearch && matchesClass;
  });

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <Link href="/teacher" className="hover:text-foreground transition-colors">
              Teacher Console
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground font-medium">Continuous Assessment Assignments</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                Assignments &amp; Assessment Vault
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 font-semibold font-mono">
                  CA (40%) Standard
                </span>
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                የቤት ሥራዎች እና የላብራቶሪ ምዘናዎች • Create tasks, track student submissions, and grade rubrics
              </p>
            </div>
          </div>
        </div>

        {/* Action Header Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-md"
          >
            <Plus className="h-4 w-4" />
            + Create Assignment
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

      {/* Filter and Search Bar */}
      <div className="bg-card border border-border p-4 rounded-xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative flex-1 w-full sm:max-w-md">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search assignments by title, code..."
            className="w-full h-9 pl-9 pr-3 rounded-lg bg-background border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="ALL">All Assigned Classes</option>
            <option value="Grade 11 - Section B">Grade 11 - Section B</option>
            <option value="Grade 11 - Section A">Grade 11 - Section A</option>
            <option value="Grade 12 - Section A">Grade 12 - Section A</option>
          </select>
        </div>
      </div>

      {/* Assignments List */}
      <div className="space-y-4">
        {filteredAssignments.map((a) => {
          const submissionRate = Math.round((a.submittedCount / a.totalStudents) * 100);
          return (
            <div
              key={a.id}
              className="p-5 rounded-2xl bg-card border border-border shadow-sm space-y-4 hover:border-primary/40 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-primary font-bold">{a.id}</span>
                    <span className="px-2 py-0.5 rounded bg-muted text-muted-foreground text-[10px] font-semibold">
                      {a.className}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-primary/10 text-primary font-mono text-[10px] font-bold">
                      {a.weightingPercent}% CA
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-foreground">{a.titleEn}</h3>
                  <h4 className="text-xs text-muted-foreground font-ethiopic">{a.titleAm}</h4>
                </div>

                <div className="sm:text-right shrink-0">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono ${
                      a.status === "ACTIVE"
                        ? "bg-blue-500/10 text-blue-500"
                        : a.status === "EVALUATING"
                        ? "bg-amber-500/10 text-amber-500"
                        : "bg-emerald-500/10 text-emerald-600"
                    }`}
                  >
                    {a.status}
                  </span>
                  <div className="text-[11px] text-muted-foreground mt-1 font-mono">
                    Due: <strong>{a.dueDateEc}</strong>
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-muted-foreground">
                    Submissions: <strong>{a.submittedCount} / {a.totalStudents}</strong> ({submissionRate}%)
                  </span>
                  <span className="font-mono text-muted-foreground">
                    Graded: <strong className="text-foreground">{a.gradedCount}</strong> / {a.submittedCount}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all"
                    style={{ width: `${submissionRate}%` }}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 border-t border-border flex items-center justify-between text-xs">
                <span className="text-[11px] text-muted-foreground">
                  Subject: <strong>{a.subjectName}</strong>
                </span>

                <div className="flex items-center gap-2">
                  <Link
                    href={`/teacher/assignments/${a.id}/grading`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors shadow-sm"
                  >
                    <FileCheck2 className="h-3.5 w-3.5" />
                    Open Grading Desk ({a.submittedCount - a.gradedCount} Pending)
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal: Create Assignment */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-card border border-border rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden animate-in zoom-in-95">
            <div className="p-5 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                  <Plus className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground">Create CA Task</h3>
                  <p className="text-xs text-muted-foreground">Provision homework or lab report for students</p>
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
                <label className="block font-semibold text-foreground mb-1">Task Title (English)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Wave Optics & Double Slit Diffraction Lab"
                  value={newTitleEn}
                  onChange={(e) => setNewTitleEn(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-foreground mb-1">የስራው ርእስ (በአማርኛ)</label>
                <input
                  type="text"
                  placeholder="ለምሳሌ፡ የሞገድ ኦፕቲክስ እና የብርሃን ስብራት ቤተ-ሙከራ"
                  value={newTitleAm}
                  onChange={(e) => setNewTitleAm(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs font-ethiopic"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-foreground mb-1">Target Class</label>
                  <select
                    value={targetClass}
                    onChange={(e) => setTargetClass(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  >
                    <option value="Grade 11 - Section B">Grade 11 - Section B</option>
                    <option value="Grade 11 - Section A">Grade 11 - Section A</option>
                    <option value="Grade 12 - Section A">Grade 12 - Section A</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-foreground mb-1">Continuous Assessment Weight</label>
                  <select
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  >
                    <option value="10">10% of CA (Standard)</option>
                    <option value="15">15% of CA (Major Term Lab)</option>
                    <option value="5">5% of CA (Weekly Quiz)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-foreground mb-1">Due Date (Ethiopian Calendar)</label>
                <input
                  type="text"
                  value={dueDateEc}
                  onChange={(e) => setDueDateEc(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs font-mono"
                />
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
                  Publish to Student Portals
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
