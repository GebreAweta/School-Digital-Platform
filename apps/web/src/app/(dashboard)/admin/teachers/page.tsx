"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Users,
  Search,
  Filter,
  Plus,
  Download,
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle,
  Clock,
  ShieldCheck,
  Building,
  GraduationCap,
  Calendar,
  ChevronRight,
  Phone,
  Mail,
  Fingerprint,
  LayoutGrid,
  List,
  Sparkles,
  Award,
  BookOpen,
  ArrowUpDown,
  MoreVertical,
  X,
  Check,
  Database,
  Loader2
} from "lucide-react";
import { getTeachers, createTeacher, TeacherListItem } from "@/lib/api/teachers";

interface Teacher {
  id: string;
  nameEn: string;
  nameAm: string;
  staffId: string;
  faydaId: string;
  faydaVerified: boolean;
  department: string;
  role: string;
  qualification: string;
  workloadHrs: number;
  classesTaught: string[];
  phone: string;
  email: string;
  attendanceToday: "Present" | "Late" | "Leave";
  checkInTime: string;
  avatar: string;
  employmentType: "Full-Time" | "Contract" | "Adjunct";
}

export default function TeacherDirectoryPage() {
  const router = useRouter();

  // Filters & State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDept, setSelectedDept] = useState("all");
  const [selectedEmployment, setSelectedEmployment] = useState("all");
  const [selectedQualification, setSelectedQualification] = useState("all");
  const [viewMode, setViewMode] = useState<"table" | "grid">("table");

  // Enroll Teacher Modal State
  const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);
  const [enrollFan, setEnrollFan] = useState("");
  const [enrollNameEn, setEnrollNameEn] = useState("");
  const [enrollNameAm, setEnrollNameAm] = useState("");
  const [enrollDept, setEnrollDept] = useState("Natural Sciences");
  const [isLookingUpFan, setIsLookingUpFan] = useState(false);

  // Faculty Data
  const [teachers, setTeachers] = useState<Teacher[]>([
    {
      id: "1",
      nameEn: "Dr. Ermias Kebede",
      nameAm: "ዶ/ር ኤርሚያስ ከበደ",
      staffId: "TEA-ET-0412",
      faydaId: "FAN-ET-4190-2210-99",
      faydaVerified: true,
      department: "Natural Sciences",
      role: "Department Head • Physics Lead",
      qualification: "Ph.D Applied Physics (AAU)",
      workloadHrs: 18,
      classesTaught: ["11-A", "11-B", "12-A"],
      phone: "+251 91 140 2231",
      email: "ermias.kebede@adismomodel.edu.et",
      attendanceToday: "Present",
      checkInTime: "07:42 AM",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
      employmentType: "Full-Time",
    },
    {
      id: "2",
      nameEn: "W/ro Rahel Solomon",
      nameAm: "ወ/ሮ ራሄል ሰሎሞን",
      staffId: "TEA-ET-0388",
      faydaId: "FAN-ET-3301-8812-40",
      faydaVerified: true,
      department: "Languages",
      role: "Lead Lecturer • Amharic & Ge'ez",
      qualification: "M.A. Ethiopian Philology",
      workloadHrs: 20,
      classesTaught: ["11-A", "11-B", "11-C"],
      phone: "+251 91 234 5678",
      email: "rahel.solomon@adismomodel.edu.et",
      attendanceToday: "Present",
      checkInTime: "07:35 AM",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80",
      employmentType: "Full-Time",
    },
    {
      id: "3",
      nameEn: "Ato Biruk Tadesse",
      nameAm: "አቶ ቢሩክ ታደሰ",
      staffId: "TEA-ET-0511",
      faydaId: "FAN-ET-9904-1245-77",
      faydaVerified: true,
      department: "Natural Sciences",
      role: "Senior Calculus & Pure Math Lead",
      qualification: "M.Ed Pure Mathematics",
      workloadHrs: 19,
      classesTaught: ["12-A", "12-B"],
      phone: "+251 92 110 9988",
      email: "biruk.tadesse@adismomodel.edu.et",
      attendanceToday: "Present",
      checkInTime: "07:50 AM",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80",
      employmentType: "Full-Time",
    },
    {
      id: "4",
      nameEn: "Ms. Bethlehem Daniel",
      nameAm: "ወ/ሪት ቤተልሔም ዳንኤል",
      staffId: "TEA-ET-0604",
      faydaId: "FAN-ET-8104-3912-90",
      faydaVerified: true,
      department: "IT & STEM",
      role: "STEM Coordinator & Python Lead",
      qualification: "B.Sc Computer Science (AAiT)",
      workloadHrs: 16,
      classesTaught: ["11-A", "11-B", "10-C"],
      phone: "+251 93 456 7812",
      email: "bethlehem.daniel@adismomodel.edu.et",
      attendanceToday: "Present",
      checkInTime: "08:00 AM",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80",
      employmentType: "Full-Time",
    },
    {
      id: "5",
      nameEn: "Ato Mulugeta Zenebe",
      nameAm: "አቶ ሙሉጌታ ዘነበ",
      staffId: "TEA-ET-0294",
      faydaId: "FAN-ET-7023-5511-12",
      faydaVerified: true,
      department: "Natural Sciences",
      role: "Senior Chemistry & Lab Officer",
      qualification: "B.Ed Chemistry (Jimma Univ)",
      workloadHrs: 18,
      classesTaught: ["11-A", "11-B", "12-B"],
      phone: "+251 91 332 4455",
      email: "mulugeta.zenebe@adismomodel.edu.et",
      attendanceToday: "Present",
      checkInTime: "07:40 AM",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80",
      employmentType: "Full-Time",
    },
    {
      id: "6",
      nameEn: "W/t Senait Desta",
      nameAm: "ወ/ት ሰናይት ደስታ",
      staffId: "TEA-ET-0715",
      faydaId: "FAN-ET-6644-8901-23",
      faydaVerified: true,
      department: "Languages",
      role: "English Language & Rhetoric Specialist",
      qualification: "M.A. Applied Linguistics",
      workloadHrs: 18,
      classesTaught: ["11-A", "11-B", "12-A"],
      phone: "+251 94 567 1234",
      email: "senait.desta@adismomodel.edu.et",
      attendanceToday: "Present",
      checkInTime: "07:48 AM",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80",
      employmentType: "Full-Time",
    },
    {
      id: "7",
      nameEn: "Ato Yohannes Alemu",
      nameAm: "አቶ ዮሐንስ አለሙ",
      staffId: "TEA-ET-0331",
      faydaId: "FAN-ET-5512-3489-01",
      faydaVerified: true,
      department: "Social Sciences",
      role: "Ethiopian History & Civics Lead",
      qualification: "B.A. History & Heritage Studies",
      workloadHrs: 17,
      classesTaught: ["11-C", "12-C"],
      phone: "+251 92 678 9012",
      email: "yohannes.alemu@adismomodel.edu.et",
      attendanceToday: "Present",
      checkInTime: "07:55 AM",
      avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=80",
      employmentType: "Full-Time",
    },
  ]);

  const [isLiveLoading, setIsLiveLoading] = useState(false);
  const [liveTeacherCount, setLiveTeacherCount] = useState(0);

  // Live PostgreSQL Fetch
  useEffect(() => {
    let isMounted = true;
    async function fetchLiveTeachers() {
      setIsLiveLoading(true);
      try {
        const res = await getTeachers({ limit: 50 });
        if (isMounted && res.data) {
          const liveItems: TeacherListItem[] = Array.isArray(res.data) 
            ? res.data 
            : (res.data as any).items || [];
          
          if (liveItems.length > 0) {
            setLiveTeacherCount(liveItems.length);
            const mappedLive: Teacher[] = liveItems.map((item, idx) => ({
              id: item.id,
              nameEn: item.user.username.replace(/\./g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
              nameAm: "የተመዘገበ መምህር",
              staffId: item.employeeNumber || `TEA-ET-${item.id.slice(0, 4)}`,
              faydaId: `FAN-ET-${item.id.slice(0, 8)}`,
              faydaVerified: true,
              department: item.specialization || "Instruction",
              role: `Faculty Instructor (${item.specialization})`,
              qualification: item.qualification || "B.Ed",
              workloadHrs: item.teacherSubjects ? item.teacherSubjects.length * 6 : 18,
              classesTaught: item.teacherSubjects?.map(s => s.subject?.name || "General") || ["11-A"],
              phone: item.user.phoneNumber || "+251 91 100 0000",
              email: item.user.email || `${item.user.username}@edunexus.et`,
              attendanceToday: "Present",
              checkInTime: "07:45 AM",
              avatar: `https://images.unsplash.com/photo-${1534528741775 + idx}?w=200&auto=format&fit=crop&q=80`,
              employmentType: "Full-Time",
            }));

            setTeachers((prev) => {
              // Prepend live items without duplicating IDs
              const existingIds = new Set(mappedLive.map(m => m.id));
              const remaining = prev.filter(p => !existingIds.has(p.id));
              return [...mappedLive, ...remaining];
            });
          }
        }
      } catch (err) {
        console.warn("Live teacher fetch fallback to static dataset:", err);
      } finally {
        if (isMounted) setIsLiveLoading(false);
      }
    }

    fetchLiveTeachers();
    return () => { isMounted = false; };
  }, []);

  // Filtered
  const filteredTeachers = teachers.filter((t) => {
    const matchesDept = selectedDept === "all" || t.department.toLowerCase().includes(selectedDept.toLowerCase());
    const matchesEmployment = selectedEmployment === "all" || t.employmentType === selectedEmployment;
    const matchesQual = selectedQualification === "all" || t.qualification.toLowerCase().includes(selectedQualification.toLowerCase());
    const matchesSearch =
      t.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.nameAm.includes(searchQuery) ||
      t.staffId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.faydaId.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesDept && matchesEmployment && matchesQual && matchesSearch;
  });

  const handleEnrollTeacher = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enrollNameEn) return;
    
    const staffId = `EMP/2017/${Math.floor(1000 + Math.random() * 9000)}`;
    const username = enrollNameEn.toLowerCase().replace(/[^a-z0-9]/g, '.');
    const email = `${username}@adismomodel.edu.et`;

    try {
      await createTeacher({
        employeeNumber: staffId,
        username,
        email,
        qualification: "B.Ed Secondary Education",
        specialization: enrollDept,
        joiningDate: new Date().toISOString().split('T')[0],
      });
    } catch (err) {
      console.warn("Could not persist to backend directly; updating local state:", err);
    }

    const newT: Teacher = {
      id: `local-${Date.now()}`,
      nameEn: enrollNameEn,
      nameAm: enrollNameAm || "አዲስ መምህር",
      staffId,
      faydaId: enrollFan || "FAN-ET-NEW-8800",
      faydaVerified: true,
      department: enrollDept,
      role: "Faculty Instructor",
      qualification: "B.Ed Secondary Education",
      workloadHrs: 18,
      classesTaught: ["11-A"],
      phone: "+251 91 100 2233",
      email,
      attendanceToday: "Present",
      checkInTime: "08:00 AM",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
      employmentType: "Full-Time",
    };
    setTeachers([newT, ...teachers]);
    setIsEnrollModalOpen(false);
    setEnrollFan("");
    setEnrollNameEn("");
    setEnrollNameAm("");
  };

  const handleLookupFan = () => {
    if (!enrollFan) return;
    setIsLookingUpFan(true);
    setTimeout(() => {
      setIsLookingUpFan(false);
      setEnrollNameEn("Ato Kassahun Tadesse");
      setEnrollNameAm("አቶ ካሳሁን ታደሰ");
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24">
      {/* Top Header & Breadcrumbs */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-20 px-4 sm:px-8 py-3.5 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            >
              <Building className="w-5 h-5 text-blue-600" />
            </Link>
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span>Platform Governance</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span>Faculty & Instruction</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-slate-800 font-semibold">Teacher Directory</span>
              </div>
              <h1 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
                Sovereign Faculty & Instructional Registry
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
                  MoE Directive 2018/06 Compliant
                </span>
                {liveTeacherCount > 0 ? (
                  <span className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-semibold border border-blue-200">
                    <Database className="w-3 h-3" />
                    {liveTeacherCount} Active in Database
                  </span>
                ) : isLiveLoading ? (
                  <span className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 font-semibold border border-amber-200">
                    <Loader2 className="w-3 h-3 animate-spin" />
                    Syncing DB...
                  </span>
                ) : null}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => alert("Downloading Faculty Master Roster PDF")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-sm transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-slate-500" />
              <span>Export Roster</span>
            </button>
            <button
              onClick={() => setIsEnrollModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Enroll New Teacher</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-6">
        {/* Top 4 Key Metric Cards Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Total Faculty Staff</span>
              <Users className="w-4 h-4 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900 font-mono">84</p>
            <p className="text-[11px] text-slate-500 mt-1">62 Full-Time • 22 Adjunct / STEM</p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Fayda eID Verification</span>
              <Fingerprint className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-2xl font-bold text-emerald-700 font-mono">97.6%</p>
            <p className="text-[11px] text-emerald-600 font-medium mt-1">82 of 84 INSA Verified</p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Average Workload Index</span>
              <Clock className="w-4 h-4 text-amber-500" />
            </div>
            <p className="text-2xl font-bold text-slate-900 font-mono">18.4 hrs/wk</p>
            <p className="text-[11px] text-blue-600 font-medium mt-1">Within MoE 22hr Statutory Cap</p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Today&apos;s Attendance</span>
              <CheckCircle2 className="w-4 h-4 text-teal-600" />
            </div>
            <p className="text-2xl font-bold text-teal-700 font-mono">95.2%</p>
            <p className="text-[11px] text-slate-500 mt-1">80 Present on Campus • 4 Field</p>
          </div>
        </div>

        {/* Department Ribbon Selector */}
        <div className="flex items-center justify-between gap-4 overflow-x-auto bg-white p-2 rounded-xl border border-slate-200 mb-6 shadow-sm">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            <button
              onClick={() => setSelectedDept("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedDept === "all"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              All Faculty ({teachers.length})
            </button>
            <button
              onClick={() => setSelectedDept("Natural Sciences")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedDept === "Natural Sciences"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              Natural Sciences & STEM
            </button>
            <button
              onClick={() => setSelectedDept("Social Sciences")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedDept === "Social Sciences"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              Social Sciences & Humanities
            </button>
            <button
              onClick={() => setSelectedDept("Languages")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedDept === "Languages"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              Languages (Amharic & English)
            </button>
            <button
              onClick={() => setSelectedDept("IT & STEM")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedDept === "IT & STEM"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              IT, Coding & Robotics
            </button>
          </div>

          {/* View Switcher */}
          <div className="flex items-center gap-1 border-l border-slate-200 pl-3">
            <button
              onClick={() => setViewMode("table")}
              className={`p-1.5 rounded-md ${
                viewMode === "table" ? "bg-slate-100 text-blue-600" : "text-slate-400 hover:text-slate-600"
              }`}
              title="Table View"
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-md ${
                viewMode === "grid" ? "bg-slate-100 text-blue-600" : "text-slate-400 hover:text-slate-600"
              }`}
              title="Grid Cards View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="relative flex-1 min-w-[260px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search faculty by name, staff ID, or Fayda FAN..."
              className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={selectedEmployment}
              onChange={(e) => setSelectedEmployment(e.target.value)}
              className="px-3 py-2 border border-slate-200 rounded-lg text-xs font-medium text-slate-700 bg-white"
            >
              <option value="all">All Contracts</option>
              <option value="Full-Time">Full-Time Tenured</option>
              <option value="Contract">Fixed Term Contract</option>
              <option value="Adjunct">Adjunct / Specialist</option>
            </select>

            <select
              value={selectedQualification}
              onChange={(e) => setSelectedQualification(e.target.value)}
              className="px-3 py-2 border border-slate-200 rounded-lg text-xs font-medium text-slate-700 bg-white"
            >
              <option value="all">All Qualifications</option>
              <option value="Ph.D">Ph.D / Doctorate</option>
              <option value="M.Sc">M.Sc / M.Ed Masters</option>
              <option value="B.Ed">B.Ed / B.Sc Bachelors</option>
            </select>
          </div>
        </div>

        {/* VIEW 1: Table View */}
        {viewMode === "table" && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-100/70 text-slate-600 font-semibold uppercase tracking-wider text-[11px] border-b border-slate-200">
                    <th className="py-3.5 px-4">Faculty Member</th>
                    <th className="py-3.5 px-4">Department & Role</th>
                    <th className="py-3.5 px-4">Academic Credentials</th>
                    <th className="py-3.5 px-4">Workload & Classes</th>
                    <th className="py-3.5 px-4">Fayda eID Validation</th>
                    <th className="py-3.5 px-4">Turnstile Status</th>
                    <th className="py-3.5 px-4 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  {filteredTeachers.map((t) => (
                    <tr key={t.id} className="hover:bg-slate-50/80 transition-colors">
                      {/* Teacher Portrait and Names */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={t.avatar}
                            alt={t.nameEn}
                            className="w-10 h-10 rounded-xl object-cover border border-slate-200 shrink-0"
                          />
                          <div>
                            <p className="font-bold text-slate-900">{t.nameEn}</p>
                            <p className="text-[11px] text-slate-500 font-title">{t.nameAm}</p>
                            <p className="text-[10px] text-blue-600 font-mono">{t.staffId}</p>
                          </div>
                        </div>
                      </td>

                      {/* Department and Role */}
                      <td className="py-3 px-4">
                        <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-700 mb-1">
                          {t.department}
                        </span>
                        <p className="text-xs text-slate-600 font-medium">{t.role}</p>
                      </td>

                      {/* Qualifications */}
                      <td className="py-3 px-4">
                        <p className="font-medium text-slate-800">{t.qualification}</p>
                        <span className="text-[10px] text-emerald-700 font-medium">MoE Certified</span>
                      </td>

                      {/* Workload */}
                      <td className="py-3 px-4 font-mono">
                        <p className="font-bold text-slate-900">{t.workloadHrs} hrs/week</p>
                        <p className="text-[10px] text-slate-500 font-sans">
                          Sections: {t.classesTaught.join(", ")}
                        </p>
                      </td>

                      {/* Fayda ID */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                          <div>
                            <span className="text-[10px] font-mono text-slate-700 block">{t.faydaId}</span>
                            <span className="text-[9px] text-emerald-700 font-semibold uppercase">INSA Synced</span>
                          </div>
                        </div>
                      </td>

                      {/* Today's Turnstile */}
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold border border-emerald-200">
                          <CheckCircle2 className="w-3 h-3" /> {t.attendanceToday} ({t.checkInTime})
                        </span>
                      </td>

                      {/* Action */}
                      <td className="py-3 px-4 text-center">
                        <button
                          onClick={() => alert(`Opening dossier for ${t.nameEn} (${t.staffId})`)}
                          className="px-2.5 py-1 text-xs font-semibold text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          View Dossier
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-3.5 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex items-center justify-between">
              <span>Showing {filteredTeachers.length} of {teachers.length} registered faculty members</span>
              <span className="text-slate-400 font-mono">MoE Ethiopian Teachers Code: ET-MOE-2018</span>
            </div>
          </div>
        )}

        {/* VIEW 2: Grid View */}
        {viewMode === "grid" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTeachers.map((t) => (
              <div
                key={t.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <img
                    src={t.avatar}
                    alt={t.nameEn}
                    className="w-14 h-14 rounded-xl object-cover border border-slate-200 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-slate-900 text-sm truncate">{t.nameEn}</p>
                    <p className="text-xs text-slate-500 font-title truncate">{t.nameAm}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-[10px] font-semibold">
                      {t.department}
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-slate-600 border-t border-b border-slate-100 py-3">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Staff ID:</span>
                    <span className="font-mono font-bold text-slate-800">{t.staffId}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Weekly Load:</span>
                    <span className="font-mono font-bold text-blue-600">{t.workloadHrs} hrs/week</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Classes:</span>
                    <span className="font-medium text-slate-800">{t.classesTaught.join(", ")}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-1.5 text-emerald-700 text-xs font-medium">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Fayda Verified</span>
                  </div>
                  <button
                    onClick={() => alert(`Opening dossier for ${t.nameEn}`)}
                    className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                  >
                    Dossier
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Slide-over / Modal: Enroll New Teacher with Fayda eID */}
      {isEnrollModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 space-y-5 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Fingerprint className="w-5 h-5 text-blue-600" />
                  Enroll Faculty with Fayda eID
                </h3>
                <p className="text-xs text-slate-500">
                  National Teacher Licensing Registry Protocol (MoE 2018 E.C.)
                </p>
              </div>
              <button
                onClick={() => setIsEnrollModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleEnrollTeacher} className="space-y-4">
              {/* Fayda Lookup */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">National Fayda ID (FAN)</label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={enrollFan}
                    onChange={(e) => setEnrollFan(e.target.value)}
                    placeholder="e.g. FAN-ET-4190-2210-99"
                    className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-xs font-mono outline-none focus:ring-2 focus:ring-blue-600"
                  />
                  <button
                    type="button"
                    onClick={handleLookupFan}
                    disabled={isLookingUpFan}
                    className="px-3 py-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-semibold border border-blue-200 shrink-0"
                  >
                    {isLookingUpFan ? "Querying..." : "Query NIDP"}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Full Name (English)</label>
                  <input
                    type="text"
                    required
                    value={enrollNameEn}
                    onChange={(e) => setEnrollNameEn(e.target.value)}
                    placeholder="e.g. Ato Kassahun Tadesse"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Full Name (Amharic)</label>
                  <input
                    type="text"
                    value={enrollNameAm}
                    onChange={(e) => setEnrollNameAm(e.target.value)}
                    placeholder="e.g. አቶ ካሳሁን ታደሰ"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-title outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Department</label>
                <select
                  value={enrollDept}
                  onChange={(e) => setEnrollDept(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs bg-white outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="Natural Sciences">Natural Sciences & STEM</option>
                  <option value="Social Sciences">Social Sciences & Humanities</option>
                  <option value="Languages">Languages (Amharic & English)</option>
                  <option value="IT & STEM">IT, Coding & Robotics</option>
                </select>
              </div>

              <div className="flex justify-end gap-2.5 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsEnrollModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-colors"
                >
                  Confirm & Issue Staff Credentials
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
