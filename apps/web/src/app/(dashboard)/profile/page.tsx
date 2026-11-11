"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  User,
  ShieldCheck,
  Mail,
  Phone,
  Globe,
  Camera,
  CheckCircle2,
  Lock,
  Save,
  ChevronRight,
  Sparkles,
  Smartphone
} from "lucide-react";

export default function UserProfilePage() {
  const [nameEn, setNameEn] = useState("Dr. Solomon Tefera Gizaw");
  const [nameAm, setNameAm] = useState("ዶ/ር ሰሎሞን ተፈራ ግዛው");
  const [email, setEmail] = useState("s.tefera@addismodel.edu.et");
  const [phone, setPhone] = useState("+251 91 123 4567");
  const [language, setLanguage] = useState<"EN" | "AM">("EN");
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#0F172A] p-4 lg:p-8 space-y-6 font-sans">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EAEDFF] pb-4">
        <div>
          <nav className="text-xs text-slate-500 flex items-center gap-1.5 mb-1">
            <Link href="/admin" className="hover:text-[#1D4ED8]">
              Platform
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="font-semibold text-slate-800">
              Screen 81: User Profile &amp; Sovereign Identity
            </span>
          </nav>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              User Profile &amp; Account Settings
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
              Fayda Verified
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Manage your personal profile, institutional credentials, and bilingual interface preferences.
          </p>
        </div>
      </div>

      {savedSuccess && (
        <div className="bg-emerald-600 text-white text-xs font-medium py-2.5 px-4 rounded-xl flex items-center gap-2 shadow-sm animate-in fade-in">
          <CheckCircle2 className="w-4 h-4" />
          Profile settings saved successfully.
        </div>
      )}

      {/* Main Form Canvas */}
      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Card: Avatar & Quick Info (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 text-center space-y-4">
            <div className="relative inline-block mx-auto">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=80"
                alt="Profile Avatar"
                className="w-28 h-28 rounded-full object-cover mx-auto ring-4 ring-blue-100 shadow-md"
              />
              <button
                type="button"
                className="absolute bottom-1 right-1 p-2 rounded-full bg-[#1D4ED8] text-white hover:bg-[#0037B0] ring-2 ring-white shadow-sm transition-colors"
                title="Change Photo"
              >
                <Camera className="w-4 h-4" />
              </button>
            </div>

            <div>
              <h2 className="text-lg font-extrabold text-slate-900">{nameEn}</h2>
              <p className="text-xs text-slate-500 font-semibold">{nameAm}</p>
              <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#1D4ED8] font-bold text-xs">
                Academic Dean / Principal
              </div>
            </div>

            <div className="p-3 bg-[#FAF8FF] rounded-xl border border-[#EAEDFF] text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Institution:</span>
                <span className="font-semibold text-slate-800">Addis Model Prep School</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">National Fayda ID:</span>
                <span className="font-mono font-bold text-emerald-700">FIN-9912-4401</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Access Scope:</span>
                <span className="font-bold text-slate-900">PRINCIPAL, ADMIN</span>
              </div>
            </div>

            <Link
              href="/settings/security"
              className="w-full py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs inline-flex items-center justify-center gap-1.5 shadow-sm transition-colors"
            >
              <Lock className="w-3.5 h-3.5 text-slate-500" />
              Security &amp; 2FA Settings
            </Link>
          </div>
        </div>

        {/* Right Card: Personal Data & Language Toggles (8 Cols) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-5">
            <h2 className="text-base font-extrabold text-slate-900 border-b border-slate-100 pb-3">
              Personal Credentials &amp; Contact
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Full Name (English) *</label>
                <input
                  type="text"
                  required
                  value={nameEn}
                  onChange={(e) => setNameEn(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-white"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Full Name (Amharic / አማርኛ) *
                </label>
                <input
                  type="text"
                  required
                  value={nameAm}
                  onChange={(e) => setNameAm(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-white"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Institutional Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-white"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Mobile Number (Fayda Linked) *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-white"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-3">
              <h3 className="text-xs font-bold text-slate-900">
                Preferred Display Language &amp; Calendar
              </h3>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <button
                  type="button"
                  onClick={() => setLanguage("EN")}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    language === "EN"
                      ? "bg-blue-50 border-[#1D4ED8] ring-2 ring-[#1D4ED8]/20"
                      : "border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="font-bold text-slate-900">English (UK / US)</div>
                  <div className="text-[11px] text-slate-500">
                    Gregorian &amp; Ge&apos;ez Dual Date Mode
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setLanguage("AM")}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    language === "AM"
                      ? "bg-blue-50 border-[#1D4ED8] ring-2 ring-[#1D4ED8]/20"
                      : "border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="font-bold text-slate-900">አማርኛ (Amharic)</div>
                  <div className="text-[11px] text-slate-500">
                    የኢትዮጵያ 13 ወራት የዘመን አቆጣጠር
                  </div>
                </button>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-md transition-colors"
              >
                <Save className="w-4 h-4" />
                Save Profile Changes
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
