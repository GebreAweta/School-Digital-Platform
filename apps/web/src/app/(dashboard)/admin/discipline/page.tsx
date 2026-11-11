"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldAlert,
  Search,
  Filter,
  Plus,
  AlertTriangle,
  Clock,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  Download,
  Users,
  FileText,
  Lock,
  Phone,
  Eye,
  X,
  Check,
  Send,
  Gavel,
  ShieldCheck,
  FileWarning
} from "lucide-react";

interface DisciplineIncident {
  id: string;
  studentId: string;
  studentNameEn: string;
  studentNameAm: string;
  rollNo: string;
  gradeSection: string;
  incidentCategory: "ATTENDANCE" | "ACADEMIC_INTEGRITY" | "BEHAVIORAL" | "CONTRABAND" | "HARASSMENT";
  categoryLabel: string;
  severityLevel: "LEVEL_1_MINOR" | "LEVEL_2_MODERATE" | "LEVEL_3_COUNCIL";
  severityLabel: string;
  incidentDateEc: string;
  incidentDateGc: string;
  location: string;
  reportedBy: string;
  description: string;
  actionTaken: string;
  status: "OPEN_INVESTIGATION" | "HEARING_SCHEDULED" | "REMEDIATION_ACTIVE" | "RESOLVED";
  guardianSummoned: boolean;
  confidentialHearingDateEc?: string;
}

const mockIncidents: DisciplineIncident[] = [
  {
    id: "DISC-2017-041",
    studentId: "STU-10A-009",
    studentNameEn: "Dawit Girma",
    studentNameAm: "ዳዊት ግርማ",
    rollNo: "10A-009",
    gradeSection: "Section 10-A",
    incidentCategory: "ATTENDANCE",
    categoryLabel: "Chronic Truancy / Unexcused Gate Bypass",
    severityLevel: "LEVEL_2_MODERATE",
    severityLabel: "Level 2: Moderate",
    incidentDateEc: "Hidar 12, 2017 E.C.",
    incidentDateGc: "Nov 21, 2024",
    location: "Campus Perimeter Gate 02",
    reportedBy: "Ato Kassa Mengistu (Gate Supervisor)",
    description: "Student attempted to bypass turnstile reader during morning register without RFID badge.",
    actionTaken: "Attendance probation issued; Guardian summoned for pastoral consultation.",
    status: "HEARING_SCHEDULED",
    guardianSummoned: true,
    confidentialHearingDateEc: "Hidar 18, 2017 E.C. 10:00 AM"
  },
  {
    id: "DISC-2017-042",
    studentId: "STU-11C-014",
    studentNameEn: "Yared Solomon",
    studentNameAm: "ያሬድ ሰሎሞን",
    rollNo: "11C-014",
    gradeSection: "Section 11-C",
    incidentCategory: "ACADEMIC_INTEGRITY",
    categoryLabel: "Continuous Assessment Plagiarism",
    severityLevel: "LEVEL_2_MODERATE",
    severityLabel: "Level 2: Moderate",
    incidentDateEc: "Hidar 08, 2017 E.C.",
    incidentDateGc: "Nov 17, 2024",
    location: "Civics Department Assignment Portal",
    reportedBy: "W/ro Selamawit Bekele (Civics Lead)",
    description: "High similarity score (74% match) detected by EduNexus Guard on term comparative paper.",
    actionTaken: "Paper cancelled; student assigned remedial supervised essay and ethics counseling.",
    status: "REMEDIATION_ACTIVE",
    guardianSummoned: true
  },
  {
    id: "DISC-2017-043",
    studentId: "STU-12A-088",
    studentNameEn: "Biniam Tekle",
    studentNameAm: "ቢንያም ተክለ",
    rollNo: "12A-088",
    gradeSection: "Section 12-A",
    incidentCategory: "CONTRABAND",
    categoryLabel: "Prohibited Electronic Device in Examination Hall",
    severityLevel: "LEVEL_3_COUNCIL",
    severityLabel: "Level 3: Disciplinary Council",
    incidentDateEc: "Tikimt 26, 2017 E.C.",
    incidentDateGc: "Nov 05, 2024",
    location: "Hall 04 - Midterm Invigilation Desk",
    reportedBy: "Dr. Yohannes Tsegaye (Chief Invigilator)",
    description: "Unauthorized programmable mobile device discovered active inside examination room.",
    actionTaken: "Exam paper impounded; referred to Academic Disciplinary Council for formal hearing.",
    status: "RESOLVED",
    guardianSummoned: true,
    confidentialHearingDateEc: "Tikimt 29, 2017 E.C."
  },
  {
    id: "DISC-2017-044",
    studentId: "STU-09B-022",
    studentNameEn: "Samuel Getachew",
    studentNameAm: "ሳሙኤል ጌታቸው",
    rollNo: "09B-022",
    gradeSection: "Section 9-B",
    incidentCategory: "BEHAVIORAL",
    categoryLabel: "Classroom Disruption & Non-Compliance",
    severityLevel: "LEVEL_1_MINOR",
    severityLabel: "Level 1: Minor",
    incidentDateEc: "Hidar 10, 2017 E.C.",
    incidentDateGc: "Nov 19, 2024",
    location: "Classroom 9-B",
    reportedBy: "Ato Melaku Wolde (Homeroom Instructor)",
    description: "Repeated vocal disruptions during Amharic literature lecture.",
    actionTaken: "Verbal warning logged; student completed 1-hour reflective writing task.",
    status: "RESOLVED",
    guardianSummoned: false
  }
];

