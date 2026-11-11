"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Award,
  Calendar,
  Clock,
  Layers,
  Building,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  Printer,
  Download,
  Users,
  BookOpen,
  Search,
  Filter,
  FileSpreadsheet,
  QrCode,
  Check
} from "lucide-react";

interface BroadSheetRow {
  rank: number;
  id: string;
  nameEn: string;
  nameAm: string;
  rollNo: string;
  phy: number;
  mat: number;
  chm: number;
  bio: number;
  eng: number;
  amh: number;
  it: number;
  total: number;
  gpa: string;
  status: "Promoted Distinction" | "Promoted" | "Remedial Makeup";
  avatar: string;
}

export default function ExaminationResultsBroadSheetPage() {
  const router = useRouter();

  const [selectedSection, setSelectedSection] = useState("11-B");
  const [selectedTerm, setSelectedTerm] = useState("Semester II (2018 E.C.)");
  const [searchQuery, setSearchQuery] = useState("");
  const [minGpa, setMinGpa] = useState("0.0");

  const rows: BroadSheetRow[] = [
    {
      rank: 1,
      id: "1",
      nameEn: "Dawit Kassa Hailu",
      nameAm: "ዳዊት ካሳ ኃይሉ",
      rollNo: "ETH-2018-0941",
      phy: 94,
      mat: 95,
      chm: 90,
      bio: 94,
      eng: 88,
      amh: 93,
      it: 99,
      total: 653,
      gpa: "3.88",
      status: "Promoted Distinction",
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80",
    },
    {
      rank: 2,
      id: "2",
      nameEn: "Bethlehem Daniel Tadesse",
      nameAm: "ቤተልሔም ዳንኤል ታደሰ",
      rollNo: "ETH-2018-0942",
      phy: 92,
      mat: 91,
      chm: 90,
      bio: 93,
      eng: 90,
      amh: 91,
      it: 96,
      total: 643,
      gpa: "3.82",
      status: "Promoted Distinction",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80",
    },
    {
      rank: 3,
      id: "3",
      nameEn: "Hanan Mohammed Ahmed",
      nameAm: "ሀናን መሀመድ አህመድ",
      rollNo: "ETH-2018-0943",
      phy: 88,
      mat: 89,
      chm: 86,
      bio: 90,
      eng: 92,
      amh: 88,
      it: 92,
      total: 625,
      gpa: "3.75",
      status: "Promoted Distinction",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80",
    },
    {
      rank: 4,
      id: "4",
      nameEn: "Yonas Fikru Tefera",
      nameAm: "ዮናስ ፍቅሩ ተፈራ",
      rollNo: "ETH-2018-0944",
      phy: 85,
      mat: 84,
      chm: 82,
      bio: 85,
      eng: 84,
      amh: 86,
      it: 88,
      total: 594,
      gpa: "3.55",
      status: "Promoted",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
    },
    {
      rank: 5,
      id: "5",
      nameEn: "Natnael Girma Kebede",
      nameAm: "ናትናኤል ግርማ ከበደ",
      rollNo: "ETH-2018-0945",
      phy: 80,
      mat: 82,
      chm: 78,
      bio: 81,
      eng: 82,
      amh: 84,
      it: 85,
      total: 572,
      gpa: "3.35",
      status: "Promoted",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
    },
    {
      rank: 6,
      id: "6",
      nameEn: "Meron Tesfaye Alemu",
      nameAm: "ሜሮን ተስፋዬ አለሙ",
      rollNo: "ETH-2018-0946",
      phy: 62,
      mat: 65,
      chm: 58,
      bio: 64,
      eng: 70,
      amh: 72,
      it: 68,
      total: 459,
      gpa: "2.45",
      status: "Remedial Makeup",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
    },
  ];

  const filteredRows = rows.filter((r) => {
    const matchesSearch =
      r.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.nameAm.includes(searchQuery) ||
      r.rollNo.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGpa = Number(r.gpa) >= Number(minGpa);
    return matchesSearch && matchesGpa;
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24">
      {/* Top Header & Breadcrumbs */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-20 px-4 sm:px-8 py-3.5 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/admin/examinations"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            >
              <Award className="w-5 h-5 text-blue-600" />
            </Link>
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span>Examinations</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span>Results Directorate</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-slate-800 font-semibold">Broad Sheet Matrix</span>
              </div>
              <h1 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
                Consolidated Cohort Grade Sheet & Broad Sheet
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
                  MoE Endorsed
                </span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => alert("Exporting Official Ratified Broad Sheet (Excel)")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-sm transition-colors"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-slate-500" />
              <span>Export Broad Sheet (.xlsx)</span>
            </button>
            <button
              onClick={() => router.push("/admin/report-cards")}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Generate Report Cards</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-6">
        {/* Analytical KPI Ribbon */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Cohort Candidates</span>
              <Users className="w-4 h-4 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900 font-mono">44 Enrolled</p>
            <p className="text-[11px] text-slate-500 mt-1">Section 11-B Natural Science</p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Cohort GPA Average</span>
              <Award className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-2xl font-bold text-emerald-700 font-mono">3.42 GPA</p>
            <p className="text-[11px] text-emerald-600 font-medium mt-1">Above Regional Benchmark</p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Direct Promotion Rate</span>
              <CheckCircle2 className="w-4 h-4 text-teal-600" />
            </div>
            <p className="text-2xl font-bold text-teal-700 font-mono">95.5%</p>
            <p className="text-[11px] text-slate-500 mt-1">42 Promoted • 2 Remedial</p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Top Composite Score</span>
              <Sparkles className="w-4 h-4 text-amber-500" />
            </div>
            <p className="text-2xl font-bold text-slate-900 font-mono">653 / 700</p>
            <p className="text-[11px] text-blue-600 font-medium mt-1">Dawit Kassa Hailu (93.3%)</p>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={selectedSection}
              onChange={(e) => setSelectedSection(e.target.value)}
              className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-bold text-blue-600 bg-white"
            >
              <option value="11-A">Section 11-A</option>
              <option value="11-B">Section 11-B (Natural Science)</option>
              <option value="11-C">Section 11-C</option>
              <option value="11-E">Section 11-E (Social Science)</option>
            </select>

            <select
              value={selectedTerm}
              onChange={(e) => setSelectedTerm(e.target.value)}
              className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 bg-white"
            >
              <option value="Semester II (2018 E.C.)">Semester II (2018 E.C.)</option>
              <option value="Semester I (2018 E.C.)">Semester I (2018 E.C.)</option>
              <option value="Annual Cumulative">Annual Cumulative (2018 E.C.)</option>
            </select>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search candidate or roll..."
              className="pl-8 pr-3 py-1.5 border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-blue-600 w-full sm:w-56"
            />
          </div>
        </div>

        {/* Master Multi-Subject Broad Sheet Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-6">
          <div className="p-4 flex items-center justify-between border-b border-slate-200 bg-slate-50/70">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Official Broad Sheet Matrix — Grade 11-B
              </h3>
              <p className="text-xs text-slate-500">
                Aggregated Composite Across 7 Mandatory Secondary Subjects
              </p>
            </div>
            <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded border border-blue-200">
              Total Units: 34 Credits
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-100/70 text-slate-600 font-semibold uppercase tracking-wider text-[11px] border-b border-slate-200">
                  <th className="py-3 px-3 text-center w-10">Rank</th>
                  <th className="py-3 px-3 w-44">Candidate Name</th>
                  <th className="py-3 px-2 text-right">PHY</th>
                  <th className="py-3 px-2 text-right">MAT</th>
                  <th className="py-3 px-2 text-right">CHM</th>
                  <th className="py-3 px-2 text-right">BIO</th>
                  <th className="py-3 px-2 text-right">ENG</th>
                  <th className="py-3 px-2 text-right">AMH</th>
                  <th className="py-3 px-2 text-right">IT</th>
                  <th className="py-3 px-3 text-right">Total / 700</th>
                  <th className="py-3 px-3 text-center">GPA</th>
                  <th className="py-3 px-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-800 font-mono">
                {filteredRows.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-3 text-center font-bold text-slate-500">
                      #{r.rank}
                    </td>
                    <td className="py-3 px-3 font-sans">
                      <p className="font-bold text-slate-900 text-xs">{r.nameEn}</p>
                      <p className="text-[10px] text-slate-500 font-title">{r.nameAm}</p>
                    </td>
                    <td className="py-3 px-2 text-right">{r.phy}</td>
                    <td className="py-3 px-2 text-right">{r.mat}</td>
                    <td className="py-3 px-2 text-right">{r.chm}</td>
                    <td className="py-3 px-2 text-right">{r.bio}</td>
                    <td className="py-3 px-2 text-right">{r.eng}</td>
                    <td className="py-3 px-2 text-right">{r.amh}</td>
                    <td className="py-3 px-2 text-right">{r.it}</td>
                    <td className="py-3 px-3 text-right font-bold text-blue-600">{r.total}</td>
                    <td className="py-3 px-3 text-center font-bold text-slate-900">{r.gpa}</td>
                    <td className="py-3 px-3 text-center font-sans">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                          r.status === "Promoted Distinction"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : r.status === "Promoted"
                            ? "bg-blue-50 text-blue-700 border-blue-200"
                            : "bg-rose-50 text-rose-700 border-rose-200"
                        }`}
                      >
                        {r.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-3 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex items-center justify-between font-sans">
            <span>Showing {filteredRows.length} candidates in Broad Sheet</span>
            <span className="font-mono text-slate-400">MoE Assessment Standard 2018/09</span>
          </div>
        </div>

        {/* Institutional Ratification Signatures Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Institutional Ratification & Signature Block
            </h3>
            <span className="text-[10px] font-mono text-slate-500">INSA Certified SHA-256</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Registrar Officer</span>
              <p className="font-bold text-slate-900">Ato Hailu Mengistu</p>
              <p className="text-[10px] text-emerald-700 font-medium">Digital Signature Valid</p>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Department Head</span>
              <p className="font-bold text-slate-900">Dr. Ermias Kebede</p>
              <p className="text-[10px] text-emerald-700 font-medium">Digital Signature Valid</p>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">School Principal</span>
              <p className="font-bold text-slate-900">Ato Kassahun Tadesse</p>
              <p className="text-[10px] text-emerald-700 font-medium">Executive Seal Applied</p>
            </div>

            <div className="p-3 bg-slate-900 text-white rounded-xl flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-semibold">MoE Central EMIS</p>
                <p className="text-xs font-bold text-emerald-400 font-mono">EMIS-SYNCED</p>
              </div>
              <QrCode className="w-8 h-8 text-white" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
