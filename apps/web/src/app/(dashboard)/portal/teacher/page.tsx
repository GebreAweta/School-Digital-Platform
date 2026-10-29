'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Clock,
  BookOpen,
  Users,
  FileText,
  CheckCircle2,
  AlertCircle,
  Download,
  Save,
  Plus,
  Search,
  Filter,
  Check,
  X,
  Upload,
  ArrowRight,
  GraduationCap,
  Award,
  ShieldCheck,
  ShieldAlert,
  Lock,
  Unlock,
  Calendar,
  CalendarCheck,
  TrendingUp,
  BarChart3,
  PieChart,
  Megaphone,
  Bell,
  FileSpreadsheet,
  Layers,
  Send,
  Eye,
  AlertTriangle,
  FileCheck2,
  Printer,
  BookMarked,
  ClipboardList,
  School,
  Flame,
  MessageSquare,
  MessageCircle,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';

type TeacherTab =
  | 'DASHBOARD'
  | 'ASSIGNED_CLASSES'
  | 'ASSIGNED_SUBJECTS'
  | 'ATTENDANCE'
  | 'GRADE_ENTRY'
  | 'EXAM_MANAGEMENT'
  | 'ASSIGNMENTS'
  | 'GRADING'
  | 'FEEDBACK'
  | 'MATERIALS'
  | 'ANNOUNCEMENTS'
  | 'TIMETABLE'
  | 'ANALYTICS';

interface StudentMark {
  id: string;
  name: string;
  admissionNo: string;
  test1: number; // /10
  assignment: number; // /10
  midterm: number; // /20
  lab: number; // /10
  final: number; // /50
}

interface AttendanceStudent {
  id: string;
  name: string;
  admissionNo: string;
  rfidScanTime: string;
  status: 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED';
}

interface SubmissionItem {
  id: string;
  studentId: string;
  studentName: string;
  admissionNo: string;
  assignmentTitle: string;
  section: string;
  submittedAt: string;
  fileName: string;
  score: number | null;
  maxScore: number;
  status: 'GRADED' | 'NEEDS_GRADING';
  feedback: string;
}

