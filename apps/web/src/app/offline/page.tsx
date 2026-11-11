"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  WifiOff,
  RotateCcw,
  HardDrive,
  CheckCircle2,
  Clock,
  ArrowRight,
  Database,
  Radio,
  FileText
} from "lucide-react";

export default function OfflineResiliencePage() {
  const [isChecking, setIsChecking] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleTestConnection = () => {
    setIsChecking(true);
    setStatusMessage(null);
    setTimeout(() => {
      setIsChecking(false);
      setStatusMessage("Edge node reachable. Local SQLite cache fully synchronized with campus LAN.");
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#0F172A] flex flex-col items-center justify-center p-6 text-center font-sans">
      <div className="max-w-lg w-full space-y-6">
        <div className="w-20 h-20 rounded-3xl bg-blue-50 text-[#1D4ED8] border border-blue-200 flex items-center justify-center mx-auto shadow-sm">
          <WifiOff className="w-10 h-10 text-[#1D4ED8]" />
        </div>

        <div className="space-y-1.5">
          <div className="text-3xl font-black text-slate-900 tracking-tight">
            Sovereign Offline Resilience Mode
          </div>
          <h2 className="text-sm font-bold text-[#1D4ED8]">
            ከመስመር ውጭ የአካባቢ ማከማቻ (Local Edge Mesh Active)
          </h2>
          <p className="text-xs text-slate-500 leading-relaxed pt-1">
            Internet connection to external gateways is temporarily unavailable. EduNexus has
            automatically switched to Campus Edge Local Storage Node #ET-011.
          </p>
        </div>

        {statusMessage && (
          <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl text-xs font-medium border border-emerald-200 flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            {statusMessage}
          </div>
        )}

        {/* Local Storage Telemetry Card */}
        <div className="p-5 bg-white rounded-2xl border border-slate-200/90 shadow-sm text-left text-xs space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="font-bold text-slate-900 flex items-center gap-1.5">
              <Database className="w-4 h-4 text-[#1D4ED8]" />
              Edge SQLite Cache Status
            </span>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
              OPERATIONAL
            </span>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between">
              <span className="text-slate-500">Cached Lecture Slides &amp; Books:</span>
              <span className="font-bold text-slate-800">142 Files Available</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Local Roster Database:</span>
              <span className="font-bold text-slate-800">1,240 Enrolled Scholars</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Pending Outbox Writes:</span>
              <span className="font-bold text-amber-600">3 Attendance Records Queued</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-3">
          <button
            onClick={handleTestConnection}
            disabled={isChecking}
            className="px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs shadow-md transition-colors inline-flex items-center gap-1.5 disabled:opacity-50"
          >
            <RotateCcw className={`w-4 h-4 ${isChecking ? "animate-spin" : ""}`} />
            {isChecking ? "Probing Edge Node..." : "Test Connection"}
          </button>
          <Link
            href="/student/learning-materials"
            className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs shadow-sm transition-colors inline-flex items-center gap-1.5"
          >
            <FileText className="w-4 h-4 text-slate-500" />
            Browse Offline Vault
          </Link>
        </div>
      </div>
    </div>
  );
}
