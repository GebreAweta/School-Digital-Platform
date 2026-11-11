"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  Printer,
  ChevronRight,
  MapPin,
  User,
  BookOpen,
  Sparkles,
  Download
} from "lucide-react";

interface StudentSlot {
  period: string;
  timeRange: string;
  subjectCode: string;
  subjectName: string;
  teacherName: string;
  room: string;
  type: "CORE" | "LAB" | "ELECTIVE" | "BREAK" | "HOMEROOM";
}

interface StudentDay {
  dayEn: string;
  dayAm: string;
  dateStr: string;
  slots: StudentSlot[];
}

const studentWeek: StudentDay[] = [
  {
    dayEn: "Monday",
    dayAm: "ሰኞ",
    dateStr: "Megabit 23 / March 30",
    slots: [
      {
        period: "P1",
        timeRange: "08:30 - 09:15",
        subjectCode: "MATH-111",
        subjectName: "Advanced Mathematics",
        teacherName: "Ato Biruk Tadesse",
        room: "Room 204",
        type: "CORE",
      },
      {
        period: "P2",
        timeRange: "09:20 - 10:05",
        subjectCode: "MATH-111",
        subjectName: "Advanced Mathematics",
        teacherName: "Ato Biruk Tadesse",
        room: "Room 204",
        type: "CORE",
      },
      {
        period: "P3",
        timeRange: "10:10 - 10:55",
        subjectCode: "PHYS-112",
        subjectName: "Advanced Physics",
        teacherName: "Dr. Ermias Kebede",
        room: "Room 204",
        type: "CORE",
      },
      {
        period: "P4",
        timeRange: "11:15 - 12:00",
        subjectCode: "ENG-111",
        subjectName: "English for Academic Purposes",
        teacherName: "W/ro Tigist Mengistu",
        room: "Language Room 3",
        type: "CORE",
      },
      {
        period: "P5",
        timeRange: "12:05 - 12:50",
        subjectCode: "CIV-111",
        subjectName: "Civics & Ethics",
        teacherName: "Ato Kassahun Belay",
        room: "Room 204",
        type: "CORE",
      },
      {
        period: "P6",
        timeRange: "13:45 - 14:30",
        subjectCode: "ICT-112",
        subjectName: "Computer Science & Python",
        teacherName: "Ato Dawit Haile",
        room: "Lab Alpha",
        type: "LAB",
      },
      {
        period: "P7",
        timeRange: "14:35 - 15:20",
        subjectCode: "TUT-11",
        subjectName: "Math Olympiad Club / Tutorial",
        teacherName: "Ato Biruk Tadesse",
        room: "Room 204",
        type: "ELECTIVE",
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
        subjectCode: "CHEM-112",
        subjectName: "Preparatory Chemistry",
        teacherName: "W/ro Rahel Solomon",
        room: "Room 102",
        type: "CORE",
      },
      {
        period: "P2",
        timeRange: "09:20 - 10:05",
        subjectCode: "CHEM-112",
        subjectName: "Preparatory Chemistry",
        teacherName: "W/ro Rahel Solomon",
        room: "Room 102",
        type: "CORE",
      },
      {
        period: "P3",
        timeRange: "10:10 - 10:55",
        subjectCode: "BIO-112",
        subjectName: "Molecular Biology",
        teacherName: "Ato Yohannes Alemu",
        room: "Room 204",
        type: "CORE",
      },
      {
        period: "P4",
        timeRange: "11:15 - 12:00",
        subjectCode: "MATH-111",
        subjectName: "Advanced Mathematics",
        teacherName: "Ato Biruk Tadesse",
        room: "Room 204",
        type: "CORE",
      },
      {
        period: "P5",
        timeRange: "12:05 - 12:50",
        subjectCode: "ENG-111",
        subjectName: "English for Academic Purposes",
        teacherName: "W/ro Tigist Mengistu",
        room: "Language Room 3",
        type: "CORE",
      },
      {
        period: "P6",
        timeRange: "13:45 - 14:30",
        subjectCode: "SPRT-11",
        subjectName: "Physical Education",
        teacherName: "Coach Tariku",
        room: "Field Complex",
        type: "ELECTIVE",
      },
      {
        period: "P7",
        timeRange: "14:35 - 15:20",
        subjectCode: "LIB-11",
        subjectName: "Guided Research & OPAC Library",
        teacherName: "W/ro Aster Negash",
        room: "Main Library",
        type: "ELECTIVE",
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
        subjectCode: "MATH-111",
        subjectName: "Advanced Mathematics",
        teacherName: "Ato Biruk Tadesse",
        room: "Room 204",
        type: "CORE",
      },
      {
        period: "P2",
        timeRange: "09:20 - 10:05",
        subjectCode: "PHYS-112",
        subjectName: "Physics Practical Laboratory",
        teacherName: "Dr. Ermias Kebede",
        room: "Physics Lab 2",
        type: "LAB",
      },
      {
        period: "P3",
        timeRange: "10:10 - 10:55",
        subjectCode: "PHYS-112",
        subjectName: "Physics Practical Laboratory",
        teacherName: "Dr. Ermias Kebede",
        room: "Physics Lab 2",
        type: "LAB",
      },
      {
        period: "P4",
        timeRange: "11:15 - 12:00",
        subjectCode: "CHEM-112",
        subjectName: "Preparatory Chemistry",
        teacherName: "W/ro Rahel Solomon",
        room: "Room 102",
        type: "CORE",
      },
      {
        period: "P5",
        timeRange: "12:05 - 12:50",
        subjectCode: "BIO-112",
        subjectName: "Molecular Biology",
        teacherName: "Ato Yohannes Alemu",
        room: "Room 204",
        type: "CORE",
      },
      {
        period: "P6",
        timeRange: "13:45 - 14:30",
        subjectCode: "ICT-112",
        subjectName: "Information Technology",
        teacherName: "Ato Dawit Haile",
        room: "Lab Alpha",
        type: "LAB",
      },
      {
        period: "P7",
        timeRange: "14:35 - 15:20",
        subjectCode: "PAST-11",
        subjectName: "Homeroom Pastoral Assembly",
        teacherName: "Dr. Ermias Kebede",
        room: "Room 204",
        type: "HOMEROOM",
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
        subjectCode: "BIO-112",
        subjectName: "Biology Practical Lab",
        teacherName: "Ato Yohannes Alemu",
        room: "Bio Lab 1",
        type: "LAB",
      },
      {
        period: "P2",
        timeRange: "09:20 - 10:05",
        subjectCode: "BIO-112",
        subjectName: "Biology Practical Lab",
        teacherName: "Ato Yohannes Alemu",
        room: "Bio Lab 1",
        type: "LAB",
      },
      {
        period: "P3",
        timeRange: "10:10 - 10:55",
        subjectCode: "PHYS-112",
        subjectName: "Advanced Physics",
        teacherName: "Dr. Ermias Kebede",
        room: "Room 204",
        type: "CORE",
      },
      {
        period: "P4",
        timeRange: "11:15 - 12:00",
        subjectCode: "MATH-111",
        subjectName: "Advanced Mathematics",
        teacherName: "Ato Biruk Tadesse",
        room: "Room 204",
        type: "CORE",
      },
      {
        period: "P5",
        timeRange: "12:05 - 12:50",
        subjectCode: "ENG-111",
        subjectName: "English for Academic Purposes",
        teacherName: "W/ro Tigist Mengistu",
        room: "Language Room 3",
        type: "CORE",
      },
      {
        period: "P6",
        timeRange: "13:45 - 14:30",
        subjectCode: "CHEM-112",
        subjectName: "Preparatory Chemistry",
        teacherName: "W/ro Rahel Solomon",
        room: "Room 102",
        type: "CORE",
      },
      {
        period: "P7",
        timeRange: "14:35 - 15:20",
        subjectCode: "REV-11",
        subjectName: "Natural Sciences STEM Quiz",
        teacherName: "Faculty Panel",
        room: "Hall 3",
        type: "ELECTIVE",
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
        teacherName: "Dr. Ermias Kebede",
        room: "Room 204",
        type: "CORE",
      },
      {
        period: "P2",
        timeRange: "09:20 - 10:05",
        subjectCode: "CHEM-112",
        subjectName: "Preparatory Chemistry",
        teacherName: "W/ro Rahel Solomon",
        room: "Room 102",
        type: "CORE",
      },
      {
        period: "P3",
        timeRange: "10:10 - 10:55",
        subjectCode: "MATH-111",
        subjectName: "Advanced Mathematics",
        teacherName: "Ato Biruk Tadesse",
        room: "Room 204",
        type: "CORE",
      },
      {
        period: "P4",
        timeRange: "11:15 - 12:00",
        subjectCode: "ENG-111",
        subjectName: "English for Academic Purposes",
        teacherName: "W/ro Tigist Mengistu",
        room: "Language Room 3",
        type: "CORE",
      },
      {
        period: "P5",
        timeRange: "12:05 - 12:50",
        subjectCode: "CIV-111",
        subjectName: "Civics & Ethics",
        teacherName: "Ato Kassahun Belay",
        room: "Room 204",
        type: "CORE",
      },
      {
        period: "P6",
        timeRange: "13:45 - 14:30",
        subjectCode: "CLB-11",
        subjectName: "Innovation & Robotics Club",
        teacherName: "Tr. Dawit Haile",
        room: "Lab Alpha",
        type: "ELECTIVE",
      },
      {
        period: "P7",
        timeRange: "14:35 - 15:20",
        subjectCode: "CLB-11",
        subjectName: "Innovation & Robotics Club",
        teacherName: "Tr. Dawit Haile",
        room: "Lab Alpha",
        type: "ELECTIVE",
      },
    ],
  },
];