export default function TeacherPortalPage() {
  const { locale, t } = useI18n();
  const [activeTab, setActiveTab] = useState<TeacherTab>('DASHBOARD');

  // Teacher Profile & Authorized Scope Definition
  const teacher = {
    name: 'Teacher Birhanu Kebede',
    nameAm: 'መምህር ብርሃኑ ከበደ',
    title: 'Senior Physics Instructor (Grades 11 & 12)',
    titleAm: 'የፊዚክስ መምህር',
    homeroom: 'Section 11-A',
    department: 'Department of Natural Science',
    departmentAm: 'የተፈጥሮ ሳይንስ ትምህርት ክፍል',
    licenseNo: 'ET-MOE-T-88219',
    school: 'Menelik II Secondary & Preparatory School',
    schoolAm: 'ዳግማዊ ምኒልክ 2ኛ ደረጃና መሰናዶ ት/ቤት',
    authorizedSections: ['11-A', '11-B', '12-A'] as const,
  };

  // Section selection with Scope Boundary Enforcement
  const [selectedSection, setSelectedSection] = useState<'11-A' | '11-B' | '12-A'>('11-A');
  const [attemptedUnauthorizedSection, setAttemptedUnauthorizedSection] = useState<string | null>(null);
  const [scopeSearchQuery, setScopeSearchQuery] = useState('');
  const [scopeViolationAlert, setScopeViolationAlert] = useState<string | null>(null);

  // Success toasts
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);
  const [attendanceSubmitted, setAttendanceSubmitted] = useState(false);
  const [assignmentSuccess, setAssignmentSuccess] = useState<string | null>(null);
  const [gradingSuccess, setGradingSuccess] = useState<string | null>(null);
  const [feedbackSuccess, setFeedbackSuccess] = useState<string | null>(null);
  const [materialSuccess, setMaterialSuccess] = useState<string | null>(null);
  const [announcementSuccess, setAnnouncementSuccess] = useState<string | null>(null);

  // 1. Authorized Student Rosters by Section
  const classRosters: Record<'11-A' | '11-B' | '12-A', Array<{ id: string; name: string; admissionNo: string; gender: 'M' | 'F'; attendance: string; avgScore: string; rank: string }>> = {
    '11-A': [
      { id: 'st-01', name: 'Abebe Bikila Worku', admissionNo: 'ADM/2017/001', gender: 'M', attendance: '98.4%', avgScore: '84.6%', rank: '4th of 45' },
      { id: 'st-02', name: 'Blen Bikila Worku', admissionNo: 'ADM/2017/142', gender: 'F', attendance: '99.1%', avgScore: '89.2%', rank: '2nd of 45' },
      { id: 'st-03', name: 'Chala Dejene Tolessa', admissionNo: 'ADM/2017/034', gender: 'M', attendance: '92.3%', avgScore: '74.5%', rank: '18th of 45' },
      { id: 'st-04', name: 'Desta Woldegebriel', admissionNo: 'ADM/2017/058', gender: 'M', attendance: '88.5%', avgScore: '71.0%', rank: '24th of 45' },
      { id: 'st-05', name: 'Eden Tesfaye Lemma', admissionNo: 'ADM/2017/072', gender: 'F', attendance: '97.0%', avgScore: '86.4%', rank: '3rd of 45' },
      { id: 'st-06', name: 'Fasil Kenenisa Benti', admissionNo: 'ADM/2017/089', gender: 'M', attendance: '81.2%', avgScore: '59.8%', rank: '41st of 45' },
      { id: 'st-07', name: 'Genet Hailu Merga', admissionNo: 'ADM/2017/102', gender: 'F', attendance: '100%', avgScore: '92.4%', rank: '1st of 45' },
      { id: 'st-08', name: 'Habtamu Girma Belay', admissionNo: 'ADM/2017/115', gender: 'M', attendance: '94.6%', avgScore: '78.2%', rank: '12th of 45' },
    ],
    '11-B': [
      { id: 'st-11', name: 'Dawit Wolde Aragaw', admissionNo: 'ADM/2017/201', gender: 'M', attendance: '95.0%', avgScore: '76.8%', rank: '11th of 44' },
      { id: 'st-12', name: 'Eyerusalem Tilahun', admissionNo: 'ADM/2017/204', gender: 'F', attendance: '96.4%', avgScore: '81.5%', rank: '6th of 44' },
      { id: 'st-13', name: 'Fikadu Hailemariam', admissionNo: 'ADM/2017/212', gender: 'M', attendance: '84.0%', avgScore: '63.2%', rank: '35th of 44' },
      { id: 'st-14', name: 'Gelila Solomon Assefa', admissionNo: 'ADM/2017/228', gender: 'F', attendance: '98.0%', avgScore: '87.4%', rank: '2nd of 44' },
      { id: 'st-15', name: 'Henok Melaku Tadesse', admissionNo: 'ADM/2017/233', gender: 'M', attendance: '91.5%', avgScore: '72.0%', rank: '20th of 44' },
    ],
    '12-A': [
      { id: 'st-21', name: 'Selamawit Tadesse Mengistu', admissionNo: 'ADM/2016/012', gender: 'F', attendance: '99.2%', avgScore: '94.0%', rank: '1st of 42' },
      { id: 'st-22', name: 'Yohannes Desta Kebede', admissionNo: 'ADM/2016/045', gender: 'M', attendance: '96.8%', avgScore: '88.5%', rank: '3rd of 42' },
      { id: 'st-23', name: 'Kassa Lemma Workneh', admissionNo: 'ADM/2016/078', gender: 'M', attendance: '93.5%', avgScore: '79.0%', rank: '15th of 42' },
      { id: 'st-24', name: 'Lensa Bekele Guta', admissionNo: 'ADM/2016/099', gender: 'F', attendance: '97.4%', avgScore: '85.2%', rank: '7th of 42' },
      { id: 'st-25', name: 'Mekonnen Haile Wolde', admissionNo: 'ADM/2016/114', gender: 'M', attendance: '89.0%', avgScore: '68.5%', rank: '30th of 42' },
    ],
  };

  // Mock list of unauthorized students across other grades for scope boundary check
  const unauthorizedStudentsDirectory = [
    { name: 'Kalkidan Bekele', admissionNo: 'ADM/2017/501', section: 'Grade 10-B', homeroomTeacher: 'W/ro Tigist Alemu' },
    { name: 'Natnael Girma', admissionNo: 'ADM/2017/412', section: 'Grade 9-A', homeroomTeacher: 'Ato Kassahun Tessema' },
    { name: 'Marta Teshome', admissionNo: 'ADM/2017/632', section: 'Grade 11-C (Social Science)', homeroomTeacher: 'W/ro Marta Solomon' },
    { name: 'Yared Tadesse', admissionNo: 'ADM/2016/320', section: 'Grade 12-B (Social Science)', homeroomTeacher: 'Ato Melaku Tadesse' },
  ];

  // 2. Continuous Assessment Marks State
  const [marksState, setMarksState] = useState<Record<string, StudentMark[]>>({
    '11-A': [
      { id: 'st-01', name: 'Abebe Bikila Worku', admissionNo: 'ADM/2017/001', test1: 9, assignment: 9, midterm: 18, lab: 10, final: 45 },
      { id: 'st-02', name: 'Blen Bikila Worku', admissionNo: 'ADM/2017/142', test1: 10, assignment: 10, midterm: 19, lab: 10, final: 48 },
      { id: 'st-03', name: 'Chala Dejene Tolessa', admissionNo: 'ADM/2017/034', test1: 8, assignment: 7, midterm: 15, lab: 8, final: 38 },
      { id: 'st-04', name: 'Desta Woldegebriel', admissionNo: 'ADM/2017/058', test1: 7, assignment: 8, midterm: 14, lab: 9, final: 40 },
      { id: 'st-05', name: 'Eden Tesfaye Lemma', admissionNo: 'ADM/2017/072', test1: 9, assignment: 10, midterm: 18, lab: 9, final: 46 },
      { id: 'st-06', name: 'Fasil Kenenisa Benti', admissionNo: 'ADM/2017/089', test1: 6, assignment: 6, midterm: 11, lab: 7, final: 31 },
      { id: 'st-07', name: 'Genet Hailu Merga', admissionNo: 'ADM/2017/102', test1: 10, assignment: 10, midterm: 20, lab: 10, final: 49 },
      { id: 'st-08', name: 'Habtamu Girma Belay', admissionNo: 'ADM/2017/115', test1: 8, assignment: 8, midterm: 16, lab: 8, final: 42 },
    ],
    '11-B': [
      { id: 'st-11', name: 'Dawit Wolde Aragaw', admissionNo: 'ADM/2017/201', test1: 8, assignment: 8, midterm: 15, lab: 8, final: 39 },
      { id: 'st-12', name: 'Eyerusalem Tilahun', admissionNo: 'ADM/2017/204', test1: 9, assignment: 9, midterm: 17, lab: 9, final: 44 },
      { id: 'st-13', name: 'Fikadu Hailemariam', admissionNo: 'ADM/2017/212', test1: 6, assignment: 7, midterm: 12, lab: 7, final: 32 },
      { id: 'st-14', name: 'Gelila Solomon Assefa', admissionNo: 'ADM/2017/228', test1: 10, assignment: 9, midterm: 18, lab: 10, final: 47 },
      { id: 'st-15', name: 'Henok Melaku Tadesse', admissionNo: 'ADM/2017/233', test1: 7, assignment: 8, midterm: 14, lab: 8, final: 38 },
    ],
    '12-A': [
      { id: 'st-21', name: 'Selamawit Tadesse Mengistu', admissionNo: 'ADM/2016/012', test1: 10, assignment: 10, midterm: 20, lab: 10, final: 49 },
      { id: 'st-22', name: 'Yohannes Desta Kebede', admissionNo: 'ADM/2016/045', test1: 9, assignment: 9, midterm: 19, lab: 10, final: 46 },
      { id: 'st-23', name: 'Kassa Lemma Workneh', admissionNo: 'ADM/2016/078', test1: 8, assignment: 8, midterm: 16, lab: 9, final: 41 },
      { id: 'st-24', name: 'Lensa Bekele Guta', admissionNo: 'ADM/2016/099', test1: 9, assignment: 9, midterm: 18, lab: 9, final: 45 },
      { id: 'st-25', name: 'Mekonnen Haile Wolde', admissionNo: 'ADM/2016/114', test1: 7, assignment: 7, midterm: 13, lab: 8, final: 36 },
    ],
  });

  // 3. Attendance Roster State
  const [attendanceState, setAttendanceState] = useState<Record<string, AttendanceStudent[]>>({
    '11-A': [
      { id: 'att-1', name: 'Abebe Bikila Worku', admissionNo: 'ADM/2017/001', rfidScanTime: '7:48 AM (Turnstile #2)', status: 'PRESENT' },
      { id: 'att-2', name: 'Blen Bikila Worku', admissionNo: 'ADM/2017/142', rfidScanTime: '7:42 AM (Turnstile #1)', status: 'PRESENT' },
      { id: 'att-3', name: 'Chala Dejene Tolessa', admissionNo: 'ADM/2017/034', rfidScanTime: '7:55 AM (Turnstile #3)', status: 'PRESENT' },
      { id: 'att-4', name: 'Desta Woldegebriel', admissionNo: 'ADM/2017/058', rfidScanTime: '8:06 AM (Turnstile #2)', status: 'LATE' },
      { id: 'att-5', name: 'Eden Tesfaye Lemma', admissionNo: 'ADM/2017/072', rfidScanTime: '7:40 AM (Turnstile #1)', status: 'PRESENT' },
      { id: 'att-6', name: 'Fasil Kenenisa Benti', admissionNo: 'ADM/2017/089', rfidScanTime: 'No RFID Gate Scan', status: 'ABSENT' },
      { id: 'att-7', name: 'Genet Hailu Merga', admissionNo: 'ADM/2017/102', rfidScanTime: '7:35 AM (Turnstile #1)', status: 'PRESENT' },
      { id: 'att-8', name: 'Habtamu Girma Belay', admissionNo: 'ADM/2017/115', rfidScanTime: '7:51 AM (Turnstile #2)', status: 'PRESENT' },
    ],
    '11-B': [
      { id: 'att-11', name: 'Dawit Wolde Aragaw', admissionNo: 'ADM/2017/201', rfidScanTime: '7:50 AM (Turnstile #2)', status: 'PRESENT' },
      { id: 'att-12', name: 'Eyerusalem Tilahun', admissionNo: 'ADM/2017/204', rfidScanTime: '7:43 AM (Turnstile #1)', status: 'PRESENT' },
      { id: 'att-13', name: 'Fikadu Hailemariam', admissionNo: 'ADM/2017/212', rfidScanTime: 'No RFID Gate Scan', status: 'ABSENT' },
      { id: 'att-14', name: 'Gelila Solomon Assefa', admissionNo: 'ADM/2017/228', rfidScanTime: '7:39 AM (Turnstile #3)', status: 'PRESENT' },
      { id: 'att-15', name: 'Henok Melaku Tadesse', admissionNo: 'ADM/2017/233', rfidScanTime: '8:03 AM (Turnstile #2)', status: 'LATE' },
    ],
    '12-A': [
      { id: 'att-21', name: 'Selamawit Tadesse Mengistu', admissionNo: 'ADM/2016/012', rfidScanTime: '7:30 AM (Turnstile #1)', status: 'PRESENT' },
      { id: 'att-22', name: 'Yohannes Desta Kebede', admissionNo: 'ADM/2016/045', rfidScanTime: '7:45 AM (Turnstile #2)', status: 'PRESENT' },
      { id: 'att-23', name: 'Kassa Lemma Workneh', admissionNo: 'ADM/2016/078', rfidScanTime: '7:52 AM (Turnstile #3)', status: 'PRESENT' },
      { id: 'att-24', name: 'Lensa Bekele Guta', admissionNo: 'ADM/2016/099', rfidScanTime: '7:48 AM (Turnstile #1)', status: 'PRESENT' },
      { id: 'att-25', name: 'Mekonnen Haile Wolde', admissionNo: 'ADM/2016/114', rfidScanTime: '7:54 AM (Turnstile #2)', status: 'PRESENT' },
    ],
  });

  // 4. Assignments List
  const [assignments, setAssignments] = useState([
    {
      id: 'asg-01',
      title: 'Electromagnetic Induction & Faraday’s Law Lab Report',
      section: '11-A',
      subject: 'Physics',
      points: 15,
      deadline: 'Tikimt 22, 2017 E.C.',
      submittedCount: 38,
      totalCount: 45,
      status: 'ACTIVE',
      instructions: 'Analyze induced EMF in 100, 200, and 500-turn coils. Graph dB/dt versus voltage.',
    },
    {
      id: 'asg-02',
      title: 'Thermodynamics & Heat Capacity Problem Set #3',
      section: '11-B',
      subject: 'Physics',
      points: 10,
      deadline: 'Tikimt 26, 2017 E.C.',
      submittedCount: 29,
      totalCount: 44,
      status: 'ACTIVE',
      instructions: 'Solve Questions 1 through 12 on specific heat capacities and adiabatic compression.',
    },
    {
      id: 'asg-03',
      title: 'Rotational Dynamics & Moment of Inertia Calculations',
      section: '12-A',
      subject: 'Advanced Physics',
      points: 20,
      deadline: 'Tikimt 24, 2017 E.C.',
      submittedCount: 41,
      totalCount: 42,
      status: 'ACTIVE',
      instructions: 'Derive kinetic energy tensor for asymmetric rigid body rotation.',
    },
  ]);

  // Assignment creation form
  const [newAsgTitle, setNewAsgTitle] = useState('');
  const [newAsgSection, setNewAsgSection] = useState<'11-A' | '11-B' | '12-A'>('11-A');
  const [newAsgPoints, setNewAsgPoints] = useState(15);
  const [newAsgDeadline, setNewAsgDeadline] = useState('Tikimt 28, 2017 E.C.');
  const [newAsgInstructions, setNewAsgInstructions] = useState('');

  // 5. Submissions for Grading
  const [submissions, setSubmissions] = useState<SubmissionItem[]>([
    {
      id: 'sub-01',
      studentId: 'st-01',
      studentName: 'Abebe Bikila Worku',
      admissionNo: 'ADM/2017/001',
      assignmentTitle: 'Faraday’s Law Lab Report',
      section: '11-A',
      submittedAt: 'Tikimt 20, 2017 (9:15 PM)',
      fileName: 'Abebe_Bikila_Faraday_Lab.pdf',
      score: 14.5,
      maxScore: 15,
      status: 'GRADED',
      feedback: 'Excellent magnetic flux rate calculations and clear error analysis graph.',
    },
    {
      id: 'sub-02',
      studentId: 'st-02',
      studentName: 'Blen Bikila Worku',
      admissionNo: 'ADM/2017/142',
      assignmentTitle: 'Faraday’s Law Lab Report',
      section: '11-A',
      submittedAt: 'Tikimt 20, 2017 (8:40 PM)',
      fileName: 'Blen_Bikila_Faraday_Exp.pdf',
      score: 15,
      maxScore: 15,
      status: 'GRADED',
      feedback: 'Flawless mathematical derivation of Lenz’s Law direction.',
    },
    {
      id: 'sub-03',
      studentId: 'st-03',
      studentName: 'Chala Dejene Tolessa',
      admissionNo: 'ADM/2017/034',
      assignmentTitle: 'Faraday’s Law Lab Report',
      section: '11-A',
      submittedAt: 'Tikimt 21, 2017 (10:12 AM)',
      fileName: 'Chala_Dejene_Induction_Lab.pdf',
      score: null,
      maxScore: 15,
      status: 'NEEDS_GRADING',
      feedback: '',
    },
    {
      id: 'sub-04',
      studentId: 'st-04',
      studentName: 'Desta Woldegebriel',
      admissionNo: 'ADM/2017/058',
      assignmentTitle: 'Faraday’s Law Lab Report',
      section: '11-A',
      submittedAt: 'Tikimt 21, 2017 (11:30 AM)',
      fileName: 'Desta_W_Physics_Lab2.pdf',
      score: null,
      maxScore: 15,
      status: 'NEEDS_GRADING',
      feedback: '',
    },
    {
      id: 'sub-05',
      studentId: 'st-11',
      studentName: 'Dawit Wolde Aragaw',
      admissionNo: 'ADM/2017/201',
      assignmentTitle: 'Thermodynamics Problem Set #3',
      section: '11-B',
      submittedAt: 'Tikimt 21, 2017 (2:15 PM)',
      fileName: 'Dawit_Wolde_Thermo_HW3.pdf',
      score: null,
      maxScore: 10,
      status: 'NEEDS_GRADING',
      feedback: '',
    },
  ]);

  // Active grading modal state
  const [activeGradingSub, setActiveGradingSub] = useState<SubmissionItem | null>(null);
  const [enteredGradeScore, setEnteredGradeScore] = useState<number>(14);
  const [enteredGradeFeedback, setEnteredGradeFeedback] = useState<string>('');

  // 6. Qualitative Feedback Console State
  const [feedbackStudentId, setFeedbackStudentId] = useState('st-01');
  const [feedbackCategory, setFeedbackCategory] = useState<'ACADEMIC' | 'LAB_SAFETY' | 'HOMEWORK' | 'COMMENDATION'>('ACADEMIC');
  const [feedbackText, setFeedbackText] = useState('');
  const [notifyParentViaSms, setNotifyParentViaSms] = useState(true);

  const [feedbackLogs, setFeedbackLogs] = useState([
    {
      id: 'fb-1',
      studentName: 'Abebe Bikila Worku (11-A)',
      category: 'COMMENDATION',
      date: 'Tikimt 19, 2017',
      text: 'Outstanding precision during laboratory practical on rotational inertia. Assisted peers with galvanometer wiring.',
      notifiedParent: true,
    },
    {
      id: 'fb-2',
      studentName: 'Fasil Kenenisa Benti (11-A)',
      category: 'HOMEWORK',
      date: 'Tikimt 18, 2017',
      text: 'Missing Worksheet #2 on Circular Motion. Please attend Wednesday remedial tutorial period 5.',
      notifiedParent: true,
    },
    {
      id: 'fb-3',
      studentName: 'Selamawit Tadesse Mengistu (12-A)',
      category: 'ACADEMIC',
      date: 'Tikimt 16, 2017',
      text: 'High aptitude demonstrated on relativistic mechanics question during prep period consultation.',
      notifiedParent: false,
    },
  ]);

  // 7. Learning Materials
  const [materials, setMaterials] = useState([
    {
      id: 'mat-1',
      title: 'MoE Grade 11 Physics National Textbook (Full Edition)',
      subject: 'Physics',
      sections: '11-A, 11-B',
      type: 'Textbook',
      size: '18.4 MB',
      uploadDate: 'Meskerem 15, 2017',
    },
    {
      id: 'mat-2',
      title: 'Unit 3: Rotational Dynamics & Moment of Inertia Master Notes',
      subject: 'Physics',
      sections: '11-A, 11-B',
      type: 'Lecture Handout',
      size: '3.8 MB',
      uploadDate: 'Tikimt 10, 2017',
    },
    {
      id: 'mat-3',
      title: 'Physics Lab Protocol: Verification of Faraday & Lenz Laws',
      subject: 'Experimental Physics',
      sections: '11-A, 11-B',
      type: 'Lab Manual',
      size: '2.1 MB',
      uploadDate: 'Tikimt 14, 2017',
    },
    {
      id: 'mat-4',
      title: 'Grade 12 ESSLCE Physics National Examination 5-Year Revision Pack',
      subject: 'Advanced Physics',
      sections: '12-A',
      type: 'Exam Prep',
      size: '8.5 MB',
      uploadDate: 'Tikimt 05, 2017',
    },
  ]);

  const [newMaterialTitle, setNewMaterialTitle] = useState('');
  const [newMaterialSection, setNewMaterialSection] = useState<'11-A' | '11-B' | '12-A'>('11-A');
  const [newMaterialType, setNewMaterialType] = useState('Lecture Handout');

  // 8. Announcements
  const [announcements, setAnnouncements] = useState([
    {
      id: 'ann-1',
      title: 'Grade 11 & 12 Term 1 Midterm Exam Blueprint & Weightings Released',
      author: 'Academic Coordination Office (Ato Melaku)',
      target: 'All Faculty & Students',
      date: 'Tikimt 19, 2017',
      content: 'Midterm examinations begin on Hidar 10, 2017 E.C. All subject teachers must submit drafted exam question papers to their department head by Hidar 02.',
    },
    {
      id: 'ann-2',
      title: 'Science Lab 2 Chemical & Apparatus Inventory Inspection',
      author: 'Science Department Head',
      target: 'Physics & Chemistry Teachers',
      date: 'Tikimt 16, 2017',
      content: 'Galvanometers, optical benches, and induction coils must be audited and locked in cabinets following period 6 practical sessions.',
    },
  ]);

  const [myClassAnnouncements, setMyClassAnnouncements] = useState([
    {
      id: 'ca-1',
      title: 'Bring Scientific Calculators & Graph Paper to Lab 2',
      section: 'Section 11-A & 11-B',
      date: 'Tikimt 20, 2017 (Today)',
      content: 'Tomorrow’s laboratory requires millivolt scale readings and instantaneous flux rate plotting. Cell phones are strictly barred from the lab bench.',
    },
  ]);

  const [classAnnTitle, setClassAnnTitle] = useState('');
  const [classAnnSection, setClassAnnSection] = useState<'11-A' | '11-B' | '12-A'>('11-A');
  const [classAnnContent, setClassAnnContent] = useState('');

  // 9. Master Timetable (7 Periods Daily)
  const [timetableDayFilter, setTimetableDayFilter] = useState<'ALL' | 'MON' | 'TUE' | 'WED' | 'THU' | 'FRI'>('ALL');

  const masterTimetable = [
    { day: 'MON', period: 1, time: '8:30 – 9:15 AM', subject: 'Physics (Mechanics)', section: 'Grade 11-A', room: 'Science Lab 2', type: 'TEACHING', status: 'COMPLETED' },
    { day: 'MON', period: 2, time: '9:20 – 10:05 AM', subject: 'Physics (Mechanics)', section: 'Grade 11-B', room: 'Room 205', type: 'TEACHING', status: 'COMPLETED' },
    { day: 'MON', period: 3, time: '10:20 – 11:05 AM', subject: 'Lesson Planning & Exam Drafting', section: 'Faculty', room: 'Physics Staff Desk 3', type: 'PREP', status: 'ACTIVE' },
    { day: 'MON', period: 4, time: '11:10 – 11:55 AM', subject: 'Advanced Physics (Electromagnetism)', section: 'Grade 12-A', room: 'Science Lab 2', type: 'TEACHING', status: 'UPCOMING' },
    { day: 'MON', period: 5, time: '1:30 – 2:15 PM', subject: 'Remedial Tutorial / Student Consultation', section: 'Grade 11 Remedial', room: 'Room 205', type: 'TUTORIAL', status: 'UPCOMING' },
    { day: 'MON', period: 6, time: '2:20 – 3:05 PM', subject: 'Laboratory Supervision & Apparatus Check', section: 'Grade 11-A', room: 'Science Lab 2', type: 'LAB', status: 'UPCOMING' },
    { day: 'MON', period: 7, time: '3:10 – 3:55 PM', subject: 'Homeroom Advisory & Welfare Pastoral Check', section: 'Grade 11-A', room: 'Room 204', type: 'HOMEROOM', status: 'UPCOMING' },

    { day: 'TUE', period: 1, time: '8:30 – 9:15 AM', subject: 'Advanced Physics (Electromagnetism)', section: 'Grade 12-A', room: 'Science Lab 2', type: 'TEACHING', status: 'UPCOMING' },
    { day: 'TUE', period: 2, time: '9:20 – 10:05 AM', subject: 'Physics (Mechanics)', section: 'Grade 11-A', room: 'Room 204', type: 'TEACHING', status: 'UPCOMING' },
    { day: 'TUE', period: 3, time: '10:20 – 11:05 AM', subject: 'Physics (Mechanics)', section: 'Grade 11-B', room: 'Room 205', type: 'TEACHING', status: 'UPCOMING' },
    { day: 'TUE', period: 4, time: '11:10 – 11:55 AM', subject: 'Department Curriculum Coordination', section: 'Science Faculty', room: 'Department Office', type: 'MEETING', status: 'UPCOMING' },
    { day: 'TUE', period: 5, time: '1:30 – 2:15 PM', subject: 'Free Preparation Period', section: 'Faculty', room: 'Staff Room', type: 'PREP', status: 'UPCOMING' },
    { day: 'TUE', period: 6, time: '2:20 – 3:05 PM', subject: 'Grade 12 Advanced Lab Supervision', section: 'Grade 12-A', room: 'Science Lab 2', type: 'LAB', status: 'UPCOMING' },
    { day: 'TUE', period: 7, time: '3:10 – 3:55 PM', subject: 'Student Science Club Mentorship', section: 'STEM Club', room: 'Physics Lab', type: 'EXTRACURRICULAR', status: 'UPCOMING' },

    { day: 'WED', period: 1, time: '8:30 – 9:15 AM', subject: 'Physics (Mechanics)', section: 'Grade 11-B', room: 'Room 205', type: 'TEACHING', status: 'UPCOMING' },
    { day: 'WED', period: 2, time: '9:20 – 10:05 AM', subject: 'Physics (Mechanics)', section: 'Grade 11-A', room: 'Room 204', type: 'TEACHING', status: 'UPCOMING' },
    { day: 'WED', period: 3, time: '10:20 – 11:05 AM', subject: 'Advanced Physics', section: 'Grade 12-A', room: 'Science Lab 2', type: 'TEACHING', status: 'UPCOMING' },
    { day: 'WED', period: 4, time: '11:10 – 11:55 AM', subject: 'Office Hours & Parent Inquiries', section: 'Parents & Students', room: 'Staff Desk 3', type: 'OFFICE_HOURS', status: 'UPCOMING' },
    { day: 'WED', period: 5, time: '1:30 – 2:15 PM', subject: 'Remedial Problem Solving', section: 'Grade 11-B At-Risk', room: 'Room 205', type: 'TUTORIAL', status: 'UPCOMING' },
    { day: 'WED', period: 6, time: '2:20 – 3:05 PM', subject: 'Continuous Assessment Marking', section: 'Faculty', room: 'Staff Room', type: 'PREP', status: 'UPCOMING' },
    { day: 'WED', period: 7, time: '3:10 – 3:55 PM', subject: 'Homeroom Pastoral Follow-up', section: 'Grade 11-A', room: 'Room 204', type: 'HOMEROOM', status: 'UPCOMING' },
  ];

  // 10. Examination Management Data
  const examSchedules = [
    {
      course: 'Physics (Mechanics & Waves)',
      grade: 'Grade 11 (Sections 11-A, 11-B)',
      examType: 'Term 1 Midterm Examination',
      date: 'Hidar 10, 2017 E.C. (8:30 – 10:30 AM)',
      venue: 'Main Science Hall A',
      candidatesCount: 89,
      status: 'SCHEDULED',
      paperStatus: 'APPROVED_BY_COORDINATOR',
    },
    {
      course: 'Advanced Physics (Electromagnetism)',
      grade: 'Grade 12 (Section 12-A)',
      examType: 'Term 1 Midterm Examination',
      date: 'Hidar 12, 2017 E.C. (10:45 AM – 12:45 PM)',
      venue: 'Science Hall 2',
      candidatesCount: 42,
      status: 'SCHEDULED',
      paperStatus: 'IN_REVIEW',
    },
  ];

  const invigilationDuties = [
    {
      date: 'Hidar 10, 2017 (8:30 – 10:30 AM)',
      hall: 'Examination Hall A (Turnstile #1 Entrance)',
      subject: 'Mathematics (Grade 10)',
      role: 'Chief Invigilator',
      partnerTeacher: 'W/ro Marta Solomon',
    },
    {
      date: 'Hidar 14, 2017 (1:30 – 3:30 PM)',
      hall: 'Examination Hall B (Room 204)',
      subject: 'Chemistry (Grade 11)',
      role: 'Assistant Proctor',
      partnerTeacher: 'Ato Girma Wolde',
    },
  ];

  // Helper functions
  const getLetterGrade = (total: number) => {
    if (total >= 90) return 'A+';
    if (total >= 83) return 'A';
    if (total >= 75) return 'B+';
    if (total >= 68) return 'B';
    if (total >= 60) return 'C+';
    if (total >= 50) return 'C';
    if (total >= 40) return 'D';
    return 'F';
  };

  const updateMark = (studentId: string, field: keyof StudentMark, rawVal: number) => {
    // Input boundary constraints
    const maxLimits: Record<string, number> = {
      test1: 10,
      assignment: 10,
      midterm: 20,
      lab: 10,
      final: 50,
    };
    const max = maxLimits[field] || 100;
    const val = Math.min(max, Math.max(0, isNaN(rawVal) ? 0 : rawVal));

    setMarksState((prev) => ({
      ...prev,
      [selectedSection]: prev[selectedSection].map((s) => (s.id === studentId ? { ...s, [field]: val } : s)),
    }));
  };

  const handleSaveMarks = () => {
    setSaveSuccess(`Continuous assessment marks for Section ${selectedSection} successfully saved and validated!`);
    setTimeout(() => setSaveSuccess(null), 3500);
  };

  const setStudentAttendance = (studentId: string, status: AttendanceStudent['status']) => {
    setAttendanceState((prev) => ({
      ...prev,
      [selectedSection]: prev[selectedSection].map((st) => (st.id === studentId ? { ...st, status } : st)),
    }));
  };

  const markAllPresent = () => {
    setAttendanceState((prev) => ({
      ...prev,
      [selectedSection]: prev[selectedSection].map((st) => ({ ...st, status: 'PRESENT' })),
    }));
  };

  const handleSubmitAttendance = () => {
    setAttendanceSubmitted(true);
    setTimeout(() => setAttendanceSubmitted(false), 3500);
  };

  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAsgTitle.trim()) return;

    const newAsg = {
      id: `asg-${Date.now()}`,
      title: newAsgTitle,
      section: newAsgSection,
      subject: newAsgSection === '12-A' ? 'Advanced Physics' : 'Physics',
      points: Number(newAsgPoints),
      deadline: newAsgDeadline,
      submittedCount: 0,
      totalCount: classRosters[newAsgSection].length,
      status: 'ACTIVE',
      instructions: newAsgInstructions || 'Complete all calculation steps as outlined in class.',
    };

    setAssignments([newAsg, ...assignments]);
    setAssignmentSuccess(`Successfully published assignment "${newAsgTitle}" to Section ${newAsgSection}!`);
    setNewAsgTitle('');
    setNewAsgInstructions('');
    setTimeout(() => setAssignmentSuccess(null), 4000);
  };

  const handleSaveGrading = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeGradingSub) return;

    setSubmissions((prev) =>
      prev.map((sub) =>
        sub.id === activeGradingSub.id
          ? {
              ...sub,
              score: enteredGradeScore,
              status: 'GRADED',
              feedback: enteredGradeFeedback || 'Graded by Teacher Birhanu Kebede.',
            }
          : sub
      )
    );

    setGradingSuccess(`Score of ${enteredGradeScore}/${activeGradingSub.maxScore} assigned to ${activeGradingSub.studentName}.`);
    setActiveGradingSub(null);
    setTimeout(() => setGradingSuccess(null), 3500);
  };

  const handleSendFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;

    const targetStudent = Object.values(classRosters)
      .flat()
      .find((s) => s.id === feedbackStudentId);

    const newLog = {
      id: `fb-${Date.now()}`,
      studentName: `${targetStudent?.name || 'Student'} (${selectedSection})`,
      category: feedbackCategory,
      date: 'Tikimt 20, 2017 (Today)',
      text: feedbackText,
      notifiedParent: notifyParentViaSms,
    };

    setFeedbackLogs([newLog, ...feedbackLogs]);
    setFeedbackSuccess(`Feedback logged for ${targetStudent?.name}. Parent SMS alert queued.`);
    setFeedbackText('');
    setTimeout(() => setFeedbackSuccess(null), 3500);
  };

  const handleUploadMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMaterialTitle.trim()) return;

    const newMat = {
      id: `mat-${Date.now()}`,
      title: newMaterialTitle,
      subject: newMaterialSection === '12-A' ? 'Advanced Physics' : 'Physics',
      sections: newMaterialSection,
      type: newMaterialType,
      size: '4.2 MB',
      uploadDate: 'Tikimt 20, 2017 (Just Now)',
    };

    setMaterials([newMat, ...materials]);
    setMaterialSuccess(`Resource "${newMaterialTitle}" uploaded and made visible to Section ${newMaterialSection}!`);
    setNewMaterialTitle('');
    setTimeout(() => setMaterialSuccess(null), 3500);
  };

  const handlePostClassAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!classAnnTitle.trim() || !classAnnContent.trim()) return;

    const newAnn = {
      id: `ca-${Date.now()}`,
      title: classAnnTitle,
      section: `Section ${classAnnSection}`,
      date: 'Tikimt 20, 2017 (Just Now)',
      content: classAnnContent,
    };

    setMyClassAnnouncements([newAnn, ...myClassAnnouncements]);
    setAnnouncementSuccess(`Broadcast published to students in Section ${classAnnSection}!`);
    setClassAnnTitle('');
    setClassAnnContent('');
    setTimeout(() => setAnnouncementSuccess(null), 3500);
  };

  // Scope Boundary Check Handler
  const handleAttemptUnauthorizedScope = (unauthorizedSectionName: string) => {
    setAttemptedUnauthorizedSection(unauthorizedSectionName);
    setScopeViolationAlert(
      `SCOPE ACCESS DENIED: Teacher Birhanu Kebede is not assigned to ${unauthorizedSectionName}. You are strictly restricted to your authorized sections (11-A, 11-B, 12-A) under Ministry of Education Secondary RBAC Policy #SEC-403.`
    );
  };

  const handleScopeSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scopeSearchQuery.trim()) return;

    // Check if queried student is in teacher's authorized rosters
    const authorizedMatch = Object.entries(classRosters).some(([sec, roster]) =>
      roster.some(
        (s) =>
          s.name.toLowerCase().includes(scopeSearchQuery.toLowerCase()) ||
          s.admissionNo.toLowerCase().includes(scopeSearchQuery.toLowerCase())
      )
    );

    if (authorizedMatch) {
      setScopeViolationAlert(null);
      alert(`Student located in your authorized classes (${scopeSearchQuery}). Record loaded.`);
    } else {
      // Check if found in outside directory
      const outsideStudent = unauthorizedStudentsDirectory.find(
        (s) =>
          s.name.toLowerCase().includes(scopeSearchQuery.toLowerCase()) ||
          s.admissionNo.toLowerCase().includes(scopeSearchQuery.toLowerCase())
      );

      if (outsideStudent) {
        setScopeViolationAlert(
          `ACCESS DENIED: Student "${outsideStudent.name}" (${outsideStudent.admissionNo}) is enrolled in ${outsideStudent.section} under ${outsideStudent.homeroomTeacher}. Teachers cannot access students outside their assigned sections.`
        );
      } else {
        setScopeViolationAlert(
          `Record "${scopeSearchQuery}" not found in your authorized classes (11-A, 11-B, 12-A). Access restricted.`
        );
      }
    }
  };

  // Current section roster & attendance counts
  const currentRoster = classRosters[selectedSection] || [];
  const currentAttendance = attendanceState[selectedSection] || [];
  const currentMarks = marksState[selectedSection] || [];

  const presentCount = currentAttendance.filter((s) => s.status === 'PRESENT').length;
  const lateCount = currentAttendance.filter((s) => s.status === 'LATE').length;
  const absentCount = currentAttendance.filter((s) => s.status === 'ABSENT').length;

  // 13 Navigation Tabs
  const navTabs: { key: TeacherTab; labelEn: string; labelAm: string; icon: React.ElementType; badge?: string }[] = [
    { key: 'DASHBOARD', labelEn: 'Dashboard', labelAm: 'ዳሽቦርድ', icon: Sparkles },
    { key: 'ASSIGNED_CLASSES', labelEn: 'Assigned Classes', labelAm: 'የተመደቡ ክፍሎች', icon: Users, badge: '3 Sections' },
    { key: 'ASSIGNED_SUBJECTS', labelEn: 'Assigned Subjects', labelAm: 'የተመደቡ ትምህርቶች', icon: BookOpen },
    { key: 'ATTENDANCE', labelEn: 'Attendance', labelAm: 'መገኘት', icon: CalendarCheck },
    { key: 'GRADE_ENTRY', labelEn: 'Grade Entry', labelAm: 'ውጤት መዝገብ', icon: FileSpreadsheet },
    { key: 'EXAM_MANAGEMENT', labelEn: 'Examination Management', labelAm: 'የፈተና አስተዳደር', icon: Award },
    { key: 'ASSIGNMENTS', labelEn: 'Assignments', labelAm: 'የቤት ሥራዎች', icon: FileText, badge: '3 Active' },
    { key: 'GRADING', labelEn: 'Grading', labelAm: 'ውጤት አሰጣጥ', icon: FileCheck2, badge: '3 Pending' },
    { key: 'FEEDBACK', labelEn: 'Feedback', labelAm: 'አስተያየትና ምክር', icon: MessageSquare },
    { key: 'MATERIALS', labelEn: 'Learning Materials', labelAm: 'የትምህርት መርጃዎች', icon: BookMarked },
    { key: 'ANNOUNCEMENTS', labelEn: 'Announcements', labelAm: 'ማስታወቂያዎች', icon: Megaphone },
    { key: 'TIMETABLE', labelEn: 'Timetable', labelAm: 'የክፍለ-ጊዜ ሰሌዳ', icon: Clock },
    { key: 'ANALYTICS', labelEn: 'Performance Analytics', labelAm: 'የትምህርት ትንተና', icon: BarChart3 },
  ];

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* =========================================================================
          TEACHER IDENTITY BANNER & RBAC AUTHORIZATION SCOPE
          ========================================================================= */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-sky-950 via-sky-900 to-slate-900 text-white p-6 sm:p-8 shadow-xl border border-sky-800/40">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-200 border border-sky-400/30 text-xs font-semibold">
              <ShieldCheck className="h-4 w-4 text-accent-300" />
              <span>{locale === 'am' ? 'የተረጋገጠ የመምህር ፈቃድ' : 'Verified Faculty Credential'} • {teacher.licenseNo}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {locale === 'am' ? teacher.nameAm : teacher.name}
            </h1>
            <p className="text-xs sm:text-sm text-sky-100/90 leading-relaxed">
              {teacher.title} • {locale === 'am' ? teacher.departmentAm : teacher.department} • Homeroom Advisor {teacher.homeroom}
            </p>

            {/* Scope Enforcement Pill */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-white/10 border border-white/15 text-sky-200 font-mono text-[11px] flex items-center gap-1.5">
                <Lock className="h-3 w-3 text-emerald-400" />
                <span>Authorized Scope: <strong>11-A, 11-B, 12-A</strong> (131 Students)</span>
              </span>
              <span className="px-2.5 py-1 rounded-md bg-accent-400 text-slate-950 font-bold text-[11px]">
                Active Period: Period 3 (Prep & Planning)
              </span>
            </div>
          </div>

          {/* Quick Scope Audit Card & Switcher */}
          <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 min-w-[240px] shrink-0 text-center sm:text-left space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-200">
                Active Section Scope
              </span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                RESTRICTED
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              {(['11-A', '11-B', '12-A'] as const).map((sec) => (
                <button
                  key={sec}
                  onClick={() => {
                    setSelectedSection(sec);
                    setScopeViolationAlert(null);
                  }}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    selectedSection === sec
                      ? 'bg-sky-500 text-white shadow-sm'
                      : 'bg-white/10 text-sky-100 hover:bg-white/20'
                  }`}
                >
                  {sec}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-sky-200/80">
              {selectedSection === '11-A'
                ? 'Homeroom Section & Physics (45 Students)'
                : selectedSection === '11-B'
                ? 'Natural Science Physics (44 Students)'
                : 'Advanced Physics Mechanics (42 Students)'}
            </p>
          </div>
        </div>
      </div>

      {/* =========================================================================
          CRITICAL SCOPE BOUNDARY SECURITY ALERT (WHEN ACCESS OUTSIDE SCOPE ATTEMPTED)
          ========================================================================= */}
      {scopeViolationAlert && (
        <div className="p-4 rounded-xl bg-rose-50 border-2 border-rose-300 text-rose-950 shadow-md animate-shake">
          <div className="flex items-start gap-3">
            <div className="h-8 w-8 rounded-lg bg-rose-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <h4 className="font-extrabold text-sm text-rose-900 flex items-center gap-1.5">
                  <span>RBAC AUTHORIZATION VIOLATION PREVENTED</span>
                  <span className="px-2 py-0.5 rounded bg-rose-200 text-rose-800 text-[10px] font-mono font-bold">
                    HTTP 403 FORBIDDEN
                  </span>
                </h4>
                <button
                  onClick={() => setScopeViolationAlert(null)}
                  className="text-rose-600 hover:text-rose-800 text-xs font-bold"
                >
                  Dismiss
                </button>
              </div>
              <p className="text-xs text-rose-800 leading-relaxed font-medium">
                {scopeViolationAlert}
              </p>
              <div className="pt-2 flex items-center gap-2">
                <button
                  onClick={() => {
                    setSelectedSection('11-A');
                    setScopeViolationAlert(null);
                    setAttemptedUnauthorizedSection(null);
                  }}
                  className="px-3 py-1 rounded-md bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold transition-colors"
                >
                  Return to Authorized Scope (11-A)
                </button>
                <span className="text-[11px] text-rose-600 font-mono">
                  Audit Log #SEC-{Date.now().toString().slice(-6)} recorded.
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          SUCCESS TOASTS
          ========================================================================= */}
      {saveSuccess && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>{saveSuccess}</span>
        </div>
      )}
      {assignmentSuccess && (
        <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-sky-900 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-sky-600 shrink-0" />
          <span>{assignmentSuccess}</span>
        </div>
      )}
      {gradingSuccess && (
        <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-900 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0" />
          <span>{gradingSuccess}</span>
        </div>
      )}
      {feedbackSuccess && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>{feedbackSuccess}</span>
        </div>
      )}
      {materialSuccess && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>{materialSuccess}</span>
        </div>
      )}
      {announcementSuccess && (
        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-amber-600 shrink-0" />
          <span>{announcementSuccess}</span>
        </div>
      )}

      {/* =========================================================================
          HORIZONTAL 13-MODULE TAB BAR
          ========================================================================= */}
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
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${isSelected ? 'text-accent-300' : 'text-slate-400'}`} />
                <span>{locale === 'am' ? tab.labelAm : tab.labelEn}</span>
                {tab.badge && (
                  <span
                    className={`px-1.5 py-0.2 rounded text-[10px] font-mono font-bold ${
                      isSelected
                        ? 'bg-sky-800 text-accent-200'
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

      {/* =========================================================================
          TAB 1: DASHBOARD (TEACHER OVERVIEW COCKPIT)
          ========================================================================= */}
      {activeTab === 'DASHBOARD' && (
        <div className="space-y-6">
          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
              <p className="text-xs font-semibold text-slate-500 uppercase">{locale === 'am' ? 'የተመደቡ ተማሪዎች' : 'Assigned Students'}</p>
              <p className="text-2xl font-black text-slate-900 mt-1">131</p>
              <p className="text-[11px] text-slate-500 mt-0.5">3 Authorized Sections</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
              <p className="text-xs font-semibold text-slate-500 uppercase">{locale === 'am' ? 'ውጤት የሚጠብቁ' : 'Ungraded Submissions'}</p>
              <p className="text-2xl font-black text-amber-600 mt-1">3 Pending</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Faraday’s Law Lab</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
              <p className="text-xs font-semibold text-slate-500 uppercase">{locale === 'am' ? 'አማካይ ውጤት' : 'Physics Class Avg'}</p>
              <p className="text-2xl font-black text-emerald-600 mt-1">79.2%</p>
              <p className="text-[11px] text-slate-500 mt-0.5">+4.2% over target</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
              <p className="text-xs font-semibold text-slate-500 uppercase">{locale === 'am' ? 'የዛሬ መገኘት' : "Today's Attendance"}</p>
              <p className="text-2xl font-black text-sky-700 mt-1">96.4%</p>
              <p className="text-[11px] text-slate-500 mt-0.5">126 of 131 Present</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Cols: Today's Schedule */}
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                    <Clock className="h-4 w-4 text-sky-600" />
                    <span>{locale === 'am' ? 'የዛሬ ክፍለ-ጊዜያት' : "Today's Teaching Schedule (7 Periods)"}</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">Tikimt 20, 2017 E.C. • Science Campus</p>
                </div>
                <button
                  onClick={() => setActiveTab('TIMETABLE')}
                  className="text-xs font-bold text-sky-700 hover:underline"
                >
                  View Weekly Timetable →
                </button>
              </div>

              <div className="space-y-2.5">
                {masterTimetable
                  .filter((p) => p.day === 'MON')
                  .map((slot) => (
                    <div
                      key={slot.period}
                      className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        slot.status === 'ACTIVE'
                          ? 'bg-sky-50 border-sky-300 ring-2 ring-sky-500/20'
                          : slot.status === 'COMPLETED'
                          ? 'bg-slate-50/70 border-slate-200 opacity-80'
                          : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`h-9 w-9 rounded-xl flex items-center justify-center font-bold text-xs ${
                            slot.status === 'ACTIVE'
                              ? 'bg-sky-600 text-white'
                              : slot.status === 'COMPLETED'
                              ? 'bg-slate-200 text-slate-600'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          P{slot.period}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-xs text-slate-900">{slot.subject}</h4>
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700">
                              {slot.section}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            {slot.time} • <span className="font-medium text-slate-700">{slot.room}</span>
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            slot.status === 'ACTIVE'
                              ? 'bg-sky-100 text-sky-800 animate-pulse'
                              : slot.status === 'COMPLETED'
                              ? 'bg-slate-100 text-slate-600'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {slot.status}
                        </span>
                        {slot.type === 'TEACHING' && (
                          <button
                            onClick={() => {
                              setSelectedSection(slot.section.includes('11-A') ? '11-A' : slot.section.includes('11-B') ? '11-B' : '12-A');
                              setActiveTab('GRADE_ENTRY');
                            }}
                            className="px-2.5 py-1 rounded-md text-xs font-semibold bg-white border border-slate-200 hover:bg-slate-50 text-slate-700"
                          >
                            Marks
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Right 1 Col: Quick Actions & Scope Tester */}
            <div className="space-y-6">
              {/* Scope Boundary Verification Box */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-xs">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  <span>Authorized Teaching Scope</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Under EduNexus multi-tenant security guidelines, teachers are strictly restricted to students in their assigned sections:
                </p>
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between p-2 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200 font-medium">
                    <span>Grade 11-A (Natural Science)</span>
                    <span className="font-bold">45 Students</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200 font-medium">
                    <span>Grade 11-B (Natural Science)</span>
                    <span className="font-bold">44 Students</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200 font-medium">
                    <span>Grade 12-A (Advanced Physics)</span>
                    <span className="font-bold">42 Students</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <span className="text-[11px] font-bold text-slate-500 uppercase block mb-1.5">
                    Test Security Boundary:
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleAttemptUnauthorizedScope('Grade 10-B (W/ro Tigist)')}
                      className="px-2 py-1 rounded bg-slate-100 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 border border-slate-200 text-[11px] font-bold text-slate-600 transition-colors"
                      title="Test unauthorized section access"
                    >
                      Try Access 10-B ⛔
                    </button>
                    <button
                      onClick={() => handleAttemptUnauthorizedScope('Grade 9-A')}
                      className="px-2 py-1 rounded bg-slate-100 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 border border-slate-200 text-[11px] font-bold text-slate-600 transition-colors"
                      title="Test unauthorized section access"
                    >
                      Try Access 9-A ⛔
                    </button>
                  </div>
                </div>
              </div>

              {/* Student Scope Search */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
                <h4 className="font-bold text-slate-900 text-xs">Scoped Student Record Search</h4>
                <form onSubmit={handleScopeSearch} className="space-y-2">
                  <div className="relative">
                    <Search className="h-3.5 w-3.5 absolute left-2.5 top-2.5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search student name or admission no..."
                      value={scopeSearchQuery}
                      onChange={(e) => setScopeSearchQuery(e.target.value)}
                      className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors"
                  >
                    Verify & Find Record
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 2: ASSIGNED CLASSES
          ========================================================================= */}
      {activeTab === 'ASSIGNED_CLASSES' && (
        <div className="space-y-6">
          {/* Section Selection Bar */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-base">
                {locale === 'am' ? 'የተመደቡ የክፍል ተማሪዎች ዝርዝር' : 'Authorized Enrolled Student Rosters'}
              </h3>
              <p className="text-xs text-slate-500">
                You are assigned to 3 academic sections: Grade 11-A, Grade 11-B, and Grade 12-A.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-600">Select Section:</span>
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
                {(['11-A', '11-B', '12-A'] as const).map((sec) => (
                  <button
                    key={sec}
                    onClick={() => setSelectedSection(sec)}
                    className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${
                      selectedSection === sec
                        ? 'bg-sky-600 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Section {sec}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Enrolled Students Table */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md bg-sky-50 text-sky-700 text-xs font-bold border border-sky-200">
                  Section {selectedSection} Roster
                </span>
                <span className="text-xs text-slate-500">
                  {currentRoster.length} Sample Displayed (of {selectedSection === '11-A' ? 45 : selectedSection === '11-B' ? 44 : 42} Total)
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => alert(`Exporting official Section ${selectedSection} roster as PDF`)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold"
                >
                  <Download className="h-3.5 w-3.5 text-slate-500" />
                  <span>Download Roster PDF</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-700 border-b border-slate-200 font-semibold">
                  <tr>
                    <th className="py-2.5 px-4">Student Name</th>
                    <th className="py-2.5 px-3">Admission Number</th>
                    <th className="py-2.5 px-3 text-center">Gender</th>
                    <th className="py-2.5 px-3 text-center">Attendance %</th>
                    <th className="py-2.5 px-3 text-center">Term Avg</th>
                    <th className="py-2.5 px-3 text-center">Standing</th>
                    <th className="py-2.5 px-4 text-right">Scope Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {currentRoster.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3 px-4 font-bold text-slate-900">{s.name}</td>
                      <td className="py-3 px-3 font-mono text-slate-500 text-[11px]">{s.admissionNo}</td>
                      <td className="py-3 px-3 text-center">
                        <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-bold text-[10px]">
                          {s.gender}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-center font-semibold text-sky-700">{s.attendance}</td>
                      <td className="py-3 px-3 text-center font-bold text-slate-900">{s.avgScore}</td>
                      <td className="py-3 px-3 text-center text-slate-500">{s.rank}</td>
                      <td className="py-3 px-4 text-right space-x-1">
                        <button
                          onClick={() => {
                            setFeedbackStudentId(s.id);
                            setActiveTab('FEEDBACK');
                          }}
                          className="px-2.5 py-1 rounded bg-sky-50 text-sky-700 hover:bg-sky-100 font-semibold text-[11px]"
                        >
                          Feedback
                        </button>
                        <button
                          onClick={() => {
                            setActiveTab('GRADE_ENTRY');
                          }}
                          className="px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-semibold text-[11px]"
                        >
                          Marks
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 3: ASSIGNED SUBJECTS
          ========================================================================= */}
      {activeTab === 'ASSIGNED_SUBJECTS' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <h3 className="font-bold text-slate-900 text-base mb-1">
              {locale === 'am' ? 'የመምህሩ የተመደቡ የትምህርት ዓይነቶች' : 'Official Teaching Subject Allocations'}
            </h3>
            <p className="text-xs text-slate-500">
              Department of Natural Science • Academic Year 2017 E.C. (Ethiopian Secondary Curriculum)
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
              {/* Subject 1 */}
              <div className="p-5 rounded-2xl border border-sky-200 bg-sky-50/50 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-md bg-sky-100 text-sky-800 font-mono font-bold text-xs">
                    PHYS-11
                  </span>
                  <span className="text-xs font-bold text-sky-700">5 Periods / Wk</span>
                </div>
                <h4 className="font-extrabold text-base text-slate-900">Physics (Mechanics & Waves)</h4>
                <p className="text-xs text-slate-600">
                  Target: Grade 11-A & Grade 11-B Natural Science (89 Students)
                </p>
                <div className="space-y-1.5 pt-2 border-t border-sky-100 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Syllabus Covered:</span>
                    <span className="font-bold text-sky-700">68%</span>
                  </div>
                  <div className="w-full h-1.5 bg-sky-200 rounded-full overflow-hidden">
                    <div className="h-full bg-sky-600 rounded-full" style={{ width: '68%' }} />
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Current Topic: Unit 3 — Rotational Motion, Torque & Angular Momentum
                  </p>
                </div>
              </div>

              {/* Subject 2 */}
              <div className="p-5 rounded-2xl border border-indigo-200 bg-indigo-50/50 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-md bg-indigo-100 text-indigo-800 font-mono font-bold text-xs">
                    PHYS-12
                  </span>
                  <span className="text-xs font-bold text-indigo-700">5 Periods / Wk</span>
                </div>
                <h4 className="font-extrabold text-base text-slate-900">Advanced Physics (Electromagnetism)</h4>
                <p className="text-xs text-slate-600">
                  Target: Grade 12-A Preparatory Stream (42 Students)
                </p>
                <div className="space-y-1.5 pt-2 border-t border-indigo-100 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Syllabus Covered:</span>
                    <span className="font-bold text-indigo-700">72%</span>
                  </div>
                  <div className="w-full h-1.5 bg-indigo-200 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-600 rounded-full" style={{ width: '72%' }} />
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Current Topic: Unit 4 — Electromagnetic Induction & AC Circuits
                  </p>
                </div>
              </div>

              {/* Subject 3 */}
              <div className="p-5 rounded-2xl border border-emerald-200 bg-emerald-50/50 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 font-mono font-bold text-xs">
                    LAB-11
                  </span>
                  <span className="text-xs font-bold text-emerald-700">2 Periods / Wk</span>
                </div>
                <h4 className="font-extrabold text-base text-slate-900">Experimental Physics Laboratory</h4>
                <p className="text-xs text-slate-600">
                  Venue: Science Lab 2 (Practical supervision & Apparatus safety)
                </p>
                <div className="space-y-1.5 pt-2 border-t border-emerald-100 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Practicals Completed:</span>
                    <span className="font-bold text-emerald-700">6 of 10</span>
                  </div>
                  <div className="w-full h-1.5 bg-emerald-200 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-600 rounded-full" style={{ width: '60%' }} />
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Next Session: Faraday Law induced EMF verification experiment
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 4: ATTENDANCE
          ========================================================================= */}
      {activeTab === 'ATTENDANCE' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="font-bold text-slate-900 text-base">
                  {selectedSection === '11-A'
                    ? 'Homeroom Morning Roll Call & Daily Attendance — Section 11-A'
                    : `Subject Period Attendance — Section ${selectedSection}`}
                </h3>
                <p className="text-xs text-slate-500">
                  Date: Tikimt 20, 2017 E.C. • Turnstile RFID Gate Cross-Referenced
                </p>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={markAllPresent}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold border border-slate-300"
                >
                  Mark All Present
                </button>
                <button
                  onClick={handleSubmitAttendance}
                  className="px-4 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-xs transition-colors"
                >
                  Submit & Transmit Roll Call
                </button>
              </div>
            </div>

            {/* Quick Summary Pill */}
            <div className="grid grid-cols-3 gap-3 mb-4 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <div className="text-center">
                <span className="text-[10px] text-slate-500 font-bold uppercase">Present</span>
                <p className="text-lg font-black text-emerald-600">{presentCount}</p>
              </div>
              <div className="text-center border-x border-slate-200">
                <span className="text-[10px] text-slate-500 font-bold uppercase">Late</span>
                <p className="text-lg font-black text-amber-600">{lateCount}</p>
              </div>
              <div className="text-center">
                <span className="text-[10px] text-slate-500 font-bold uppercase">Absent</span>
                <p className="text-lg font-black text-rose-600">{absentCount}</p>
              </div>
            </div>

            {attendanceSubmitted && (
              <div className="mb-4 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Attendance successfully locked and transmitted to the School Registrar and Parents!</span>
              </div>
            )}

            {/* Attendance Student List */}
            <div className="divide-y divide-slate-100">
              {currentAttendance.map((st) => (
                <div
                  key={st.id}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-50 px-2 rounded-lg"
                >
                  <div>
                    <p className="text-xs font-bold text-slate-900">{st.name}</p>
                    <div className="flex items-center gap-2 text-[11px] text-slate-500">
                      <span className="font-mono">{st.admissionNo}</span>
                      <span>•</span>
                      <span className="text-sky-700 font-medium">{st.rfidScanTime}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {(['PRESENT', 'LATE', 'ABSENT', 'EXCUSED'] as const).map((stKey) => {
                      const isActive = st.status === stKey;
                      const colors = {
                        PRESENT: isActive ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-emerald-50',
                        LATE: isActive ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-amber-50',
                        ABSENT: isActive ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-rose-50',
                        EXCUSED: isActive ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-indigo-50',
                      };

                      return (
                        <button
                          key={stKey}
                          onClick={() => setStudentAttendance(st.id, stKey)}
                          className={`px-3 py-1 rounded-md text-[11px] font-bold transition-all ${colors[stKey]}`}
                        >
                          {stKey}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 5: GRADE ENTRY (CONTINUOUS ASSESSMENT GRID)
          ========================================================================= */}
      {activeTab === 'GRADE_ENTRY' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="font-bold text-slate-900 text-base">
                  {locale === 'am' ? 'የተከታታይ ምዘና ውጤት መዝገብ' : `Continuous Assessment Mark Sheet — Section ${selectedSection}`}
                </h3>
                <p className="text-xs text-slate-500">
                  Ethiopian Ministry of Education Secondary Assessment Scheme (Grades 11 & 12)
                </p>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={handleSaveMarks}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>Save Mark Changes</span>
                </button>

                <button
                  onClick={() => alert(`Assessment marks for Section ${selectedSection} exported as CSV.`)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold border border-slate-300"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>CSV Export</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-700 border-y border-slate-200 font-semibold">
                  <tr>
                    <th className="py-2.5 px-3">Student Name</th>
                    <th className="py-2.5 px-3">Admission No</th>
                    <th className="py-2.5 px-2 text-center">Test 1 (10)</th>
                    <th className="py-2.5 px-2 text-center">Asg (10)</th>
                    <th className="py-2.5 px-2 text-center">Midterm (20)</th>
                    <th className="py-2.5 px-2 text-center">Lab (10)</th>
                    <th className="py-2.5 px-2 text-center">Final (50)</th>
                    <th className="py-2.5 px-3 text-center font-bold text-slate-900">Total (100)</th>
                    <th className="py-2.5 px-3 text-center font-bold">Grade</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {currentMarks.map((s) => {
                    const total = s.test1 + s.assignment + s.midterm + s.lab + s.final;
                    const letter = getLetterGrade(total);

                    return (
                      <tr key={s.id} className="hover:bg-slate-50/70">
                        <td className="py-2.5 px-3 font-semibold text-slate-900">{s.name}</td>
                        <td className="py-2.5 px-3 font-mono text-slate-500 text-[11px]">{s.admissionNo}</td>

                        <td className="py-2.5 px-2 text-center">
                          <input
                            type="number"
                            min="0"
                            max="10"
                            value={s.test1}
                            onChange={(e) => updateMark(s.id, 'test1', Number(e.target.value))}
                            className="w-12 text-center rounded border border-slate-300 py-1 text-xs font-semibold focus:border-sky-500 focus:outline-none"
                          />
                        </td>

                        <td className="py-2.5 px-2 text-center">
                          <input
                            type="number"
                            min="0"
                            max="10"
                            value={s.assignment}
                            onChange={(e) => updateMark(s.id, 'assignment', Number(e.target.value))}
                            className="w-12 text-center rounded border border-slate-300 py-1 text-xs font-semibold focus:border-sky-500 focus:outline-none"
                          />
                        </td>

                        <td className="py-2.5 px-2 text-center">
                          <input
                            type="number"
                            min="0"
                            max="20"
                            value={s.midterm}
                            onChange={(e) => updateMark(s.id, 'midterm', Number(e.target.value))}
                            className="w-14 text-center rounded border border-slate-300 py-1 text-xs font-semibold focus:border-sky-500 focus:outline-none"
                          />
                        </td>

                        <td className="py-2.5 px-2 text-center">
                          <input
                            type="number"
                            min="0"
                            max="10"
                            value={s.lab}
                            onChange={(e) => updateMark(s.id, 'lab', Number(e.target.value))}
                            className="w-12 text-center rounded border border-slate-300 py-1 text-xs font-semibold focus:border-sky-500 focus:outline-none"
                          />
                        </td>

                        <td className="py-2.5 px-2 text-center">
                          <input
                            type="number"
                            min="0"
                            max="50"
                            value={s.final}
                            onChange={(e) => updateMark(s.id, 'final', Number(e.target.value))}
                            className="w-14 text-center rounded border border-slate-300 py-1 text-xs font-semibold focus:border-sky-500 focus:outline-none"
                          />
                        </td>

                        <td className="py-2.5 px-3 text-center font-extrabold text-sm text-sky-700">
                          {total}
                        </td>

                        <td className="py-2.5 px-3 text-center">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-black ${
                              letter.startsWith('A')
                                ? 'bg-emerald-100 text-emerald-800'
                                : letter.startsWith('B')
                                ? 'bg-sky-100 text-sky-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {letter}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 6: EXAMINATION MANAGEMENT
          ========================================================================= */}
      {activeTab === 'EXAM_MANAGEMENT' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Exam Schedules */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Award className="h-4 w-4 text-sky-600" />
                <span>Term 1 Midterm & Final Physics Examination Schedule</span>
              </h3>

              <div className="space-y-3">
                {examSchedules.map((ex, i) => (
                  <div key={i} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-slate-900">{ex.course}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-sky-100 text-sky-800">
                        {ex.candidatesCount} Candidates
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">{ex.grade}</p>
                    <p className="text-xs font-semibold text-slate-800">{ex.date} • {ex.venue}</p>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-xs">
                      <span className="text-slate-500">Question Paper Status:</span>
                      <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-[11px]">
                        {ex.paperStatus}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Invigilation & Proctoring Roster */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <ClipboardList className="h-4 w-4 text-indigo-600" />
                <span>Teacher Birhanu’s Assigned Invigilation Duties</span>
              </h3>

              <div className="space-y-3">
                {invigilationDuties.map((duty, i) => (
                  <div key={i} className="p-4 rounded-xl border border-indigo-100 bg-indigo-50/40 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-indigo-950">{duty.subject}</span>
                      <span className="px-2 py-0.5 rounded bg-indigo-200 text-indigo-900 font-bold text-[10px]">
                        {duty.role}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">{duty.date}</p>
                    <p className="text-xs text-slate-700 font-medium">{duty.hall}</p>
                    <p className="text-[11px] text-slate-500 pt-1 border-t border-indigo-100">
                      Partner Invigilator: <strong>{duty.partnerTeacher}</strong>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 7: ASSIGNMENTS
          ========================================================================= */}
      {activeTab === 'ASSIGNMENTS' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Create Assignment Form */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <h3 className="font-bold text-slate-900 text-sm mb-3">
              {locale === 'am' ? 'አዲስ የቤት ሥራ ፍጠር' : 'Publish New Assignment'}
            </h3>

            <form onSubmit={handleCreateAssignment} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Target Section (Authorized Only)</label>
                <select
                  value={newAsgSection}
                  onChange={(e) => setNewAsgSection(e.target.value as any)}
                  className="w-full text-xs rounded-lg border border-slate-300 p-2 font-bold text-slate-800"
                >
                  <option value="11-A">Section 11-A (Physics - 45 Students)</option>
                  <option value="11-B">Section 11-B (Physics - 44 Students)</option>
                  <option value="12-A">Section 12-A (Advanced Physics - 42 Students)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Assignment Title</label>
                <input
                  type="text"
                  placeholder="e.g. Electromagnetic Induction Lab Report"
                  value={newAsgTitle}
                  onChange={(e) => setNewAsgTitle(e.target.value)}
                  className="w-full text-xs rounded-lg border border-slate-300 p-2 focus:outline-none focus:border-sky-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Total Points</label>
                  <input
                    type="number"
                    value={newAsgPoints}
                    onChange={(e) => setNewAsgPoints(Number(e.target.value))}
                    className="w-full text-xs rounded-lg border border-slate-300 p-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Due Date</label>
                  <input
                    type="text"
                    value={newAsgDeadline}
                    onChange={(e) => setNewAsgDeadline(e.target.value)}
                    className="w-full text-xs rounded-lg border border-slate-300 p-2"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Instructions & Problem Set</label>
                <textarea
                  rows={3}
                  value={newAsgInstructions}
                  onChange={(e) => setNewAsgInstructions(e.target.value)}
                  placeholder="Enter questions or lab guidelines..."
                  className="w-full text-xs rounded-lg border border-slate-300 p-2"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-sm transition-colors"
              >
                Publish Assignment to Students
              </button>
            </form>
          </div>

          {/* Active Assignments List */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-900 text-sm">
              {locale === 'am' ? 'ንቁ የቤት ሥራዎች' : 'Active Assigned Coursework'}
            </h3>

            <div className="space-y-3">
              {assignments.map((asg) => (
                <div
                  key={asg.id}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-xs text-slate-900">{asg.title}</h4>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-sky-100 text-sky-800">
                        Section {asg.section}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      {asg.subject} • {asg.points} Marks • Due: {asg.deadline}
                    </p>
                    <p className="text-xs text-slate-600 line-clamp-1">{asg.instructions}</p>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <div className="text-right">
                      <p className="text-xs font-bold text-sky-700">
                        {asg.submittedCount} / {asg.totalCount} Submitted
                      </p>
                      <div className="w-24 h-1.5 bg-slate-200 rounded-full mt-1 overflow-hidden">
                        <div
                          className="h-full bg-sky-600 rounded-full"
                          style={{ width: `${(asg.submittedCount / asg.totalCount) * 100}%` }}
                        />
                      </div>
                    </div>
                    <button
                      onClick={() => setActiveTab('GRADING')}
                      className="px-3 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700"
                    >
                      Grade Submissions
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 8: GRADING
          ========================================================================= */}
      {activeTab === 'GRADING' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="font-bold text-slate-900 text-base">
                  {locale === 'am' ? 'የተማሪዎች የቤት ሥራ ምዘና' : 'Student Submissions Grading Console'}
                </h3>
                <p className="text-xs text-slate-500">
                  Review student uploaded files, calculate rubric scores, and publish marks.
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-500 font-medium">Filter by Section:</span>
                <span className="font-bold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-md border border-sky-200">
                  Authorized Sections Only
                </span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-700 border-y border-slate-200 font-semibold">
                  <tr>
                    <th className="py-2.5 px-3">Student Name</th>
                    <th className="py-2.5 px-2">Admission No</th>
                    <th className="py-2.5 px-2">Assignment</th>
                    <th className="py-2.5 px-2">Section</th>
                    <th className="py-2.5 px-2">Submitted File</th>
                    <th className="py-2.5 px-2 text-center">Score</th>
                    <th className="py-2.5 px-2 text-center">Status</th>
                    <th className="py-2.5 px-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {submissions.map((sub) => (
                    <tr key={sub.id} className="hover:bg-slate-50/70">
                      <td className="py-2.5 px-3 font-bold text-slate-900">{sub.studentName}</td>
                      <td className="py-2.5 px-2 font-mono text-slate-500 text-[11px]">{sub.admissionNo}</td>
                      <td className="py-2.5 px-2 font-medium text-slate-700">{sub.assignmentTitle}</td>
                      <td className="py-2.5 px-2 font-bold text-sky-700">{sub.section}</td>
                      <td className="py-2.5 px-2 text-slate-600 font-mono text-[11px]">
                        <span className="inline-flex items-center gap-1 text-sky-600 hover:underline cursor-pointer">
                          <FileText className="h-3 w-3" />
                          {sub.fileName}
                        </span>
                      </td>
                      <td className="py-2.5 px-2 text-center font-bold">
                        {sub.score !== null ? `${sub.score} / ${sub.maxScore}` : '—'}
                      </td>
                      <td className="py-2.5 px-2 text-center">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            sub.status === 'GRADED'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {sub.status === 'GRADED' ? 'Graded' : 'Needs Review'}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <button
                          onClick={() => {
                            setActiveGradingSub(sub);
                            setEnteredGradeScore(sub.score || 13);
                            setEnteredGradeFeedback(sub.feedback || '');
                          }}
                          className="px-2.5 py-1 rounded bg-sky-600 hover:bg-sky-700 text-white font-semibold text-[11px]"
                        >
                          {sub.status === 'GRADED' ? 'Edit Mark' : 'Grade Solution'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive Grading Modal / Drawer */}
          {activeGradingSub && (
            <div className="p-5 rounded-2xl bg-sky-50 border-2 border-sky-300 shadow-md space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-extrabold text-sm text-sky-950">
                    Grading: {activeGradingSub.studentName} ({activeGradingSub.admissionNo})
                  </h4>
                  <p className="text-xs text-sky-800 mt-0.5">
                    {activeGradingSub.assignmentTitle} • File: {activeGradingSub.fileName}
                  </p>
                </div>
                <button
                  onClick={() => setActiveGradingSub(null)}
                  className="text-slate-500 hover:text-slate-800 text-xs font-bold"
                >
                  Close
                </button>
              </div>

              <form onSubmit={handleSaveGrading} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Awarded Mark (Out of {activeGradingSub.maxScore})
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      max={activeGradingSub.maxScore}
                      value={enteredGradeScore}
                      onChange={(e) => setEnteredGradeScore(Number(e.target.value))}
                      className="w-full text-xs font-bold rounded-lg border border-slate-300 p-2 bg-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Rubric Criteria
                    </label>
                    <div className="text-[11px] text-slate-600 bg-white p-2 rounded-lg border border-slate-200">
                      Methodology (50%) • Calculation (30%) • Graphical Proof (20%)
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Teacher Feedback Note</label>
                  <textarea
                    rows={2}
                    value={enteredGradeFeedback}
                    onChange={(e) => setEnteredGradeFeedback(e.target.value)}
                    placeholder="Provide constructive feedback for student improvement..."
                    className="w-full text-xs rounded-lg border border-slate-300 p-2 bg-white"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs"
                  >
                    Confirm & Publish Mark
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveGradingSub(null)}
                    className="px-3 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}

      {/* =========================================================================
          TAB 9: FEEDBACK
          ========================================================================= */}
      {activeTab === 'FEEDBACK' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Dispatch Feedback Form */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <h3 className="font-bold text-slate-900 text-sm mb-3">
              {locale === 'am' ? 'የግል አስተያየት እና ምክር ላክ' : 'Send Student & Parent Feedback'}
            </h3>

            <form onSubmit={handleSendFeedback} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Recipient Student (Authorized Roster)
                </label>
                <select
                  value={feedbackStudentId}
                  onChange={(e) => setFeedbackStudentId(e.target.value)}
                  className="w-full text-xs rounded-lg border border-slate-300 p-2 font-bold text-slate-800"
                >
                  {currentRoster.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.name} ({st.admissionNo}) - {selectedSection}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Feedback Category</label>
                <select
                  value={feedbackCategory}
                  onChange={(e) => setFeedbackCategory(e.target.value as any)}
                  className="w-full text-xs rounded-lg border border-slate-300 p-2 font-semibold"
                >
                  <option value="ACADEMIC">Academic Progress / Subject Mastery</option>
                  <option value="COMMENDATION">Commendation & Exemplary Effort</option>
                  <option value="HOMEWORK">Homework Remedial Notice</option>
                  <option value="LAB_SAFETY">Laboratory Practical Safety</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Constructive Comments</label>
                <textarea
                  rows={4}
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  placeholder="Enter detailed feedback note..."
                  className="w-full text-xs rounded-lg border border-slate-300 p-2 focus:outline-none focus:border-sky-500"
                  required
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="notifyParent"
                  checked={notifyParentViaSms}
                  onChange={(e) => setNotifyParentViaSms(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                />
                <label htmlFor="notifyParent" className="text-xs text-slate-700 font-medium">
                  Dispatch alert to parent mobile phone & portal
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-sm transition-colors"
              >
                Dispatch Feedback
              </button>
            </form>
          </div>

          {/* Feedback History Log */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-900 text-sm">
              {locale === 'am' ? 'የተሰጡ አስተያየቶች ታሪክ' : 'Recent Dispatched Feedback Logs'}
            </h3>

            <div className="space-y-3">
              {feedbackLogs.map((log) => (
                <div key={log.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-900">{log.studentName}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-sky-100 text-sky-800">
                      {log.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">{log.text}</p>
                  <div className="flex items-center justify-between pt-1 border-t border-slate-200 text-[11px] text-slate-500">
                    <span>{log.date}</span>
                    <span className="font-semibold text-emerald-700">
                      {log.notifiedParent ? '✓ Parent Notified' : 'Internal Note'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 10: LEARNING MATERIALS
          ========================================================================= */}
      {activeTab === 'MATERIALS' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Upload Form */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <h3 className="font-bold text-slate-900 text-sm mb-3">
              {locale === 'am' ? 'አዲስ የመማሪያ መርጃ ስቀል' : 'Upload Educational Resource'}
            </h3>

            <form onSubmit={handleUploadMaterial} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Target Section</label>
                <select
                  value={newMaterialSection}
                  onChange={(e) => setNewMaterialSection(e.target.value as any)}
                  className="w-full text-xs rounded-lg border border-slate-300 p-2 font-bold"
                >
                  <option value="11-A">Section 11-A (Physics)</option>
                  <option value="11-B">Section 11-B (Physics)</option>
                  <option value="12-A">Section 12-A (Advanced Physics)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Resource Title</label>
                <input
                  type="text"
                  placeholder="e.g. Unit 3 Rotational Torque Handout"
                  value={newMaterialTitle}
                  onChange={(e) => setNewMaterialTitle(e.target.value)}
                  className="w-full text-xs rounded-lg border border-slate-300 p-2"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Resource Category</label>
                <select
                  value={newMaterialType}
                  onChange={(e) => setNewMaterialType(e.target.value)}
                  className="w-full text-xs rounded-lg border border-slate-300 p-2"
                >
                  <option value="Lecture Handout">Lecture Handout (PDF)</option>
                  <option value="Lab Manual">Laboratory Manual & Safety Guide</option>
                  <option value="Textbook">Ministry of Education Textbook Chapter</option>
                  <option value="Exam Prep">National Exam Revision Pack</option>
                </select>
              </div>

              <div className="p-3 border-2 border-dashed border-slate-200 rounded-lg text-center cursor-pointer hover:bg-slate-50">
                <Upload className="h-5 w-5 text-slate-400 mx-auto mb-1" />
                <span className="text-xs text-slate-600 block">Click to select PDF or Slide deck</span>
                <span className="text-[10px] text-slate-400">Max file size: 25MB</span>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs"
              >
                Upload & Share with Section
              </button>
            </form>
          </div>

          {/* Materials List */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-900 text-sm">
              {locale === 'am' ? 'የተጋሩ የመማሪያ መጽሐፍት እና ፋይሎች' : 'Shared Learning Materials Library'}
            </h3>

            <div className="space-y-3">
              {materials.map((m) => (
                <div key={m.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-slate-900">{m.title}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-sky-100 text-sky-800">
                        {m.type}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Sections: {m.sections} • Size: {m.size} • Uploaded: {m.uploadDate}
                    </p>
                  </div>

                  <button
                    onClick={() => alert(`Downloading ${m.title}`)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold"
                  >
                    <Download className="h-3.5 w-3.5 text-slate-500" />
                    <span>Download</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 11: ANNOUNCEMENTS
          ========================================================================= */}
      {activeTab === 'ANNOUNCEMENTS' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Section Broadcast Form */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <Megaphone className="h-4 w-4 text-sky-600" />
              <span>Broadcast Announcement to My Classes</span>
            </h3>

            <form onSubmit={handlePostClassAnnouncement} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Target Section</label>
                <select
                  value={classAnnSection}
                  onChange={(e) => setClassAnnSection(e.target.value as any)}
                  className="w-full text-xs rounded-lg border border-slate-300 p-2 font-bold"
                >
                  <option value="11-A">Grade 11-A (Natural Science)</option>
                  <option value="11-B">Grade 11-B (Natural Science)</option>
                  <option value="12-A">Grade 12-A (Advanced Physics)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Announcement Headline</label>
                <input
                  type="text"
                  placeholder="e.g. Science Lab 2 Safety Attire Reminder"
                  value={classAnnTitle}
                  onChange={(e) => setClassAnnTitle(e.target.value)}
                  className="w-full text-xs rounded-lg border border-slate-300 p-2"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Message Body</label>
                <textarea
                  rows={3}
                  placeholder="Details for students and parents..."
                  value={classAnnContent}
                  onChange={(e) => setClassAnnContent(e.target.value)}
                  className="w-full text-xs rounded-lg border border-slate-300 p-2"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs"
              >
                Broadcast to Selected Section
              </button>
            </form>

            <div className="pt-2 border-t border-slate-100 space-y-2">
              <span className="text-[11px] font-bold text-slate-500 uppercase">My Recent Class Broadcasts</span>
              {myClassAnnouncements.map((ca) => (
                <div key={ca.id} className="p-3 rounded-lg bg-sky-50 border border-sky-100 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-sky-950">{ca.title}</span>
                    <span className="text-[10px] text-sky-700 font-bold">{ca.section}</span>
                  </div>
                  <p className="text-xs text-sky-900">{ca.content}</p>
                  <span className="text-[10px] text-sky-600">{ca.date}</span>
                </div>
              ))}
            </div>
          </div>

          {/* School-Wide Bulletins */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <Bell className="h-4 w-4 text-amber-600" />
              <span>Official School Administration Bulletins</span>
            </h3>

            <div className="space-y-3">
              {announcements.map((ann) => (
                <div key={ann.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-xs text-slate-900">{ann.title}</h4>
                    <span className="text-[11px] text-slate-500">{ann.date}</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">{ann.content}</p>
                  <p className="text-[11px] text-slate-500 pt-1 border-t border-slate-200">
                    From: <strong>{ann.author}</strong> • Audience: {ann.target}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 12: TIMETABLE
          ========================================================================= */}
      {activeTab === 'TIMETABLE' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="font-bold text-slate-900 text-base">
                  {locale === 'am' ? 'ሳምንታዊ የማስተማሪያ ክፍለ-ጊዜ ሰሌዳ' : 'Weekly Master Teaching Schedule (7 Periods Daily)'}
                </h3>
                <p className="text-xs text-slate-500">
                  Total 12 Teaching Periods • 4 Laboratory Practicals • 2 Homeroom Advisory Sessions
                </p>
              </div>

              {/* Day filter */}
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
                {(['ALL', 'MON', 'TUE', 'WED', 'THU', 'FRI'] as const).map((day) => (
                  <button
                    key={day}
                    onClick={() => setTimetableDayFilter(day)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-all ${
                      timetableDayFilter === day
                        ? 'bg-sky-600 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {masterTimetable
                .filter((p) => timetableDayFilter === 'ALL' || p.day === timetableDayFilter)
                .map((slot, index) => (
                  <div
                    key={index}
                    className="p-3.5 rounded-xl border border-slate-200 bg-white hover:border-sky-300 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-sky-100 text-sky-800 font-bold text-xs flex flex-col items-center justify-center">
                        <span className="text-[10px] text-sky-600">{slot.day}</span>
                        <span>P{slot.period}</span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-xs text-slate-900">{slot.subject}</h4>
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700">
                            {slot.section}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          {slot.time} • <span className="font-medium text-slate-700">{slot.room}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600">
                        {slot.type}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 13: PERFORMANCE ANALYTICS
          ========================================================================= */}
      {activeTab === 'ANALYTICS' && (
        <div className="space-y-6">
          {/* Comparison Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
              <span className="text-xs font-bold text-slate-500 uppercase">Section 11-A Average</span>
              <p className="text-2xl font-black text-sky-700 mt-1">79.2%</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Rank #1 in Physics Department</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
              <span className="text-xs font-bold text-slate-500 uppercase">Section 11-B Average</span>
              <p className="text-2xl font-black text-indigo-700 mt-1">76.8%</p>
              <p className="text-[11px] text-slate-500 mt-0.5">44 Students Evaluated</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
              <span className="text-xs font-bold text-slate-500 uppercase">Section 12-A (Advanced)</span>
              <p className="text-2xl font-black text-emerald-700 mt-1">82.4%</p>
              <p className="text-[11px] text-slate-500 mt-0.5">ESSLCE Mock Readiness: 91.2%</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Grade Distribution Bar Breakdown */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-sky-600" />
                <span>Mark Distribution across Authorized Students (131 Total)</span>
              </h3>

              <div className="space-y-3">
                {[
                  { grade: 'A+ (90 – 100%)', count: 28, pct: 21.4, color: 'bg-emerald-600' },
                  { grade: 'A (83 – 89%)', count: 42, pct: 32.1, color: 'bg-emerald-500' },
                  { grade: 'B+ (75 – 82%)', count: 35, pct: 26.7, color: 'bg-sky-600' },
                  { grade: 'B (68 – 74%)', count: 18, pct: 13.7, color: 'bg-sky-400' },
                  { grade: 'C+ / C (50 – 67%)', count: 6, pct: 4.6, color: 'bg-amber-500' },
                  { grade: 'At Risk (< 50%)', count: 2, pct: 1.5, color: 'bg-rose-500' },
                ].map((row, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-800">{row.grade}</span>
                      <span className="text-slate-600">{row.count} students ({row.pct}%)</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full ${row.color} rounded-full`} style={{ width: `${row.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* At-Risk Remedial Identifier */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-600" />
                <span>At-Risk Student Early Warning (Remedial Action Needed)</span>
              </h3>

              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-amber-950">Fasil Kenenisa Benti</span>
                    <span className="px-2 py-0.5 rounded bg-amber-200 text-amber-900 font-bold text-[10px]">
                      Section 11-A
                    </span>
                  </div>
                  <p className="text-xs text-amber-800">
                    Term Score: 59.8% • Attendance: 81.2% (Missing 2 lab sessions)
                  </p>
                  <p className="text-[11px] text-amber-700">
                    Action: Assigned to Wednesday Period 5 Remedial Tutorial in Room 205.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-rose-950">Fikadu Hailemariam</span>
                    <span className="px-2 py-0.5 rounded bg-rose-200 text-rose-900 font-bold text-[10px]">
                      Section 11-B
                    </span>
                  </div>
                  <p className="text-xs text-rose-800">
                    Term Score: 63.2% • Missing Thermodynamics Worksheet #3
                  </p>
                  <p className="text-[11px] text-rose-700">
                    Action: Parent notified via SMS; submission extension granted until Tikimt 24.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