export default function AdminDisciplinePage() {
  const [incidents, setIncidents] = useState<DisciplineIncident[]>(mockIncidents);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSeverity, setSelectedSeverity] = useState("ALL");
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [isLogModalOpen, setIsLogModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Form State
  const [studentName, setStudentName] = useState("");
  const [studentRoll, setStudentRoll] = useState("");
  const [category, setCategory] = useState<DisciplineIncident["incidentCategory"]>("BEHAVIORAL");
  const [severity, setSeverity] = useState<DisciplineIncident["severityLevel"]>("LEVEL_1_MINOR");
  const [description, setDescription] = useState("");
  const [actionTaken, setActionTaken] = useState("");

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4500);
  };

  const handleCreateIncident = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName || !description) return;

    const newIncident: DisciplineIncident = {
      id: `DISC-2017-0${Date.now().toString().slice(-2)}`,
      studentId: `STU-${studentRoll || "000"}`,
      studentNameEn: studentName,
      studentNameAm: "",
      rollNo: studentRoll || "11B-099",
      gradeSection: "Section 11-B",
      incidentCategory: category,
      categoryLabel: category === "ATTENDANCE" ? "Truancy" : category === "ACADEMIC_INTEGRITY" ? "Academic Honesty" : "Behavioral Disruption",
      severityLevel: severity,
      severityLabel: severity === "LEVEL_3_COUNCIL" ? "Level 3: Council" : severity === "LEVEL_2_MODERATE" ? "Level 2: Moderate" : "Level 1: Minor",
      incidentDateEc: "Hidar 14, 2017 E.C.",
      incidentDateGc: "Nov 23, 2024",
      location: "Campus Premises",
      reportedBy: "Dean of Students",
      description,
      actionTaken: actionTaken || "Investigation in progress",
      status: "OPEN_INVESTIGATION",
      guardianSummoned: false
    };

    setIncidents((prev) => [newIncident, ...prev]);
    setIsLogModalOpen(false);
    showToast(`Confidential disciplinary incident logged under case #${newIncident.id}.`);
    setStudentName("");
    setDescription("");
    setActionTaken("");
  };

  const filteredIncidents = incidents.filter((inc) => {
    const matchesSearch =
      inc.studentNameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.studentNameAm.includes(searchQuery) ||
      inc.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSeverity = selectedSeverity === "ALL" || inc.severityLevel === selectedSeverity;
    const matchesStatus = selectedStatus === "ALL" || inc.status === selectedStatus;

    return matchesSearch && matchesSeverity && matchesStatus;
  });

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <Link href="/admin" className="hover:text-foreground transition-colors">
              Admin Console
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground font-medium">Student Welfare &amp; Behavioral Affairs</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-destructive/10 flex items-center justify-center text-destructive border border-destructive/20">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                Discipline &amp; Behavioral Incident Desk
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-destructive/10 text-destructive border border-destructive/20 font-semibold font-mono">
                  Dean Confidentially Sealed
                </span>
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                የተማሪዎች ሥነ-ምግባር እና ክትትል መዝገብ • Multi-level severity hearings, pastoral remediation &amp; guardian summits
              </p>
            </div>
          </div>
        </div>

        {/* Action Header Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => showToast("Exporting Dean's Confidential Disciplinary Dossier (.PDF) for MoE reporting...")}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
          >
            <Download className="h-3.5 w-3.5 text-primary" />
            Export MoE Dossier (.PDF)
          </button>

          <button
            onClick={() => setIsLogModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-destructive text-destructive-foreground hover:bg-destructive/90 transition-all shadow-md"
          >
            <Plus className="h-4 w-4" />
            + Log Incident / አዲስ መዝገብ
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

      {/* Severity Tiers Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-card border border-border shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-semibold uppercase tracking-wider">Level 1: Minor Infractions</span>
            <span className="h-2 w-2 rounded-full bg-blue-500" />
          </div>
          <div className="text-2xl font-black text-foreground font-mono">
            {incidents.filter((i) => i.severityLevel === "LEVEL_1_MINOR").length} Cases
          </div>
          <p className="text-[11px] text-muted-foreground">Classroom disruptions, minor tardiness</p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-semibold uppercase tracking-wider">Level 2: Moderate Cases</span>
            <span className="h-2 w-2 rounded-full bg-amber-500" />
          </div>
          <div className="text-2xl font-black text-amber-500 font-mono">
            {incidents.filter((i) => i.severityLevel === "LEVEL_2_MODERATE").length} Cases
          </div>
          <p className="text-[11px] text-muted-foreground">Plagiarism, repeated truancy, guardian summoned</p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-semibold uppercase tracking-wider">Level 3: Council Hearing</span>
            <span className="h-2 w-2 rounded-full bg-destructive" />
          </div>
          <div className="text-2xl font-black text-destructive font-mono">
            {incidents.filter((i) => i.severityLevel === "LEVEL_3_COUNCIL").length} Cases
          </div>
          <p className="text-[11px] text-muted-foreground">Disciplinary committee review &amp; probation</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-card border border-border p-4 rounded-xl shadow-sm space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by student name, roll number, or case ID..."
              className="w-full h-9 pl-9 pr-3 rounded-lg bg-background border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <select
              value={selectedSeverity}
              onChange={(e) => setSelectedSeverity(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="ALL">All Severity Levels</option>
              <option value="LEVEL_1_MINOR">Level 1: Minor Disruption</option>
              <option value="LEVEL_2_MODERATE">Level 2: Moderate Case</option>
              <option value="LEVEL_3_COUNCIL">Level 3: Council Hearing</option>
            </select>
          </div>

          <div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="ALL">All Case Statuses</option>
              <option value="OPEN_INVESTIGATION">Open Investigation</option>
              <option value="HEARING_SCHEDULED">Hearing Scheduled</option>
              <option value="REMEDIATION_ACTIVE">Remediation Active</option>
              <option value="RESOLVED">Resolved &amp; Closed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Incidents Table */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-muted/80 border-b border-border text-muted-foreground font-semibold text-[11px]">
                <th className="py-3 px-4">Case ID &amp; Student</th>
                <th className="py-3 px-3">Class &amp; Roll</th>
                <th className="py-3 px-3">Category &amp; Location</th>
                <th className="py-3 px-3 text-center">Severity</th>
                <th className="py-3 px-4">Incident Brief &amp; Action Taken</th>
                <th className="py-3 px-3">Date (E.C. &amp; G.C.)</th>
                <th className="py-3 px-3 text-center">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredIncidents.map((inc) => (
                <tr key={inc.id} className="hover:bg-muted/30 transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-bold text-foreground text-xs">{inc.studentNameEn}</div>
                    <div className="text-[10px] text-muted-foreground font-ethiopic">{inc.studentNameAm}</div>
                    <div className="font-mono text-[10px] text-destructive font-bold">{inc.id}</div>
                  </td>

                  <td className="py-3 px-3">
                    <div className="font-medium text-foreground">{inc.gradeSection}</div>
                    <div className="text-[10px] text-muted-foreground font-mono">{inc.rollNo}</div>
                  </td>

                  <td className="py-3 px-3">
                    <span className="font-semibold text-foreground">{inc.categoryLabel}</span>
                    <div className="text-[10px] text-muted-foreground">{inc.location}</div>
                  </td>

                  <td className="py-3 px-3 text-center">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-bold font-mono ${
                        inc.severityLevel === "LEVEL_3_COUNCIL"
                          ? "bg-destructive/15 text-destructive border border-destructive/20"
                          : inc.severityLevel === "LEVEL_2_MODERATE"
                          ? "bg-amber-500/15 text-amber-600 border border-amber-500/20"
                          : "bg-blue-500/15 text-blue-600 border border-blue-500/20"
                      }`}
                    >
                      {inc.severityLabel}
                    </span>
                  </td>

                  <td className="py-3 px-4 max-w-xs">
                    <p className="text-foreground text-xs leading-snug">{inc.description}</p>
                    <div className="text-[10px] text-muted-foreground mt-1 font-medium">
                      Action: <span className="text-primary">{inc.actionTaken}</span>
                    </div>
                  </td>

                  <td className="py-3 px-3 font-mono text-[11px] text-muted-foreground">
                    <div>{inc.incidentDateEc}</div>
                    <div className="text-[10px]">{inc.incidentDateGc}</div>
                  </td>

                  <td className="py-3 px-3 text-center">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold font-mono ${
                        inc.status === "RESOLVED"
                          ? "bg-emerald-500/10 text-emerald-600"
                          : inc.status === "HEARING_SCHEDULED"
                          ? "bg-destructive/15 text-destructive animate-pulse"
                          : "bg-amber-500/10 text-amber-600"
                      }`}
                    >
                      {inc.status}
                    </span>
                  </td>

                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() =>
                          showToast(`Guardian summon dispatched via SMS to registered contacts for ${inc.studentNameEn}.`)
                        }
                        className="inline-flex items-center gap-1 px-2 py-1 rounded border border-border bg-background hover:bg-muted text-[11px] font-medium text-foreground transition-colors"
                        title="Summon Guardian"
                      >
                        <Phone className="h-3 w-3 text-primary" />
                        Summon
                      </button>
                      <button
                        onClick={() =>
                          showToast(`Confidential hearing docket opened for case ${inc.id}.`)
                        }
                        className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground"
                        title="View Full Docket"
                      >
                        <Gavel className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Log Disciplinary Incident */}
      {isLogModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-card border border-border rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden animate-in zoom-in-95">
            <div className="p-5 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-destructive/10 text-destructive flex items-center justify-center font-bold">
                  <ShieldAlert className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground">Formal Incident Intake Dossier</h3>
                  <p className="text-xs text-muted-foreground">Confidential student conduct recording with dean authorization</p>
                </div>
              </div>
              <button
                onClick={() => setIsLogModalOpen(false)}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateIncident} className="p-5 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-foreground mb-1">Student Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Natnael Hailemariam"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-foreground mb-1">Roll / ID Number</label>
                  <input
                    type="text"
                    placeholder="e.g. 11B-042"
                    value={studentRoll}
                    onChange={(e) => setStudentRoll(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-foreground mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  >
                    <option value="BEHAVIORAL">Classroom Disruption</option>
                    <option value="ATTENDANCE">Truancy &amp; Gate Bypass</option>
                    <option value="ACADEMIC_INTEGRITY">Academic Dishonesty</option>
                    <option value="CONTRABAND">Prohibited Contraband</option>
                    <option value="HARASSMENT">Interpersonal Harassment</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-foreground mb-1">Severity Tier</label>
                  <select
                    value={severity}
                    onChange={(e) => setSeverity(e.target.value as any)}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  >
                    <option value="LEVEL_1_MINOR">Level 1: Minor (Verbal Warning)</option>
                    <option value="LEVEL_2_MODERATE">Level 2: Moderate (Probation/Summon)</option>
                    <option value="LEVEL_3_COUNCIL">Level 3: Council Hearing</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-foreground mb-1">Factual Description of Incident</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Detail exact sequence of events, witnesses, and teacher interventions..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-foreground mb-1">Immediate Corrective Action</label>
                <input
                  type="text"
                  placeholder="e.g. Guardian summoned, pastoral contract signed"
                  value={actionTaken}
                  onChange={(e) => setActionTaken(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>

              <div className="p-3 bg-muted/40 rounded-xl border border-border text-[11px] text-muted-foreground flex items-center gap-2">
                <Lock className="h-4 w-4 text-destructive shrink-0" />
                <span>
                  All disciplinary case entries are cryptographically stamped and audit-logged in compliance with Ethiopian MoE student rights statutes.
                </span>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsLogModalOpen(false)}
                  className="px-3.5 py-2 rounded-lg border border-border text-muted-foreground hover:bg-muted font-medium text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-destructive text-destructive-foreground font-semibold hover:bg-destructive/90 text-xs shadow-md"
                >
                  Submit Incident Intake
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
