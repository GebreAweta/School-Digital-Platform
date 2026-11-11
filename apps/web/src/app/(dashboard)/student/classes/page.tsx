"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Calendar,
  Clock,
  User,
  MapPin,
  ChevronRight,
  FileText,
  UploadCloud,
  CheckCircle2,
  Sparkles,
  Layers,
  ArrowRight,
  Search,
  Download
} from "lucide-react";

interface EnrolledCourse {
  code: string;
  nameEn: string;
  nameAm: string;
  leadTeacher: string;
  teacherTitle: string;
  officeHours: string;
  room: string;
  weeklyPeriods: number;
  activeAssignments: number;
  materialsCount: number;
  currentGrade: string;
  attendancePct: number;
  color: string;
}

const enrolledCourses: EnrolledCourse[] = [
  {
    code: "PHYS-112",
    nameEn: "Advanced Physics",
    nameAm: "የላቀ ፊዚክስ",
    leadTeacher: "Dr. Ermias Kebede",
    teacherTitle: "Ph.D, Physics Lead",
    officeHours: "Mon/Wed 15:30 - 16:30",
    room: "Room 204 & Physics Lab 2",
    weeklyPeriods: 5,
    activeAssignments: 1,
    materialsCount: 8,
    currentGrade: "A (94%)",
    attendancePct: 98.0,
    color: "blue",
  },
  {
    code: "CHEM-112",
    nameEn: "Preparatory Chemistry",
    nameAm: "የመሰናዶ ኬሚስትሪ",
    leadTeacher: "W/ro Rahel Solomon",
    teacherTitle: "M.Sc, Chemistry Lead",
    officeHours: "Tue/Thu 14:00 - 15:00",
    room: "Room 102 & Chem Lab",
    weeklyPeriods: 5,
    activeAssignments: 1,
    materialsCount: 6,
    currentGrade: "A (91%)",
    attendancePct: 96.5,
    color: "purple",
  },
  {
    code: "MATH-111",
    nameEn: "Advanced Mathematics",
    nameAm: "የላቀ ሂሳብ",
    leadTeacher: "Ato Biruk Tadesse",
    teacherTitle: "M.Ed, Math Lead",
    officeHours: "Daily 12:30 - 13:15",
    room: "Room 204",
    weeklyPeriods: 6,
    activeAssignments: 0,
    materialsCount: 11,
    currentGrade: "A (96%)",
    attendancePct: 100.0,
    color: "emerald",
  },
  {
    code: "BIO-112",
    nameEn: "Cellular & Molecular Biology",
    nameAm: "ሴሉላር እና ሞለኪዩላር ባዮሎጂ",
    leadTeacher: "Ato Yohannes Alemu",
    teacherTitle: "M.Sc, Biology Dept",
    officeHours: "Fri 14:00 - 15:30",
    room: "Bio Lab 1",
    weeklyPeriods: 4,
    activeAssignments: 0,
    materialsCount: 5,
    currentGrade: "B+ (88%)",
    attendancePct: 94.0,
    color: "teal",
  },
  {
    code: "ENG-111",
    nameEn: "English for Academic Purposes",
    nameAm: "እንግሊዝኛ ቋንቋ",
    leadTeacher: "W/ro Tigist Mengistu",
    teacherTitle: "B.A, Languages Lead",
    officeHours: "Wed 11:30 - 12:30",
    room: "Language Room 3",
    weeklyPeriods: 4,
    activeAssignments: 0,
    materialsCount: 4,
    currentGrade: "A (92%)",
    attendancePct: 97.5,
    color: "amber",
  },
  {
    code: "ICT-112",
    nameEn: "Information Technology & Coding",
    nameAm: "ኢንፎርሜሽን ቴክኖሎጂ",
    leadTeacher: "Ato Dawit Haile",
    teacherTitle: "B.Sc, ICT Head",
    officeHours: "Tue/Fri 15:30 - 17:00",
    room: "Computer Lab Alpha",
    weeklyPeriods: 3,
    activeAssignments: 0,
    materialsCount: 7,
    currentGrade: "A+ (98%)",
    attendancePct: 100.0,
    color: "indigo",
  },
];

export default function StudentClassesPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCourses = enrolledCourses.filter(
    (c) =>
      c.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.nameAm.includes(searchQuery) ||
      c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.leadTeacher.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
              Screen 54: My Enrolled Courses &amp; Classes
            </span>
          </nav>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              My Classes &amp; Faculty Roster
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-[#1D4ED8] border border-blue-200">
              Grade 11-B Natural
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Section 11-B Natural Sciences Stream • Semester II (2018 E.C. / 2026 G.C.) • 27 Weekly Periods
          </p>
        </div>

        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search subject or teacher..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] shadow-sm"
          />
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCourses.map((course) => (
          <div
            key={course.code}
            className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 flex flex-col justify-between hover:shadow-md transition-shadow"
          >
            <div>
              {/* Header Badges */}
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-bold text-[#1D4ED8] bg-blue-50 px-2 py-0.5 rounded-lg border border-blue-200">
                  {course.code}
                </span>
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                  Grade: {course.currentGrade}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-base font-bold text-slate-900 leading-snug">
                {course.nameEn}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5 font-medium">{course.nameAm}</p>

              {/* Teacher info card */}
              <div className="mt-4 p-3 bg-[#FAF8FF] rounded-xl border border-[#EAEDFF] text-xs">
                <div className="font-bold text-slate-900">{course.leadTeacher}</div>
                <div className="text-[11px] text-slate-500">{course.teacherTitle}</div>
                <div className="mt-2 text-[11px] text-slate-600 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  Office: {course.officeHours}
                </div>
                <div className="text-[11px] text-slate-600 flex items-center gap-1.5 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  Venue: {course.room}
                </div>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-2 text-center text-xs mt-4 py-2 border-y border-slate-100">
                <div>
                  <div className="font-extrabold text-slate-900">{course.weeklyPeriods}</div>
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Periods</div>
                </div>
                <div>
                  <div className="font-extrabold text-[#1D4ED8]">{course.materialsCount}</div>
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Vault Files</div>
                </div>
                <div>
                  <div className="font-extrabold text-emerald-600">{course.attendancePct}%</div>
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Attend.</div>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-4 pt-3 flex items-center justify-between gap-2">
              <Link
                href="/student/learning-materials"
                className="text-xs font-semibold text-slate-700 hover:text-[#1D4ED8] transition-colors flex items-center gap-1"
              >
                <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                Lecture Vault
              </Link>

              {course.activeAssignments > 0 ? (
                <Link
                  href="/student/assignments"
                  className="px-3 py-1.5 rounded-lg bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs inline-flex items-center gap-1 shadow-sm transition-colors"
                >
                  <span>1 Task Due</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ) : (
                <span className="text-[11px] text-slate-400 font-medium">No Pending Tasks</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
