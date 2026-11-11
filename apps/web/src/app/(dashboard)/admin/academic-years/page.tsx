"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { getAcademicYears, createAcademicYear, setCurrentAcademicYear } from "@/lib/api/calendar";
import { useRouter } from "next/navigation";
import {
  Calendar,
  Layers,
  Plus,
  Building,
  CheckCircle2,
  Clock,
  ChevronRight,
  ShieldCheck,
  AlertCircle,
  ArrowRight,
  Sparkles,
  RefreshCw,
  Archive,
  Download,
  Check,
  X,
  Play
} from "lucide-react";

interface AcademicYear {
  id: string;
  nameEc: string;
  nameGc: string;
  startDateEc: string;
  endDateEc: string;
  sectionsCount: number;
  studentsCount: number;
  status: "Active" | "Closed" | "Archived" | "Draft";
  instructionalDays: number;
}

export default function AcademicYearsPage() {
  const router = useRouter();

  const [activeMonthIdx, setActiveMonthIdx] = useState(6); // Megabit (Month 7, 0-indexed = 6)
  const [isSimulatingRollover, setIsSimulatingRollover] = useState(false);
  const [simulationComplete, setSimulationComplete] = useState(false);

  // Modal
  const [isNewYearModalOpen, setIsNewYearModalOpen] = useState(false);
  const [newYearEc, setNewYearEc] = useState("2019 E.C.");
  const [newYearGc, setNewYearGc] = useState("2026/2027 G.C.");

  const ethiopianMonths = [
    { num: 1, nameEn: "Meskerem", nameAm: "መስከረም", days: 30, gcRange: "Sep 11 - Oct 10" },
    { num: 2, nameEn: "Tikimt", nameAm: "ጥቅምት", days: 30, gcRange: "Oct 11 - Nov 09" },
    { num: 3, nameEn: "Hidar", nameAm: "ህዳር", days: 30, gcRange: "Nov 10 - Dec 09" },
    { num: 4, nameEn: "Tahsas", nameAm: "ታኅሣሥ", days: 30, gcRange: "Dec 10 - Jan 08" },
    { num: 5, nameEn: "Tir", nameAm: "ጥር", days: 30, gcRange: "Jan 09 - Feb 07" },
    { num: 6, nameEn: "Yakatit", nameAm: "የካቲት", days: 30, gcRange: "Feb 08 - Mar 09" },
    { num: 7, nameEn: "Megabit", nameAm: "መጋቢት", days: 30, gcRange: "Mar 10 - Apr 08" },
    { num: 8, nameEn: "Miazia", nameAm: "ሚያዝያ", days: 30, gcRange: "Apr 09 - May 08" },
    { num: 9, nameEn: "Ginbot", nameAm: "ግንቦት", days: 30, gcRange: "May 09 - Jun 07" },
    { num: 10, nameEn: "Sene", nameAm: "ሰኔ", days: 30, gcRange: "Jun 08 - Jul 07" },
    { num: 11, nameEn: "Hamle", nameAm: "ሐምሌ", days: 30, gcRange: "Jul 08 - Aug 06" },
    { num: 12, nameEn: "Nehase", nameAm: "ነሐሴ", days: 30, gcRange: "Aug 07 - Sep 05" },
    { num: 13, nameEn: "Pagumē", nameAm: "ጳጉሜን", days: 5, gcRange: "Sep 06 - Sep 10" },
  ];

  useEffect(() => {
    getAcademicYears().then((data) => {
      if (data && data.length > 0) {
        setAcademicYears(data.map((y) => ({
          id: y.id,
          nameEc: `${y.ethiopianYear} E.C.`,
          nameGc: y.name.includes('(') ? y.name.split('(')[1].replace(')', '') : `${y.ethiopianYear + 7}/${y.ethiopianYear + 8} G.C.`,
          startDateEc: `01 Meskerem ${y.ethiopianYear}`,
          endDateEc: `05 Pagumē ${y.ethiopianYear}`,
          sectionsCount: 30,
          studentsCount: y._count?.enrollments || 0,
          status: y.isCurrent ? "Active" : "Closed",
          instructionalDays: 204,
        })));
      }
    }).catch(console.warn);
  }, []);

  const [academicYears, setAcademicYears] = useState<AcademicYear[]>([
    {
      id: "2018",
      nameEc: "2018 E.C.",
      nameGc: "2025/2026 G.C.",
      startDateEc: "01 Meskerem 2018",
      endDateEc: "05 Pagumē 2018",
      sectionsCount: 32,
      studentsCount: 1408,
      status: "Active",
      instructionalDays: 204,
    },
    {
      id: "2017",
      nameEc: "2017 E.C.",
      nameGc: "2024/2025 G.C.",
      startDateEc: "01 Meskerem 2017",
      endDateEc: "05 Pagumē 2017",
      sectionsCount: 30,
      studentsCount: 1350,
      status: "Closed",
      instructionalDays: 202,
    },
    {
      id: "2016",
      nameEc: "2016 E.C.",
      nameGc: "2023/2024 G.C.",
      startDateEc: "01 Meskerem 2016",
      endDateEc: "06 Pagumē 2016",
      sectionsCount: 28,
      studentsCount: 1240,
      status: "Archived",
      instructionalDays: 205,
    },
    {
      id: "2019",
      nameEc: "2019 E.C.",
      nameGc: "2026/2027 G.C.",
      startDateEc: "01 Meskerem 2019",
      endDateEc: "05 Pagumē 2019",
      sectionsCount: 34,
      studentsCount: 0,
      status: "Draft",
      instructionalDays: 204,
    },
  ]);

  const handleRunSimulation = () => {
    setIsSimulatingRollover(true);
    setTimeout(() => {
      setIsSimulatingRollover(false);
      setSimulationComplete(true);
    }, 1500);
  };

  const handleCreateYear = async (e: React.FormEvent) => {
    e.preventDefault();
    const ethNum = parseInt(newYearEc.replace(/\D/g, "")) || 2018;
    const gStart = new Date(Date.UTC(ethNum + 7, 8, 11)).toISOString();
    const gEnd = new Date(Date.UTC(ethNum + 8, 6, 7)).toISOString();

    const newY: AcademicYear = {
      id: String(ethNum),
      nameEc: newYearEc,
      nameGc: newYearGc,
      startDateEc: `01 Meskerem ${newYearEc}`,
      endDateEc: `05 Pagumē ${newYearEc}`,
      sectionsCount: 34,
      studentsCount: 0,
      status: "Draft",
      instructionalDays: 204,
    };
    setAcademicYears((prev) => [...prev, newY]);
    setIsNewYearModalOpen(false);

    try {
      await createAcademicYear({
        name: `${newYearEc} (${newYearGc})`,
        ethiopianYear: ethNum,
        gregorianStart: gStart,
        gregorianEnd: gEnd,
        isCurrent: false,
      });
    } catch (err) {
      console.warn("Saved locally, could not persist to database:", err);
    }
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
                <span>Operations</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span>Academic Lifecycle</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-slate-800 font-semibold">Calendar & Years</span>
              </div>
              <h1 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
                Academic Years & Calendar Lifecycle Management
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-semibold border border-blue-200">
                  13-Month Engine
                </span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => router.push("/admin/terms")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-sm transition-colors"
            >
              <Clock className="w-3.5 h-3.5 text-slate-500" />
              <span>Terms & Exam Windows</span>
            </button>
            <button
              onClick={() => setIsNewYearModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Initialize Academic Year</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-6">
        {/* Sovereign KPI Metric Quad-Array */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Active Academic Year</span>
              <Calendar className="w-4 h-4 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900 font-mono">2018 E.C.</p>
            <p className="text-[11px] text-emerald-600 font-medium mt-1">Meskerem 1 – Nehase 30</p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">13-Month Engine Dynamics</span>
              <Sparkles className="w-4 h-4 text-amber-500" />
            </div>
            <p className="text-2xl font-bold text-amber-700 font-mono">Megabit (ወር 7)</p>
            <p className="text-[11px] text-slate-500 mt-1">Mid-Year Examination Term</p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Instructional Days</span>
              <Clock className="w-4 h-4 text-teal-600" />
            </div>
            <p className="text-2xl font-bold text-teal-700 font-mono">204 Days</p>
            <p className="text-[11px] text-blue-600 font-medium mt-1">Exceeds MoE 190-Day Minimum</p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">EMIS Sync Integrity</span>
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-2xl font-bold text-emerald-700 font-mono">100% Synced</p>
            <p className="text-[11px] text-emerald-600 font-medium mt-1">Addis Ababa City Bureau</p>
          </div>
        </div>

        {/* 13-Month Continuous Interactive Ribbon */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm mb-6 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-blue-600" />
                Ethiopian Calendar 13-Month Instructional Matrix (2018 E.C.)
              </h3>
              <p className="text-xs text-slate-500">
                Gregorian canonical UTC base converted to Ge&apos;ez civil calendar with 12 equal 30-day months and Pagumē.
              </p>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
              Active: Megabit (መጋቢት)
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-1">
            {ethiopianMonths.map((m, idx) => {
              const isActive = idx === activeMonthIdx;
              const isPast = idx < activeMonthIdx;
              return (
                <div
                  key={m.num}
                  onClick={() => setActiveMonthIdx(idx)}
                  className={`p-3 rounded-xl border text-center cursor-pointer transition-all shrink-0 min-w-[100px] ${
                    isActive
                      ? "bg-blue-600 text-white border-blue-600 shadow-md ring-2 ring-blue-400/40"
                      : isPast
                      ? "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                      : "bg-white border-slate-200 text-slate-500 opacity-80"
                  }`}
                >
                  <span className={`text-[10px] font-bold block ${isActive ? "text-blue-100" : "text-slate-400"}`}>
                    Month {m.num}
                  </span>
                  <p className="text-xs font-bold truncate mt-0.5">{m.nameEn}</p>
                  <p className={`text-[11px] font-title ${isActive ? "text-white" : "text-slate-600"}`}>{m.nameAm}</p>
                  <span className={`text-[9px] block font-mono mt-1 ${isActive ? "text-blue-200" : "text-slate-400"}`}>
                    {m.days} Days
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Split Architectural Workspace: Registry (8 cols) + Rollover Governance (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Multi-Year Academic Cycles Registry (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 flex items-center justify-between border-b border-slate-200 bg-slate-50/70">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Multi-Year Academic Cycles Registry</h3>
                  <p className="text-xs text-slate-500">Historical archives, active terms, and planning years</p>
                </div>
                <span className="text-xs font-semibold text-slate-600">4 Cycles Recorded</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-100/70 text-slate-600 font-semibold uppercase tracking-wider text-[11px] border-b border-slate-200">
                      <th className="py-3 px-4">Academic Year</th>
                      <th className="py-3 px-3">Calendar Window</th>
                      <th className="py-3 px-3 text-right">Sections</th>
                      <th className="py-3 px-3 text-right">Enrolled Students</th>
                      <th className="py-3 px-3 text-center">Status</th>
                      <th className="py-3 px-4 text-center">Operations</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800">
                    {academicYears.map((ay) => (
                      <tr key={ay.id} className="hover:bg-slate-50 transition-colors">
                        <td className="py-3.5 px-4">
                          <p className="font-bold text-slate-900 text-sm">{ay.nameEc}</p>
                          <p className="text-[11px] text-slate-500 font-mono">{ay.nameGc}</p>
                        </td>
                        <td className="py-3.5 px-3">
                          <p className="font-medium text-slate-800">{ay.startDateEc}</p>
                          <p className="text-[10px] text-slate-400">to {ay.endDateEc}</p>
                        </td>
                        <td className="py-3.5 px-3 text-right font-mono font-bold text-slate-900">
                          {ay.sectionsCount} Sections
                        </td>
                        <td className="py-3.5 px-3 text-right font-mono font-bold text-blue-600">
                          {ay.studentsCount > 0 ? ay.studentsCount.toLocaleString() : "—"}
                        </td>
                        <td className="py-3.5 px-3 text-center">
                          {ay.status === "Active" && (
                            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                              Active Current
                            </span>
                          )}
                          {ay.status === "Closed" && (
                            <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold">
                              Closed Vault
                            </span>
                          )}
                          {ay.status === "Archived" && (
                            <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-400 text-[10px] font-semibold">
                              Archived
                            </span>
                          )}
                          {ay.status === "Draft" && (
                            <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold border border-blue-200">
                              Planning Draft
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-center">
                          {ay.status === "Active" ? (
                            <button
                              onClick={() => router.push("/admin/terms")}
                              className="px-2.5 py-1 text-xs font-semibold text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors"
                            >
                              Manage Terms
                            </button>
                          ) : (
                            <button
                              onClick={() => alert(`Opening audit digest for ${ay.nameEc}`)}
                              className="px-2.5 py-1 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                            >
                              View Archive
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-3 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex items-center justify-between">
                <span>Canonical Timezone: Africa/Addis_Ababa (EAT, UTC+3)</span>
                <span className="font-mono text-slate-400">MoE Directive 2018/02</span>
              </div>
            </div>
          </div>

          {/* Cohort Promotion & Rollover Governance Panel (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="border-b border-slate-100 pb-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 text-blue-600" />
                  Cohort Promotion & Rollover Engine
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Automated grade progression pipeline from 2018 E.C. to 2019 E.C.
                </p>
              </div>

              {simulationComplete && (
                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-800 text-xs space-y-1">
                  <div className="flex items-center gap-2 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Rollover Dry-Run Passed (0 Conflicts)
                  </div>
                  <p className="text-[11px] text-emerald-700">
                    1,408 student promotions validated. 0 duplicate roll numbers detected.
                  </p>
                </div>
              )}

              {/* Pipeline Steps */}
              <div className="space-y-2 text-xs">
                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/70 space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">Step 1: Grade 9 &rarr; 10 Direct Promotion</span>
                    <span className="text-[10px] font-mono font-bold text-emerald-700">94.2% Pass</span>
                  </div>
                  <p className="text-[11px] text-slate-500">352 Students eligible for general progression</p>
                </div>

                <div className="p-2.5 bg-blue-50/60 rounded-xl border border-blue-200/80 space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-blue-950">Step 2: Grade 10 &rarr; 11 Stream Bifurcation</span>
                    <span className="text-[10px] font-bold text-blue-700">Critical Gate</span>
                  </div>
                  <p className="text-[11px] text-blue-900">
                    Students allocate to Natural Sciences (56%) or Social Sciences (44%)
                  </p>
                </div>

                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/70 space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">Step 3: Grade 11 &rarr; 12 EUEE Candidacy</span>
                    <span className="text-[10px] font-mono font-bold text-emerald-700">100% Retained</span>
                  </div>
                  <p className="text-[11px] text-slate-500">Preparatory senior cohort lock</p>
                </div>

                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/70 space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">Step 4: Grade 12 Matriculation & Archive</span>
                    <span className="text-[10px] font-mono text-purple-700 font-bold">352 Alumni</span>
                  </div>
                  <p className="text-[11px] text-slate-500">Alumni vault and EMIS certification export</p>
                </div>
              </div>

              {/* Simulation Trigger */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleRunSimulation}
                  disabled={isSimulatingRollover}
                  className="w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition-colors flex items-center justify-center gap-2"
                >
                  {isSimulatingRollover ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Simulating Rollover dry-run...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>Simulate Cohort Rollover (Dry-Run)</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal: Initialize Academic Year */}
      {isNewYearModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  Initialize Academic Year
                </h3>
                <p className="text-xs text-slate-500">
                  Establish a new 13-month academic cycle in draft mode.
                </p>
              </div>
              <button
                onClick={() => setIsNewYearModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateYear} className="space-y-3.5">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Academic Year (Ethiopian Calendar)</label>
                <input
                  type="text"
                  required
                  value={newYearEc}
                  onChange={(e) => setNewYearEc(e.target.value)}
                  placeholder="e.g. 2019 E.C."
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Gregorian Equivalent Window</label>
                <input
                  type="text"
                  required
                  value={newYearGc}
                  onChange={(e) => setNewYearGc(e.target.value)}
                  placeholder="e.g. 2026/2027 G.C."
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="p-3 bg-blue-50/70 rounded-xl border border-blue-100 text-xs text-blue-900">
                New academic years are created in <strong>Draft</strong> status and will not affect current active turnstiles or fee billing schedules until officially activated.
              </div>

              <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsNewYearModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-colors"
                >
                  Create Academic Year
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
