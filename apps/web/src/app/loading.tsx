import React from "react";

export default function GlobalLoadingSkeleton() {
  return (
    <div className="min-h-screen bg-[#FAF8FF] p-4 lg:p-8 space-y-6 font-sans animate-pulse">
      {/* Top Banner Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EAEDFF] pb-4">
        <div className="space-y-2">
          <div className="h-3.5 w-48 bg-slate-200 rounded-lg" />
          <div className="h-7 w-72 bg-slate-300 rounded-xl" />
          <div className="h-3 w-96 bg-slate-200 rounded-lg" />
        </div>
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-28 bg-slate-200 rounded-xl" />
          <div className="h-9 w-32 bg-slate-300 rounded-xl" />
        </div>
      </div>

      {/* KPI Cards Skeleton Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm space-y-3">
            <div className="flex justify-between items-center">
              <div className="h-3 w-20 bg-slate-200 rounded" />
              <div className="w-8 h-8 rounded-lg bg-slate-100" />
            </div>
            <div className="h-8 w-24 bg-slate-300 rounded-lg" />
            <div className="h-3 w-32 bg-slate-100 rounded" />
          </div>
        ))}
      </div>

      {/* Table / Ledger Skeleton */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden p-6 space-y-4">
        <div className="flex justify-between items-center border-b border-slate-100 pb-4">
          <div className="h-5 w-48 bg-slate-300 rounded-lg" />
          <div className="h-8 w-64 bg-slate-200 rounded-xl" />
        </div>

        <div className="space-y-3 pt-2">
          {[1, 2, 3, 4, 5].map((row) => (
            <div key={row} className="h-12 w-full bg-slate-50 rounded-xl flex items-center justify-between px-4">
              <div className="h-4 w-32 bg-slate-200 rounded" />
              <div className="h-4 w-48 bg-slate-200 rounded" />
              <div className="h-4 w-20 bg-slate-200 rounded" />
              <div className="h-6 w-16 bg-slate-300 rounded-lg" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
