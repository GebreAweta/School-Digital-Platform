"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  ChevronRight,
  Filter,
  Users,
  Sparkles,
  Award
} from "lucide-react";

interface SchoolEvent {
  id: string;
  titleEn: string;
  titleAm: string;
  dateEc: string;
  dateGc: string;
  timeRange: string;
  location: string;
  category: "ACADEMIC" | "CONFERENCE" | "SPORTS" | "HOLIDAY";
  description: string;
  isMandatoryForParents: boolean;
  rsvpConfirmed: boolean;
}

const mockEvents: SchoolEvent[] = [
  {
    id: "EV-01",
    titleEn: "Semester II Parent-Teacher Consultative Conference (PTC)",
    titleAm: "የሁለተኛ ሰሚስተር የወላጆች እና መምህራን ጉባዔ",
    dateEc: "Megabit 29, 2018 E.C.",
    dateGc: "April 7, 2026",
    timeRange: "09:00 AM - 12:30 PM",
    location: "Main Campus Auditorium",
    category: "CONFERENCE",
    description: "One-on-one academic consultation with homeroom and subject teachers to review continuous marks and national exam readiness.",
    isMandatoryForParents: true,
    rsvpConfirmed: true,
  },
  {
    id: "EV-02",
    titleEn: "Midterm Examination Invigilation Window",
    titleAm: "የመካከለኛ ሴሚስተር ፈተናዎች ወቅት",
    dateEc: "Megabit 26 – Megabit 28, 2018 E.C.",
    dateGc: "April 4 – April 6, 2026",
    timeRange: "08:30 AM - 12:00 PM Daily",
    location: "Academic Block Halls 1 - 4",
    category: "ACADEMIC",
    description: "Formal continuous assessment testing for all Grade 9–12 subjects.",
    isMandatoryForParents: false,
    rsvpConfirmed: false,
  },
  {
    id: "EV-03",
    titleEn: "Annual High School Science Fair & Robotics Exhibition",
    titleAm: "ዓመታዊ የሳይንስ እና ሮቦቲክስ አውደ-ርዕይ",
    dateEc: "Miyazya 12, 2018 E.C.",
    dateGc: "April 20, 2026",
    timeRange: "10:00 AM - 04:00 PM",
    location: "Science Complex & Football Field",
    category: "SPORTS",
    description: "Student innovation project presentations, IoT prototypes, and chemistry live demonstrations.",
    isMandatoryForParents: false,
    rsvpConfirmed: false,
  },
];

export default function ParentEventsPage() {
  const [events, setEvents] = useState<SchoolEvent[]>(mockEvents);

  const toggleRsvp = (id: string) => {
    setEvents((prev) =>
      prev.map((e) => (e.id === id ? { ...e, rsvpConfirmed: !e.rsvpConfirmed } : e))
    );
  };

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
              Screen 74: Campus Events &amp; 13-Month School Calendar
            </span>
          </nav>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              School Events &amp; Academic Calendar
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-[#1D4ED8] border border-blue-200">
              2018 E.C. (2025/26 G.C.)
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Parent conferences, examination windows, sports meets, and national public holidays.
          </p>
        </div>
      </div>

      {/* Events List */}
      <div className="space-y-4">
        {events.map((ev) => (
          <div
            key={ev.id}
            className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6 hover:shadow-md transition-shadow"
          >
            <div className="space-y-2 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-xs text-[#1D4ED8] bg-blue-50 px-2.5 py-1 rounded-lg">
                  {ev.dateEc} ({ev.dateGc})
                </span>
                <span className="text-xs font-medium text-slate-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  {ev.timeRange}
                </span>
                <span className="text-xs font-medium text-slate-500 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {ev.location}
                </span>
                {ev.isMandatoryForParents && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">
                    Mandatory Guardian Attendance
                  </span>
                )}
              </div>

              <h3 className="text-base font-bold text-slate-900">{ev.titleEn}</h3>
              <p className="text-xs text-slate-500 font-medium">{ev.titleAm}</p>
              <p className="text-xs text-slate-600 leading-relaxed pt-1">{ev.description}</p>
            </div>

            <div className="shrink-0 flex items-center gap-3">
              {ev.isMandatoryForParents && (
                <button
                  onClick={() => toggleRsvp(ev.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 ${
                    ev.rsvpConfirmed
                      ? "bg-emerald-600 text-white hover:bg-emerald-700"
                      : "bg-[#1D4ED8] text-white hover:bg-[#0037B0]"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {ev.rsvpConfirmed ? "RSVP Confirmed" : "Confirm Attendance"}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
