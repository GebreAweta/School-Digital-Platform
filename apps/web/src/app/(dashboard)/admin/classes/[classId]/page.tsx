"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Users,
  Search,
  Filter,
  Printer,
  MessageSquare,
  CheckCircle2,
  Clock,
  Building,
  GraduationCap,
  Calendar,
  ChevronRight,
  BookOpen,
  MapPin,
  Sparkles,
  Award,
  ArrowRight,
  User,
  ShieldCheck,
  CreditCard,
  Fingerprint,
  Phone,
  Mail,
  Send,
  AlertCircle
} from "lucide-react";

interface RosterStudent {
  rank: number;
  id: string;
  nameEn: string;
  nameAm: string;
  rollNo: string;
  faydaId: string;
  gpa: string;
  attendance: string;
  tuitionStatus: "Cleared" | "Pending";
  avatar: string;
}

export default function ClassHubPage() {
  const params = useParams();
  const router = useRouter();
  const classId = (params?.classId as string) || "11-B";

  const [activeTab, setActiveTab] = useState<"students" | "faculty" | "timetable" | "ledger" | "notices">("students");
  const [searchRoster, setSearchRoster] = useState("");

  // SMS Modal
  const [isSmsModalOpen, setIsSmsModalOpen] = useState(false);
  const [smsMessage, setSmsMessage] = useState("");
  const [isSendingSms, setIsSendingSms] = useState(false);
  const [smsSent, setSmsSent] = useState(false);

  const students: RosterStudent[] = [
    {
      rank: 1,
      id: "ETH-2018-0941",
      nameEn: "Dawit Kassa Hailu",
      nameAm: "ዳዊት ካሳ ኃይሉ",
      rollNo: "ETH-2018-0941",
      faydaId: "FAN-ET-9021-4820-11",
      gpa: "3.88",
      attendance: "98.4%",
      tuitionStatus: "Cleared",
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80",
    },
    {
      rank: 2,
      id: "ETH-2018-0942",
      nameEn: "Bethlehem Daniel Tadesse",
      nameAm: "ቤተልሔም ዳንኤል ታደሰ",
      rollNo: "ETH-2018-0942",
      faydaId: "FAN-ET-8104-3912-90",
      gpa: "3.82",
      attendance: "99.1%",
      tuitionStatus: "Cleared",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80",
    },
    {
      rank: 3,
      id: "ETH-2018-0943",
      nameEn: "Hanan Mohammed Ahmed",
      nameAm: "ሀናን መሀመድ አህመድ",
      rollNo: "ETH-2018-0943",
      faydaId: "FAN-ET-7230-1192-33",
      gpa: "3.75",
      attendance: "96.5%",
      tuitionStatus: "Cleared",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80",
    },
    {
      rank: 4,
      id: "ETH-2018-0944",
      nameEn: "Yonas Fikru Tefera",
      nameAm: "ዮናስ ፍቅሩ ተፈራ",
      rollNo: "ETH-2018-0944",
      faydaId: "FAN-ET-5541-8910-44",
      gpa: "3.68",
      attendance: "97.0%",
      tuitionStatus: "Cleared",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
    },
    {
      rank: 5,
      id: "ETH-2018-0945",
      nameEn: "Natnael Girma Kebede",
      nameAm: "ናትናኤል ግርማ ከበደ",
      rollNo: "ETH-2018-0945",
      faydaId: "FAN-ET-3301-4491-88",
      gpa: "3.55",
      attendance: "94.8%",
      tuitionStatus: "Cleared",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
    },
    {
      rank: 6,
      id: "ETH-2018-0946",
      nameEn: "Meron Tesfaye Alemu",
      nameAm: "ሜሮን ተስፋዬ አለሙ",
      rollNo: "ETH-2018-0946",
      faydaId: "FAN-ET-6612-4091-22",
      gpa: "3.48",
      attendance: "98.0%",
      tuitionStatus: "Cleared",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
    },
  ];

  const facultyTeachers = [
    { subject: "Advanced Physics", code: "PHYS-11", teacher: "Dr. Ermias Kebede", degree: "Ph.D AAU", periods: 6 },
    { subject: "Pure Mathematics", code: "MATH-11", teacher: "Ato Biruk Tadesse", degree: "M.Ed AAU", periods: 6 },
    { subject: "Chemistry & Lab", code: "CHEM-11", teacher: "Ato Mulugeta Zenebe", degree: "B.Ed Jimma", periods: 5 },
    { subject: "Cellular Biology", code: "BIOL-11", teacher: "W/ro Martha Tefera", degree: "M.Sc AAU", periods: 5 },
    { subject: "English Rhetoric", code: "ENG-11", teacher: "W/t Senait Desta", degree: "M.A. Linguistics", periods: 4 },
    { subject: "Amharic Literature", code: "AMH-11", teacher: "W/ro Rahel Solomon", degree: "M.A. Philology", periods: 4 },
    { subject: "IT & Python Coding", code: "IT-11", teacher: "Ms. Bethlehem Daniel", degree: "B.Sc AAiT", periods: 4 },
  ];

  const filteredStudents = students.filter(
    (s) =>
      s.nameEn.toLowerCase().includes(searchRoster.toLowerCase()) ||
      s.nameAm.includes(searchRoster) ||
      s.rollNo.toLowerCase().includes(searchRoster.toLowerCase()) ||
      s.faydaId.toLowerCase().includes(searchRoster.toLowerCase())
  );

  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!smsMessage) return;
    setIsSendingSms(true);
    setTimeout(() => {
      setIsSendingSms(false);
      setSmsSent(true);
      setTimeout(() => {
        setIsSmsModalOpen(false);
        setSmsSent(false);
        setSmsMessage("");
      }, 1500);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24">
      {/* Top Header & Breadcrumbs */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-20 px-4 sm:px-8 py-3.5 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/admin/classes"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span>Classes</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span>Grade 11</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-slate-800 font-semibold">{classId} Hub</span>
              </div>
              <h1 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
                Section {classId} Operational Hub
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-semibold border border-blue-200">
                  Natural Sciences
                </span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => alert("Printing Section 11-B Official Grade & Attendance Ledger")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-sm transition-colors"
            >
              <Printer className="w-3.5 h-3.5 text-slate-500" />
              <span>Export Roster (PDF)</span>
            </button>
            <button
              onClick={() => setIsSmsModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Send Parent SMS</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-6">
        {/* Banner with Homeroom Advisor Spotlight */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-slate-200 shadow-sm shrink-0">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80"
                alt="Homeroom Advisor"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">Homeroom Lead Advisor</span>
                <span className="text-[10px] px-2 py-0.2 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">Active Duty</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900">
                W/ro Rahel Solomon <span className="text-sm font-normal text-slate-500 font-title">/ ወ/ሮ ራሄል ሰሎሞን</span>
              </h2>
              <p className="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                Science Wing, Classroom B-204 • Extension: Ext. 204
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200 shrink-0">
            <div className="text-center px-3 py-1">
              <p className="text-[11px] font-medium text-slate-500 uppercase">Enrolled</p>
              <p className="text-xl font-bold text-slate-900 font-mono">44 / 45</p>
              <p className="text-[10px] text-emerald-600 font-medium">1 Seat Open</p>
            </div>
            <div className="text-center px-3 py-1 border-l border-slate-200">
              <p className="text-[11px] font-medium text-slate-500 uppercase">Term GPA</p>
              <p className="text-xl font-bold text-blue-600 font-mono">3.42</p>
              <p className="text-[10px] text-blue-600 font-medium">Natural Cohort</p>
            </div>
            <div className="text-center px-3 py-1 border-l border-slate-200">
              <p className="text-[11px] font-medium text-slate-500 uppercase">Today Attend.</p>
              <p className="text-xl font-bold text-teal-600 font-mono">97.7%</p>
              <p className="text-[10px] text-slate-500">43 / 44 Present</p>
            </div>
            <div className="text-center px-3 py-1 border-l border-slate-200">
              <p className="text-[11px] font-medium text-slate-500 uppercase">Fees Pace</p>
              <p className="text-xl font-bold text-emerald-600 font-mono">100%</p>
              <p className="text-[10px] text-emerald-600 font-medium">Telebirr Cleared</p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto bg-white p-1.5 rounded-xl border border-slate-200 mb-6 shadow-sm">
          <button
            onClick={() => setActiveTab("students")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === "students" ? "bg-blue-600 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Enrolled Learners (44)</span>
          </button>
          <button
            onClick={() => setActiveTab("faculty")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === "faculty" ? "bg-blue-600 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Faculty & Teachers (7)</span>
          </button>
          <button
            onClick={() => setActiveTab("timetable")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === "timetable" ? "bg-blue-600 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Weekly Timetable</span>
          </button>
        </div>

        {/* Bento Grid: Left (7 cols) + Right (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT COLUMN: Student Roster & Academic Standing (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/60">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Users className="w-4 h-4 text-blue-600" />
                  Cohort Enrolled Student Roster
                </h3>

                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchRoster}
                    onChange={(e) => setSearchRoster(e.target.value)}
                    placeholder="Search candidate name or roll..."
                    className="pl-8 pr-3 py-1.5 border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-blue-600 w-full sm:w-56"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-100/70 text-slate-600 font-semibold uppercase tracking-wider text-[11px] border-b border-slate-200">
                      <th className="py-3 px-3 text-center w-10">Rank</th>
                      <th className="py-3 px-3">Student Name</th>
                      <th className="py-3 px-3">Roll ID</th>
                      <th className="py-3 px-3 text-right">Term GPA</th>
                      <th className="py-3 px-3 text-right">Attend.</th>
                      <th className="py-3 px-3 text-center">Tuition</th>
                      <th className="py-3 px-3 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800">
                    {filteredStudents.map((st) => (
                      <tr key={st.id} className="hover:bg-slate-50 transition-colors">
                        <td className="py-3 px-3 text-center font-mono font-bold text-slate-500">
                          #{st.rank}
                        </td>
                        <td className="py-3 px-3">
                          <div className="flex items-center gap-2.5">
                            <img
                              src={st.avatar}
                              alt={st.nameEn}
                              className="w-8 h-8 rounded-lg object-cover border border-slate-200 shrink-0"
                            />
                            <div>
                              <p className="font-bold text-slate-900">{st.nameEn}</p>
                              <p className="text-[10px] text-slate-500 font-title">{st.nameAm}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-3 font-mono text-slate-600">{st.rollNo}</td>
                        <td className="py-3 px-3 text-right font-mono font-bold text-blue-600">{st.gpa}</td>
                        <td className="py-3 px-3 text-right font-mono text-emerald-700">{st.attendance}</td>
                        <td className="py-3 px-3 text-center">
                          <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                            Cleared
                          </span>
                        </td>
                        <td className="py-3 px-3 text-center">
                          <Link
                            href={`/admin/students/${st.rollNo}`}
                            className="text-blue-600 hover:text-blue-800 font-semibold text-[11px]"
                          >
                            Dossier
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-3 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex items-center justify-between">
                <span>Showing {filteredStudents.length} of {students.length} students</span>
                <span className="font-mono text-slate-400">Classroom B-204</span>
              </div>
            </div>

            {/* Cohort Grade Band Distribution Graphic */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-500" />
                Cohort Grade Band Distribution (Term 1)
              </h4>
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100 space-y-1">
                  <span className="text-[11px] text-emerald-800 font-bold">Band A (3.5 - 4.0)</span>
                  <p className="text-xl font-bold text-emerald-700 font-mono">14 Students</p>
                  <p className="text-[10px] text-emerald-600">32% of Section</p>
                </div>
                <div className="p-3 bg-blue-50 rounded-xl border border-blue-100 space-y-1">
                  <span className="text-[11px] text-blue-800 font-bold">Band B (3.0 - 3.49)</span>
                  <p className="text-xl font-bold text-blue-700 font-mono">24 Students</p>
                  <p className="text-[10px] text-blue-600">54% of Section</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[11px] text-slate-700 font-bold">Band C (2.0 - 2.99)</span>
                  <p className="text-xl font-bold text-slate-800 font-mono">6 Students</p>
                  <p className="text-[10px] text-slate-500">14% of Section</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Faculty & Timetable (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Assigned Subject Teachers */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-blue-600" />
                  Assigned Subject Teachers Matrix
                </h3>
                <span className="text-[10px] font-semibold text-blue-600">7 Instructors</span>
              </div>

              <div className="space-y-2.5">
                {facultyTeachers.map((ft) => (
                  <div
                    key={ft.code}
                    className="p-3 bg-slate-50 rounded-xl border border-slate-200/70 flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-slate-900">{ft.subject}</span>
                        <span className="text-[10px] font-mono text-slate-400">({ft.code})</span>
                      </div>
                      <p className="text-[11px] text-slate-600">{ft.teacher} • {ft.degree}</p>
                    </div>
                    <span className="font-mono text-blue-700 font-bold text-[11px] shrink-0 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                      {ft.periods} hrs/wk
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Today's Schedule Quick View */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2.5">
                <Clock className="w-4 h-4 text-teal-600" />
                Today&apos;s Class Schedule
              </h3>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                  <span className="font-mono text-slate-500">08:30 - 09:15</span>
                  <span className="font-semibold text-slate-900">Period 1: Pure Mathematics</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-blue-50 border border-blue-200">
                  <span className="font-mono text-blue-700 font-bold">09:20 - 10:05</span>
                  <span className="font-bold text-blue-900 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                    Period 2: Advanced Physics (Active)
                  </span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                  <span className="font-mono text-slate-500">10:10 - 10:55</span>
                  <span className="font-semibold text-slate-900">Period 3: Chemistry Practicum</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                  <span className="font-mono text-slate-500">11:15 - 12:00</span>
                  <span className="font-semibold text-slate-900">Period 4: Amharic Literature</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Parent Broadcast SMS Modal */}
      {isSmsModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-emerald-600" />
              Broadcast SMS to Section 11-B Parents
            </h3>
            <p className="text-xs text-slate-500">
              Message will be sent to 44 verified Ethio Telecom guardian phone numbers.
            </p>

            {smsSent ? (
              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                44 SMS messages queued for immediate delivery!
              </div>
            ) : (
              <form onSubmit={handleSendBroadcast} className="space-y-3">
                <textarea
                  rows={4}
                  required
                  value={smsMessage}
                  onChange={(e) => setSmsMessage(e.target.value)}
                  placeholder="Type broadcast message (English or Amharic)..."
                  className="w-full p-3 border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-emerald-600"
                />
                <div className="flex justify-between items-center text-[11px] text-slate-400">
                  <span>Characters: {smsMessage.length} / 160 (1 SMS)</span>
                  <span>Gateway: Ethio Telecom</span>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsSmsModalOpen(false)}
                    className="px-4 py-2 text-xs font-semibold text-slate-600"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSendingSms}
                    className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5"
                  >
                    {isSendingSms ? "Dispatching..." : "Send Broadcast"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
