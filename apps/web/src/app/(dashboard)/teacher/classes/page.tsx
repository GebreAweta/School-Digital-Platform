"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Users,
  Search,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  Layers,
  ArrowRight,
  GraduationCap,
  Clock,
  ShieldCheck,
  Award,
  FileCheck2
} from "lucide-react";

interface TeacherClassCohort {
  id: string;
  nameEn: string;
  nameAm: string;
  gradeLevel: string;
  stream: string;
  streamAm: string;
  subjectName: string;
  subjectCode: string;
  periodsPerWeek: number;
  totalStudents: number;
  roomNumber: string;
  isHomeroom: boolean;
  attendanceRatePercent: number;
  averageGradePercent: number;
}

const mockTeacherClasses: TeacherClassCohort[] = [
  {
    id: "cls-11b-phy",
    nameEn: "Grade 11 - Section B",
    nameAm: "11ኛ ክፍል - ክፍል 'ቢ'",
    gradeLevel: "Grade 11",
    stream: "Natural Sciences",
    streamAm: "የተፈጥሮ ሳይንስ",
    subjectName: "Physics",
    subjectCode: "PHY-110",
    periodsPerWeek: 4,
    totalStudents: 42,
    roomNumber: "Room 204",
    isHomeroom: true,
    attendanceRatePercent: 97.6,
    averageGradePercent: 88.5
  },
  {
    id: "cls-11a-phy",
    nameEn: "Grade 11 - Section A",
    nameAm: "11ኛ ክፍል - ክፍል 'ሀ'",
    gradeLevel: "Grade 11",
    stream: "Natural Sciences",
    streamAm: "የተፈጥሮ ሳይንስ",
    subjectName: "Physics",
    subjectCode: "PHY-110",
    periodsPerWeek: 4,
    totalStudents: 40,
    roomNumber: "Room 203",
    isHomeroom: false,
    attendanceRatePercent: 95.2,
    averageGradePercent: 86.1
  },
  {
    id: "cls-12a-phy",
    nameEn: "Grade 12 - Section A",
    nameAm: "12ኛ ክፍል - ክፍል 'ሀ'",
    gradeLevel: "Grade 12",
    stream: "Natural Sciences (Preparatory)",
    streamAm: "የተፈጥሮ ሳይንስ (መሰናዶ)",
    subjectName: "Advanced Physics & EUEE Prep",
    subjectCode: "PHY-120",
    periodsPerWeek: 5,
    totalStudents: 42,
    roomNumber: "Hall 03",
    isHomeroom: false,
    attendanceRatePercent: 98.1,
    averageGradePercent: 91.4
  },
  {
    id: "cls-10b-gen",
    nameEn: "Grade 10 - Section B",
    nameAm: "10ኛ ክፍል - ክፍል 'ቢ'",
    gradeLevel: "Grade 10",
    stream: "General Secondary",
    streamAm: "ጠቅላላ 2ኛ ደረጃ",
    subjectName: "General Physics",
    subjectCode: "PHY-100",
    periodsPerWeek: 3,
    totalStudents: 40,
    roomNumber: "Room 108",
    isHomeroom: false,
    attendanceRatePercent: 93.8,
    averageGradePercent: 82.0
  }
];

export default function TeacherClassesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGrade, setSelectedGrade] = useState("ALL");

  const filteredClasses = mockTeacherClasses.filter((c) => {
    const matchesSearch =
      c.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.nameAm.includes(searchQuery) ||
      c.subjectName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.roomNumber.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesGrade = selectedGrade === "ALL" || c.gradeLevel === selectedGrade;
    return matchesSearch && matchesGrade;
  });

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <Link href="/teacher" className="hover:text-foreground transition-colors">
              Teacher Console
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground font-medium">Assigned Class Cohorts</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                My Teaching Classes &amp; Sections
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 font-semibold font-mono">
                  4 Active Cohorts
                </span>
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                የማስተምራቸው ክፍሎች ዝርዝር • Student rosters, attendance tracking, marks entry &amp; pastoral care
              </p>
            </div>
          </div>
        </div>

        {/* Global Timetable Link */}
        <div className="flex items-center gap-2">
          <Link
            href="/teacher/timetable"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
          >
            <Calendar className="h-3.5 w-3.5 text-primary" />
            My Weekly Timetable
          </Link>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-card border border-border p-4 rounded-xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative flex-1 w-full sm:max-w-md">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search classes by name, subject, room..."
            className="w-full h-9 pl-9 pr-3 rounded-lg bg-background border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={selectedGrade}
            onChange={(e) => setSelectedGrade(e.target.value)}
            className="h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="ALL">All Grade Levels</option>
            <option value="Grade 11">Grade 11</option>
            <option value="Grade 12">Grade 12 (Preparatory)</option>
            <option value="Grade 10">Grade 10</option>
          </select>
        </div>
      </div>

      {/* Classes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredClasses.map((cls) => (
          <div
            key={cls.id}
            className="p-5 rounded-2xl bg-card border border-border shadow-sm space-y-4 hover:border-primary/40 transition-colors"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-bold text-foreground">{cls.nameEn}</h2>
                  {cls.isHomeroom && (
                    <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary font-bold text-[10px] font-mono">
                      ★ Homeroom Class
                    </span>
                  )}
                </div>
                <div className="text-xs text-muted-foreground font-ethiopic mt-0.5">{cls.nameAm}</div>
                <div className="text-xs font-semibold text-primary mt-1">
                  {cls.subjectName} ({cls.subjectCode})
                </div>
              </div>

              <div className="text-right shrink-0">
                <span className="text-base font-black text-foreground font-mono">{cls.totalStudents}</span>
                <span className="text-[10px] text-muted-foreground block">Scholars</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 bg-muted/30 p-3 rounded-xl border border-border text-center text-xs">
              <div>
                <span className="text-[10px] text-muted-foreground uppercase font-semibold block">Venue</span>
                <span className="font-bold text-foreground font-mono">{cls.roomNumber}</span>
              </div>
              <div>
                <span className="text-[10px] text-muted-foreground uppercase font-semibold block">Weekly Load</span>
                <span className="font-bold text-foreground font-mono">{cls.periodsPerWeek} Periods</span>
              </div>
              <div>
                <span className="text-[10px] text-muted-foreground uppercase font-semibold block">Cohort Avg</span>
                <span className="font-bold text-emerald-600 font-mono">{cls.averageGradePercent}%</span>
              </div>
            </div>

            {/* Quick Action Navigation Buttons */}
            <div className="pt-2 border-t border-border flex flex-wrap items-center justify-between gap-2 text-xs">
              <Link
                href={`/teacher/classes/${cls.id}/students`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors shadow-sm"
              >
                <Users className="h-3.5 w-3.5" />
                View Students Roster
              </Link>

              <div className="flex items-center gap-2">
                <Link
                  href="/teacher/attendance"
                  className="px-2.5 py-1.5 rounded-lg border border-border hover:bg-muted text-foreground transition-colors font-medium"
                >
                  Attendance
                </Link>
                <Link
                  href="/teacher/marks"
                  className="px-2.5 py-1.5 rounded-lg border border-border hover:bg-muted text-foreground transition-colors font-medium"
                >
                  Marks Entry
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
