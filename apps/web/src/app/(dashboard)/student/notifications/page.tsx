"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Bell,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileText,
  ChevronRight,
  Filter,
  CheckCheck,
  Calendar,
  Sparkles,
  Layers,
  ArrowRight
} from "lucide-react";

interface StudentNotification {
  id: string;
  titleEn: string;
  titleAm: string;
  bodyEn: string;
  category: "EXAM" | "ASSIGNMENT" | "CAMPUS" | "GRADE";
  timestamp: string;
  isRead: boolean;
  actionLink?: string;
}

const mockNotifications: StudentNotification[] = [
  {
    id: "NOTIF-01",
    titleEn: "Assignment Due Tonight: Rotational Mechanics (PHYS-112)",
    titleAm: "ዛሬ ምሽት የሚጠናቀቅ የቤት ሥራ፡ የላቀ ፊዚክስ",
    bodyEn: "Evaluative Task 04 submission portal closes at 23:59 EAT. Please ensure your PDF scan is uploaded before the deadline.",
    category: "ASSIGNMENT",
    timestamp: "2 hours ago",
    isRead: false,
    actionLink: "/student/assignments/ASG-PHY-112/submit",
  },
  {
    id: "NOTIF-02",
    titleEn: "Official Midterm Chemistry Schedule Released",
    titleAm: "የመካከለኛ ሴሚስተር የኬሚስትሪ ፈተና የጊዜ ሰሌዳ ይፋ ሆነ",
    bodyEn: "Midterm examination will take place on Megabit 26 (09:20 - 10:55 AM) in Hall 3. Bring approved scientific calculators.",
    category: "EXAM",
    timestamp: "Yesterday",
    isRead: false,
    actionLink: "/student/timetable",
  },
  {
    id: "NOTIF-03",
    titleEn: "Grade Published: Mathematics Quiz 1 (MATH-111)",
    titleAm: "ውጤት ይፋ ሆነ፡ የሂሳብ የመጀመሪያ ፈተና",
    bodyEn: "Ato Biruk Tadesse has entered continuous marks. Your score: 10.0 / 10.0 (Grade A+ - High Honors Band).",
    category: "GRADE",
    timestamp: "2 days ago",
    isRead: true,
    actionLink: "/student/grades",
  },
  {
    id: "NOTIF-04",
    titleEn: "National Physics Olympiad Delegation Selection",
    titleAm: "ለሀገር አቀፍ የፊዚክስ ኦሊምፒያድ ውድድር የተደረገ ምርጫ",
    bodyEn: "Congratulations! You have been selected to represent Addis Model School at Hawassa University. Parental consent form has been dispatched to your guardian.",
    category: "CAMPUS",
    timestamp: "3 days ago",
    isRead: true,
  },
];

export default function StudentNotificationsPage() {
  const [notifications, setNotifications] = useState<StudentNotification[]>(mockNotifications);
  const [activeTab, setActiveTab] = useState<"ALL" | "UNREAD" | "EXAM" | "ASSIGNMENT">("ALL");

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const toggleRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: !n.isRead } : n))
    );
  };

  const filtered = notifications.filter((n) => {
    if (activeTab === "UNREAD") return !n.isRead;
    if (activeTab === "EXAM") return n.category === "EXAM";
    if (activeTab === "ASSIGNMENT") return n.category === "ASSIGNMENT";
    return true;
  });

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#0F172A] p-4 lg:p-8 space-y-6 font-sans">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EAEDFF] pb-4">
        <div>
          <nav className="text-xs text-slate-500 flex items-center gap-1.5 mb-1">
            <Link href="/student" className="hover:text-[#1D4ED8]">
              Student Portal
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="font-semibold text-slate-800">
              Screen 62: Student Notification Center
            </span>
          </nav>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Notification &amp; Alert Center
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-[#1D4ED8] border border-blue-200">
              {notifications.filter((n) => !n.isRead).length} Unread Alerts
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Real-time curricular broadcasts, deadline reminders, and examination invigilation alerts.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={markAllAsRead}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs shadow-sm transition-colors flex items-center gap-1.5"
          >
            <CheckCheck className="w-4 h-4 text-slate-500" />
            Mark All as Read
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-semibold">
        {[
          { key: "ALL", label: `All Alerts (${notifications.length})` },
          {
            key: "UNREAD",
            label: `Unread (${notifications.filter((n) => !n.isRead).length})`,
          },
          { key: "ASSIGNMENT", label: "Assignments & Due Dates" },
          { key: "EXAM", label: "Examinations & Timetable" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`px-3.5 py-2 rounded-xl transition-all whitespace-nowrap ${
              activeTab === tab.key
                ? "bg-[#1D4ED8] text-white shadow-sm"
                : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Notifications List */}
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
                    item.category === "ASSIGNMENT"
                      ? "bg-rose-100 text-rose-800"
                      : item.category === "EXAM"
                      ? "bg-blue-100 text-blue-800"
                      : item.category === "GRADE"
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-purple-100 text-purple-800"
                  }`}
                >
                  {item.category}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  • {item.timestamp}
                </span>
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
