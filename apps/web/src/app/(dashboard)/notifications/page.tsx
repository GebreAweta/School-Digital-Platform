"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Bell,
  CheckCheck,
  CheckCircle2,
  Clock,
  Filter,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  AlertCircle,
  Calendar,
  CreditCard,
  MessageSquare
} from "lucide-react";

interface GlobalNotification {
  id: string;
  category: "ACADEMIC" | "FINANCE" | "SECURITY" | "CAMPUS";
  titleEn: string;
  titleAm: string;
  bodyEn: string;
  timestamp: string;
  isRead: boolean;
  actionUrl?: string;
}

const mockNotifications: GlobalNotification[] = [
  {
    id: "GN-01",
    category: "SECURITY",
    titleEn: "New Biometric Session Authenticated",
    titleAm: "አዲስ የባዮሜትሪክ መግቢያ ተመዝግቧል",
    bodyEn: "Your account was accessed via Mobile App (Android 14) from Bole Sub-City, Addis Ababa.",
    timestamp: "15m ago",
    isRead: false,
    actionUrl: "/settings/security",
  },
  {
    id: "GN-02",
    category: "ACADEMIC",
    titleEn: "Continuous Marks Matrix Finalized: Section 11-B",
    titleAm: "የ11-ለ ክፍል የውጤት መዝገብ ጸድቋል",
    bodyEn: "Dr. Ermias Kebede submitted Midterm Physics results for departmental peer-review.",
    timestamp: "1h ago",
    isRead: false,
    actionUrl: "/teacher/marks",
  },
  {
    id: "GN-03",
    category: "FINANCE",
    titleEn: "Telebirr Gateway Settlement Cleared",
    titleAm: "የቴሌብር የክፍያ ማረጋገጫ ተጠናቋል",
    bodyEn: "Invoice #INV-2018-0112 (4,200 ETB) reconciled and tax-compliant e-receipt generated.",
    timestamp: "Yesterday",
    isRead: true,
    actionUrl: "/parent/fees",
  },
  {
    id: "GN-04",
    category: "CAMPUS",
    titleEn: "Campus Mesh Network Edge Node Active",
    titleAm: "የትምህርት ቤቱ የሜሽ ኔትወርክ እየሰራ ነው",
    bodyEn: "Local caching node #ET-011 synchronized all Grade 9–12 textbooks for offline access.",
    timestamp: "2 days ago",
    isRead: true,
    actionUrl: "/offline",
  },
];

export default function GlobalNotificationsPage() {
  const [notifications, setNotifications] = useState<GlobalNotification[]>(mockNotifications);
  const [filterCat, setFilterCat] = useState("ALL");

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const toggleRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: !n.isRead } : n))
    );
  };

  const filtered = notifications.filter(
    (n) => filterCat === "ALL" || n.category === filterCat
  );

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#0F172A] p-4 lg:p-8 space-y-6 font-sans">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EAEDFF] pb-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Notification Center
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-[#1D4ED8] border border-blue-200">
              {notifications.filter((n) => !n.isRead).length} Unread
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Omnichannel broadcast stream, security alerts, and curricular updates.
          </p>
        </div>

        <button
          onClick={markAllRead}
          className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs shadow-sm transition-colors flex items-center gap-1.5"
        >
          <CheckCheck className="w-4 h-4 text-slate-500" />
          Mark All as Read
        </button>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-semibold">
        {["ALL", "SECURITY", "ACADEMIC", "FINANCE", "CAMPUS"].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCat(cat)}
            className={`px-3.5 py-2 rounded-xl transition-all ${
              filterCat === cat
                ? "bg-[#1D4ED8] text-white shadow-sm"
                : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
            }`}
          >
            {cat === "ALL" ? "All Notifications" : cat}
          </button>
        ))}
      </div>

      {/* Notification Stream */}
      <div className="space-y-3">
        {filtered.map((item) => (
          <div
            key={item.id}
            className={`bg-white rounded-2xl border p-5 shadow-sm transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              !item.isRead ? "border-l-4 border-l-[#1D4ED8] border-slate-200/90" : "border-slate-200/80 opacity-90"
            }`}
          >
            <div className="space-y-1 flex-1">
              <div className="flex items-center gap-2">
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                    item.category === "SECURITY"
                      ? "bg-red-100 text-red-800"
                      : item.category === "ACADEMIC"
                      ? "bg-blue-100 text-blue-800"
                      : item.category === "FINANCE"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-emerald-100 text-emerald-800"
                  }`}
                >
                  {item.category}
                </span>
                <span className="text-xs text-slate-400 font-medium">• {item.timestamp}</span>
                {!item.isRead && (
                  <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                )}
              </div>

              <h3 className="text-sm font-bold text-slate-900 leading-snug">
                {item.titleEn}
              </h3>
              <p className="text-xs text-slate-500 font-medium">{item.titleAm}</p>
              <p className="text-xs text-slate-600 leading-relaxed pt-1">{item.bodyEn}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {item.actionUrl && (
                <Link
                  href={item.actionUrl}
                  className="px-3.5 py-1.5 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs inline-flex items-center gap-1 shadow-sm transition-colors"
                >
                  View
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
              <button
                onClick={() => toggleRead(item.id)}
                className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-semibold transition-colors"
              >
                {item.isRead ? "Mark Unread" : "Dismiss"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
