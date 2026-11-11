"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Bell,
  Mail,
  Smartphone,
  CheckCircle2,
  ChevronRight,
  Save,
  Moon,
  ShieldCheck,
  Radio
} from "lucide-react";

export default function NotificationPreferencesPage() {
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [pushAlerts, setPushAlerts] = useState(true);
  const [quietHours, setQuietHours] = useState(true);

  const [categories, setCategories] = useState({
    academic: true,
    discipline: true,
    finance: true,
    emergency: true,
    attendance: true,
  });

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
            <Link href="/admin/settings" className="hover:text-[#1D4ED8]">
              Settings
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="font-semibold text-slate-800">
              Screen 83: Notification Channels &amp; Delivery Preferences
            </span>
          </nav>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Notification Preferences
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-[#1D4ED8] border border-blue-200">
              SMPP + Push Enabled
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Configure how and when you receive critical educational broadcasts, attendance updates, and exam releases.
          </p>
        </div>
      </div>

      {savedSuccess && (
        <div className="bg-emerald-600 text-white text-xs font-medium py-2.5 px-4 rounded-xl flex items-center gap-2 shadow-sm animate-in fade-in">
          <CheckCircle2 className="w-4 h-4" />
          Notification preferences updated successfully.
        </div>
      )}

      <form onSubmit={handleSave} className="max-w-3xl space-y-6">
        {/* Delivery Channels Card */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4">
          <h2 className="text-base font-extrabold text-slate-900 border-b border-slate-100 pb-3">
            Omnichannel Delivery Rails
          </h2>

          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-100">
              <div className="flex items-center gap-3">
                <Smartphone className="w-5 h-5 text-[#1D4ED8]" />
                <div>
                  <div className="font-bold text-slate-900">
                    Ethio Telecom SMS Gateway (SMPP)
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Direct SMS messages delivered to your registered mobile phone.
                  </div>
                </div>
              </div>
              <input
                type="checkbox"
                checked={smsAlerts}
                onChange={(e) => setSmsAlerts(e.target.checked)}
                className="w-4 h-4 text-[#1D4ED8] rounded border-slate-300 focus:ring-[#1D4ED8]"
              />
            </div>

            <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-100">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-purple-600" />
                <div>
                  <div className="font-bold text-slate-900">Mobile Push Notifications</div>
                  <div className="text-[11px] text-slate-500">
                    Instant alerts dispatched to your active mobile application.
                  </div>
                </div>
              </div>
              <input
                type="checkbox"
                checked={pushAlerts}
                onChange={(e) => setPushAlerts(e.target.checked)}
                className="w-4 h-4 text-[#1D4ED8] rounded border-slate-300 focus:ring-[#1D4ED8]"
              />
            </div>

            <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-100">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-emerald-600" />
                <div>
                  <div className="font-bold text-slate-900">Institutional Email Alerts</div>
                  <div className="text-[11px] text-slate-500">
                    Comprehensive summaries and e-receipt PDF copies sent to your email.
                  </div>
                </div>
              </div>
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
                className="w-4 h-4 text-[#1D4ED8] rounded border-slate-300 focus:ring-[#1D4ED8]"
              />
            </div>
          </div>
        </div>

        {/* Quiet Hours & Policy */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Moon className="w-5 h-5 text-indigo-600" />
              <h2 className="text-base font-extrabold text-slate-900">Quiet Hours Protection</h2>
            </div>
            <input
              type="checkbox"
              checked={quietHours}
              onChange={(e) => setQuietHours(e.target.checked)}
              className="w-4 h-4 text-[#1D4ED8] rounded border-slate-300 focus:ring-[#1D4ED8]"
            />
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            When enabled, non-emergency notifications are silenced between <strong>22:00 and 06:00 EAT</strong>.
            Emergency campus alerts and medical excusal updates bypass quiet hours automatically.
          </p>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-md transition-colors"
          >
            <Save className="w-4 h-4" />
            Save Preferences
          </button>
        </div>
      </form>
    </div>
  );
}
