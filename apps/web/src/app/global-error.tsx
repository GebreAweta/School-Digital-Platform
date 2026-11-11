"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertOctagon, RotateCcw, Home } from "lucide-react";

export default function GlobalErrorRoot({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Root global error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen bg-[#FAF8FF] text-[#0F172A] flex flex-col items-center justify-center p-6 text-center font-sans">
        <div className="max-w-md w-full space-y-6">
          <div className="w-20 h-20 rounded-3xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center mx-auto shadow-sm">
            <AlertOctagon className="w-10 h-10" />
          </div>

          <div className="space-y-1.5">
            <div className="text-3xl font-black text-slate-900 tracking-tight">
              500 • System Outage
            </div>
            <h2 className="text-sm font-bold text-amber-700">
              የስርዓት መቆራረጥ አጋጥሟል (Server Outage)
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed pt-1">
              An unexpected error occurred while communicating with the central campus node.
            </p>
          </div>

          <div className="p-4 bg-white rounded-2xl border border-slate-200/90 shadow-sm text-xs space-y-2 text-left">
            <div className="flex justify-between">
              <span className="text-slate-500">Incident Reference:</span>
              <span className="font-mono font-bold text-slate-900">#INC-2026-9941</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Local Node Status:</span>
              <span className="text-emerald-600 font-bold">Edge SQLite Cache Intact</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => reset()}
              className="px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs shadow-md transition-colors inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              Retry Request
            </button>
            <Link
              href="/"
              className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs shadow-sm transition-colors inline-flex items-center gap-1.5"
            >
              <Home className="w-4 h-4" />
              Return Home
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
