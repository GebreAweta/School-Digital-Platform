"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileBarChart,
  Download,
  Calendar,
  Filter,
  Search,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  FileSpreadsheet,
  Printer,
  Users,
  DollarSign,
  GraduationCap,
  BookOpen,
  Building,
  ShieldCheck,
  Check,
  Clock,
  Layers
} from "lucide-react";

interface StatutoryReportTemplate {
  id: string;
  code: string;
  nameEn: string;
  nameAm: string;
  category: "ACADEMIC" | "ATTENDANCE" | "FINANCE" | "EMIS_STATUTORY" | "FACULTY";
  categoryLabel: string;
  formatAvailable: ("PDF" | "XLSX" | "CSV")[];
  lastGeneratedEc: string;
  statutoryMandate: string;
  description: string;
}

const mockReportTemplates: StatutoryReportTemplate[] = [
  {
    id: "REP-01",
    code: "MOE-EMIS-CENSUS",
    nameEn: "Ministry of Education (MoE) Annual EMIS Census & Enrollment Register",
    nameAm: "የትምህርት ሚኒስቴር ዓመታዊ የኢሚስ (EMIS) የተማሪዎች ቆጠራ ሪፖርት",
    category: "EMIS_STATUTORY",
    categoryLabel: "Federal MoE Statutory",
    formatAvailable: ["PDF", "XLSX", "CSV"],
    lastGeneratedEc: "Tikimt 30, 2017 E.C.",
    statutoryMandate: "Mandatory MoE Form 04",
    description: "Official demographic distribution, Fayda national ID numbers, gender parity, and special needs census."
  },
  {
    id: "REP-02",
    code: "ACAD-CONSOLIDATED-BROADSHEET",
    nameEn: "Consolidated Cohort Grade Sheet & Semester Broad Sheet",
    nameAm: "የሴሚስተር ውጤት ማጠቃለያ ብሮድሽት እና ደረጃዎች",
    category: "ACADEMIC",
    categoryLabel: "Academic Performance",
    formatAvailable: ["PDF", "XLSX"],
    lastGeneratedEc: "Hidar 14, 2017 E.C.",
    statutoryMandate: "MoE Secondary Standard",
    description: "Detailed subject marks, 40% Continuous Assessment, 60% Final Exam, class ranks, and conduct evaluations."
  },
  {
    id: "REP-03",
    code: "FIN-TELEBIRR-RECONCILIATION",
    nameEn: "Bursar Revenue Inflow & Telebirr Webhook Settlement Reconciliation",
    nameAm: "የትምህርት ክፍያ ገቢ እና የቴሌብር ሂሳብ ማጣሪያ ሪፖርት",
    category: "FINANCE",
    categoryLabel: "Financial Reconciliation",
    formatAvailable: ["PDF", "XLSX", "CSV"],
    lastGeneratedEc: "Hidar 14, 2017 E.C.",
    statutoryMandate: "Ministry of Revenue Compliance",
    description: "Multi-tranche fee recovery, outstanding balances, waivers, and CBE core banking transfers."
  },
  {
    id: "REP-04",
    code: "ATT-CHRONIC-ABSENTEEISM",
    nameEn: "Student Attendance & Chronic Absenteeism Truancy Audit",
    nameAm: "የተማሪዎች መገኘት እና ተደጋጋሚ መቅረት የኦዲት ሪፖርት",
    category: "ATTENDANCE",
    categoryLabel: "Attendance & Pastoral",
    formatAvailable: ["PDF", "XLSX"],
    lastGeneratedEc: "Hidar 10, 2017 E.C.",
    statutoryMandate: "School Pastoral Directive",
    description: "RFID turnstile gate logs, excused medical notes, and truancy radar across all secondary sections."
  },
  {
    id: "REP-05",
    code: "FAC-WORKLOAD-EVALUATION",
    nameEn: "Faculty Workload, Periods Per Week & Assessment Cadence",
    nameAm: "የመምህራን የማስተማር ክፍለ-ጊዜ እና የፈተና አሰጣጥ ሪፖርት",
    category: "FACULTY",
    categoryLabel: "Faculty & Workload",
    formatAvailable: ["PDF", "XLSX"],
    lastGeneratedEc: "Tikimt 20, 2017 E.C.",
    statutoryMandate: "Academic Coordination Standard",
    description: "Teacher instructional hours, assignment turnaround latency, and homeroom pastoral metrics."
  }
];

