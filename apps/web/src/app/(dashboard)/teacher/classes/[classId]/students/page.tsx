"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Users,
  Search,
  Filter,
  CheckCircle2,
  Calendar,
  ChevronRight,
  Sparkles,
  BookOpen,
  Award,
  Clock,
  Phone,
  Eye,
  FileCheck2,
  AlertTriangle,
  ArrowLeft
} from "lucide-react";

interface ClassStudentRow {
  id: string;
  rollNo: string;
  faydaNid: string;
  nameEn: string;
  nameAm: string;
  gender: "M" | "F";
  attendanceRate: number;
  caScoreTotal: number; // out of 40
  assignmentCompletionRate: number; // percentage
  conductRating: "A" | "B" | "C";
  guardianName: string;
  guardianPhone: string;
  status: "GOOD_STANDING" | "AT_RISK" | "HONOR_ROLL";
}

const mockClassStudents: ClassStudentRow[] = [
  {
    id: "STU-11B-001",
    rollNo: "11B-042",
    faydaNid: "FAN-8821-4402-9110",
    nameEn: "Natnael Hailemariam Tadesse",
    nameAm: "ናትናኤል ኃይለማሪያም ታደሰ",
    gender: "M",
    attendanceRate: 98.2,
    caScoreTotal: 39,
    assignmentCompletionRate: 100,
    conductRating: "A",
    guardianName: "Ato Hailemariam Tadesse",
    guardianPhone: "+251 91 142 8890",
    status: "HONOR_ROLL"
  },
  {
    id: "STU-11B-002",
    rollNo: "11B-018",
    faydaNid: "FAN-3920-1192-8402",
    nameEn: "Bethlehem Alemayehu Worku",
    nameAm: "ቤተልሔም ዓለማየሁ ወርቁ",
    gender: "F",
    attendanceRate: 100,
    caScoreTotal: 38,
    assignmentCompletionRate: 100,
    conductRating: "A",
    guardianName: "W/ro Aster Kebede",
    guardianPhone: "+251 92 344 7711",
    status: "HONOR_ROLL"
  },
  {
    id: "STU-11B-003",
    rollNo: "11B-029",
    faydaNid: "FAN-1192-3344-9988",
    nameEn: "Yared Solomon Desta",
    nameAm: "ያሬድ ሰሎሞን ደስታ",
    gender: "M",
    attendanceRate: 84.5,
    caScoreTotal: 28,
    assignmentCompletionRate: 75,
    conductRating: "B",
    guardianName: "Ato Solomon Desta",
    guardianPhone: "+251 92 110 9988",
    status: "AT_RISK"
  },
  {
    id: "STU-11B-004",
    rollNo: "11B-035",
    faydaNid: "FAN-4482-9912-3301",
    nameEn: "Kalkidan Yilma Tefera",
    nameAm: "ቃልኪዳን ይልማ ተፈራ",
    gender: "F",
    attendanceRate: 96.0,
    caScoreTotal: 36,
    assignmentCompletionRate: 95,
    conductRating: "A",
    guardianName: "W/ro Almaz Tefera",
    guardianPhone: "+251 91 330 4455",
    status: "GOOD_STANDING"
  }
];

