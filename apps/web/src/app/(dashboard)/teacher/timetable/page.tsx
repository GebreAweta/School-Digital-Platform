"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  Printer,
  Download,
  Share2,
  ChevronRight,
  Filter,
  Layers,
  Sparkles,
  BookOpen,
  MapPin,
  CheckCircle2,
  Info,
  CalendarDays,
  FileText
} from "lucide-react";

interface PeriodSlot {
  period: string;
  timeRange: string;
  subjectCode?: string;
  subjectName?: string;
  classSection?: string;
  room?: string;
  type: "LECTURE" | "LAB" | "DUTY" | "RELIEF" | "FREE";
  notes?: string;
}

interface DaySchedule {
  dayEn: string;
  dayAm: string;
  dateStr: string;
  slots: PeriodSlot[];
}

const mockWeekSchedule: DaySchedule[] = [
  {
    dayEn: "Monday",
    dayAm: "ሰኞ",
    dateStr: "Megabit 23 / March 30",
    slots: [
      {
        period: "P1",
        timeRange: "08:30 - 09:15",
        subjectCode: "PHYS-112",
        subjectName: "Advanced Physics",
        classSection: "Grade 11-B",
        room: "Room 204",
        type: "LECTURE",
      },
      {
        period: "P2",
        timeRange: "09:20 - 10:05",
        subjectCode: "PHYS-112",
        subjectName: "Advanced Physics",
        classSection: "Grade 11-B",
        room: "Room 204",
        type: "LECTURE",
      },
      {
        period: "P3",
        timeRange: "10:10 - 10:55",
        type: "FREE",
        notes: "Lesson Planning / Office Hours",
      },
      {
        period: "P4",
        timeRange: "11:15 - 12:00",
        subjectCode: "PHYS-112",
        subjectName: "Advanced Physics",
        classSection: "Grade 11-C",
        room: "Room 206",
        type: "LECTURE",
      },
      {
        period: "P5",
        timeRange: "12:05 - 12:50",
        type: "FREE",
      },
      {
        period: "P6",
        timeRange: "13:45 - 14:30",
        type: "FREE",
      },
      {
        period: "P7",
        timeRange: "14:35 - 15:20",
        type: "DUTY",
        notes: "Academic Remediation Desk",
      },
    ],
  },
  {
    dayEn: "Tuesday",
    dayAm: "ማክሰኞ",
    dateStr: "Megabit 24 / March 31",
    slots: [
      {
        period: "P1",
        timeRange: "08:30 - 09:15",
        subjectCode: "PHYS-112",
        subjectName: "Advanced Physics",
        classSection: "Grade 11-C",
        room: "Room 206",
        type: "LECTURE",
      },
      {
        period: "P2",
        timeRange: "09:20 - 10:05",
        subjectCode: "PHYS-112",
        subjectName: "Advanced Physics",
        classSection: "Grade 11-C",
        room: "Room 206",
        type: "LECTURE",
      },
      {
        period: "P3",
        timeRange: "10:10 - 10:55",
        subjectCode: "PHYS-121",
        subjectName: "Preparatory Physics",
        classSection: "Grade 12-A",
        room: "Hall 3",
        type: "LECTURE",
      },
      {
        period: "P4",
        timeRange: "11:15 - 12:00",
        type: "FREE",
      },
      {
        period: "P5",
        timeRange: "12:05 - 12:50",
        type: "FREE",
      },
      {
        period: "P6",
        timeRange: "13:45 - 14:30",
        type: "FREE",
      },
      {
        period: "P7",
        timeRange: "14:35 - 15:20",
        type: "FREE",
      },
    ],
  },
  {
    dayEn: "Wednesday",
    dayAm: "ረቡዕ",
    dateStr: "Megabit 25 / April 1",
    slots: [
      {
        period: "P1",
        timeRange: "08:30 - 09:15",
        type: "FREE",
      },
      {
        period: "P2",
        timeRange: "09:20 - 10:05",
        subjectCode: "PHYS-112",
        subjectName: "Physics Laboratory",
        classSection: "Grade 11-B",
        room: "Physics Lab 2",
        type: "LAB",
      },
      {
        period: "P3",
        timeRange: "10:10 - 10:55",
        subjectCode: "PHYS-112",
        subjectName: "Physics Laboratory",
        classSection: "Grade 11-B",
        room: "Physics Lab 2",
        type: "LAB",
      },
      {
        period: "P4",
        timeRange: "11:15 - 12:00",
        subjectCode: "PHYS-121",
        subjectName: "Preparatory Physics",
        classSection: "Grade 12-A",
        room: "Hall 3",
        type: "LECTURE",
      },
      {
        period: "P5",
        timeRange: "12:05 - 12:50",
        type: "FREE",
      },
      {
        period: "P6",
        timeRange: "13:45 - 14:30",
        type: "RELIEF",
        notes: "On-Call Relief Cover",
      },
      {
        period: "P7",
        timeRange: "14:35 - 15:20",
        type: "RELIEF",
        notes: "On-Call Relief Cover",
      },
    ],
  },
  {
    dayEn: "Thursday",
    dayAm: "ሐሙስ",
    dateStr: "Megabit 26 / April 2",
    slots: [
      {
        period: "P1",
        timeRange: "08:30 - 09:15",
        subjectCode: "PHYS-121",
        subjectName: "Preparatory Physics",
        classSection: "Grade 12-A",
        room: "Hall 3",
        type: "LECTURE",
      },
      {
        period: "P2",
        timeRange: "09:20 - 10:05",
        subjectCode: "PHYS-121",
        subjectName: "Preparatory Physics",
        classSection: "Grade 12-A",
        room: "Hall 3",
        type: "LECTURE",
      },
      {
        period: "P3",
        timeRange: "10:10 - 10:55",
        subjectCode: "PHYS-112",
        subjectName: "Advanced Physics",
        classSection: "Grade 11-B",
        room: "Room 204",
        type: "LECTURE",
      },
      {
        period: "P4",
        timeRange: "11:15 - 12:00",
        type: "FREE",
      },
      {
        period: "P5",
        timeRange: "12:05 - 12:50",
        type: "FREE",
      },
      {
        period: "P6",
        timeRange: "13:45 - 14:30",
        type: "FREE",
      },
      {
        period: "P7",
        timeRange: "14:35 - 15:20",
        type: "FREE",
      },
    ],
  },
  {
    dayEn: "Friday",
    dayAm: "አርብ",
    dateStr: "Megabit 27 / April 3",
    slots: [
      {
        period: "P1",
        timeRange: "08:30 - 09:15",
        subjectCode: "PHYS-112",
        subjectName: "Advanced Physics",
        classSection: "Grade 11-B",
        room: "Room 204",
        type: "LECTURE",
      },
      {
        period: "P2",
        timeRange: "09:20 - 10:05",
        type: "DUTY",
        notes: "Department Head Sync / Curriculum Committee",
      },
      {
        period: "P3",
        timeRange: "10:10 - 10:55",
        type: "FREE",
      },
      {
        period: "P4",
        timeRange: "11:15 - 12:00",
        type: "FREE",
      },
      {
        period: "P5",
        timeRange: "12:05 - 12:50",
        type: "FREE",
      },
      {
        period: "P6",
        timeRange: "13:45 - 14:30",
        type: "FREE",
      },
      {
        period: "P7",
        timeRange: "14:35 - 15:20",
        type: "FREE",
      },
    ],
  },
];

