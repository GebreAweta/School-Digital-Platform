"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Clock,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  ChevronRight,
  ShieldCheck,
  Building,
  Users,
  Search,
  Filter,
  Printer,
  Smartphone,
  Sparkles,
  ArrowRight,
  UserCheck,
  FileText,
  UserX,
  XCircle,
  HelpCircle
} from "lucide-react";

interface AttendanceRecord {
  id: string;
  nameEn: string;
  nameAm: string;
  rollNo: string;
  status: "Present" | "Late" | "Excused" | "Absent";
  turnstileTime: string;
  excuseReason?: string;
  smsSent: boolean;
  avatar: string;
}

export default function AdminAttendancePage() {
  const router = useRouter();

  const [dateEc, setDateEc] = useState("14 Megabit 2018 E.C.");
  const [selectedPeriod, setSelectedPeriod] = useState("Morning Turnstile Gate");
  const [selectedSection, setSelectedSection] = useState("11-B");
  const [searchQuery, setSearchQuery] = useState("");
  const [isCertified, setIsCertified] = useState(false);

  const [roster, setRoster] = useState<AttendanceRecord[]>([
    {
      id: "1",
      nameEn: "Dawit Kassa Hailu",
      nameAm: "ዳዊት ካሳ ኃይሉ",
      rollNo: "ETH-2018-0941",
      status: "Present",
      turnstileTime: "07:44 AM (Gate A)",
      smsSent: false,
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80",
    },
    {
      id: "2",
      nameEn: "Bethlehem Daniel Tadesse",
      nameAm: "ቤተልሔም ዳንኤል ታደሰ",
      rollNo: "ETH-2018-0942",
      status: "Present",
      turnstileTime: "07:38 AM (Gate B)",
      smsSent: false,
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80",
    },
    {
      id: "3",
      nameEn: "Hanan Mohammed Ahmed",
      nameAm: "ሀናን መሀመድ አህመድ",
      rollNo: "ETH-2018-0943",
      status: "Late",
      turnstileTime: "08:18 AM (Gate A)",
      smsSent: true,
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80",
    },
    {
      id: "4",
      nameEn: "Yonas Fikru Tefera",
      nameAm: "ዮናስ ፍቅሩ ተፈራ",
      rollNo: "ETH-2018-0944",
      status: "Excused",
      turnstileTime: "—",
      excuseReason: "Bethezatha Clinic Medical Notice #8901",
      smsSent: false,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
    },
    {
      id: "5",
      nameEn: "Natnael Girma Kebede",
      nameAm: "ናትናኤል ግርማ ከበደ",
      rollNo: "ETH-2018-0945",
      status: "Present",
      turnstileTime: "07:51 AM (Gate A)",
      smsSent: false,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
    },
    {
      id: "6",
      nameEn: "Meron Tesfaye Alemu",
      nameAm: "ሜሮን ተስፋዬ አለሙ",
      rollNo: "ETH-2018-0946",
      status: "Absent",
      turnstileTime: "—",
      smsSent: true,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
    },
    {
      id: "7",
      nameEn: "Robel Solomon Haile",
      nameAm: "ሮቤል ሰሎሞን ኃይሌ",
      rollNo: "ETH-2018-0947",
      status: "Present",
      turnstileTime: "07:49 AM (Gate B)",
      smsSent: false,
      avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&auto=format&fit=crop&q=80",
    },
  ]);

  const updateStatus = (id: string, newStatus: AttendanceRecord["status"]) => {
    setRoster(
      roster.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
    );
  };

  const counts = {
    total: roster.length,
    present: roster.filter((r) => r.status === "Present").length,
    late: roster.filter((r) => r.status === "Late").length,
    excused: roster.filter((r) => r.status === "Excused").length,
    absent: roster.filter((r) => r.status === "Absent").length,
  };

  const attendanceRate = ((counts.present / counts.total) * 100).toFixed(1);

  const filteredRoster = roster.filter(
    (r) =>
      r.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.nameAm.includes(searchQuery) ||
      r.rollNo.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
                <span>Attendance Governance</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-slate-800 font-semibold">Daily Ledger</span>
              </div>
              <h1 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
                Daily Attendance Ledger & Biometric Turnstile Reconciliation
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Turnstiles Online
                </span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => router.push("/admin/attendance/grid")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-sm transition-colors"
            >
              <Users className="w-3.5 h-3.5 text-slate-500" />
              <span>Rapid Grid View</span>
            </button>
            <button
              onClick={() => alert("Printing Official Attendance Daily Register PDF")}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Ledger</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-6">
        {/* Control Bar: Date & Period Switcher */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono font-medium text-slate-700">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span>{dateEc} (23 Mar 2026 G.C.)</span>
            </div>

            <select
              value={selectedSection}
              onChange={(e) => setSelectedSection(e.target.value)}
              className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-bold text-blue-600 bg-white"
            >
              <option value="11-A">Section 11-A (Natural Science)</option>
              <option value="11-B">Section 11-B (Natural Science)</option>
              <option value="11-C">Section 11-C (Natural Science)</option>
              <option value="11-E">Section 11-E (Social Science)</option>
            </select>

            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 bg-white"
            >
              <option value="Morning Turnstile Gate">Morning Turnstile Gate (07:30 - 08:30)</option>
              <option value="Period 1">Period 1 (08:30 - 09:15)</option>
              <option value="Period 4">Period 4 (11:15 - 12:00)</option>
              <option value="Afternoon Gate">Afternoon Turnstile Gate (15:25 - 16:30)</option>
            </select>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search student or roll ID..."
              className="pl-8 pr-3 py-1.5 border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-blue-600 w-full sm:w-56"
            />
          </div>
        </div>

        {/* 5 Summary KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
          <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm text-center">
            <p className="text-[10px] font-semibold text-slate-400 uppercase">Enrolled</p>
            <p className="text-xl font-bold text-slate-900 font-mono">{counts.total}</p>
            <p className="text-[10px] text-slate-500">Section {selectedSection}</p>
          </div>

          <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm text-center">
            <p className="text-[10px] font-semibold text-emerald-600 uppercase">Present</p>
            <p className="text-xl font-bold text-emerald-700 font-mono">{counts.present}</p>
            <p className="text-[10px] text-emerald-600 font-medium">{attendanceRate}% Rate</p>
          </div>

          <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm text-center">
            <p className="text-[10px] font-semibold text-amber-600 uppercase">Tardy / Late</p>
            <p className="text-xl font-bold text-amber-700 font-mono">{counts.late}</p>
            <p className="text-[10px] text-amber-600">SMS Sent</p>
          </div>

          <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm text-center">
            <p className="text-[10px] font-semibold text-blue-600 uppercase">Excused</p>
            <p className="text-xl font-bold text-blue-700 font-mono">{counts.excused}</p>
            <p className="text-[10px] text-blue-600">Clinic Notice</p>
          </div>

          <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm text-center">
            <p className="text-[10px] font-semibold text-rose-600 uppercase">Unexcused</p>
            <p className="text-xl font-bold text-rose-700 font-mono">{counts.absent}</p>
            <p className="text-[10px] text-rose-600">Action Req.</p>
          </div>
        </div>

        {/* Bento Grid: Left Roster (8 cols) + Right Verification & Telecom (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT: Attendance Roster Table (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 flex items-center justify-between border-b border-slate-200 bg-slate-50/70">
                <h3 className="text-sm font-bold text-slate-900">
                  Section {selectedSection} Attendance Register
                </h3>
                <span className="text-xs text-slate-500 font-mono">
                  {selectedPeriod}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-100/70 text-slate-600 font-semibold uppercase tracking-wider text-[11px] border-b border-slate-200">
                      <th className="py-3 px-3">Student Name</th>
                      <th className="py-3 px-3">Roll ID</th>
                      <th className="py-3 px-3">Turnstile Check-In</th>
                      <th className="py-3 px-4 text-center">Attendance State</th>
                      <th className="py-3 px-3 text-center">SMS Alert</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800">
                    {filteredRoster.map((r) => (
                      <tr key={r.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3 px-3">
                          <div className="flex items-center gap-2.5">
                            <img
                              src={r.avatar}
                              alt={r.nameEn}
                              className="w-8 h-8 rounded-lg object-cover border border-slate-200 shrink-0"
                            />
                            <div>
                              <p className="font-bold text-slate-900">{r.nameEn}</p>
                              <p className="text-[10px] text-slate-500 font-title">{r.nameAm}</p>
                            </div>
                          </div>
                        </td>

                        <td className="py-3 px-3 font-mono text-slate-600">{r.rollNo}</td>

                        <td className="py-3 px-3 font-mono text-[11px]">
                          {r.turnstileTime !== "—" ? (
                            <span className="text-slate-800 font-medium">{r.turnstileTime}</span>
                          ) : (
                            <span className="text-slate-400 italic">No RFID Scan</span>
                          )}
                        </td>

                        {/* Attendance State Selector Buttons */}
                        <td className="py-3 px-4 text-center">
                          <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50 gap-0.5">
                            <button
                              onClick={() => updateStatus(r.id, "Present")}
                              className={`px-2 py-1 rounded text-[10px] font-bold transition-colors ${
                                r.status === "Present"
                                  ? "bg-emerald-600 text-white shadow-sm"
                                  : "text-slate-600 hover:text-slate-900"
                              }`}
                            >
                              Present
                            </button>
                            <button
                              onClick={() => updateStatus(r.id, "Late")}
                              className={`px-2 py-1 rounded text-[10px] font-bold transition-colors ${
                                r.status === "Late"
                                  ? "bg-amber-600 text-white shadow-sm"
                                  : "text-slate-600 hover:text-slate-900"
                              }`}
                            >
                              Late
                            </button>
                            <button
                              onClick={() => updateStatus(r.id, "Excused")}
                              className={`px-2 py-1 rounded text-[10px] font-bold transition-colors ${
                                r.status === "Excused"
                                  ? "bg-blue-600 text-white shadow-sm"
                                  : "text-slate-600 hover:text-slate-900"
                              }`}
                            >
                              Excused
                            </button>
                            <button
                              onClick={() => updateStatus(r.id, "Absent")}
                              className={`px-2 py-1 rounded text-[10px] font-bold transition-colors ${
                                r.status === "Absent"
                                  ? "bg-rose-600 text-white shadow-sm"
                                  : "text-slate-600 hover:text-slate-900"
                              }`}
                            >
                              Absent
                            </button>
                          </div>
                          {r.excuseReason && (
                            <p className="text-[10px] text-blue-600 mt-1 italic">{r.excuseReason}</p>
                          )}
                        </td>

                        <td className="py-3 px-3 text-center">
                          {r.smsSent ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-semibold border border-emerald-200">
                              <Smartphone className="w-3 h-3" /> Dispatched
                            </span>
                          ) : (
                            <span className="text-[10px] text-slate-400">—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-3 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex items-center justify-between">
                <span>Total Roster Count: {filteredRoster.length} students</span>
                <span className="font-mono text-slate-400">INSA Turnstile Sync ID: TURN-AA-990</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Certification & Telecom Gateway (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Teacher Certification Stamp Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="border-b border-slate-100 pb-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  Homeroom Roll Call Certification
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Official statutory daily record for Section {selectedSection}.
                </p>
              </div>

              <div className="space-y-2 text-xs text-slate-600">
                <div className="flex items-center justify-between py-1 border-b border-slate-100">
                  <span>Homeroom Advisor:</span>
                  <span className="font-bold text-slate-900">W/ro Rahel Solomon</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-slate-100">
                  <span>Staff ID:</span>
                  <span className="font-mono text-slate-800">TEA-ET-0388</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-slate-100">
                  <span>Certification Status:</span>
                  <span className={`font-semibold ${isCertified ? "text-emerald-700" : "text-amber-600"}`}>
                    {isCertified ? "Locked & Signed" : "Pending Sign-Off"}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsCertified(true);
                  alert("Attendance certified and locked with INSA digital signature!");
                }}
                disabled={isCertified}
                className={`w-full py-2.5 rounded-lg text-xs font-bold shadow-sm transition-colors flex items-center justify-center gap-2 ${
                  isCertified
                    ? "bg-emerald-50 text-emerald-800 border border-emerald-200 cursor-default"
                    : "bg-blue-600 hover:bg-blue-700 text-white"
                }`}
              >
                {isCertified ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Certified with INSA Signature</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Certify & Lock Daily Roll Call</span>
                  </>
                )}
              </button>
            </div>

            {/* Ethio Telecom SMS Gateway Status Widget */}
            <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-sm space-y-3 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-emerald-400" />
                  Ethio Telecom Gateway Dispatch
                </h4>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  GATEWAY UP
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                Automated SMS alerts dispatched to guardians of students marked as <strong>Late</strong> or <strong>Unexcused Absent</strong> within 15 minutes of turnstile close.
              </p>

              <div className="p-3 bg-slate-800 rounded-xl border border-slate-700 space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Today Dispatched:</span>
                  <span className="font-mono font-bold text-white">2 SMS Alerts</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Delivery Confirmation:</span>
                  <span className="font-mono text-emerald-400 font-semibold">100% Handshake</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
