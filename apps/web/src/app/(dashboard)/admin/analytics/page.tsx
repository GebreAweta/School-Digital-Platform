"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  TrendingUp,
  BarChart2,
  Calendar,
  Filter,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  Users,
  GraduationCap,
  Clock,
  DollarSign,
  BookOpen,
  ShieldAlert,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  Layers,
  Award
} from "lucide-react";

export default function AdminAnalyticsPage() {
  const [academicYear, setAcademicYear] = useState("2017 E.C. (2024/25)");
  const [selectedTerm, setSelectedTerm] = useState("Semester II (Active)");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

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
            <span className="text-foreground font-medium">Executive Institutional Analytics &amp; Radar</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                Longitudinal Analytics &amp; Early Warning Radar
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-semibold font-mono">
                  Real-Time Computation
                </span>
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                የትምህርት ጥራት እና የተማሪዎች እድገት መተንተኛ • Predictive dropout radar, multi-cohort growth, and EUEE matriculation models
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
            <option value="2015 E.C. (2022/23)">2015 E.C. (2022/23) - Archived</option>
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

          <button
            onClick={() => showToast("Recalculating analytics aggregates across 1,480 student records...")}
            className="p-2 rounded-lg border border-border bg-card hover:bg-muted text-muted-foreground hover:text-foreground"
            title="Recalculate Aggregates"
          >
            <RefreshCw className="h-4 w-4" />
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

      {/* High-Level Institutional Vital Signs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-card border border-border shadow-sm space-y-1">
          <div className="flex items-center justify-between text-muted-foreground text-xs uppercase font-semibold">
            <span>Cohort Average GPA</span>
            <GraduationCap className="h-4 w-4 text-primary" />
          </div>
          <div className="text-2xl font-black text-foreground font-mono">84.2%</div>
          <p className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
            <ArrowUpRight className="h-3.5 w-3.5" /> +2.8% vs Term I
          </p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm space-y-1">
          <div className="flex items-center justify-between text-muted-foreground text-xs uppercase font-semibold">
            <span>Punctuality &amp; Attendance</span>
            <Clock className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-foreground font-mono">94.8%</div>
          <p className="text-[11px] text-muted-foreground">Exceeds MoE 85% mandate</p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm space-y-1">
          <div className="flex items-center justify-between text-muted-foreground text-xs uppercase font-semibold">
            <span>At-Risk Early Warning</span>
            <ShieldAlert className="h-4 w-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-amber-500 font-mono">14 Students</div>
          <p className="text-[11px] text-muted-foreground">Remediation counseling assigned</p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm space-y-1">
          <div className="flex items-center justify-between text-muted-foreground text-xs uppercase font-semibold">
            <span>EUEE Projected Pass Rate</span>
            <Award className="h-4 w-4 text-blue-500" />
          </div>
          <div className="text-2xl font-black text-blue-600 font-mono">92.4%</div>
          <p className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
            <ArrowUpRight className="h-3.5 w-3.5" /> Top Bole sub-city quartile
          </p>
        </div>
      </div>

      {/* Two Column Detailed Analytics Panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Longitudinal Cohort Performance by Grade Stream */}
        <div className="p-5 rounded-2xl bg-card border border-border shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-foreground">Cohort Mastery by Subject Area</h2>
              <p className="text-xs text-muted-foreground">Average Continuous Assessment &amp; Final scores</p>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-muted text-muted-foreground font-bold">
              Grades 9–12
            </span>
          </div>

          <div className="space-y-3 pt-2">
            {[
              { subject: "Mathematics (Natural & Social)", avg: 86.4, passRate: "94%" },
              { subject: "Physics & Mechanics", avg: 82.1, passRate: "89%" },
              { subject: "Chemistry & Organic Practicum", avg: 85.8, passRate: "92%" },
              { subject: "Biology & Molecular Genetics", avg: 88.2, passRate: "96%" },
              { subject: "English & Technical Writing", avg: 89.5, passRate: "98%" },
              { subject: "Information Communication Tech", avg: 92.4, passRate: "99%" }
            ].map((item) => (
              <div key={item.subject} className="space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-foreground">{item.subject}</span>
                  <span className="font-mono text-muted-foreground">
                    <strong className="text-foreground">{item.avg}%</strong> ({item.passRate} pass rate)
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all"
                    style={{ width: `${item.avg}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Predictive Early Warning & Dropout Prevention Radar */}
        <div className="p-5 rounded-2xl bg-card border border-border shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-foreground">Predictive Early Warning Radar</h2>
              <p className="text-xs text-muted-foreground">Multi-variable risk scoring: attendance &lt;80% + CA score &lt;50%</p>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 font-bold">
              Active Monitoring
            </span>
          </div>

          <div className="space-y-3 pt-2">
            {[
              {
                student: "Dawit Girma (10A-009)",
                riskLevel: "HIGH_RISK",
                riskFactor: "Attendance 76% + Physics CA 44%",
                counselor: "W/ro Selamawit (Assigned)"
              },
              {
                student: "Yared Solomon (11C-014)",
                riskLevel: "MODERATE_RISK",
                riskFactor: "Civics Paper Plagiarism + 3 Days Truancy",
                counselor: "Ato Kassa (In Remediation)"
              },
              {
                student: "Biniam Tekle (12A-088)",
                riskLevel: "MONITORED",
                riskFactor: "Midterm Device Contraband",
                counselor: "Dean Council (Contract Active)"
              }
            ].map((risk) => (
              <div
                key={risk.student}
                className="p-3.5 rounded-xl border border-border bg-muted/20 flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-bold text-foreground">{risk.student}</div>
                  <div className="text-[11px] text-muted-foreground mt-0.5">{risk.riskFactor}</div>
                  <div className="text-[10px] text-primary font-medium mt-0.5">{risk.counselor}</div>
                </div>

                <span
                  className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold ${
                    risk.riskLevel === "HIGH_RISK"
                      ? "bg-destructive/15 text-destructive border border-destructive/20"
                      : "bg-amber-500/15 text-amber-600 border border-amber-500/20"
                  }`}
                >
                  {risk.riskLevel}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
            <span>Intervention success rate: <strong>86%</strong> students recovered to passing threshold</span>
          </div>
        </div>
      </div>
    </div>
  );
}
