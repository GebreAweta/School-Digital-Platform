"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Printer,
  Download,
  Share2,
  Send,
  CheckCircle2,
  AlertTriangle,
  Award,
  FileText,
  QrCode,
  ShieldCheck,
  ChevronRight,
  Eye,
  Undo2,
  Calendar,
  Users,
  GraduationCap,
  Search,
  Building2,
  Sparkles,
  Clock,
  Layers,
  Check,
  RefreshCw,
  ExternalLink,
  Lock,
  FileCheck2,
  BadgeAlert
} from "lucide-react";

interface SubjectGrade {
  code: string;
  nameEn: string;
  nameAm: string;
  periodsPerWeek: number;
  term1Score?: number;
  caScore: number; // out of 40
  finalExamScore: number; // out of 60
  totalScore: number; // out of 100
  letterGrade: "A+" | "A" | "B+" | "B" | "C+" | "C" | "D" | "F";
  gradeLabel: string;
  gradeLabelAm: string;
  rank: number;
  cohortSize: number;
  teacherRemark: string;
}

interface StudentDossier {
  id: string;
  rollNo: string;
  faydaNid: string;
  nameEn: string;
  nameAm: string;
  gender: "M" | "F";
  age: number;
  gradeLevel: string;
  stream: string;
  streamAm: string;
  section: string;
  academicYear: string;
  term: string;
  homeroomTeacher: string;
  guardianName: string;
  guardianPhone: string;
  rank: number;
  cohortSize: number;
  overallAverage: number;
  conductGrade: "A" | "B" | "C" | "D";
  conductLabel: string;
  conductLabelAm: string;
  totalDays: number;
  daysPresent: number;
  daysAbsentExcused: number;
  daysAbsentUnexcused: number;
  standingStatus: "Promoted with High Distinction" | "Promoted" | "Academic Warning" | "Retained";
  standingStatusAm: string;
  publicationStatus: "PUBLISHED" | "DRAFT" | "PENDING_APPROVAL";
  publishedAt?: string;
  sha256VerificationHash: string;
  verificationQrPayload: string;
  subjects: SubjectGrade[];
}

