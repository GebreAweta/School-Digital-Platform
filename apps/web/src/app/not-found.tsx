"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Home, Compass, Search, ShieldAlert } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#0F172A] flex flex-col items-center justify-center p-6 text-center font-sans">
      <div className="max-w-md w-full space-y-6">
        <div className="relative inline-block">
          <div className="text-8xl font-black text-[#1D4ED8] tracking-tighter">
            404
          </div>
          <span className="absolute -top-2 -right-4 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
            Resource Missing
          </span>
        </div>

        <div className="space-y-1.5">
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Page Not Found • ገጹ አልተገኘም
          </h1>
          <p className="text-xs text-slate-500 leading-relaxed">
            The page or scholastic resource you are looking for does not exist, has been archived,
            or requires tenant clearance.
          </p>
        </div>

        {/* Role Quick Navigation Shortcuts */}
        <div className="p-4 bg-white rounded-2xl border border-slate-200/90 shadow-sm text-xs space-y-2 text-left">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Navigate to Authorized Portal:
          </span>
          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/admin"
              className="p-2 rounded-lg bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-[#1D4ED8] font-semibold transition-colors flex items-center gap-1.5"
            >
              <Compass className="w-3.5 h-3.5" />
              Admin Portal
            </Link>
            <Link
              href="/teacher"
              className="p-2 rounded-lg bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-[#1D4ED8] font-semibold transition-colors flex items-center gap-1.5"
            >
              <Compass className="w-3.5 h-3.5" />
              Teacher Hub
            </Link>
            <Link
              href="/student"
              className="p-2 rounded-lg bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-[#1D4ED8] font-semibold transition-colors flex items-center gap-1.5"
            >
              <Compass className="w-3.5 h-3.5" />
              Student Portal
            </Link>
            <Link
              href="/parent"
              className="p-2 rounded-lg bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-[#1D4ED8] font-semibold transition-colors flex items-center gap-1.5"
            >
              <Compass className="w-3.5 h-3.5" />
              Guardian Portal
            </Link>
          </div>
        </div>

        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => window.history.back()}
            className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs shadow-sm transition-colors inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </button>
          <Link
            href="/"
            className="px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs shadow-md transition-colors inline-flex items-center gap-1.5"
          >
            <Home className="w-4 h-4" />
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
