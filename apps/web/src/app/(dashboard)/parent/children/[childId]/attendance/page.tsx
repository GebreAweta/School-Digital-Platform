"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Calendar,
  CheckCircle2,
  Clock,
  AlertTriangle,
  UploadCloud,
  ChevronRight,
  ShieldCheck,
  Filter,
  ArrowLeft,
  X
} from "lucide-react";

export default function ParentChildAttendancePage() {
  const params = useParams();
  const childId = (params?.childId as string) || "child-1";

  const [filter, setFilter] = useState<"ALL" | "PRESENT" | "LATE" | "EXCUSED">("ALL");
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  const mockLogs = [
    {
      dateEc: "Megabit 27, 2018 E.C.",
      dateGc: "April 3, 2026",
      dayOfWeek: "Friday (አርብ)",
      status: "PRESENT",
      gateTime: "07:54 AM",
      gateLocation: "Lower Gate A • Turnstile #03",
      notes: "On-time arrival",
    },
    {
      dateEc: "Megabit 26, 2018 E.C.",
      dateGc: "April 2, 2026",
      dayOfWeek: "Thursday (ሐሙስ)",
      status: "PRESENT",
      gateTime: "07:48 AM",
      gateLocation: "Lower Gate A • Turnstile #03",
      notes: "On-time arrival",
    },
    {
      dateEc: "Megabit 25, 2018 E.C.",
      dateGc: "April 1, 2026",
      dayOfWeek: "Wednesday (ረቡዕ)",
      status: "PRESENT",
      gateTime: "07:58 AM",
      gateLocation: "Lower Gate A • Turnstile #03",
      notes: "On-time arrival",
    },
    {
      dateEc: "Megabit 24, 2018 E.C.",
      dateGc: "March 31, 2026",
      dayOfWeek: "Tuesday (ማክሰኞ)",
      status: "LATE",
      gateTime: "08:35 AM",
      gateLocation: "Main Gate • Bus Drop-off",
      notes: "Traffic delay on Ring Road route #04",
    },
    {
      dateEc: "Megabit 19, 2018 E.C.",
      dateGc: "March 26, 2026",
      dayOfWeek: "Thursday (ሐሙስ)",
      status: "EXCUSED",
      gateTime: "—",
      gateLocation: "—",
      notes: "Medical Excusal note verified #PET-8812",
    },
  ];

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNotification("Medical excusal certificate submitted to Academic Dean for approval.");
    setIsUploadOpen(false);
    setTimeout(() => setNotification(null), 4000);
  };

  const filtered = mockLogs.filter((l) => (filter === "ALL" ? true : l.status === filter));

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#0F172A] p-4 lg:p-8 space-y-6 font-sans">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EAEDFF] pb-4">
        <div>
          <nav className="text-xs text-slate-500 flex items-center gap-1.5 mb-1">
            <Link href="/parent" className="hover:text-[#1D4ED8]">
              Guardian Portal
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <Link href={`/parent/children/${childId}`} className="hover:text-[#1D4ED8]">
              Child Dossier
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="font-semibold text-slate-800">
              Screen 67: Ward Attendance &amp; Biometric Gate Records
            </span>
          </nav>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Biometric Attendance &amp; Turnstile Log
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
              98.2% Term Rate
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Continuous RFID card &amp; facial biometric turnstile synchronization with school gate.
          </p>
        </div>

        <button
          onClick={() => setIsUploadOpen(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs shadow-sm transition-colors"
        >
          <UploadCloud className="w-4 h-4" />
          Submit Medical Absence Slip
        </button>
      </div>

      {notification && (
        <div className="bg-emerald-600 text-white text-xs font-medium py-2.5 px-4 rounded-xl flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            {notification}
          </div>
          <button onClick={() => setNotification(null)} className="text-white hover:text-emerald-100">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm text-center">
          <div className="text-xl font-black text-slate-900">42 Days</div>
          <div className="text-[11px] font-semibold text-slate-500 uppercase mt-0.5">
            Semester II Total
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm text-center">
          <div className="text-xl font-black text-emerald-600">40 Days</div>
          <div className="text-[11px] font-semibold text-slate-500 uppercase mt-0.5">Present</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm text-center">
          <div className="text-xl font-black text-amber-600">1 Day</div>
          <div className="text-[11px] font-semibold text-slate-500 uppercase mt-0.5">Late</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm text-center">
          <div className="text-xl font-black text-blue-600">1 Day</div>
          <div className="text-[11px] font-semibold text-slate-500 uppercase mt-0.5">
            Excused (Medical)
          </div>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-[#EAEDFF] bg-[#FAF8FF] flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-slate-900">
            Turnstile Arrival History (Megabit 2018 E.C.)
          </h2>
          <div className="flex items-center gap-1.5 text-xs font-semibold">
            {(["ALL", "PRESENT", "LATE", "EXCUSED"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setFilter(m)}
                className={`px-3 py-1.5 rounded-xl transition-all ${
                  filter === m
                    ? "bg-[#1D4ED8] text-white shadow-sm"
                    : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                <th className="py-3 px-4">Date (Ge&apos;ez / GC)</th>
                <th className="py-3 px-3">Day</th>
                <th className="py-3 px-3 text-center">Time</th>
                <th className="py-3 px-3 text-center">Status</th>
                <th className="py-3 px-4">Gate Location &amp; Turnstile</th>
                <th className="py-3 px-4">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((log, idx) => (
                <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-bold text-slate-900">{log.dateEc}</div>
                    <div className="text-[11px] text-slate-500">{log.dateGc}</div>
                  </td>
                  <td className="py-3 px-3 font-medium text-slate-700">{log.dayOfWeek}</td>
                  <td className="py-3 px-3 text-center font-mono font-bold text-slate-900">
                    {log.gateTime}
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full font-bold text-[11px] ${
                        log.status === "PRESENT"
                          ? "bg-emerald-100 text-emerald-800"
                          : log.status === "LATE"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {log.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-700">{log.gateLocation}</td>
                  <td className="py-3 px-4 text-slate-600">{log.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Medical Slip Modal */}
      {isUploadOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">Submit Absence Medical Slip</h3>
              <button
                onClick={() => setIsUploadOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="space-y-4 mt-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Absence Date (Ge&apos;ez) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Megabit 28, 2018 E.C."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Medical Institution / Clinic Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Bethezatha Hospital"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                />
              </div>

              <div className="border-2 border-dashed border-slate-300 rounded-xl p-4 text-center bg-slate-50 cursor-pointer">
                <UploadCloud className="w-6 h-6 text-slate-400 mx-auto mb-1" />
                <span className="font-semibold text-slate-700 block">Upload Stamped Certificate</span>
                <span className="text-[10px] text-slate-400">PDF, JPG, PNG up to 10MB</span>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsUploadOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold"
                >
                  Submit for Approval
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