export default function StudentTimetablePage() {
  const [viewMode, setViewMode] = useState<"WEEKLY" | "DAILY">("WEEKLY");
  const [selectedDayIdx, setSelectedDayIdx] = useState(2); // Wednesday default

  const getSlotStyle = (type: StudentSlot["type"]) => {
    switch (type) {
      case "CORE":
        return "bg-blue-50 border-blue-200 text-blue-900";
      case "LAB":
        return "bg-purple-50 border-purple-200 text-purple-900";
      case "HOMEROOM":
        return "bg-amber-50 border-amber-200 text-amber-900";
      case "ELECTIVE":
        return "bg-emerald-50 border-emerald-200 text-emerald-900";
      default:
        return "bg-slate-50 border-slate-200 text-slate-700";
    }
  };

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
              Screen 27: Student Class Timetable
            </span>
          </nav>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Class Section 11-B Timetable
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-[#1D4ED8] border border-blue-200">
              Semester II (Megabit Cycle)
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Student: Dawit Kassa Hailu • Section 11-B Natural Sciences • 35 Periods / Week
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs transition-colors shadow-sm"
          >
            <Printer className="w-4 h-4 text-slate-500" />
            Print Schedule (PDF)
          </button>
        </div>
      </div>

      {/* Legend & View Switcher */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="font-bold text-slate-600 uppercase tracking-wider text-[11px]">
            Subjects:
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-200 text-blue-800 font-semibold">
            <span className="w-2 h-2 rounded-full bg-blue-600" />
            Core Academic Lecture
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-purple-50 border border-purple-200 text-purple-800 font-semibold">
            <span className="w-2 h-2 rounded-full bg-purple-600" />
            Science / ICT Lab
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-600" />
            Club / Co-Curricular
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 font-semibold">
            <span className="w-2 h-2 rounded-full bg-amber-600" />
            Homeroom Pastoral
          </span>
        </div>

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

      {/* Weekly Grid */}
      {viewMode === "WEEKLY" && (
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#FAF8FF] border-b border-[#EAEDFF] text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                  <th className="py-3 px-4 w-32 border-r border-[#EAEDFF]">Period / Time</th>
                  {studentWeek.map((day, idx) => (
                    <th
                      key={idx}
                      className="py-3 px-3 min-w-[170px] text-center border-r border-[#EAEDFF] last:border-r-0"
                    >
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
                  const timeLabel = studentWeek[0].slots[pIdx].timeRange;

                  return (
                    <tr key={pIdx} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-3 px-4 border-r border-[#EAEDFF] bg-[#FAF8FF]/40 font-mono">
                        <div className="font-bold text-slate-800">{pNum}</div>
                        <div className="text-[10px] text-slate-500">{timeLabel}</div>
                      </td>

                      {studentWeek.map((day, dIdx) => {
                        const slot = day.slots[pIdx];
                        return (
                          <td
                            key={dIdx}
                            className="py-2.5 px-2.5 border-r border-[#EAEDFF] last:border-r-0 align-top"
                          >
                            <div
                              className={`p-2.5 rounded-xl border text-xs h-full flex flex-col justify-between transition-all hover:shadow-sm ${getSlotStyle(
                                slot.type
                              )}`}
                            >
                              <div>
                                <div className="flex items-center justify-between font-bold">
                                  <span>{slot.subjectCode}</span>
                                  <span className="text-[10px] opacity-80">{slot.room}</span>
                                </div>
                                <div className="font-semibold mt-0.5 text-[11px] line-clamp-1">
                                  {slot.subjectName}
                                </div>
                                <div className="text-[10px] font-medium mt-1 opacity-90 truncate">
                                  👤 {slot.teacherName}
                                </div>
                              </div>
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

      {/* Daily View */}
      {viewMode === "DAILY" && (
        <div className="space-y-4">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {studentWeek.map((day, idx) => (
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
              {studentWeek[selectedDayIdx].dayEn} Timetable •{" "}
              {studentWeek[selectedDayIdx].dateStr}
            </h2>
            {studentWeek[selectedDayIdx].slots.map((slot, sIdx) => (
              <div key={sIdx} className="py-3 flex items-start justify-between gap-4">
                <div className="w-24 shrink-0">
                  <div className="font-mono font-bold text-slate-800">{slot.period}</div>
                  <div className="text-xs text-slate-500">{slot.timeRange}</div>
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">{slot.subjectName}</span>
                    <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-blue-100 text-[#1D4ED8]">
                      {slot.subjectCode}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">📍 {slot.room}</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5 font-medium">
                    Instructor: {slot.teacherName}
                  </p>
                </div>

                <div>
                  <span
                    className={`text-[11px] font-bold px-2.5 py-1 rounded-full uppercase ${getSlotStyle(
                      slot.type
                    )}`}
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