export default function AdminReportsPage() {
  const [reports, setReports] = useState<StatutoryReportTemplate[]>(mockReportTemplates);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [academicYear, setAcademicYear] = useState("2017 E.C. (2024/25)");
  const [selectedTerm, setSelectedTerm] = useState("Semester II (Active)");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4500);
  };

  const handleGenerateReport = (code: string, format: "PDF" | "XLSX" | "CSV") => {
    showToast(`Compiling ${code} in .${format} format with cryptographic verification hash...`);
  };

  const filteredReports = reports.filter((r) => {
    const matchesSearch =
      r.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.nameAm.includes(searchQuery) ||
      r.code.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === "ALL" || r.category === selectedCategory;
    return matchesSearch && matchesCategory;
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
            <span className="text-foreground font-medium">Statutory Reporting &amp; MoE EMIS Desk</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
              <FileBarChart className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                Statutory Reports &amp; EMIS Census
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-semibold font-mono">
                  MoE Compliant Formats
                </span>
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                ኦፊሴላዊ የስታትስቲክስ እና የኢሚስ ሪፖርቶች • Broad sheets, attendance registries, financial reconciliation &amp; MoE exports
              </p>
            </div>
          </div>
        </div>

        {/* Global Filter Selections */}
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={academicYear}
            onChange={(e) => setAcademicYear(e.target.value)}
            className="h-9 px-3 rounded-lg bg-card border border-border text-xs text-foreground focus:outline-none"
          >
            <option value="2017 E.C. (2024/25)">2017 E.C. (2024/25) - Active</option>
            <option value="2016 E.C. (2023/24)">2016 E.C. (2023/24) - Archived</option>
          </select>

          <select
            value={selectedTerm}
            onChange={(e) => setSelectedTerm(e.target.value)}
            className="h-9 px-3 rounded-lg bg-card border border-border text-xs text-foreground focus:outline-none"
          >
            <option value="Semester II (Active)">Semester II (Active)</option>
            <option value="Semester I">Semester I</option>
            <option value="Full Academic Year">Full Academic Year</option>
          </select>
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
            placeholder="Search report templates by code, keyword, or title..."
            className="w-full h-9 pl-9 pr-3 rounded-lg bg-background border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="ALL">All Statutory Domains</option>
            <option value="EMIS_STATUTORY">Federal MoE Statutory</option>
            <option value="ACADEMIC">Academic &amp; Broadsheets</option>
            <option value="FINANCE">Financial &amp; Telebirr Inflow</option>
            <option value="ATTENDANCE">Attendance &amp; Truancy</option>
            <option value="FACULTY">Faculty &amp; Instructional</option>
          </select>
        </div>
      </div>

      {/* Report Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredReports.map((rep) => (
          <div
            key={rep.id}
            className="p-5 rounded-2xl bg-card border border-border shadow-sm space-y-4 hover:border-primary/40 transition-colors"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-mono text-[10px] text-primary font-bold">{rep.code}</span>
                <h3 className="text-base font-bold text-foreground mt-0.5">{rep.nameEn}</h3>
                <h4 className="text-xs text-muted-foreground font-ethiopic mt-0.5">{rep.nameAm}</h4>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-mono text-[10px] font-bold shrink-0">
                {rep.categoryLabel}
              </span>
            </div>

            <p className="text-xs text-foreground/80 leading-relaxed">{rep.description}</p>

            <div className="flex items-center justify-between text-xs bg-muted/40 p-3 rounded-xl border border-border">
              <div>
                <span className="text-[10px] text-muted-foreground uppercase font-semibold block">Regulatory Authority</span>
                <span className="font-bold text-foreground">{rep.statutoryMandate}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-muted-foreground uppercase font-semibold block">Last Generated</span>
                <span className="font-mono text-foreground">{rep.lastGeneratedEc}</span>
              </div>
            </div>

            {/* Export Buttons */}
            <div className="pt-2 border-t border-border flex items-center justify-between text-xs">
              <span className="text-[11px] text-muted-foreground font-medium">Export Format:</span>
              <div className="flex items-center gap-1.5">
                {rep.formatAvailable.includes("PDF") && (
                  <button
                    onClick={() => handleGenerateReport(rep.code, "PDF")}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-border bg-background hover:bg-muted font-mono text-xs font-bold text-foreground transition-colors"
                  >
                    <Printer className="h-3 w-3 text-red-500" />
                    PDF
                  </button>
                )}
                {rep.formatAvailable.includes("XLSX") && (
                  <button
                    onClick={() => handleGenerateReport(rep.code, "XLSX")}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-border bg-background hover:bg-muted font-mono text-xs font-bold text-foreground transition-colors"
                  >
                    <FileSpreadsheet className="h-3 w-3 text-emerald-500" />
                    XLSX
                  </button>
                )}
                {rep.formatAvailable.includes("CSV") && (
                  <button
                    onClick={() => handleGenerateReport(rep.code, "CSV")}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-border bg-background hover:bg-muted font-mono text-xs font-bold text-foreground transition-colors"
                  >
                    <Download className="h-3 w-3 text-blue-500" />
                    CSV
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
