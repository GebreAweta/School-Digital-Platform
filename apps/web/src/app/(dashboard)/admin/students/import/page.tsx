"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  UploadCloud,
  FileSpreadsheet,
  Download,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  Copy,
  Check,
  Search,
  Filter,
  RefreshCw,
  Send,
  Building,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  Smartphone,
  CreditCard,
  Edit2,
  Trash2,
  Info
} from "lucide-react";

interface IngestionRecord {
  id: number;
  status: "pass" | "warning" | "error" | "duplicate";
  nameEn: string;
  nameAm: string;
  fanId: string;
  grade: string;
  stream: string;
  phone: string;
  message: string;
}

export default function ImportStudentsPage() {
  const router = useRouter();

  // Filter tab
  const [filterTab, setFilterTab] = useState<"all" | "pass" | "warning" | "error" | "duplicate">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [ingestionComplete, setIngestionComplete] = useState(false);

  // Guardrail switches
  const [strictDuplicateIntercept, setStrictDuplicateIntercept] = useState(true);
  const [autoNormalizePhone, setAutoNormalizePhone] = useState(true);
  const [dispatchSms, setDispatchSms] = useState(true);
  const [queueTurnstileCards, setQueueTurnstileCards] = useState(true);

  // Staged data
  const [records, setRecords] = useState<IngestionRecord[]>([
    {
      id: 1,
      status: "pass",
      nameEn: "Dawit Kassa Hailu",
      nameAm: "ዳዊት ካሳ ኃይሉ",
      fanId: "FAN-ET-9021-4820-11",
      grade: "Grade 11",
      stream: "Natural Science",
      phone: "+251 91 124 5589",
      message: "Fayda live verified • All civil fields complete",
    },
    {
      id: 2,
      status: "pass",
      nameEn: "Bethelhem Daniel Tadesse",
      nameAm: "ቤተልሔም ዳንኤል ታደሰ",
      fanId: "FAN-ET-8104-3912-90",
      grade: "Grade 11",
      stream: "Natural Science",
      phone: "+251 92 341 8872",
      message: "Fayda live verified • Grade 8 MoE distinction (95.2%)",
    },
    {
      id: 3,
      status: "warning",
      nameEn: "Yared Solomon Tesfaye",
      nameAm: "ያሬድ ሰሎሞን ተስፋዬ",
      fanId: "FAN-ET-6612-4091-22",
      grade: "Grade 11",
      stream: "Social Science",
      phone: "0911554433",
      message: "Auto-normalized MSISDN to +251 91 155 4433",
    },
    {
      id: 4,
      status: "error",
      nameEn: "Hiwot Alemu Bekele",
      nameAm: "ህይወት አለሙ በቀለ",
      fanId: "MISSING",
      grade: "Grade 11",
      stream: "Natural Science",
      phone: "+251 93 456 7890",
      message: "Missing mandatory National Fayda ID (NIDP required by MoE)",
    },
    {
      id: 5,
      status: "duplicate",
      nameEn: "Kassahun Hailu Mengesha",
      nameAm: "ካሳሁን ኃይሉ መንገሻ",
      fanId: "FAN-ET-9021-4820-11",
      grade: "Grade 11",
      stream: "Natural Science",
      phone: "+251 91 124 5589",
      message: "FAN already bound to Dawit Kassa in Row #1",
    },
    {
      id: 6,
      status: "pass",
      nameEn: "Samson Girma Kebede",
      nameAm: "ሳምሶን ግርማ ከበደ",
      fanId: "FAN-ET-7719-2180-45",
      grade: "Grade 11",
      stream: "Natural Science",
      phone: "+251 94 489 1234",
      message: "Fayda verified • Clean transfer clearance attached",
    },
    {
      id: 7,
      status: "pass",
      nameEn: "Hanna Worku Fikre",
      nameAm: "ሀና ወርቁ ፍቅሬ",
      fanId: "FAN-ET-5501-9921-34",
      grade: "Grade 11",
      stream: "Social Science",
      phone: "+251 95 567 8901",
      message: "Fayda verified • Matriculation cert validated",
    },
  ]);

  const counts = {
    all: records.length,
    pass: records.filter((r) => r.status === "pass").length,
    warning: records.filter((r) => r.status === "warning").length,
    error: records.filter((r) => r.status === "error").length,
    duplicate: records.filter((r) => r.status === "duplicate").length,
  };

  const filteredRecords = records.filter((r) => {
    const matchesTab = filterTab === "all" || r.status === filterTab;
    const matchesSearch =
      r.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.nameAm.includes(searchQuery) ||
      r.fanId.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handleExecuteImport = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIngestionComplete(true);
      setTimeout(() => {
        router.push("/admin/students");
      }, 2000);
    }, 1500);
  };

  const handleRemoveRecord = (id: number) => {
    setRecords(records.filter((r) => r.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24">
      {/* Top Header Bar */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-20 px-4 sm:px-8 py-3.5 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/admin/students"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span>Directory</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span>Bulk Operations</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-slate-800 font-semibold">MoE EMIS Ingestion</span>
              </div>
              <h1 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
                MoE EMIS Bulk Student Ingestion Protocol
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-semibold border border-blue-200">
                  Batch v2.4
                </span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => {
                alert("Downloading standard MoE template: Addis_Model_Secondary_Student_Import_Template_2018EC.xlsx");
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-sm transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-slate-500" />
              <span>Download Excel Template (.xlsx)</span>
            </button>
            <button
              onClick={() => {
                alert("Downloading CSV schema: MoE_EMIS_Student_Schema_2018EC.csv");
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-sm transition-colors"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-slate-500" />
              <span>CSV Schema</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-6">
        {/* Banner with Amharic Title */}
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-2xl p-6 shadow-md mb-6 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold border border-blue-400/30">
                  Addis Ababa Education Bureau
                </span>
                <span className="text-xs text-slate-300">Cohort: 2018 E.C. (Grade 11 Intake)</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                የትምህርት ሚኒስቴር የተማሪዎች የጅምላ ምዝገባ ስርዓት
              </h2>
              <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                Automated multi-record validation, National Fayda ID verification, Ethio Telecom MSISDN normalization, and Addis Ababa EMIS direct synchronization engine.
              </p>
            </div>

            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/10 shrink-0">
              <FileSpreadsheet className="w-8 h-8 text-blue-300" />
              <div>
                <p className="text-xs font-bold text-white font-mono">addis_ketema_g11_cohort.xlsx</p>
                <p className="text-[11px] text-slate-300">248 Rows Staged • 1.4 MB</p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Step Ingestion Progression Ribbon */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm mb-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            <div className="flex items-center gap-2.5 p-2 rounded-lg bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>1. File Ingestion & Parsing</span>
            </div>
            <div className="flex items-center gap-2.5 p-2 rounded-lg bg-blue-50 text-blue-800 font-bold border border-blue-200">
              <div className="w-4 h-4 rounded-full bg-blue-600 text-white text-[10px] flex items-center justify-center font-bold">
                2
              </div>
              <span>2. Schema Mapping (6/6 Bound)</span>
            </div>
            <div className="flex items-center gap-2.5 p-2 rounded-lg bg-blue-50 text-blue-800 font-bold border border-blue-200">
              <div className="w-4 h-4 rounded-full bg-blue-600 text-white text-[10px] flex items-center justify-center font-bold">
                3
              </div>
              <span>3. Pre-Flight Validation</span>
            </div>
            <div className="flex items-center gap-2.5 p-2 rounded-lg bg-slate-50 text-slate-500 font-medium border border-slate-200">
              <div className="w-4 h-4 rounded-full bg-slate-200 text-slate-600 text-[10px] flex items-center justify-center font-bold">
                4
              </div>
              <span>4. Batch EMIS Commit</span>
            </div>
          </div>
        </div>

        {/* 4-Status Pre-flight Validation Summary Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <div
            onClick={() => setFilterTab("pass")}
            className={`p-4 rounded-xl border cursor-pointer transition-all ${
              filterTab === "pass"
                ? "bg-emerald-50 border-emerald-300 ring-2 ring-emerald-500 shadow-sm"
                : "bg-white border-slate-200 hover:border-emerald-200"
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold text-slate-500">Ready / Valid</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-2xl font-bold text-emerald-700 font-mono">{counts.pass}</p>
            <p className="text-[11px] text-emerald-600 font-medium">100% verified to enroll</p>
          </div>

          <div
            onClick={() => setFilterTab("warning")}
            className={`p-4 rounded-xl border cursor-pointer transition-all ${
              filterTab === "warning"
                ? "bg-amber-50 border-amber-300 ring-2 ring-amber-500 shadow-sm"
                : "bg-white border-slate-200 hover:border-amber-200"
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold text-slate-500">Auto-Fixed Warnings</span>
              <AlertTriangle className="w-4 h-4 text-amber-500" />
            </div>
            <p className="text-2xl font-bold text-amber-700 font-mono">{counts.warning}</p>
            <p className="text-[11px] text-amber-600 font-medium">Soft phone auto-normalizations</p>
          </div>

          <div
            onClick={() => setFilterTab("error")}
            className={`p-4 rounded-xl border cursor-pointer transition-all ${
              filterTab === "error"
                ? "bg-rose-50 border-rose-300 ring-2 ring-rose-500 shadow-sm"
                : "bg-white border-slate-200 hover:border-rose-200"
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold text-slate-500">Fatal Errors</span>
              <AlertOctagon className="w-4 h-4 text-rose-600" />
            </div>
            <p className="text-2xl font-bold text-rose-700 font-mono">{counts.error}</p>
            <p className="text-[11px] text-rose-600 font-medium">Missing Fayda eID</p>
          </div>

          <div
            onClick={() => setFilterTab("duplicate")}
            className={`p-4 rounded-xl border cursor-pointer transition-all ${
              filterTab === "duplicate"
                ? "bg-purple-50 border-purple-300 ring-2 ring-purple-500 shadow-sm"
                : "bg-white border-slate-200 hover:border-purple-200"
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold text-slate-500">Duplicates Intercepted</span>
              <Copy className="w-4 h-4 text-purple-600" />
            </div>
            <p className="text-2xl font-bold text-purple-700 font-mono">{counts.duplicate}</p>
            <p className="text-[11px] text-purple-600 font-medium">Duplicate FAN ID conflict</p>
          </div>
        </div>

        {/* Main Ingestion Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Data Grid Column (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              {/* Toolbar */}
              <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/60">
                <div className="flex items-center gap-1.5 overflow-x-auto">
                  <button
                    onClick={() => setFilterTab("all")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      filterTab === "all"
                        ? "bg-slate-900 text-white"
                        : "text-slate-600 hover:bg-slate-200/60"
                    }`}
                  >
                    All Staged ({counts.all})
                  </button>
                  <button
                    onClick={() => setFilterTab("pass")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      filterTab === "pass"
                        ? "bg-emerald-600 text-white"
                        : "text-slate-600 hover:bg-slate-200/60"
                    }`}
                  >
                    Valid ({counts.pass})
                  </button>
                  <button
                    onClick={() => setFilterTab("warning")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      filterTab === "warning"
                        ? "bg-amber-600 text-white"
                        : "text-slate-600 hover:bg-slate-200/60"
                    }`}
                  >
                    Warnings ({counts.warning})
                  </button>
                  <button
                    onClick={() => setFilterTab("error")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      filterTab === "error"
                        ? "bg-rose-600 text-white"
                        : "text-slate-600 hover:bg-slate-200/60"
                    }`}
                  >
                    Fatal ({counts.error})
                  </button>
                </div>

                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search candidate or FAN..."
                    className="pl-8 pr-3 py-1.5 border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-blue-600 w-full sm:w-56"
                  />
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-100/70 text-slate-600 font-semibold uppercase tracking-wider text-[11px] border-b border-slate-200">
                      <th className="py-3 px-3 w-10 text-center">#</th>
                      <th className="py-3 px-3">Status</th>
                      <th className="py-3 px-3">Student Name</th>
                      <th className="py-3 px-3">National Fayda ID</th>
                      <th className="py-3 px-3">Grade & Stream</th>
                      <th className="py-3 px-3">Guardian Contact</th>
                      <th className="py-3 px-3">Validation Diagnostic</th>
                      <th className="py-3 px-3 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800">
                    {filteredRecords.map((r) => (
                      <tr key={r.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3 px-3 text-center font-mono text-slate-400">{r.id}</td>
                        <td className="py-3 px-3">
                          {r.status === "pass" && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                              <CheckCircle2 className="w-3 h-3" /> PASS
                            </span>
                          )}
                          {r.status === "warning" && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-200">
                              <AlertTriangle className="w-3 h-3" /> WARN
                            </span>
                          )}
                          {r.status === "error" && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[10px] font-bold border border-rose-200">
                              <AlertOctagon className="w-3 h-3" /> FATAL
                            </span>
                          )}
                          {r.status === "duplicate" && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 text-[10px] font-bold border border-purple-200">
                              <Copy className="w-3 h-3" /> DUP
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-3">
                          <p className="font-bold text-slate-900">{r.nameEn}</p>
                          <p className="text-[11px] text-slate-500 font-title">{r.nameAm}</p>
                        </td>
                        <td className="py-3 px-3 font-mono">
                          {r.fanId === "MISSING" ? (
                            <span className="text-rose-600 font-bold bg-rose-50 px-1.5 py-0.5 rounded">
                              MISSING
                            </span>
                          ) : (
                            <span className="text-slate-700">{r.fanId}</span>
                          )}
                        </td>
                        <td className="py-3 px-3">
                          <p className="font-medium text-slate-800">{r.grade}</p>
                          <p className="text-[10px] text-blue-600">{r.stream}</p>
                        </td>
                        <td className="py-3 px-3 font-mono text-slate-600">{r.phone}</td>
                        <td className="py-3 px-3 text-[11px]">
                          <span
                            className={
                              r.status === "error"
                                ? "text-rose-600 font-medium"
                                : r.status === "duplicate"
                                ? "text-purple-700 font-medium"
                                : r.status === "warning"
                                ? "text-amber-700"
                                : "text-emerald-700"
                            }
                          >
                            {r.message}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-center">
                          <button
                            onClick={() => handleRemoveRecord(r.id)}
                            className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                            title="Exclude Row"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Table Footer */}
              <div className="p-3.5 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex items-center justify-between">
                <span>
                  Showing {filteredRecords.length} of {records.length} candidate rows
                </span>
                <span className="text-slate-400 font-mono">
                  Schema Validator: IngestionEngine v2.4 (Strict MoE Rules)
                </span>
              </div>
            </div>

            {/* Bottom Guardrails & Execution Bar */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                Ingestion Safety Guardrails & Dispatch Options
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <label className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={strictDuplicateIntercept}
                    onChange={(e) => setStrictDuplicateIntercept(e.target.checked)}
                    className="w-4 h-4 text-blue-600 rounded border-slate-300 mt-0.5"
                  />
                  <div>
                    <span className="font-bold text-slate-900 block">Strict Fayda Duplication Intercept</span>
                    <span className="text-[11px] text-slate-500">
                      Block admission if FAN is already active in another Ethiopian school.
                    </span>
                  </div>
                </label>

                <label className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoNormalizePhone}
                    onChange={(e) => setAutoNormalizePhone(e.target.checked)}
                    className="w-4 h-4 text-blue-600 rounded border-slate-300 mt-0.5"
                  />
                  <div>
                    <span className="font-bold text-slate-900 block">Auto-Normalize Ethio Telecom Numbers</span>
                    <span className="text-[11px] text-slate-500">
                      Standardize 09XX to canonical +251 9XX E.164 international format.
                    </span>
                  </div>
                </label>

                <label className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={dispatchSms}
                    onChange={(e) => setDispatchSms(e.target.checked)}
                    className="w-4 h-4 text-blue-600 rounded border-slate-300 mt-0.5"
                  />
                  <div>
                    <span className="font-bold text-slate-900 block">Dispatch Portal Welcome SMS</span>
                    <span className="text-[11px] text-slate-500">
                      Send guardian credentials and enrollment confirmation via SMS gateway.
                    </span>
                  </div>
                </label>

                <label className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={queueTurnstileCards}
                    onChange={(e) => setQueueTurnstileCards(e.target.checked)}
                    className="w-4 h-4 text-blue-600 rounded border-slate-300 mt-0.5"
                  />
                  <div>
                    <span className="font-bold text-slate-900 block">Queue Turnstile NFC Badges</span>
                    <span className="text-[11px] text-slate-500">
                      Auto-generate physical campus entry badges for enrolled candidates.
                    </span>
                  </div>
                </label>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => router.push("/admin/students")}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900"
                >
                  Cancel & Discard Batch
                </button>

                <button
                  type="button"
                  onClick={handleExecuteImport}
                  disabled={isProcessing || counts.pass === 0}
                  className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md transition-colors flex items-center gap-2"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Ingesting Candidates into MoE EMIS...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Commit Batch Ingestion ({counts.pass} Candidates)</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Schema Mapping Column (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Schema Mapping Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                  <Building className="w-4 h-4 text-blue-600" />
                  Schema Mapping Engine
                </h3>
                <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  100% Bound
                </span>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200/70 space-y-1">
                  <div className="flex items-center justify-between text-slate-500 text-[11px]">
                    <span>Spreadsheet Column</span>
                    <span>Database Field</span>
                  </div>
                  <div className="flex items-center justify-between font-mono font-bold text-slate-800">
                    <span>Full Name (EN)</span>
                    <span className="text-blue-600">student.legal_name_en</span>
                  </div>
                </div>

                <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200/70 space-y-1">
                  <div className="flex items-center justify-between text-slate-500 text-[11px]">
                    <span>Spreadsheet Column</span>
                    <span>Database Field</span>
                  </div>
                  <div className="flex items-center justify-between font-mono font-bold text-slate-800">
                    <span>ሙሉ ስም (AM)</span>
                    <span className="text-blue-600">student.legal_name_am</span>
                  </div>
                </div>

                <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200/70 space-y-1">
                  <div className="flex items-center justify-between text-slate-500 text-[11px]">
                    <span>Spreadsheet Column</span>
                    <span>Database Field</span>
                  </div>
                  <div className="flex items-center justify-between font-mono font-bold text-slate-800">
                    <span>National Fayda ID</span>
                    <span className="text-blue-600">student.fayda_id</span>
                  </div>
                </div>

                <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200/70 space-y-1">
                  <div className="flex items-center justify-between text-slate-500 text-[11px]">
                    <span>Spreadsheet Column</span>
                    <span>Database Field</span>
                  </div>
                  <div className="flex items-center justify-between font-mono font-bold text-slate-800">
                    <span>Target Stream</span>
                    <span className="text-blue-600">enrollment.stream</span>
                  </div>
                </div>

                <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200/70 space-y-1">
                  <div className="flex items-center justify-between text-slate-500 text-[11px]">
                    <span>Spreadsheet Column</span>
                    <span>Database Field</span>
                  </div>
                  <div className="flex items-center justify-between font-mono font-bold text-slate-800">
                    <span>Guardian Mobile</span>
                    <span className="text-blue-600">guardian.phone_msisdn</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Ethio Telecom Gateway Dispatch Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2.5">
                <Smartphone className="w-4 h-4 text-emerald-600" />
                Ethio Telecom Broadcast Gate
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Upon batch commit, {counts.pass} parents will receive automated SMS notifications with their temporary parent portal credentials.
              </p>
              <div className="p-3 bg-emerald-50/70 rounded-xl border border-emerald-200 text-xs text-emerald-900 font-mono">
                &ldquo;እንኳን ወደ አዲስ ሞዴል ሁለተኛ ደረጃ ት/ቤት በደህና መጡ። የተማሪዎ የይለፍ ቃል ወደዚህ ስልክ ተልኳል።&rdquo;
              </div>
            </div>

            {/* Ministry Accreditation Pill */}
            <div className="bg-slate-900 text-slate-200 rounded-2xl p-5 shadow-sm space-y-2">
              <div className="flex items-center gap-2 text-blue-400 font-semibold text-xs">
                <ShieldCheck className="w-4 h-4" />
                Federal Ministry of Education EMIS
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Direct integration with Addis Ababa City Government Education Bureau. All records synced under INSA verified security credentials.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