const mockStudents: StudentDossier[] = [
  {
    id: "STU-11B-001",
    rollNo: "11B-042",
    faydaNid: "FAN-8821-4402-9110",
    nameEn: "Natnael Hailemariam Tadesse",
    nameAm: "ናትናኤል ኃይለማሪያም ታደሰ",
    gender: "M",
    age: 17,
    gradeLevel: "Grade 11",
    stream: "Natural Sciences",
    streamAm: "የተፈጥሮ ሳይንስ",
    section: "Section 11-B",
    academicYear: "2017 E.C. (2024/25 G.C.)",
    term: "Semester II",
    homeroomTeacher: "W/ro Almaz Wolde (M.Ed)",
    guardianName: "Ato Hailemariam Tadesse",
    guardianPhone: "+251 91 142 8890",
    rank: 1,
    cohortSize: 42,
    overallAverage: 94.8,
    conductGrade: "A",
    conductLabel: "Excellent / A",
    conductLabelAm: "እጅግ በጣም ጥሩ",
    totalDays: 110,
    daysPresent: 108,
    daysAbsentExcused: 2,
    daysAbsentUnexcused: 0,
    standingStatus: "Promoted with High Distinction",
    standingStatusAm: "በከፍተኛ ማዕረግ ያለፈ/ች",
    publicationStatus: "PUBLISHED",
    publishedAt: "2025-06-30T14:22:00Z",
    sha256VerificationHash: "3a9f8b1c4e72d6092e09ff7b1248a31e2c9038290bcad5e9f82876b4a8e2390a",
    verificationQrPayload: "https://verify.edunexus.gov.et/cert/REP-2017-11B-042?hash=3a9f8b1c",
    subjects: [
      {
        code: "MAT-110",
        nameEn: "Mathematics (Natural)",
        nameAm: "ሒሳብ (ተፈጥሮ)",
        periodsPerWeek: 5,
        term1Score: 96,
        caScore: 39,
        finalExamScore: 58,
        totalScore: 97,
        letterGrade: "A+",
        gradeLabel: "Distinction",
        gradeLabelAm: "ከፍተኛ ማዕረግ",
        rank: 1,
        cohortSize: 42,
        teacherRemark: "Outstanding analytical & problem-solving mastery."
      },
      {
        code: "PHY-110",
        nameEn: "Physics",
        nameAm: "ፊዚክስ",
        periodsPerWeek: 4,
        term1Score: 94,
        caScore: 38,
        finalExamScore: 57,
        totalScore: 95,
        letterGrade: "A+",
        gradeLabel: "Distinction",
        gradeLabelAm: "ከፍተኛ ማዕረግ",
        rank: 1,
        cohortSize: 42,
        teacherRemark: "Exceptional grasp of electromagnetism & mechanics."
      },
      {
        code: "CHM-110",
        nameEn: "Chemistry",
        nameAm: "ኬሚስትሪ",
        periodsPerWeek: 4,
        term1Score: 92,
        caScore: 37,
        finalExamScore: 56,
        totalScore: 93,
        letterGrade: "A+",
        gradeLabel: "Distinction",
        gradeLabelAm: "ከፍተኛ ማዕረግ",
        rank: 2,
        cohortSize: 42,
        teacherRemark: "Thorough lab precision and organic chemistry synthesis."
      },
      {
        code: "BIO-110",
        nameEn: "Biology",
        nameAm: "ባዮሎጂ",
        periodsPerWeek: 4,
        term1Score: 95,
        caScore: 39,
        finalExamScore: 57,
        totalScore: 96,
        letterGrade: "A+",
        gradeLabel: "Distinction",
        gradeLabelAm: "ከፍተኛ ማዕረግ",
        rank: 1,
        cohortSize: 42,
        teacherRemark: "Commanding understanding of cellular genetics."
      },
      {
        code: "ENG-110",
        nameEn: "English & Technical Writing",
        nameAm: "እንግሊዝኛ ቋንቋ",
        periodsPerWeek: 4,
        term1Score: 91,
        caScore: 36,
        finalExamScore: 56,
        totalScore: 92,
        letterGrade: "A+",
        gradeLabel: "Distinction",
        gradeLabelAm: "ከፍተኛ ማዕረግ",
        rank: 3,
        cohortSize: 42,
        teacherRemark: "Eloquent argumentative essays and critical discourse."
      },
      {
        code: "AMH-110",
        nameEn: "Amharic Literature",
        nameAm: "አማርኛ ሥነ-ጽሑፍ",
        periodsPerWeek: 3,
        term1Score: 90,
        caScore: 37,
        finalExamScore: 55,
        totalScore: 92,
        letterGrade: "A+",
        gradeLabel: "Distinction",
        gradeLabelAm: "ከፍተኛ ማዕረግ",
        rank: 2,
        cohortSize: 42,
        teacherRemark: "High appreciation of classical Ge'ez poetic metrics."
      },
      {
        code: "ICT-110",
        nameEn: "Information Communication Tech",
        nameAm: "ኢንፎርሜሽን ኮሚዩኒኬሽን ቴክኖሎጂ",
        periodsPerWeek: 3,
        term1Score: 98,
        caScore: 40,
        finalExamScore: 59,
        totalScore: 99,
        letterGrade: "A+",
        gradeLabel: "Distinction",
        gradeLabelAm: "ከፍተኛ ማዕረግ",
        rank: 1,
        cohortSize: 42,
        teacherRemark: "Exceptional Python computational projects and algorithms."
      },
      {
        code: "CIV-110",
        nameEn: "Civics & Ethical Studies",
        nameAm: "ሥነ-ዜጋና ሥነ-ምግባር",
        periodsPerWeek: 2,
        term1Score: 90,
        caScore: 36,
        finalExamScore: 53,
        totalScore: 89,
        letterGrade: "A",
        gradeLabel: "Very Good",
        gradeLabelAm: "በጣም ጥሩ",
        rank: 4,
        cohortSize: 42,
        teacherRemark: "Active participant in democratic constitutional debates."
      },
      {
        code: "PHE-110",
        nameEn: "Physical Education",
        nameAm: "የአካል ማጎልመሻ ትምህርት",
        periodsPerWeek: 1,
        term1Score: 95,
        caScore: 39,
        finalExamScore: 56,
        totalScore: 95,
        letterGrade: "A+",
        gradeLabel: "Distinction",
        gradeLabelAm: "ከፍተኛ ማዕረግ",
        rank: 1,
        cohortSize: 42,
        teacherRemark: "Exemplary sportsmanship and athletic stamina."
      }
    ]
  },
  {
    id: "STU-11B-002",
    rollNo: "11B-018",
    faydaNid: "FAN-3920-1192-8402",
    nameEn: "Bethlehem Alemayehu Worku",
    nameAm: "ቤተልሔም ዓለማየሁ ወርቁ",
    gender: "F",
    age: 17,
    gradeLevel: "Grade 11",
    stream: "Natural Sciences",
    streamAm: "የተፈጥሮ ሳይንስ",
    section: "Section 11-B",
    academicYear: "2017 E.C. (2024/25 G.C.)",
    term: "Semester II",
    homeroomTeacher: "W/ro Almaz Wolde (M.Ed)",
    guardianName: "W/ro Aster Kebede",
    guardianPhone: "+251 92 344 7711",
    rank: 2,
    cohortSize: 42,
    overallAverage: 93.4,
    conductGrade: "A",
    conductLabel: "Excellent / A",
    conductLabelAm: "እጅግ በጣም ጥሩ",
    totalDays: 110,
    daysPresent: 110,
    daysAbsentExcused: 0,
    daysAbsentUnexcused: 0,
    standingStatus: "Promoted with High Distinction",
    standingStatusAm: "በከፍተኛ ማዕረግ ያለፈ/ች",
    publicationStatus: "PUBLISHED",
    publishedAt: "2025-06-30T14:22:00Z",
    sha256VerificationHash: "5f8a1b9c2d3e4f5061728394a5b6c7d8e9f0123456789abcdef0123456789abc",
    verificationQrPayload: "https://verify.edunexus.gov.et/cert/REP-2017-11B-018?hash=5f8a1b9c",
    subjects: [
      {
        code: "MAT-110",
        nameEn: "Mathematics (Natural)",
        nameAm: "ሒሳብ (ተፈጥሮ)",
        periodsPerWeek: 5,
        term1Score: 92,
        caScore: 37,
        finalExamScore: 56,
        totalScore: 93,
        letterGrade: "A+",
        gradeLabel: "Distinction",
        gradeLabelAm: "ከፍተኛ ማዕረግ",
        rank: 2,
        cohortSize: 42,
        teacherRemark: "High diligence and consistent calculus performance."
      },
      {
        code: "PHY-110",
        nameEn: "Physics",
        nameAm: "ፊዚክስ",
        periodsPerWeek: 4,
        term1Score: 91,
        caScore: 36,
        finalExamScore: 55,
        totalScore: 91,
        letterGrade: "A+",
        gradeLabel: "Distinction",
        gradeLabelAm: "ከፍተኛ ማዕረግ",
        rank: 3,
        cohortSize: 42,
        teacherRemark: "Keen insight in lab experiments."
      },
      {
        code: "CHM-110",
        nameEn: "Chemistry",
        nameAm: "ኬሚስትሪ",
        periodsPerWeek: 4,
        term1Score: 94,
        caScore: 38,
        finalExamScore: 58,
        totalScore: 96,
        letterGrade: "A+",
        gradeLabel: "Distinction",
        gradeLabelAm: "ከፍተኛ ማዕረግ",
        rank: 1,
        cohortSize: 42,
        teacherRemark: "Top cohort marksman in stoichiometry."
      },
      {
        code: "BIO-110",
        nameEn: "Biology",
        nameAm: "ባዮሎጂ",
        periodsPerWeek: 4,
        term1Score: 93,
        caScore: 38,
        finalExamScore: 56,
        totalScore: 94,
        letterGrade: "A+",
        gradeLabel: "Distinction",
        gradeLabelAm: "ከፍተኛ ማዕረግ",
        rank: 2,
        cohortSize: 42,
        teacherRemark: "Diligent biological research write-up."
      },
      {
        code: "ENG-110",
        nameEn: "English & Technical Writing",
        nameAm: "እንግሊዝኛ ቋንቋ",
        periodsPerWeek: 4,
        term1Score: 93,
        caScore: 38,
        finalExamScore: 57,
        totalScore: 95,
        letterGrade: "A+",
        gradeLabel: "Distinction",
        gradeLabelAm: "ከፍተኛ ማዕረግ",
        rank: 1,
        cohortSize: 42,
        teacherRemark: "Polished grammar, debate leadership."
      },
      {
        code: "AMH-110",
        nameEn: "Amharic Literature",
        nameAm: "አማርኛ ሥነ-ጽሑፍ",
        periodsPerWeek: 3,
        term1Score: 92,
        caScore: 37,
        finalExamScore: 56,
        totalScore: 93,
        letterGrade: "A+",
        gradeLabel: "Distinction",
        gradeLabelAm: "ከፍተኛ ማዕረግ",
        rank: 1,
        cohortSize: 42,
        teacherRemark: "Exemplary linguistic essays."
      },
      {
        code: "ICT-110",
        nameEn: "Information Communication Tech",
        nameAm: "ኢንፎርሜሽን ኮሚዩኒኬሽን ቴክኖሎጂ",
        periodsPerWeek: 3,
        term1Score: 94,
        caScore: 38,
        finalExamScore: 57,
        totalScore: 95,
        letterGrade: "A+",
        gradeLabel: "Distinction",
        gradeLabelAm: "ከፍተኛ ማዕረግ",
        rank: 2,
        cohortSize: 42,
        teacherRemark: "Reliable database query skills."
      },
      {
        code: "CIV-110",
        nameEn: "Civics & Ethical Studies",
        nameAm: "ሥነ-ዜጋና ሥነ-ምግባር",
        periodsPerWeek: 2,
        term1Score: 88,
        caScore: 35,
        finalExamScore: 52,
        totalScore: 87,
        letterGrade: "A",
        gradeLabel: "Very Good",
        gradeLabelAm: "በጣም ጥሩ",
        rank: 5,
        cohortSize: 42,
        teacherRemark: "Thoughtful community case studies."
      },
      {
        code: "PHE-110",
        nameEn: "Physical Education",
        nameAm: "የአካል ማጎልመሻ ትምህርት",
        periodsPerWeek: 1,
        term1Score: 90,
        caScore: 37,
        finalExamScore: 53,
        totalScore: 90,
        letterGrade: "A",
        gradeLabel: "Very Good",
        gradeLabelAm: "በጣም ጥሩ",
        rank: 4,
        cohortSize: 42,
        teacherRemark: "Active participant in school gymnastics."
      }
    ]
  }
];

