'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  GraduationCap,
  CalendarCheck,
  Award,
  BookOpen,
  Clock,
  FileText,
  Sparkles,
  QrCode,
  CheckCircle2,
  AlertCircle,
  Download,
  Library,
  ChevronRight,
  TrendingUp,
  FileCheck2,
  Calendar,
  User,
  ShieldCheck,
  MapPin,
  ExternalLink,
  Bell,
  Megaphone,
  Send,
  Upload,
  Search,
  Filter,
  Check,
  Printer,
  BookMarked,
  Users,
  Flame,
  School,
  Star,
  FileSpreadsheet,
  AlertTriangle,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { formatEthiopianDate, gregorianToEthiopian } from '@edunexus/shared';

type StudentTab =
  | 'DASHBOARD'
  | 'TIMETABLE'
  | 'SUBJECTS'
  | 'TEACHERS'
  | 'ASSIGNMENTS'
  | 'SUBMISSIONS'
  | 'GRADES'
  | 'ATTENDANCE'
  | 'MATERIALS'
  | 'ANNOUNCEMENTS'
  | 'NOTIFICATIONS'
  | 'PROGRESS'
  | 'REPORT_CARD'
  | 'EVENTS';

export default function StudentPortalPage() {
  const { locale, t } = useI18n();
  const [activeTab, setActiveTab] = useState<StudentTab>('DASHBOARD');
  const [selectedDay, setSelectedDay] = useState<'ALL' | 'MON' | 'TUE' | 'WED' | 'THU' | 'FRI'>('ALL');
  const [submissionSuccess, setSubmissionSuccess] = useState<string | null>(null);

  // Assignment submission form state
  const [uploadAssignmentId, setUploadAssignmentId] = useState('asg-01');
  const [uploadFileName, setUploadFileName] = useState('');
  const [studentComment, setStudentComment] = useState('');

  const student = {
    name: 'Abebe Bikila Worku',
    nameAm: 'አበበ ቢቂላ ወርቁ',
    admissionNo: 'ADM/2017/001',
    nationalId: 'ET-MOE-2024-88491',
    gradeLevel: 'Grade 11',
    section: 'Section A',
    stream: 'Natural Science Stream',
    streamAm: 'የተፈጥሮ ሳይንስ ዘርፍ',
    homeroomTeacher: 'Ato Girma Wolde',
    termAverage: '84.6%',
    rank: '4th of 45',
    attendanceRate: '98.4%',
    conductGrade: 'A (Very Good)',
    school: 'Menelik II Secondary & Preparatory School',
  };

  // 1. Timetable Data (7 Periods, Monday to Friday)
  const timetable = [
    { period: 'Period 1', time: '8:30 – 9:15 AM', subject: 'Advanced Mathematics', teacher: 'Ato Girma Wolde', room: 'Room 204', day: 'MON', status: 'COMPLETED' },
    { period: 'Period 2', time: '9:20 – 10:05 AM', subject: 'Physics (Mechanics)', teacher: 'Teacher Birhanu Kebede', room: 'Science Lab 2', day: 'MON', status: 'IN_PROGRESS' },
    { period: 'Period 3', time: '10:20 – 11:05 AM', subject: 'Chemistry (Organic)', teacher: 'W/ro Tigist Mengistu', room: 'Room 204', day: 'MON', status: 'UPCOMING' },
    { period: 'Period 4', time: '11:10 – 11:55 AM', subject: 'English Communication', teacher: 'W/ro Marta Solomon', room: 'Room 204', day: 'MON', status: 'UPCOMING' },
    { period: 'Period 5', time: '1:30 – 2:15 PM', subject: 'Biology (Cell Biology)', teacher: 'Ato Tesfaye Tadesse', room: 'Biology Lab 1', day: 'MON', status: 'UPCOMING' },
    { period: 'Period 6', time: '2:20 – 3:05 PM', subject: 'Technical Drawing / ICT', teacher: 'Ato Daniel Assefa', room: 'ICT Suite A', day: 'MON', status: 'UPCOMING' },
    { period: 'Period 7', time: '3:10 – 3:55 PM', subject: 'Civics & Ethics', teacher: 'W/ro Tigist Alemu', room: 'Room 204', day: 'MON', status: 'UPCOMING' },
    { period: 'Period 1', time: '8:30 – 9:15 AM', subject: 'Physics (Mechanics)', teacher: 'Teacher Birhanu Kebede', room: 'Science Lab 2', day: 'TUE', status: 'UPCOMING' },
    { period: 'Period 2', time: '9:20 – 10:05 AM', subject: 'Advanced Mathematics', teacher: 'Ato Girma Wolde', room: 'Room 204', day: 'TUE', status: 'UPCOMING' },
    { period: 'Period 3', time: '10:20 – 11:05 AM', subject: 'Biology (Genetics)', teacher: 'Ato Tesfaye Tadesse', room: 'Biology Lab 1', day: 'TUE', status: 'UPCOMING' },
    { period: 'Period 4', time: '11:10 – 11:55 AM', subject: 'Chemistry (Organic)', teacher: 'W/ro Tigist Mengistu', room: 'Room 204', day: 'TUE', status: 'UPCOMING' },
    { period: 'Period 5', time: '1:30 – 2:15 PM', subject: 'English Communication', teacher: 'W/ro Marta Solomon', room: 'Room 204', day: 'TUE', status: 'UPCOMING' },
    { period: 'Period 6', time: '2:20 – 3:05 PM', subject: 'Amharic Literature', teacher: 'Ato Kassahun Tessema', room: 'Room 204', day: 'TUE', status: 'UPCOMING' },
    { period: 'Period 7', time: '3:10 – 3:55 PM', subject: 'Physical Education / Sports', teacher: 'Coach Yohannes Bekele', room: 'Gymnasium', day: 'TUE', status: 'UPCOMING' },
  ];

  // 2. Subjects Data
  const subjectsList = [
    { code: 'MATH-11', name: 'Advanced Mathematics', credit: '6 Periods/wk', teacher: 'Ato Girma Wolde', syllabusProgress: 68, currentChapter: 'Unit 3: Limits & Continuity of Functions', textbook: 'MoE Grade 11 Mathematics' },
    { code: 'PHYS-11', name: 'Physics (Mechanics & Waves)', credit: '5 Periods/wk', teacher: 'Teacher Birhanu Kebede', syllabusProgress: 72, currentChapter: 'Unit 4: Rotational Motion & Torque', textbook: 'MoE Grade 11 Physics' },
    { code: 'CHEM-11', name: 'Chemistry (Organic & Physical)', credit: '5 Periods/wk', teacher: 'W/ro Tigist Mengistu', syllabusProgress: 65, currentChapter: 'Unit 3: Reaction Kinetics & Catalysis', textbook: 'MoE Grade 11 Chemistry' },
    { code: 'BIOL-11', name: 'Biology (Cytology & Genetics)', credit: '4 Periods/wk', teacher: 'Ato Tesfaye Tadesse', syllabusProgress: 70, currentChapter: 'Unit 4: DNA Replication & Transcription', textbook: 'MoE Grade 11 Biology' },
    { code: 'ENG-11', name: 'English Communication & Grammar', credit: '4 Periods/wk', teacher: 'W/ro Marta Solomon', syllabusProgress: 75, currentChapter: 'Unit 5: Rhetorical Analysis & Expository Essays', textbook: 'MoE Grade 11 English' },
    { code: 'CIV-11', name: 'Civics & Ethical Education', credit: '2 Periods/wk', teacher: 'W/ro Tigist Alemu', syllabusProgress: 80, currentChapter: 'Unit 4: Constitutional Governance in Ethiopia', textbook: 'MoE Grade 11 Civics' },
    { code: 'ICT-11', name: 'Technical Drawing & ICT', credit: '2 Periods/wk', teacher: 'Ato Daniel Assefa', syllabusProgress: 60, currentChapter: 'Unit 3: Computer Algorithms & Python Basics', textbook: 'MoE Grade 11 ICT' },
  ];

  // 3. Teachers Directory
  const teachersList = [
    { name: 'Teacher Birhanu Kebede', subject: 'Physics Instructor', room: 'Science Lab 2', email: 'birhanu.k@menelikschool.edu.et', officeHours: 'Mon & Wed 3:15 – 4:00 PM', avatar: 'BK' },
    { name: 'Ato Girma Wolde', subject: 'Advanced Math & Homeroom Lead', room: 'Room 204 (Staff Desk 4)', email: 'girma.w@menelikschool.edu.et', officeHours: 'Daily 7:45 – 8:15 AM', avatar: 'GW' },
    { name: 'W/ro Tigist Mengistu', subject: 'Chemistry Instructor', room: 'Chemistry Lab 1', email: 'tigist.m@menelikschool.edu.et', officeHours: 'Tue & Thu 1:00 – 1:30 PM', avatar: 'TM' },
    { name: 'Ato Tesfaye Tadesse', subject: 'Biology Instructor', room: 'Biology Lab 1', email: 'tesfaye.t@menelikschool.edu.et', officeHours: 'Wed 11:30 AM – 12:00 PM', avatar: 'TT' },
    { name: 'W/ro Marta Solomon', subject: 'English Instructor', room: 'Room 204', email: 'marta.s@menelikschool.edu.et', officeHours: 'Mon & Fri 2:15 – 2:45 PM', avatar: 'MS' },
    { name: 'W/ro Tigist Alemu', subject: 'Civics Instructor', room: 'Room 204', email: 'tigist.a@menelikschool.edu.et', officeHours: 'Tue 3:15 – 3:45 PM', avatar: 'TA' },
    { name: 'Ato Daniel Assefa', subject: 'ICT & Tech Instructor', room: 'ICT Suite A', email: 'daniel.a@menelikschool.edu.et', officeHours: 'Thu 3:15 – 4:00 PM', avatar: 'DA' },
  ];

  // 4. Assignments Data
  const [assignments, setAssignments] = useState([
    {
      id: 'asg-01',
      subject: 'Physics',
      title: 'Faraday’s Law & Electromagnetic Induction Lab Writeup',
      deadline: 'Tikimt 22, 2017 E.C. (In 2 days)',
      teacher: 'Teacher Birhanu Kebede',
      status: 'PENDING',
      points: '15 Marks',
      description: 'Document laboratory observations on coil turns vs induced EMF. Include graph of flux rate change.',
    },
    {
      id: 'asg-02',
      subject: 'Advanced Mathematics',
      title: 'Trigonometric Series & Calculus Problem Set #4',
      deadline: 'Tikimt 25, 2017 E.C. (In 5 days)',
      teacher: 'Ato Girma Wolde',
      status: 'PENDING',
      points: '20 Marks',
      description: 'Solve questions 1 through 15 on Chapter 3 limits at infinity and squeeze theorem applications.',
    },
    {
      id: 'asg-03',
      subject: 'Chemistry',
      title: 'Alkanes and Alkenes Reaction Mechanism Worksheet',
      deadline: 'Tikimt 18, 2017 E.C.',
      teacher: 'W/ro Tigist Mengistu',
      status: 'SUBMITTED',
      points: '10 Marks',
      description: 'Electrophilic addition reaction mechanisms with Markovnikov’s rule explanations.',
    },
  ]);

  // 5. Submissions Data
  const [submissions, setSubmissions] = useState([
    { id: 'sub-1', title: 'Alkanes & Alkenes Reaction Mechanism Worksheet', subject: 'Chemistry', submittedAt: 'Tikimt 17, 2017 (10:45 PM)', fileName: 'Abebe_Bikila_Chem_HW3.pdf', score: '9.5 / 10', status: 'GRADED', feedback: 'Accurate mechanism arrows. Excellent note on Markovnikov carbocation stability.' },
    { id: 'sub-2', title: 'Cellular Respiration ATP Yield Balance Sheet', subject: 'Biology', submittedAt: 'Tikimt 14, 2017 (8:12 PM)', fileName: 'Bio_Lab_CellRespiration_Abebe.pdf', score: '14 / 15', status: 'GRADED', feedback: 'Very thorough diagram of Krebs cycle.' },
    { id: 'sub-3', title: 'Rhetorical Essay on Ethiopian Digital Modernization', subject: 'English', submittedAt: 'Tikimt 10, 2017 (6:30 PM)', fileName: 'English_Essay_AbebeBikila.docx', score: '19 / 20', status: 'GRADED', feedback: 'Persuasive diction and seamless paragraph transitions.' },
  ]);

  // 6. Grades Data (MoE Scheme)
  const reportCard = [
    { subject: 'Advanced Mathematics', quiz: 19, midterm: 38, final: '-', total: 57, max: 60, grade: 'A+' },
    { subject: 'Physics', quiz: 18, midterm: 36, final: '-', total: 54, max: 60, grade: 'A' },
    { subject: 'Chemistry', quiz: 16, midterm: 34, final: '-', total: 50, max: 60, grade: 'B+' },
    { subject: 'Biology', quiz: 18, midterm: 37, final: '-', total: 55, max: 60, grade: 'A' },
    { subject: 'Technical Drawing', quiz: 19, midterm: 37, final: '-', total: 56, max: 60, grade: 'A+' },
    { subject: 'English', quiz: 19, midterm: 36, final: '-', total: 55, max: 60, grade: 'A' },
    { subject: 'Civics & Ethics', quiz: 20, midterm: 39, final: '-', total: 59, max: 60, grade: 'A+' },
  ];

  // 7. Attendance Records
  const attendanceLog = [
    { date: 'Tikimt 20, 2017 (Today)', gateIn: '7:48 AM', homeroom: 'PRESENT', status: 'PRESENT' },
    { date: 'Tikimt 19, 2017', gateIn: '7:45 AM', homeroom: 'PRESENT', status: 'PRESENT' },
    { date: 'Tikimt 18, 2017', gateIn: '7:52 AM', homeroom: 'PRESENT', status: 'PRESENT' },
    { date: 'Tikimt 17, 2017', gateIn: '8:05 AM', homeroom: 'LATE (5 mins)', status: 'LATE' },
    { date: 'Tikimt 16, 2017', gateIn: '7:44 AM', homeroom: 'PRESENT', status: 'PRESENT' },
    { date: 'Tikimt 15, 2017', gateIn: '7:47 AM', homeroom: 'PRESENT', status: 'PRESENT' },
    { date: 'Tikimt 12, 2017', gateIn: 'Medical Excuse', homeroom: 'EXCUSED', status: 'EXCUSED' },
  ];

  // 8. Learning Materials
  const materialsList = [
    { title: 'MoE Grade 11 Physics National Textbook', subject: 'Physics', format: 'PDF', size: '18.4 MB', chapter: 'Complete Textbook' },
    { title: 'Calculus Series: Limits, Derivatives & Integrals Handout', subject: 'Mathematics', format: 'PDF', size: '4.2 MB', chapter: 'Units 2 & 3' },
    { title: 'Organic Chemistry Functional Groups & Reaction Mechanisms', subject: 'Chemistry', format: 'PDF', size: '6.8 MB', chapter: 'Unit 3 Lab Guide' },
    { title: 'Molecular Genetics & Protein Synthesis Reference Diagrams', subject: 'Biology', format: 'PDF', size: '3.1 MB', chapter: 'Unit 4 Notes' },
    { title: 'ESSLCE English National Exam Revision Grammar Drills', subject: 'English', format: 'PDF', size: '2.5 MB', chapter: 'Exam Prep' },
    { title: 'Ethiopian Constitutional Law & Civic Responsibility Compendium', subject: 'Civics', format: 'PDF', size: '1.9 MB', chapter: 'Unit 4' },
  ];

  // 9. Announcements
  const announcementsList = [
    { id: 'ann-1', title: 'Grade 11 & 12 Term 1 Midterm Exam Schedule Released', date: 'Tikimt 19, 2017', department: 'Academic Coordination Office', content: 'Midterm examinations will commence on Hidar 10, 2017 E.C. Students must bring their digital ID card to examination halls.' },
    { id: 'ann-2', title: 'Annual Inter-School STEM & Robotics Fair 2017', date: 'Tikimt 15, 2017', department: 'Science Department', content: 'Registrations are open for the Addis Ababa Regional Science Exhibition. Submit your project proposals to Science Lab 2.' },
    { id: 'ann-3', title: 'PTA General Assembly & Parent Consultation Day', date: 'Tikimt 12, 2017', department: 'Principal Office', content: 'Parent-Teacher conference will be conducted on Saturday morning at 9:00 AM in the school main auditorium.' },
  ];

  // 10. Notifications
  const [notifications, setNotifications] = useState([
    { id: 'notif-1', title: 'Physics Assignment Posted', body: 'Teacher Birhanu Kebede posted Faraday’s Law Lab Writeup (15 Marks).', time: '2 hours ago', read: false },
    { id: 'notif-2', title: 'Grade Published', body: 'Your Chemistry Lab score (9.5/10) was entered by W/ro Tigist Mengistu.', time: 'Yesterday', read: false },
    { id: 'notif-3', title: 'Gate RFID Scan Confirmed', body: 'Campus entry recorded at 7:48 AM via Turnstile #2.', time: 'Today', read: true },
    { id: 'notif-4', title: 'Library Book Reminder', body: 'College Physics 11th Edition is due on Tikimt 30, 2017.', time: '2 days ago', read: true },
  ]);

  // 11. School Events
  const eventsList = [
    { date: 'Tikimt 25, 2017', title: 'Inter-Section Mathematics Olympiad', category: 'ACADEMIC', venue: 'Main Auditorium' },
    { date: 'Hidar 10 – 15, 2017', title: 'Term 1 Midterm Examination Week', category: 'EXAM', venue: 'Assigned Classrooms' },
    { date: 'Hidar 20, 2017', title: 'National Science & Innovation Day', category: 'EXHIBITION', venue: 'Science Compound' },
    { date: 'Tahsas 29, 2017', title: 'Ethiopian Christmas (Genna) Recess', category: 'HOLIDAY', venue: 'School Closed' },
    { date: 'Tir 11, 2017', title: 'Ethiopian Epiphany (Timkat) Recess', category: 'HOLIDAY', venue: 'School Closed' },
    { date: 'Tir 20 – 28, 2017', title: 'Term 1 Final Examination Week', category: 'EXAM', venue: 'Examination Halls' },
  ];

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadFileName) return;

    const asgObj = assignments.find((a) => a.id === uploadAssignmentId);
    const newSub = {
      id: `sub-${Date.now()}`,
      title: asgObj?.title || 'Assignment Submission',
      subject: asgObj?.subject || 'Natural Science',
      submittedAt: 'Just Now (Tikimt 20, 2017)',
      fileName: uploadFileName,
      score: 'Pending Grading',
      status: 'SUBMITTED',
      feedback: 'Awaiting instructor review.',
    };

    setSubmissions([newSub, ...submissions]);
    setAssignments(assignments.map((a) => (a.id === uploadAssignmentId ? { ...a, status: 'SUBMITTED' } : a)));
    setSubmissionSuccess(`Successfully submitted ${uploadFileName} for ${asgObj?.title}!`);
    setUploadFileName('');
    setStudentComment('');
    setTimeout(() => setSubmissionSuccess(null), 4000);
  };

  const markAllNotificationsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const navTabs: { key: StudentTab; labelEn: string; labelAm: string; icon: React.ElementType; badge?: string }[] = [
    { key: 'DASHBOARD', labelEn: 'Dashboard', labelAm: 'ዳሽቦርድ', icon: Sparkles },
    { key: 'TIMETABLE', labelEn: 'Timetable', labelAm: 'የክፍለ-ጊዜ ሰሌዳ', icon: Clock },
    { key: 'SUBJECTS', labelEn: 'Subjects', labelAm: 'የትምህርት አይነቶች', icon: BookOpen },
    { key: 'TEACHERS', labelEn: 'Teachers', labelAm: 'መምህራን', icon: Users },
    { key: 'ASSIGNMENTS', labelEn: 'Assignments', labelAm: 'የቤት ስራዎች', icon: FileText, badge: '2 Due' },
    { key: 'SUBMISSIONS', labelEn: 'Submissions', labelAm: 'የተሰጡ ስራዎች', icon: Upload },
    { key: 'GRADES', labelEn: 'Grades', labelAm: 'ውጤቶች', icon: Award },
    { key: 'ATTENDANCE', labelEn: 'Attendances', labelAm: 'መገኘት', icon: CalendarCheck },
    { key: 'MATERIALS', labelEn: 'Learning Materials', labelAm: 'የትምህርት መጽሐፍት', icon: Library },
    { key: 'ANNOUNCEMENTS', labelEn: 'Announcements', labelAm: 'ማስታወቂያዎች', icon: Megaphone },
    { key: 'NOTIFICATIONS', labelEn: 'Notifications', labelAm: 'ማሳወቂያዎች', icon: Bell, badge: '2 New' },
    { key: 'PROGRESS', labelEn: 'Academic Progress', labelAm: 'የትምህርት እድገት', icon: TrendingUp },
    { key: 'REPORT_CARD', labelEn: 'Report Cards', labelAm: 'የውጤት ካርድ', icon: FileSpreadsheet },
    { key: 'EVENTS', labelEn: 'School Events', labelAm: 'የትምህርት ቤት ሁነቶች', icon: Calendar },
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Student Top Identity Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-teal-900 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-accent-300 text-xs font-semibold border border-white/10">
              <GraduationCap className="h-4 w-4" />
              <span>{locale === 'am' ? 'የተማሪ መማሪያ ማዕከል' : 'Dedicated Student Operating Workspace'} • 2017 E.C.</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {locale === 'am' ? student.nameAm : student.name}
            </h1>
            <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
              {locale === 'am'
                ? 'የክፍለ-ጊዜ መርሃ-ግብርዎን፣ የቤት ስራዎችን፣ የምዘና ውጤቶችን፣ የመማሪያ መጽሐፍትንና የውጤት ካርድዎን በአንድ ቦታ ይከታተሉ።'
                : 'Manage your daily classes, homework submissions, continuous assessment marks, syllabus resources, and term report cards.'}
            </p>
            <div className="flex flex-wrap gap-2 text-xs pt-1">
              <span className="px-2.5 py-1 bg-white/10 rounded-md border border-white/10 font-mono">
                {student.admissionNo}
              </span>
              <span className="px-2.5 py-1 bg-accent-400 text-slate-950 font-bold rounded-md">
                {student.gradeLevel} - {student.section} ({student.stream})
              </span>
              <span className="px-2.5 py-1 bg-white/10 rounded-md border border-white/10">
                Homeroom: {student.homeroomTeacher}
              </span>
            </div>
          </div>

          {/* Quick Academic Standing Badge */}
          <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 text-center min-w-[200px] shrink-0">
            <span className="text-[11px] font-bold uppercase tracking-wider text-accent-300 block">
              Term Standing
            </span>
            <p className="text-3xl font-extrabold text-white mt-1 font-mono">{student.termAverage}</p>
            <span className="text-xs text-emerald-200 font-semibold block mt-1">
              Section Rank: {student.rank}
            </span>
          </div>
        </div>
      </div>

      {/* 14-Module Navigation Segment Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-1.5 shadow-xs overflow-x-auto">
        <div className="flex items-center gap-1 min-w-max">
          {navTabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.key;

            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${isSelected ? 'text-accent-300' : 'text-slate-400'}`} />
                <span>{locale === 'am' ? tab.labelAm : tab.labelEn}</span>
                {tab.badge && (
                  <span
                    className={`px-1.5 py-0.2 rounded text-[10px] font-mono font-bold ${
                      isSelected
                        ? 'bg-primary-800 text-accent-200'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* SUCCESS BANNER */}
      {submissionSuccess && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>{submissionSuccess}</span>
        </div>
      )}

      {/* =========================================================================
          MODULE 1: DASHBOARD (MAIN OVERVIEW COCKPIT)
          ========================================================================= */}
      {activeTab === 'DASHBOARD' && (
        <div className="space-y-6">
          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
              <p className="text-xs font-semibold text-slate-500 uppercase">{locale === 'am' ? 'የትምህርት አማካይ' : 'Term Average'}</p>
              <p className="text-2xl font-black text-emerald-600 mt-1">{student.termAverage}</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Rank {student.rank}</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
              <p className="text-xs font-semibold text-slate-500 uppercase">{locale === 'am' ? 'የመገኘት ምጣኔ' : 'Attendance Rate'}</p>
              <p className="text-2xl font-black text-primary-700 mt-1">{student.attendanceRate}</p>
              <p className="text-[11px] text-slate-500 mt-0.5">62 of 63 sessions</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
              <p className="text-xs font-semibold text-slate-500 uppercase">{locale === 'am' ? 'የትምህርት አይነቶች' : 'Active Subjects'}</p>
              <p className="text-2xl font-black text-slate-900 mt-1">7</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Natural Science Stream</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
              <p className="text-xs font-semibold text-slate-500 uppercase">{locale === 'am' ? 'የሚጠበቁ የቤት ስራዎች' : 'Pending Work'}</p>
              <p className="text-2xl font-black text-amber-600 mt-1">2 Due</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Physics & Mathematics</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Cols: Today's Lectures */}
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary-600" />
                  <span>{locale === 'am' ? 'የዛሬ ክፍለ-ጊዜያት' : "Today's Schedule (Period by Period)"}</span>
                </h3>
                <button
                  onClick={() => setActiveTab('TIMETABLE')}
                  className="text-xs text-primary-600 font-bold hover:underline"
                >
                  View Full Week &rarr;
                </button>
              </div>

              <div className="space-y-2.5">
                {timetable.filter((p) => p.day === 'MON').map((p, i) => (
                  <div
                    key={i}
                    className={`p-3.5 rounded-xl border flex items-center justify-between text-xs transition-colors ${
                      p.status === 'IN_PROGRESS'
                        ? 'bg-primary-50 border-primary-200 ring-1 ring-primary-400'
                        : p.status === 'COMPLETED'
                        ? 'bg-slate-50/70 border-slate-200 opacity-70'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-slate-500 w-16">{p.period}</span>
                      <div>
                        <p className="font-bold text-slate-900">{p.subject}</p>
                        <p className="text-[11px] text-slate-500">{p.time} • {p.teacher}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700">
                        {p.room}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          p.status === 'IN_PROGRESS'
                            ? 'bg-primary-100 text-primary-800 animate-pulse'
                            : p.status === 'COMPLETED'
                            ? 'bg-slate-100 text-slate-600'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {p.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Urgent Alerts & Shortcuts */}
            <div className="space-y-6">
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
                <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                  <span>Action Required</span>
                </h3>

                <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 space-y-1">
                  <p className="text-xs font-bold text-amber-900">Physics Lab Writeup Due in 2 Days</p>
                  <p className="text-[11px] text-amber-800">Faraday’s Law experiment notes must be uploaded before Tikimt 22.</p>
                  <button
                    onClick={() => setActiveTab('SUBMISSIONS')}
                    className="mt-1 text-xs font-bold text-amber-900 underline block"
                  >
                    Upload Submission Now
                  </button>
                </div>

                <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
                  <p className="text-xs font-bold text-blue-900">Midterm Exam in 12 Days</p>
                  <p className="text-[11px] text-blue-800">Review syllabus coverage and lecture notes in Learning Materials.</p>
                  <button
                    onClick={() => setActiveTab('MATERIALS')}
                    className="mt-1 text-xs font-bold text-blue-900 underline block"
                  >
                    Download Study Guides
                  </button>
                </div>
              </div>

              {/* Digital Student ID Peek */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs text-center space-y-2">
                <QrCode className="h-10 w-10 text-primary-700 mx-auto" />
                <h4 className="text-xs font-bold text-slate-900">Digital Student Smart Pass</h4>
                <p className="text-[11px] text-slate-500 font-mono">ID: {student.nationalId}</p>
                <button
                  onClick={() => setActiveTab('REPORT_CARD')}
                  className="w-full py-2 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
                >
                  View Official Records
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODULE 2: TIMETABLE
          ========================================================================= */}
      {activeTab === 'TIMETABLE' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Weekly Class Timetable (7 Daily Periods)</h3>
              <p className="text-xs text-slate-500">Grade 11 - Section A (Natural Science Stream) • 2017 E.C.</p>
            </div>

            {/* Day Filter */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg text-xs font-bold">
              {(['ALL', 'MON', 'TUE', 'WED', 'THU', 'FRI'] as const).map((day) => (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    selectedDay === day ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            {timetable
              .filter((p) => selectedDay === 'ALL' || p.day === selectedDay)
              .map((p, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-0.5 rounded bg-primary-100 text-primary-800 font-mono text-[10px] font-bold">
                      {p.day}
                    </span>
                    <span className="font-bold text-xs text-slate-700 w-20">{p.period}</span>
                    <div>
                      <p className="font-bold text-xs text-slate-900">{p.subject}</p>
                      <p className="text-[11px] text-slate-500">{p.time} • Instructor: {p.teacher}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-200 text-slate-800 font-semibold text-xs">
                      {p.room}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          MODULE 3: SUBJECTS
          ========================================================================= */}
      {activeTab === 'SUBJECTS' && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <h3 className="font-bold text-slate-900 text-base mb-1">Enrolled Subjects & Syllabus Coverage</h3>
            <p className="text-xs text-slate-500 mb-4">Official Ministry of Education Grade 11 Natural Science Curriculum</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {subjectsList.map((sub) => (
                <div key={sub.code} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono font-bold bg-primary-100 text-primary-800 px-2 py-0.5 rounded">
                        {sub.code}
                      </span>
                      <h4 className="font-bold text-sm text-slate-900 mt-1">{sub.name}</h4>
                    </div>
                    <span className="text-xs font-semibold text-slate-600">{sub.credit}</span>
                  </div>

                  <p className="text-xs text-slate-600">
                    <span className="font-semibold text-slate-700">Instructor:</span> {sub.teacher}
                  </p>
                  <p className="text-[11px] text-slate-500 italic">{sub.currentChapter}</p>

                  <div>
                    <div className="flex justify-between text-[11px] font-bold text-slate-700 mb-1">
                      <span>Syllabus Completion</span>
                      <span>{sub.syllabusProgress}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-primary-600 rounded-full" style={{ width: `${sub.syllabusProgress}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODULE 4: TEACHERS
          ========================================================================= */}
      {activeTab === 'TEACHERS' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Subject Teachers Directory</h3>
            <p className="text-xs text-slate-500">Contact details and office hours for Grade 11-A instructional faculty</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {teachersList.map((t, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between space-y-3">
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-xl bg-primary-700 text-white font-bold flex items-center justify-center text-xs border border-primary-500 shadow-xs">
                    {t.avatar}
                  </div>
                  <div className="overflow-hidden">
                    <h4 className="font-bold text-xs text-slate-900 truncate">{t.name}</h4>
                    <p className="text-[11px] text-primary-700 font-semibold">{t.subject}</p>
                    <p className="text-[10px] text-slate-500 truncate">{t.room}</p>
                  </div>
                </div>

                <div className="text-[11px] text-slate-600 space-y-0.5 border-t border-slate-200 pt-2">
                  <p><span className="font-semibold text-slate-700">Office Hours:</span> {t.officeHours}</p>
                  <p className="font-mono text-slate-500 truncate">{t.email}</p>
                </div>

                <button
                  onClick={() => alert(`Direct consultation inquiry initiated with ${t.name}.`)}
                  className="w-full py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-xs transition-colors"
                >
                  Send Academic Question
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          MODULE 5: ASSIGNMENTS
          ========================================================================= */}
      {activeTab === 'ASSIGNMENTS' && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-slate-900 text-base">Active Coursework & Homework</h3>
                <p className="text-xs text-slate-500">Track task requirements, point weight, and submission deadlines</p>
              </div>
              <button
                onClick={() => setActiveTab('SUBMISSIONS')}
                className="px-3 py-1.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold"
              >
                Go to Submissions Portal &rarr;
              </button>
            </div>

            <div className="space-y-3">
              {assignments.map((asg) => (
                <div
                  key={asg.id}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col md:flex-row md:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-bold bg-primary-100 text-primary-800 px-2 py-0.5 rounded">
                        {asg.subject}
                      </span>
                      <h4 className="font-bold text-xs text-slate-900">{asg.title}</h4>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-200 text-slate-800">
                        {asg.points}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">{asg.description}</p>
                    <p className="text-[11px] text-slate-500">
                      Instructor: {asg.teacher} • <span className="font-semibold text-slate-700">Due: {asg.deadline}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`px-2.5 py-1 rounded text-xs font-bold ${
                        asg.status === 'SUBMITTED' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {asg.status}
                    </span>
                    {asg.status === 'PENDING' && (
                      <button
                        onClick={() => {
                          setUploadAssignmentId(asg.id);
                          setActiveTab('SUBMISSIONS');
                        }}
                        className="px-3 py-1.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs"
                      >
                        Submit File
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODULE 6: SUBMISSIONS
          ========================================================================= */}
      {activeTab === 'SUBMISSIONS' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Submission Form */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-900 text-base">Upload Homework Solution</h3>
            <p className="text-xs text-slate-500">Attach your digital PDF, Word document, or lab worksheet</p>

            <form onSubmit={handleUploadSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Select Target Assignment</label>
                <select
                  value={uploadAssignmentId}
                  onChange={(e) => setUploadAssignmentId(e.target.value)}
                  className="w-full text-xs rounded-lg border border-slate-300 p-2 focus:border-primary-500 focus:outline-none"
                >
                  {assignments.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.subject}: {a.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">File Name / Attachment</label>
                <input
                  type="text"
                  placeholder="e.g. Abebe_Bikila_Physics_Faraday_Lab.pdf"
                  value={uploadFileName}
                  onChange={(e) => setUploadFileName(e.target.value)}
                  required
                  className="w-full text-xs rounded-lg border border-slate-300 p-2 focus:border-primary-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Student Comments (Optional)</label>
                <textarea
                  rows={3}
                  placeholder="Notes for instructor review..."
                  value={studentComment}
                  onChange={(e) => setStudentComment(e.target.value)}
                  className="w-full text-xs rounded-lg border border-slate-300 p-2 focus:border-primary-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <Upload className="h-4 w-4" />
                <span>Upload & Confirm Submission</span>
              </button>
            </form>
          </div>

          {/* Submissions History */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-900 text-base">Submission History & Instructor Grading</h3>
            <p className="text-xs text-slate-500">Verified digital submission ledger with feedback</p>

            <div className="space-y-3">
              {submissions.map((s) => (
                <div key={s.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-mono font-bold bg-primary-100 text-primary-800 px-2 py-0.5 rounded">
                        {s.subject}
                      </span>
                      <h4 className="font-bold text-xs text-slate-900 mt-1">{s.title}</h4>
                      <p className="text-[11px] text-slate-500 font-mono">File: {s.fileName} • {s.submittedAt}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-black text-emerald-600">{s.score}</span>
                      <span className="block text-[10px] font-bold text-slate-500 uppercase">{s.status}</span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-700">
                    <span className="font-bold text-slate-900">Teacher Remarks:</span> &ldquo;{s.feedback}&rdquo;
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODULE 7: GRADES
          ========================================================================= */}
      {activeTab === 'GRADES' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Continuous Assessment Score Sheet</h3>
              <p className="text-xs text-slate-500">Term 1 2017 E.C. Ministry of Education 60% Continuous Assessment</p>
            </div>
            <button
              onClick={() => setActiveTab('REPORT_CARD')}
              className="px-3.5 py-1.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs"
            >
              View Official Report Card &rarr;
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-700 border-y border-slate-200 font-semibold">
                <tr>
                  <th className="py-2.5 px-3">Subject Name</th>
                  <th className="py-2.5 px-3 text-center">Quizzes (20%)</th>
                  <th className="py-2.5 px-3 text-center">Midterm Exam (40%)</th>
                  <th className="py-2.5 px-3 text-center">Final (40%)</th>
                  <th className="py-2.5 px-3 text-center">Total (60)</th>
                  <th className="py-2.5 px-3 text-center">Letter Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {reportCard.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50/70">
                    <td className="py-3 px-3 font-bold text-slate-900">{row.subject}</td>
                    <td className="py-3 px-3 text-center">{row.quiz}</td>
                    <td className="py-3 px-3 text-center">{row.midterm}</td>
                    <td className="py-3 px-3 text-center text-slate-400 font-mono">{row.final}</td>
                    <td className="py-3 px-3 text-center font-black text-primary-700">{row.total} / {row.max}</td>
                    <td className="py-3 px-3 text-center">
                      <span className="px-2 py-0.5 rounded text-[10px] font-black bg-emerald-100 text-emerald-800">
                        {row.grade}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODULE 8: ATTENDANCES
          ========================================================================= */}
      {activeTab === 'ATTENDANCE' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Attendance History & Turnstile Activity Log</h3>
              <p className="text-xs text-slate-500">Synchronized biometric RFID gates and classroom roll call</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200">
                Rate: 98.4% Present
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-700 border-y border-slate-200 font-semibold">
                <tr>
                  <th className="py-2.5 px-3">Date (E.C.)</th>
                  <th className="py-2.5 px-3">Campus Gate Arrival</th>
                  <th className="py-2.5 px-3">Homeroom Roll Call</th>
                  <th className="py-2.5 px-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {attendanceLog.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50/70">
                    <td className="py-3 px-3 font-semibold text-slate-900">{row.date}</td>
                    <td className="py-3 px-3 text-slate-700 font-mono">{row.gateIn}</td>
                    <td className="py-3 px-3 text-slate-700">{row.homeroom}</td>
                    <td className="py-3 px-3 text-right">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          row.status === 'PRESENT'
                            ? 'bg-emerald-100 text-emerald-800'
                            : row.status === 'LATE'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODULE 9: LEARNING MATERIALS
          ========================================================================= */}
      {activeTab === 'MATERIALS' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Digital Learning Materials & Syllabus Guides</h3>
            <p className="text-xs text-slate-500">Official Ministry of Education curriculum textbooks and revision worksheets</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {materialsList.map((m, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-primary-100 text-primary-700 font-bold text-xs">
                    {m.format}
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-slate-900">{m.title}</h4>
                    <p className="text-[11px] text-slate-500">{m.subject} • {m.chapter} • {m.size}</p>
                  </div>
                </div>

                <button
                  onClick={() => alert(`Downloading ${m.title} (${m.size})`)}
                  className="px-3 py-1.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs flex items-center gap-1.5 shrink-0"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          MODULE 10: ANNOUNCEMENTS
          ========================================================================= */}
      {activeTab === 'ANNOUNCEMENTS' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div>
            <h3 className="font-bold text-slate-900 text-base">School-Wide Broadcast Notices</h3>
            <p className="text-xs text-slate-500">Official school administration announcements for students and parents</p>
          </div>

          <div className="space-y-3">
            {announcementsList.map((ann) => (
              <div key={ann.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1.5">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-xs text-slate-900">{ann.title}</h4>
                  <span className="text-[10px] text-slate-500 font-mono">{ann.date}</span>
                </div>
                <p className="text-xs text-slate-600">{ann.content}</p>
                <p className="text-[10px] font-semibold text-primary-700">{ann.department}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          MODULE 11: NOTIFICATIONS
          ========================================================================= */}
      {activeTab === 'NOTIFICATIONS' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Personal Notification Feed</h3>
              <p className="text-xs text-slate-500">Real-time alerts regarding marks, submissions, and campus status</p>
            </div>
            <button
              onClick={markAllNotificationsRead}
              className="text-xs font-bold text-primary-600 hover:underline"
            >
              Mark All as Read
            </button>
          </div>

          <div className="space-y-2.5">
            {notifications.map((n) => (
              <div
                key={n.id}
                className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 text-xs ${
                  n.read ? 'bg-slate-50/60 border-slate-200 opacity-80' : 'bg-primary-50/60 border-primary-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${n.read ? 'bg-slate-200 text-slate-600' : 'bg-primary-600 text-white'}`}>
                    <Bell className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{n.title}</h4>
                    <p className="text-slate-600">{n.body}</p>
                  </div>
                </div>
                <span className="text-[10px] text-slate-400 font-mono shrink-0">{n.time}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          MODULE 12: ACADEMIC PROGRESS
          ========================================================================= */}
      {activeTab === 'PROGRESS' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-6">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Academic Trajectory & ESSLCE Readiness</h3>
            <p className="text-xs text-slate-500">Forecasted university qualification based on Grade 11 continuous marks</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
              <h4 className="font-bold text-xs text-slate-900 uppercase">Natural Science GPA Trajectory</h4>
              <p className="text-2xl font-black text-emerald-600">3.85 / 4.00</p>
              <p className="text-xs text-slate-600">
                Currently tracking above the national honors benchmark for university STEM scholarships.
              </p>
              <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden mt-2">
                <div className="h-full bg-emerald-600 rounded-full" style={{ width: '92%' }} />
              </div>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
              <h4 className="font-bold text-xs text-slate-900 uppercase">ESSLCE Mock Readiness Radar</h4>
              <p className="text-2xl font-black text-primary-700">91.4% Predicted Pass</p>
              <p className="text-xs text-slate-600">
                Strong areas: Mechanics & Calculus. Recommended review: English Reading Comprehension speed.
              </p>
              <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden mt-2">
                <div className="h-full bg-primary-600 rounded-full" style={{ width: '91.4%' }} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODULE 13: REPORT CARDS
          ========================================================================= */}
      {activeTab === 'REPORT_CARD' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg">Official Term 1 Academic Report Card</h3>
              <p className="text-xs text-slate-500">Menelik II Secondary & Preparatory School • 2017 E.C.</p>
            </div>
            <button
              onClick={() => alert('Official Printable PDF Report Card generated.')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs shadow-xs"
            >
              <Printer className="h-4 w-4" />
              <span>Print Official PDF</span>
            </button>
          </div>

          {/* Student Dossier Table */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
            <div>
              <span className="text-slate-500 font-medium">Student Name:</span>
              <p className="font-bold text-slate-900">{student.name}</p>
            </div>
            <div>
              <span className="text-slate-500 font-medium">Admission No:</span>
              <p className="font-bold text-slate-900">{student.admissionNo}</p>
            </div>
            <div>
              <span className="text-slate-500 font-medium">Cohort / Section:</span>
              <p className="font-bold text-slate-900">{student.gradeLevel} - {student.section}</p>
            </div>
            <div>
              <span className="text-slate-500 font-medium">Conduct Grade:</span>
              <p className="font-bold text-emerald-600">{student.conductGrade}</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-700 font-bold border-y border-slate-200">
                <tr>
                  <th className="py-2.5 px-3">Subject</th>
                  <th className="py-2.5 px-3 text-center">Quizzes (20%)</th>
                  <th className="py-2.5 px-3 text-center">Midterm (40%)</th>
                  <th className="py-2.5 px-3 text-center">Total (60)</th>
                  <th className="py-2.5 px-3 text-center">Grade</th>
                  <th className="py-2.5 px-3">Instructor Remark</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {reportCard.map((r, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="py-3 px-3 font-bold text-slate-900">{r.subject}</td>
                    <td className="py-3 px-3 text-center text-slate-700">{r.quiz}</td>
                    <td className="py-3 px-3 text-center text-slate-700">{r.midterm}</td>
                    <td className="py-3 px-3 text-center font-bold text-primary-700">{r.total}</td>
                    <td className="py-3 px-3 text-center font-black text-emerald-600">{r.grade}</td>
                    <td className="py-3 px-3 text-slate-600 italic">Very diligent academic performance.</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 rounded-xl bg-primary-50 border border-primary-200 text-xs text-primary-900 space-y-1">
            <span className="font-bold">Principal Executive Signature:</span>
            <p className="italic">&ldquo;Abebe continues to demonstrate superior discipline and academic distinction.&rdquo;</p>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODULE 14: SCHOOL EVENTS
          ========================================================================= */}
      {activeTab === 'EVENTS' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Academic Year 2017 E.C. Calendar & Events</h3>
            <p className="text-xs text-slate-500">Key institutional examination dates, science fairs, and national recesses</p>
          </div>

          <div className="space-y-3">
            {eventsList.map((ev, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-primary-100 text-primary-700">
                    <Calendar className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{ev.title}</h4>
                    <p className="text-slate-500 font-medium">Venue: {ev.venue}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono font-bold text-slate-700">{ev.date}</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      ev.category === 'EXAM'
                        ? 'bg-rose-100 text-rose-800'
                        : ev.category === 'HOLIDAY'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-primary-100 text-primary-800'
                    }`}
                  >
                    {ev.category}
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
