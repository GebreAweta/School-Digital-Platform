"use client";

import React from "react";
import Link from "next/link";
import { ShieldAlert, ArrowLeft, Home, Lock, ShieldCheck } from "lucide-react";

export default function ForbiddenPage() {
  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#0F172A] flex flex-col items-center justify-center p-6 text-center font-sans">
      <div className="max-w-md w-full space-y-6">
        <div className="w-20 h-20 rounded-3xl bg-red-50 text-red-600 border border-red-200 flex items-center justify-center mx-auto shadow-sm">
          <ShieldAlert className="w-10 h-10" />
        </div>

        <div className="space-y-1.5">
          <div className="text-3xl font-black text-slate-900 tracking-tight">
            403 • Access Forbidden
          </div>
          <h2 className="text-sm font-bold text-red-600">
            ፈቃድ የለዎትም (Unauthorized Resource Boundary)
          </h2>
          <p className="text-xs text-slate-500 leading-relaxed pt-1">
            Your current account role does not have the cryptographic entitlements required to
            access this institutional partition. School tenant isolation is enforced under FDRE MoE
            security regulations.
          </p>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-slate-200/90 shadow-sm text-left text-xs space-y-2">
          <div className="flex items-center gap-2 text-slate-700 font-bold">
            <Lock className="w-4 h-4 text-[#1D4ED8]" />
            Tenant Security Boundary
          </div>
          <p className="text-[11px] text-slate-500">
            If you believe your role has been misconfigured, contact your School Administrator or
            Academic Dean to request permission elevation.
          </p>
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
            Authorized Portal
          </Link>
        </div>
      </div>
    </div>
  );
}