export default function ReportCardsPage() {
  const [selectedStudentId, setSelectedStudentId] = useState<string>("STU-11B-001");
  const [academicYear, setAcademicYear] = useState<string>("2017 E.C. (2024/25)");
  const [term, setTerm] = useState<string>("Semester II (Final)");
  const [selectedClass, setSelectedClass] = useState<string>("Grade 11 - Section B");
  const [viewMode, setViewMode] = useState<"REPORT_CARD" | "CUMULATIVE_TRANSCRIPT">("REPORT_CARD");
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const [publishedMap, setPublishedMap] = useState<Record<string, boolean>>({
    "STU-11B-001": true,
    "STU-11B-002": true
  });

  const student = mockStudents.find((s) => s.id === selectedStudentId) || mockStudents[0];
  const isPublished = publishedMap[student.id] ?? false;

  const triggerNotice = (msg: string) => {
    setActionNotice(msg);
    setTimeout(() => setActionNotice(null), 4500);
  };

  const togglePublication = () => {
    const nextState = !isPublished;
    setPublishedMap((prev) => ({ ...prev, [student.id]: nextState }));
    triggerNotice(
      nextState
        ? `Official report card published for ${student.nameEn}. Visible in Student/Guardian portal.`
        : `Report card publication revoked for ${student.nameEn}. Document reverted to administrative draft.`
    );
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSendGuardian = () => {
    triggerNotice(`Encrypted SMS & Telegram notification dispatched to ${student.guardianName} (${student.guardianPhone}).`);
  };

  const handleBulkPrint = () => {
    triggerNotice(`Batch print spool triggered: 42 official sealed report cards generated for ${selectedClass}.`);
  };

  return (
    <div className="space-y-6 pb-20 print:p-0 print:m-0 print:space-y-0">
      {/* Top Banner & Control Bar (Hidden during print) */}
      <div className="print:hidden space-y-4">
        {/* Breadcrumb & Navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
              <Link href="/admin" className="hover:text-foreground transition-colors">
                Admin Console
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <Link href="/admin/examinations" className="hover:text-foreground transition-colors">
                Academic Records & Grading
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-foreground font-medium">Official Report Cards & Ministry Transcripts</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                  Official Report Cards &amp; Transcripts
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-semibold font-mono">
                    MoE Statutory Compliant
                  </span>
                </h1>
                <p className="text-xs text-muted-foreground mt-0.5">
                  የተማሪዎች ውጤት ካርድ እና ኦፊሴላዊ የትምህርት ማስረጃ • INSA-certified QR verification, Ge&apos;ez calendar &amp; cohort metrics
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setViewMode(viewMode === "REPORT_CARD" ? "CUMULATIVE_TRANSCRIPT" : "REPORT_CARD")}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
            >
              <Layers className="h-3.5 w-3.5 text-primary" />
              {viewMode === "REPORT_CARD" ? "Switch to 4-Year Cumulative Transcript" : "Switch to Term Report Card"}
            </button>

            <button
              onClick={handleSendGuardian}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
              title="Dispatch SMS / Telegram notification to registered parent guardian"
            >
              <Send className="h-3.5 w-3.5 text-blue-500" />
              Send to Guardian
            </button>

            <button
              onClick={handleBulkPrint}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
              title="Print all report cards in this cohort"
            >
              <Users className="h-3.5 w-3.5 text-amber-500" />
              Bulk Print Class (42)
            </button>

            <button
              onClick={togglePublication}
              className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all shadow-sm border ${
                isPublished
                  ? "bg-amber-500/10 text-amber-500 border-amber-500/20 hover:bg-amber-500/20"
                  : "bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700"
              }`}
            >
              {isPublished ? (
                <>
                  <Lock className="h-3.5 w-3.5" />
                  Revoke Publication
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Publish Report Card
                </>
              )}
            </button>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-md"
            >
              <Printer className="h-4 w-4" />
              Print Official Report (.PDF)
            </button>
          </div>
        </div>

        {/* Action notification alert */}
        {actionNotice && (
          <div className="p-3.5 rounded-xl bg-primary/10 border border-primary/20 text-foreground flex items-center justify-between text-xs animate-in fade-in slide-in-from-top-2">
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 text-primary shrink-0" />
              <span>{actionNotice}</span>
            </div>
            <button onClick={() => setActionNotice(null)} className="text-muted-foreground hover:text-foreground text-xs font-semibold">
              Dismiss
            </button>
          </div>
        )}

        {/* Filter & Selection Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 bg-card border border-border p-4 rounded-xl shadow-sm">
          {/* Cohort Selector */}
          <div>
            <label className="block text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
              Class Cohort &amp; Section
            </label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="Grade 11 - Section B">Grade 11 - Section B (Natural Sciences)</option>
              <option value="Grade 11 - Section A">Grade 11 - Section A (Natural Sciences)</option>
              <option value="Grade 11 - Section C">Grade 11 - Section C (Social Sciences)</option>
              <option value="Grade 12 - Section A">Grade 12 - Section A (Preparatory)</option>
              <option value="Grade 10 - Section B">Grade 10 - Section B (General)</option>
            </select>
          </div>

          {/* Academic Year Selector */}
          <div>
            <label className="block text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
              Academic Calendar Year
            </label>
            <select
              value={academicYear}
              onChange={(e) => setAcademicYear(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="2017 E.C. (2024/25)">2017 E.C. (2024/25 G.C.) - Current Active</option>
              <option value="2016 E.C. (2023/24)">2016 E.C. (2023/24 G.C.) - Archived</option>
              <option value="2015 E.C. (2022/23)">2015 E.C. (2022/23 G.C.) - Archived</option>
            </select>
          </div>

          {/* Term Window */}
          <div>
            <label className="block text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
              Reporting Term Window
            </label>
            <select
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="Semester II (Final)">Semester II (Cumulative Final &amp; Promotion)</option>
              <option value="Semester I (Midterm)">Semester I (Midterm &amp; Term I Exam)</option>
            </select>
          </div>

          {/* Student Dossier Picker */}
          <div>
            <label className="block text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
              Select Student Record
            </label>
            <select
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground font-medium focus:outline-none focus:ring-1 focus:ring-primary"
            >
              {mockStudents.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.rollNo} • {s.nameEn} ({s.nameAm}) - Rank #{s.rank}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Official Document Container (Parchment Paper Styling for Screen and Print) */}
      <div className="bg-card print:bg-white text-card-foreground print:text-neutral-900 border border-border print:border-none rounded-2xl print:rounded-none shadow-xl print:shadow-none p-6 sm:p-10 max-w-5xl mx-auto font-sans relative overflow-hidden transition-all">
        {/* Subtle Watermark Emblem for Authenticity */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.025] print:opacity-[0.04] pointer-events-none select-none">
          <svg className="w-[600px] h-[600px]" viewBox="0 0 200 200" fill="currentColor">
            <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="4" fill="none" />
            <polygon points="100,20 124,78 186,82 138,122 153,182 100,148 47,182 62,122 14,82 76,78" />
          </svg>
        </div>

        {viewMode === "REPORT_CARD" ? (
          /* ======================================================== */
          /* SCREEN 30: OFFICIAL PRINTABLE REPORT CARD                */
          /* ======================================================== */
          <div className="space-y-6 relative z-10">
            {/* Header: Federal & School Sovereign Crest */}
            <div className="border-b-2 border-border print:border-neutral-800 pb-5 text-center relative">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                {/* Ministry of Education Emblem */}
                <div className="flex items-center gap-3">
                  <div className="h-16 w-16 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center text-primary print:border-neutral-900 print:text-neutral-900 shrink-0">
                    <svg className="h-10 w-10" viewBox="0 0 100 100" fill="currentColor">
                      <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="3" />
                      <path d="M50 15 L78 35 L78 68 L50 88 L22 68 L22 35 Z" fill="none" stroke="currentColor" strokeWidth="2" />
                      <circle cx="50" cy="50" r="14" fill="currentColor" />
                    </svg>
                  </div>
                  <div className="text-left hidden sm:block">
                    <div className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase print:text-neutral-600">
                      Federal Democratic Republic of Ethiopia
                    </div>
                    <div className="text-xs font-semibold text-foreground print:text-neutral-900 font-ethiopic">
                      የኢትዮጵያ ፌዴራላዊ ዴሞክራሲያዊ ሪፐብሊክ
                    </div>
                    <div className="text-[10px] text-muted-foreground print:text-neutral-500">
                      Ministry of Education (MoE) • የትምህርት ሚኒስቴር
                    </div>
                  </div>
                </div>

                {/* Center Institution Title */}
                <div className="text-center">
                  <div className="text-[10px] tracking-widest uppercase font-bold text-primary print:text-neutral-900">
                    Secondary &amp; Preparatory Division
                  </div>
                  <h1 className="text-xl sm:text-2xl font-black tracking-tight text-foreground print:text-neutral-900 uppercase">
                    ADDIS MODEL PREPARATORY &amp; SECONDARY SCHOOL
                  </h1>
                  <h2 className="text-base sm:text-lg font-bold text-foreground/90 print:text-neutral-800 font-ethiopic mt-0.5">
                    አዲስ ሞዴል የመሰናዶ እና 2ኛ ደረጃ ትምህርት ቤት
                  </h2>
                  <div className="text-[11px] text-muted-foreground print:text-neutral-600 mt-1 flex items-center justify-center gap-3">
                    <span>Bole Sub-City, Woreda 03, Addis Ababa</span>
                    <span>•</span>
                    <span>MoE Accreditation Code: AA-SEC-99201</span>
                  </div>
                </div>

                {/* School Crest & Status Stamp */}
                <div className="flex flex-col items-end gap-1">
                  <div className="px-3 py-1 rounded border border-border print:border-neutral-400 bg-background print:bg-white text-[11px] font-mono text-foreground font-semibold">
                    FORM: MoE-SECR-04
                  </div>
                  <div className="text-[10px] text-muted-foreground print:text-neutral-500 font-mono">
                    Ref: EDL/{student.academicYear.slice(0, 4)}/{student.rollNo}
                  </div>
                </div>
              </div>

              {/* Title Ribbon */}
              <div className="mt-4 pt-3 border-t border-dashed border-border print:border-neutral-300 flex items-center justify-between text-xs">
                <span className="font-bold uppercase tracking-wider text-primary print:text-neutral-900 flex items-center gap-1.5">
                  <Award className="h-4 w-4" />
                  Official Student Academic Evaluation &amp; Promotion Dossier
                </span>
                <span className="text-muted-foreground print:text-neutral-700 font-medium">
                  {student.academicYear} • {student.term}
                </span>
              </div>
            </div>

            {/* Student Demographic Dossier Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-accent/40 print:bg-neutral-100 p-4 rounded-xl border border-border print:border-neutral-300 text-xs">
              <div>
                <span className="text-[10px] uppercase text-muted-foreground print:text-neutral-500 font-semibold block">
                  Student Name (English)
                </span>
                <span className="font-bold text-foreground print:text-neutral-900 text-sm">{student.nameEn}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-muted-foreground print:text-neutral-500 font-semibold block">
                  የተማሪው ስም (በአማርኛ)
                </span>
                <span className="font-bold text-foreground print:text-neutral-900 text-sm font-ethiopic">{student.nameAm}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-muted-foreground print:text-neutral-500 font-semibold block">
                  National ID (Fayda NIDP)
                </span>
                <span className="font-mono font-bold text-primary print:text-neutral-900">{student.faydaNid}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-muted-foreground print:text-neutral-500 font-semibold block">
                  Cohort &amp; Stream
                </span>
                <span className="font-semibold text-foreground print:text-neutral-900">
                  {student.gradeLevel} - {student.stream} ({student.section})
                </span>
              </div>

              <div>
                <span className="text-[10px] uppercase text-muted-foreground print:text-neutral-500 font-semibold block">
                  Gender &amp; Age
                </span>
                <span className="font-medium text-foreground print:text-neutral-900">
                  {student.gender === "M" ? "Male (ወንድ)" : "Female (ሴት)"} • {student.age} Years
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-muted-foreground print:text-neutral-500 font-semibold block">
                  Roll / ID Number
                </span>
                <span className="font-mono font-bold text-foreground print:text-neutral-900">{student.rollNo}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-muted-foreground print:text-neutral-500 font-semibold block">
                  Homeroom Instructor
                </span>
                <span className="font-medium text-foreground print:text-neutral-900">{student.homeroomTeacher}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-muted-foreground print:text-neutral-500 font-semibold block">
                  Registered Guardian
                </span>
                <span className="font-medium text-foreground print:text-neutral-900">
                  {student.guardianName} ({student.guardianPhone})
                </span>
              </div>
            </div>

            {/* Curricular Subject Performance Matrix */}
            <div className="overflow-x-auto rounded-xl border border-border print:border-neutral-300">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-muted/80 print:bg-neutral-200 border-b border-border print:border-neutral-400 font-semibold text-[11px] text-muted-foreground print:text-neutral-700">
                    <th className="py-2.5 px-3">Subject Code</th>
                    <th className="py-2.5 px-3">Curricular Subject Title (ትምህርት)</th>
                    <th className="py-2.5 px-2 text-center">Hrs/Wk</th>
                    <th className="py-2.5 px-2 text-right">Term I (100)</th>
                    <th className="py-2.5 px-2 text-right">CA (40%)</th>
                    <th className="py-2.5 px-2 text-right">Final (60%)</th>
                    <th className="py-2.5 px-2 text-right font-bold text-foreground print:text-neutral-900">Final (100)</th>
                    <th className="py-2.5 px-2 text-center">Grade</th>
                    <th className="py-2.5 px-2 text-center">Cohort Rank</th>
                    <th className="py-2.5 px-3">Instructor Remark</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border print:divide-neutral-300">
                  {student.subjects.map((sub) => (
                    <tr key={sub.code} className="hover:bg-muted/30 print:hover:bg-transparent transition-colors">
                      <td className="py-2.5 px-3 font-mono font-medium text-muted-foreground print:text-neutral-600">
                        {sub.code}
                      </td>
                      <td className="py-2.5 px-3 font-medium text-foreground print:text-neutral-900">
                        <div>{sub.nameEn}</div>
                        <div className="text-[10px] text-muted-foreground print:text-neutral-600 font-ethiopic">{sub.nameAm}</div>
                      </td>
                      <td className="py-2.5 px-2 text-center text-muted-foreground print:text-neutral-600 font-mono">
                        {sub.periodsPerWeek}
                      </td>
                      <td className="py-2.5 px-2 text-right font-mono text-muted-foreground print:text-neutral-600">
                        {sub.term1Score ?? "—"}
                      </td>
                      <td className="py-2.5 px-2 text-right font-mono text-muted-foreground print:text-neutral-600">
                        {sub.caScore}
                      </td>
                      <td className="py-2.5 px-2 text-right font-mono text-muted-foreground print:text-neutral-600">
                        {sub.finalExamScore}
                      </td>
                      <td className="py-2.5 px-2 text-right font-mono font-bold text-foreground print:text-neutral-900 text-sm">
                        {sub.totalScore}
                      </td>
                      <td className="py-2.5 px-2 text-center">
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold font-mono ${
                            sub.letterGrade.startsWith("A")
                              ? "bg-emerald-500/15 text-emerald-600 print:text-neutral-900 print:border print:border-neutral-400"
                              : sub.letterGrade.startsWith("B")
                              ? "bg-blue-500/15 text-blue-600 print:text-neutral-900"
                              : "bg-amber-500/15 text-amber-600 print:text-neutral-900"
                          }`}
                        >
                          {sub.letterGrade}
                        </span>
                      </td>
                      <td className="py-2.5 px-2 text-center font-mono text-muted-foreground print:text-neutral-700">
                        {sub.rank}/{sub.cohortSize}
                      </td>
                      <td className="py-2.5 px-3 text-[11px] text-muted-foreground print:text-neutral-700 italic">
                        {sub.teacherRemark}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Composite Metrics & Pastoral Evaluation Banner */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              {/* Academic Standing */}
              <div className="p-4 rounded-xl bg-accent/30 print:bg-neutral-100 border border-border print:border-neutral-300 space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground print:text-neutral-600 flex items-center justify-between">
                  <span>Aggregate Standing</span>
                  <Award className="h-4 w-4 text-primary print:text-neutral-800" />
                </div>
                <div className="flex items-baseline gap-2">
                  <div className="text-2xl font-black text-foreground print:text-neutral-900">{student.overallAverage}%</div>
                  <div className="text-xs text-muted-foreground font-semibold">Semester Average</div>
                </div>
                <div className="text-xs font-semibold text-foreground print:text-neutral-900 flex items-center gap-1.5">
                  <span>Cohort Rank:</span>
                  <span className="font-mono text-primary print:text-neutral-900 font-bold">
                    #{student.rank} out of {student.cohortSize} Students
                  </span>
                </div>
                <div className="text-xs pt-1 border-t border-border print:border-neutral-300">
                  <span className="text-[10px] uppercase text-muted-foreground print:text-neutral-500 block">
                    Statutory Decision / ውሳኔ:
                  </span>
                  <span className="font-bold text-emerald-600 print:text-neutral-900">
                    {student.standingStatus} ({student.standingStatusAm})
                  </span>
                </div>
              </div>

              {/* Attendance & Time Lifecycle */}
              <div className="p-4 rounded-xl bg-accent/30 print:bg-neutral-100 border border-border print:border-neutral-300 space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground print:text-neutral-600 flex items-center justify-between">
                  <span>Attendance Record</span>
                  <Calendar className="h-4 w-4 text-blue-500 print:text-neutral-800" />
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-[10px] text-muted-foreground print:text-neutral-500 block">Total Sem Days</span>
                    <span className="font-mono font-bold text-foreground print:text-neutral-900">{student.totalDays} Days</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-muted-foreground print:text-neutral-500 block">Days Present</span>
                    <span className="font-mono font-bold text-emerald-600 print:text-neutral-900">
                      {student.daysPresent} ({((student.daysPresent / student.totalDays) * 100).toFixed(1)}%)
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-muted-foreground print:text-neutral-500 block">Excused Absence</span>
                    <span className="font-mono font-medium text-foreground print:text-neutral-800">{student.daysAbsentExcused} Days</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-muted-foreground print:text-neutral-500 block">Unexcused / Truant</span>
                    <span className="font-mono font-medium text-foreground print:text-neutral-800">{student.daysAbsentUnexcused} Days</span>
                  </div>
                </div>
                <div className="text-[11px] text-muted-foreground print:text-neutral-600 pt-1 border-t border-border print:border-neutral-300">
                  Punctuality rate meets Ethiopian MoE 85% mandatory seat threshold.
                </div>
              </div>

              {/* Conduct & Pastoral Assessment */}
              <div className="p-4 rounded-xl bg-accent/30 print:bg-neutral-100 border border-border print:border-neutral-300 space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground print:text-neutral-600 flex items-center justify-between">
                  <span>Pastoral &amp; Conduct</span>
                  <ShieldCheck className="h-4 w-4 text-emerald-500 print:text-neutral-800" />
                </div>
                <div>
                  <span className="text-[10px] uppercase text-muted-foreground print:text-neutral-500 block">
                    Conduct Rating (የሥነ-ምግባር ውጤት)
                  </span>
                  <div className="text-base font-bold text-foreground print:text-neutral-900">
                    Grade {student.conductGrade} ({student.conductLabelAm})
                  </div>
                </div>
                <p className="text-[11px] text-muted-foreground print:text-neutral-600 italic">
                  Student exhibits exceptional moral integrity, civic cooperation, and leadership inside the student union.
                </p>
              </div>
            </div>

            {/* Official Grading Legend (Ethiopian Statutory Standard) */}
            <div className="text-[10px] text-muted-foreground print:text-neutral-600 border border-border print:border-neutral-300 p-2.5 rounded-lg flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold uppercase tracking-wider text-foreground print:text-neutral-800">
                MoE Grading Legend:
              </span>
              <span>A+ (90-100% Distinction)</span>
              <span>•</span>
              <span>A (85-89% Very Good)</span>
              <span>•</span>
              <span>B+ (80-84% Good)</span>
              <span>•</span>
              <span>B (75-79% Satisfactory)</span>
              <span>•</span>
              <span>C+ (65-74% Fair)</span>
              <span>•</span>
              <span>C (50-64% Pass)</span>
              <span>•</span>
              <span className="text-destructive font-semibold">F (&lt;50% Remedial / Makeup)</span>
            </div>

            {/* Institutional Seal, Signatures, and INSA Cryptographic QR Code */}
            <div className="pt-6 border-t-2 border-border print:border-neutral-400 grid grid-cols-1 sm:grid-cols-3 gap-6 items-end">
              {/* Homeroom Teacher Sign-Off */}
              <div className="text-center space-y-2">
                <div className="font-signature text-xl text-primary print:text-neutral-900 italic h-9 flex items-center justify-center font-serif">
                  A. Wolde
                </div>
                <div className="border-t border-dashed border-border print:border-neutral-600 pt-1.5">
                  <div className="text-xs font-bold text-foreground print:text-neutral-900">{student.homeroomTeacher}</div>
                  <div className="text-[10px] text-muted-foreground print:text-neutral-600">Homeroom Teacher Signature &amp; Date</div>
                  <div className="text-[10px] font-mono text-muted-foreground">Sene 23, 2017 E.C.</div>
                </div>
              </div>

              {/* School Principal Signature & Embossed Seal */}
              <div className="text-center space-y-2">
                <div className="relative inline-block">
                  <div className="font-signature text-xl text-primary print:text-neutral-900 italic h-9 flex items-center justify-center font-serif">
                    Dr. Kassahun Bekele
                  </div>
                  {/* Circular Embossed Institutional Stamp Graphic */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full border-2 border-primary/40 print:border-neutral-800 flex items-center justify-center pointer-events-none opacity-40">
                    <div className="text-[7px] font-black uppercase text-center text-primary print:text-neutral-900 leading-tight">
                      ADDIS MODEL PREP<br />★ SEAL ★<br />ETHIOPIA
                    </div>
                  </div>
                </div>
                <div className="border-t border-dashed border-border print:border-neutral-600 pt-1.5">
                  <div className="text-xs font-bold text-foreground print:text-neutral-900">Dr. Kassahun Bekele, Ph.D.</div>
                  <div className="text-[10px] text-muted-foreground print:text-neutral-600">Principal / School Director</div>
                  <div className="text-[10px] font-mono text-muted-foreground">MoE Lic: DIR-AA-2019</div>
                </div>
              </div>

              {/* INSA Cryptographic Verification & MoE QR Code */}
              <div className="flex items-center gap-3 bg-muted/40 print:bg-neutral-100 p-3 rounded-xl border border-border print:border-neutral-300">
                <div className="h-14 w-14 rounded-lg bg-background print:bg-white border border-border print:border-neutral-400 p-1 flex items-center justify-center shrink-0">
                  <QrCode className="h-12 w-12 text-foreground print:text-neutral-900" />
                </div>
                <div className="text-[10px] space-y-0.5">
                  <div className="font-bold text-foreground print:text-neutral-900 flex items-center gap-1">
                    <ShieldCheck className="h-3 w-3 text-emerald-500" />
                    INSA Cryptographic Stamp
                  </div>
                  <div className="text-muted-foreground print:text-neutral-600 font-mono text-[9px] truncate max-w-[170px]">
                    SHA: {student.sha256VerificationHash.substring(0, 16)}...
                  </div>
                  <div className="text-[9px] text-muted-foreground print:text-neutral-500">
                    Scan with national scanner to verify against central Ministry registry.
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ======================================================== */
          /* SCREEN 31: CUMULATIVE STUDENT TRANSCRIPT (GRADES 9-12)    */
          /* ======================================================== */
          <div className="space-y-6 relative z-10">
            {/* Transcript Official Header */}
            <div className="border-b-2 border-border print:border-neutral-800 pb-5 text-center">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-14 w-14 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center text-primary print:text-neutral-900 shrink-0">
                    <GraduationCap className="h-8 w-8" />
                  </div>
                  <div className="text-left">
                    <div className="text-[10px] uppercase font-bold text-muted-foreground print:text-neutral-600">
                      Ministry of Education • National Examination Agency
                    </div>
                    <div className="text-xs font-bold text-foreground print:text-neutral-900 font-ethiopic">
                      የትምህርት ሚኒስቴር • ብሔራዊ የፈተናዎች ኤጀንሲ
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-black uppercase text-foreground print:text-neutral-900">
                    Official Secondary Cumulative Transcript
                  </h2>
                  <p className="text-xs text-muted-foreground print:text-neutral-600">
                    የተማሪው የ4 ዓመታት የትምህርት ማስረጃ (ከ9ኛ - 12ኛ ክፍል)
                  </p>
                </div>

                <div className="text-right">
                  <span className="inline-block px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-mono text-xs font-bold">
                    SEALED OFFICIAL RECORD
                  </span>
                </div>
              </div>
            </div>

            {/* Student Dossier Quick Bar */}
            <div className="p-3 bg-muted/40 print:bg-neutral-100 rounded-lg border border-border print:border-neutral-300 text-xs flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-muted-foreground">Student Name:</span>{" "}
                <span className="font-bold text-foreground">{student.nameEn} ({student.nameAm})</span>
              </div>
              <div>
                <span className="text-muted-foreground">Fayda ID:</span>{" "}
                <span className="font-mono font-bold text-primary">{student.faydaNid}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Preparatory Stream:</span>{" "}
                <span className="font-semibold text-foreground">{student.stream}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Date of Matriculation:</span>{" "}
                <span className="font-mono text-foreground">Meskerem 2015 E.C.</span>
              </div>
            </div>

            {/* Multi-Year Academic Cards (Grades 9, 10, 11, 12) */}
            <div className="space-y-4">
              {/* Grade 9 */}
              <div className="border border-border print:border-neutral-400 rounded-xl p-4 bg-card print:bg-transparent space-y-3">
                <div className="flex items-center justify-between border-b border-border print:border-neutral-300 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="h-6 w-6 rounded bg-primary/20 text-primary font-bold text-xs flex items-center justify-center font-mono">
                      G9
                    </span>
                    <span className="font-bold text-sm text-foreground">Grade 9 • Academic Year 2015 E.C. (2022/23)</span>
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 font-semibold">
                    Promoted with High Distinction • Annual Average: 91.85% (Rank 1/42)
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="p-2 rounded bg-muted/40">Math: 95% (A+)</div>
                  <div className="p-2 rounded bg-muted/40">Physics: 92% (A+)</div>
                  <div className="p-2 rounded bg-muted/40">Chemistry: 90% (A+)</div>
                  <div className="p-2 rounded bg-muted/40">Biology: 94% (A+)</div>
                  <div className="p-2 rounded bg-muted/40">English: 89% (A)</div>
                  <div className="p-2 rounded bg-muted/40">Amharic: 91% (A+)</div>
                  <div className="p-2 rounded bg-muted/40">Social Studies: 90% (A+)</div>
                  <div className="p-2 rounded bg-muted/40">ICT: 96% (A+)</div>
                </div>
              </div>

              {/* Grade 10 - Regional EGSECE */}
              <div className="border border-border print:border-neutral-400 rounded-xl p-4 bg-card print:bg-transparent space-y-3">
                <div className="flex items-center justify-between border-b border-border print:border-neutral-300 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="h-6 w-6 rounded bg-primary/20 text-primary font-bold text-xs flex items-center justify-center font-mono">
                      G10
                    </span>
                    <span className="font-bold text-sm text-foreground">
                      Grade 10 • Academic Year 2016 E.C. (2023/24)
                    </span>
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 font-semibold">
                    EGSECE Regional GPA: 3.96 / 4.00 • Bole Sub-City Rank #1
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="p-2 rounded bg-muted/40">Math: 96% (A+)</div>
                  <div className="p-2 rounded bg-muted/40">Physics: 95% (A+)</div>
                  <div className="p-2 rounded bg-muted/40">Chemistry: 94% (A+)</div>
                  <div className="p-2 rounded bg-muted/40">Biology: 95% (A+)</div>
                  <div className="p-2 rounded bg-muted/40">English: 92% (A+)</div>
                  <div className="p-2 rounded bg-muted/40">Amharic: 93% (A+)</div>
                  <div className="p-2 rounded bg-muted/40">Geography: 91% (A+)</div>
                  <div className="p-2 rounded bg-muted/40">History: 90% (A+)</div>
                </div>
              </div>

              {/* Grade 11 - Preparatory Stage */}
              <div className="border border-border print:border-neutral-400 rounded-xl p-4 bg-card print:bg-transparent space-y-3">
                <div className="flex items-center justify-between border-b border-border print:border-neutral-300 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="h-6 w-6 rounded bg-primary/20 text-primary font-bold text-xs flex items-center justify-center font-mono">
                      G11
                    </span>
                    <span className="font-bold text-sm text-foreground">
                      Grade 11 • Academic Year 2017 E.C. (Current Completed)
                    </span>
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 font-semibold">
                    Preparatory Stream • Annual Average: {student.overallAverage}% (Rank #1)
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  {student.subjects.slice(0, 8).map((s) => (
                    <div key={s.code} className="p-2 rounded bg-muted/40">
                      {s.nameEn.split(" ")[0]}: {s.totalScore}% ({s.letterGrade})
                    </div>
                  ))}
                </div>
              </div>

              {/* Grade 12 - In Progress Anticipated */}
              <div className="border border-dashed border-border print:border-neutral-400 rounded-xl p-4 bg-muted/10 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-6 w-6 rounded bg-muted text-muted-foreground font-bold text-xs flex items-center justify-center font-mono">
                      G12
                    </span>
                    <span className="font-bold text-sm text-muted-foreground">
                      Grade 12 • Academic Year 2018 E.C. (Upcoming Matriculation)
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground font-mono">Enrollment Scheduled</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  EUEE (Ethiopian University Entrance Examination) preparatory candidature registered under MoE Candidate ID: ET-2018-AA-8921.
                </p>
              </div>
            </div>

            {/* Cryptographic Attestation Block */}
            <div className="p-4 rounded-xl border border-border print:border-neutral-300 bg-muted/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
              <div className="space-y-1">
                <div className="font-bold text-foreground print:text-neutral-900 flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" />
                  National Examination Agency Digital Attestation
                </div>
                <div className="text-muted-foreground font-mono text-[10px]">
                  Verification Signature: SHA256:{student.sha256VerificationHash}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="font-bold text-foreground">Verified by EduNexus SovGuard</div>
                  <div className="text-[10px] text-muted-foreground font-mono">Timestamp: 2025-06-30 UTC+3</div>
                </div>
                <QrCode className="h-10 w-10 text-foreground shrink-0" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