export default function TeacherTimetablePage() {
  const [viewMode, setViewMode] = useState<"WEEKLY" | "DAILY">("WEEKLY");
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);

  const getSlotColor = (type: PeriodSlot["type"]) => {
    switch (type) {
      case "LECTURE":
        return "bg-blue-50 border-blue-200 text-blue-900";
      case "LAB":
        return "bg-purple-50 border-purple-200 text-purple-900";
      case "DUTY":
        return "bg-amber-50 border-amber-200 text-amber-900";
      case "RELIEF":
        return "bg-emerald-50 border-emerald-200 text-emerald-900";
      case "FREE":
      default:
        return "bg-slate-50/60 border-slate-200/60 text-slate-400";
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#0F172A] p-4 lg:p-8 space-y-6 font-sans">
      {/* Header and MoE Workload Metric */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EAEDFF] pb-4">
        <div>
          <nav className="text-xs text-slate-500 flex items-center gap-1.5 mb-1">
            <Link href="/teacher" className="hover:text-[#1D4ED8]">
              Faculty Hub
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span>Timetable &amp; Schedule</span>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="font-semibold text-slate-800">
              Screen 25: Faculty Timetable Matrix
            </span>
          </nav>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Faculty Workload &amp; Weekly Timetable
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-[#1D4ED8] border border-blue-200">
              2018 E.C. Semester II
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Dr. Ermias Kebede (#TCH-NAT-042) • Physics Lead • Addis Model Preparatory &amp; Secondary
            School
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs transition-colors shadow-sm"
          >
            <Printer className="w-4 h-4 text-slate-500" />
            Print Teaching Slip (.pdf)
          </button>
        </div>
      </div>

      {/* MoE Statutory Workload Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Assigned Workload
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">22 / 24</div>
            <div className="text-[11px] font-semibold text-emerald-600 mt-0.5">
              ● Optimal Band (MoE Directive 08/2018)
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1D4ED8] flex items-center justify-center font-bold">
            <BookOpen className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Active Sections
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">3 Classes</div>
            <div className="text-[11px] font-medium text-slate-500 mt-0.5">
              11-B, 11-C &amp; 12-A Prep
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
            <Layers className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Laboratory Sessions
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">4 Pds / Wk</div>
            <div className="text-[11px] font-medium text-purple-600 mt-0.5">
              Physics Lab 2 Dedicated
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
            <Sparkles className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              On-Call Relief Cadre
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">2 Periods</div>
            <div className="text-[11px] font-medium text-emerald-600 mt-0.5">
              Wednesday Afternoon
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <Clock className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Legend and View Switcher */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm flex flex-wrap items-center justify-between gap-4">
        {/* Color Legend */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="font-bold text-slate-600 uppercase tracking-wider text-[11px]">
            Slot Key:
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-200 text-blue-800 font-semibold">
            <span className="w-2 h-2 rounded-full bg-blue-600" />
            Class Lecture
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-purple-50 border border-purple-200 text-purple-800 font-semibold">
            <span className="w-2 h-2 rounded-full bg-purple-600" />
            Science Lab Session
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 font-semibold">
            <span className="w-2 h-2 rounded-full bg-amber-600" />
            Admin / Head Duties
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-600" />
            Relief / Standby
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-600 font-medium">
            <span className="w-2 h-2 rounded-full bg-slate-400" />
            Free Period
          </span>
        </div>

        {/* View Toggle */}
        <div className="flex rounded-xl bg-slate-100 p-1 text-xs font-semibold">
          <button
            onClick={() => setViewMode("WEEKLY")}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              viewMode === "WEEKLY"
                ? "bg-white text-[#1D4ED8] shadow-sm font-bold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Weekly Grid
          </button>
          <button
            onClick={() => setViewMode("DAILY")}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              viewMode === "DAILY"
                ? "bg-white text-[#1D4ED8] shadow-sm font-bold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Daily Agenda
          </button>
        </div>
      </div>

      {/* Weekly Grid View */}
      {viewMode === "WEEKLY" && (
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#FAF8FF] border-b border-[#EAEDFF] text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                  <th className="py-3 px-4 w-32 border-r border-[#EAEDFF]">Period / Time</th>
                  {mockWeekSchedule.map((day, idx) => (
                    <th key={idx} className="py-3 px-3 min-w-[170px] text-center border-r border-[#EAEDFF] last:border-r-0">
                      <div>
                        {day.dayEn} ({day.dayAm})
                      </div>
                      <div className="text-[10px] text-slate-400 font-normal">{day.dateStr}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAEDFF]">
                {[0, 1, 2, 3, 4, 5, 6].map((pIdx) => {
                  const pNum = `P${pIdx + 1}`;
                  const timeLabel = mockWeekSchedule[0].slots[pIdx].timeRange;

                  return (
                    <tr key={pIdx} className="hover:bg-slate-50/50 transition-colors">
                      {/* Period Header */}
                      <td className="py-3 px-4 border-r border-[#EAEDFF] bg-[#FAF8FF]/40 font-mono">
                        <div className="font-bold text-slate-800">{pNum}</div>
                        <div className="text-[10px] text-slate-500">{timeLabel}</div>
                      </td>

                      {/* Day Columns */}
                      {mockWeekSchedule.map((day, dIdx) => {
                        const slot = day.slots[pIdx];
                        return (
                          <td
                            key={dIdx}
                            className="py-2.5 px-2.5 border-r border-[#EAEDFF] last:border-r-0 align-top"
                          >
                            <div
                              className={`p-2.5 rounded-xl border text-xs h-full flex flex-col justify-between transition-all hover:shadow-sm ${getSlotColor(
                                slot.type
                              )}`}
                            >
                              {slot.type === "FREE" ? (
                                <div className="py-2 text-center text-slate-400 font-medium text-[11px]">
                                  {slot.notes || "Free"}
                                </div>
                              ) : (
                                <div>
                                  <div className="flex items-center justify-between font-bold">
                                    <span>{slot.classSection}</span>
                                    <span className="text-[10px] opacity-80">{slot.room}</span>
                                  </div>
                                  <div className="font-semibold mt-0.5 text-[11px] truncate">
                                    {slot.subjectName}
                                  </div>
                                  {slot.notes && (
                                    <div className="text-[10px] font-medium mt-1 opacity-90 italic">
                                      {slot.notes}
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Daily Agenda View */}
      {viewMode === "DAILY" && (
        <div className="space-y-4">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {mockWeekSchedule.map((day, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedDayIdx(idx)}
                className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                  selectedDayIdx === idx
                    ? "bg-[#1D4ED8] text-white border-[#1D4ED8] shadow-sm"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                }`}
              >
                {day.dayEn} ({day.dayAm})
              </button>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 divide-y divide-slate-100">
            <h2 className="text-base font-bold text-slate-900 pb-3">
              {mockWeekSchedule[selectedDayIdx].dayEn} Agenda •{" "}
              {mockWeekSchedule[selectedDayIdx].dateStr}
            </h2>
            {mockWeekSchedule[selectedDayIdx].slots.map((slot, sIdx) => (
              <div key={sIdx} className="py-3 flex items-start justify-between gap-4">
                <div className="w-24 shrink-0">
                  <div className="font-mono font-bold text-slate-800">{slot.period}</div>
                  <div className="text-xs text-slate-500">{slot.timeRange}</div>
                </div>

                <div className="flex-1">
                  {slot.type === "FREE" ? (
                    <div className="text-xs text-slate-400 italic">
                      {slot.notes || "Free Period / Individual Research"}
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-sm">
                          {slot.subjectName}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-blue-100 text-[#1D4ED8]">
                          {slot.classSection}
                        </span>
                        <span className="text-xs text-slate-500 font-medium">
                          📍 {slot.room}
                        </span>
                      </div>
                      {slot.notes && (
                        <p className="text-xs text-slate-600 mt-0.5">{slot.notes}</p>
                      )}
                    </div>
                  )}
                </div>

                <div>
                  <span
                    className={`text-[11px] font-bold px-2 py-1 rounded-full uppercase ${
                      slot.type === "LECTURE"
                        ? "bg-blue-100 text-blue-800"
                        : slot.type === "LAB"
                        ? "bg-purple-100 text-purple-800"
                        : slot.type === "DUTY"
                        ? "bg-amber-100 text-amber-800"
                        : slot.type === "RELIEF"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {slot.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