export default function ClassStudentsPage() {
  const params = useParams();
  const classId = (params?.classId as string) || "cls-11b-phy";
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const filteredStudents = mockClassStudents.filter((s) => {
    const matchesSearch =
      s.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.nameAm.includes(searchQuery) ||
      s.rollNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.faydaNid.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = selectedStatus === "ALL" || s.status === selectedStatus;
    return matchesSearch && matchesStatus;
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
            <Link href="/teacher/classes" className="hover:text-foreground transition-colors">
              My Classes
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground font-medium">Student Roster</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                Section 11-B Student Roster &amp; Profiles
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 font-semibold font-mono">
                  42 Scholars
                </span>
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                የክፍሉ ተማሪዎች መዝገብ • Continuous assessment performance, attendance records &amp; guardian contacts
              </p>
            </div>
          </div>
        </div>

        {/* Quick Nav Back */}
        <div className="flex items-center gap-2">
          <Link
            href="/teacher/classes"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Classes
          </Link>
        </div>
      </div>

      {/* Toast Alert */}
      {toastMessage && (
        <div className="p-3.5 rounded-xl bg-primary/10 border border-primary/20 text-foreground flex items-center justify-between text-xs animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-4 w-4 text-primary shrink-0" />
            <span>{toastMessage}</span>
          </div>
          <button onClick={() => setToastMessage(null)} className="text-muted-foreground hover:text-foreground font-semibold">
            Dismiss
          </button>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-card border border-border p-4 rounded-xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative flex-1 w-full sm:max-w-md">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search students by name, roll number, or Fayda ID..."
            className="w-full h-9 pl-9 pr-3 rounded-lg bg-background border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="ALL">All Standing Statuses</option>
            <option value="HONOR_ROLL">Honor Roll (CA 38+)</option>
            <option value="GOOD_STANDING">Good Standing</option>
            <option value="AT_RISK">At-Risk Intervention</option>
          </select>
        </div>
      </div>

      {/* Student Roster Table */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-muted/80 border-b border-border text-muted-foreground font-semibold text-[11px]">
                <th className="py-3 px-4">Roll &amp; Student Name</th>
                <th className="py-3 px-3">Fayda NID</th>
                <th className="py-3 px-3 text-center">Attendance</th>
                <th className="py-3 px-3 text-center">CA Score (40%)</th>
                <th className="py-3 px-3 text-center">HW Tasks</th>
                <th className="py-3 px-3 text-center">Conduct</th>
                <th className="py-3 px-3">Guardian Contact</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredStudents.map((s) => (
                <tr key={s.id} className="hover:bg-muted/30 transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-bold text-foreground text-xs">{s.nameEn}</div>
                    <div className="text-[10px] text-muted-foreground font-ethiopic">{s.nameAm}</div>
                    <div className="font-mono text-[10px] text-primary">{s.rollNo}</div>
                  </td>

                  <td className="py-3 px-3 font-mono text-[10px] text-muted-foreground">
                    {s.faydaNid}
                  </td>

                  <td className="py-3 px-3 text-center">
                    <div className="font-mono font-bold text-foreground">{s.attendanceRate}%</div>
                    <span
                      className={`inline-block px-1.5 py-0.2 rounded text-[9px] font-bold ${
                        s.attendanceRate >= 90
                          ? "text-emerald-600 bg-emerald-500/10"
                          : "text-amber-600 bg-amber-500/10"
                      }`}
                    >
                      {s.attendanceRate >= 90 ? "Regular" : "Irregular"}
                    </span>
                  </td>

                  <td className="py-3 px-3 text-center font-mono font-bold text-sm">
                    <span className={s.caScoreTotal >= 35 ? "text-emerald-600" : s.caScoreTotal >= 30 ? "text-primary" : "text-amber-500"}>
                      {s.caScoreTotal} / 40
                    </span>
                  </td>

                  <td className="py-3 px-3 text-center font-mono text-xs text-muted-foreground">
                    {s.assignmentCompletionRate}%
                  </td>

                  <td className="py-3 px-3 text-center">
                    <span className="inline-block px-2 py-0.5 rounded font-mono font-bold text-[10px] bg-muted text-foreground">
                      Grade {s.conductRating}
                    </span>
                  </td>

                  <td className="py-3 px-3">
                    <div className="font-medium text-foreground">{s.guardianName}</div>
                    <div className="text-[10px] text-muted-foreground font-mono">{s.guardianPhone}</div>
                  </td>

                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => showToast(`SMS conversation thread opened with ${s.guardianName}.`)}
                        className="p-1.5 rounded hover:bg-muted text-primary"
                        title="Contact Guardian"
                      >
                        <Phone className="h-3.5 w-3.5" />
                      </button>
                      <Link
                        href={`/admin/students/${s.id}`}
                        className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground"
                        title="View Full Dossier"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
