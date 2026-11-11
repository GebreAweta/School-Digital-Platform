"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Bell,
  CheckCircle2,
  Clock,
  AlertCircle,
  CreditCard,
  ChevronRight,
  Filter,
  CheckCheck,
  UserCheck,
  Award,
  ArrowRight
} from "lucide-react";

interface ParentAlert {
  id: string;
  childName: string;
  category: "GATE" | "GRADE" | "FEE" | "DISCIPLINE" | "CAMPUS";
  titleEn: string;
  titleAm: string;
  bodyEn: string;
  timestamp: string;
  isRead: boolean;
  actionLink?: string;
}

const mockParentAlerts: ParentAlert[] = [
  {
    id: "PA-01",
    childName: "Abebe Bekele",
    category: "GATE",
    titleEn: "Campus Gate Arrival Verified: Abebe Bekele",
    titleAm: "የተማሪ መግቢያ ማረጋገጫ፡ አበበ በቀለ",
    bodyEn: "Abebe scanned RFID card at Lower Campus Gate A (Turnstile #03) at 07:54 AM. Arrival is punctual.",
    timestamp: "1 hour ago",
    isRead: false,
    actionLink: "/parent/children/child-1/attendance",
  },
  {
    id: "PA-02",
    childName: "Abebe Bekele",
    category: "FEE",
    titleEn: "Semester II Tuition Invoice Ready: 3,450 ETB",
    titleAm: "የሁለተኛ ሰሚስተር የትምህርት ክፍያ መጠየቂያ",
    bodyEn: "Tranche 2 tuition invoice is due on Megabit 30. Settle directly through Telebirr or CBE Birr.",
    timestamp: "Yesterday",
    isRead: false,
    actionLink: "/parent/fees",
  },
  {
    id: "PA-03",
    childName: "Bilen Bekele",
    category: "GRADE",
    titleEn: "Preparatory Physics Mid Lab Mark Published",
    titleAm: "የመሰናዶ ፊዚክስ የላቦራቶሪ ውጤት ይፋ ሆነ",
    bodyEn: "Dr. Solomon Kebede recorded continuous assessment score: 14.8 / 15.0 (A+). Outstanding performance.",
    timestamp: "2 days ago",
    isRead: true,
    actionLink: "/parent/children/child-2/grades",
  },
  {
    id: "PA-04",
    childName: "All Children",
    category: "CAMPUS",
    titleEn: "Semester II Parent-Teacher Conference (PTC)",
    titleAm: "የወላጆች እና መምህራን የጋራ ውይይት",
    bodyEn: "School-wide consultative session will take place on Megabit 29, 2018 E.C. in the Main Auditorium starting at 09:00 AM.",
    timestamp: "3 days ago",
    isRead: true,
    actionLink: "/parent/events",
  },
];

export default function ParentNotificationsPage() {
  const [alerts, setAlerts] = useState<ParentAlert[]>(mockParentAlerts);
  const [filterChild, setFilterChild] = useState("ALL");

  const markAllRead = () => {
    setAlerts((prev) => prev.map((a) => ({ ...a, isRead: true })));
  };

  const toggleRead = (id: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, isRead: !a.isRead } : a)));
  };

  const filtered = alerts.filter(
    (a) => filterChild === "ALL" || a.childName === filterChild || a.childName === "All Children"
  );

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
            <span className="font-semibold text-slate-800">
              Screen 72: Guardian Emergency &amp; Academic Alerts
            </span>
          </nav>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Guardian Notification Feed
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-[#1D4ED8] border border-blue-200">
              {alerts.filter((a) => !a.isRead).length} New Alerts
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Real-time biometric turnstile notifications, published grades, and fee payment receipts.
          </p>
        </div>

        <button
          onClick={markAllRead}
          className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs shadow-sm transition-colors flex items-center gap-1.5"
        >
          <CheckCheck className="w-4 h-4 text-slate-500" />
          Mark All Read
        </button>
      </div>

      {/* Child Context Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-semibold">
        {[
          { key: "ALL", label: "All Children Alerts" },
          { key: "Abebe Bekele", label: "Abebe Bekele (10-A)" },
          { key: "Bilen Bekele", label: "Bilen Bekele (12-A)" },
        ].map((btn) => (
          <button
            key={btn.key}
            onClick={() => setFilterChild(btn.key)}
            className={`px-3.5 py-2 rounded-xl transition-all ${
              filterChild === btn.key
                ? "bg-[#1D4ED8] text-white shadow-sm"
                : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Alerts Stream */}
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
                <span className="font-bold text-xs text-[#1D4ED8] bg-blue-50 px-2 py-0.5 rounded">
                  {item.childName}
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
              {item.actionLink && (
                <Link
                  href={item.actionLink}
                  className="px-3.5 py-1.5 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs inline-flex items-center gap-1 shadow-sm transition-colors"
                >
                  View Details
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
              <button
                onClick={() => toggleRead(item.id)}
                className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-semibold transition-colors"
              >
                {item.isRead ? "Unread" : "Dismiss"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
