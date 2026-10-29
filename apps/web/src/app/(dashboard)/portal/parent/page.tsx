'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Users,
  ShieldCheck,
  ShieldAlert,
  Calendar,
  Clock,
  Award,
  CreditCard,
  MessageSquare,
  Bus,
  CheckCircle2,
  AlertCircle,
  FileText,
  Phone,
  Send,
  Download,
  ChevronRight,
  Sparkles,
  MapPin,
  ArrowRight,
  Receipt,
  UserCheck,
  Bell,
  Megaphone,
  BookOpen,
  FileSpreadsheet,
  Layers,
  Lock,
  Check,
  X,
  Printer,
  Search,
  Menu,
  School,
  FileCheck2,
  AlertTriangle,
  QrCode,
  DollarSign,
  TrendingUp,
  Bookmark,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';

type ParentTab =
  | 'CHILDREN'
  | 'ATTENDANCE'
  | 'GRADES'
  | 'REPORT_CARDS'
  | 'ASSIGNMENTS'
  | 'TIMETABLE'
  | 'FEES'
  | 'PAYMENT_HISTORY'
  | 'TEACHER_COMM'
  | 'ANNOUNCEMENTS'
  | 'NOTIFICATIONS'
  | 'EVENTS';

interface ChildProfile {
  id: string;
  name: string;
  nameAm: string;
  grade: string;
  section: string;
  stream: string;
  streamAm: string;
  admissionNo: string;
  nationalId: string;
  avatar: string;
  overallAverage: string;
  rank: string;
  attendanceRate: string;
  conductGrade: string;
  homeroomTeacher: string;
  homeroomPhone: string;
  busRoute: string;
  busDriver: string;
  todayGateStatus: string;
  todayGateTime: string;
  termFeeTotal: number;
  termFeePaid: number;
  termFeeDue: number;
  termFeeStatus: 'PAID' | 'DUE' | 'PARTIAL';
}

const CHILDREN: ChildProfile[] = [
  {
    id: 'ch-1',
    name: 'Abebe Bikila Worku',
    nameAm: 'አበበ ቢቂላ ወርቁ',
    grade: 'Grade 11',
    section: 'Section A',
    stream: 'Natural Science Stream',
    streamAm: 'የተፈጥሮ ሳይንስ ዘርፍ',
    admissionNo: 'ADM/2017/001',
    nationalId: 'ET-MOE-2024-88491',
    avatar: 'AB',
    overallAverage: '84.6%',
    rank: '4th of 45',
    attendanceRate: '98.4%',
    conductGrade: 'A (Very Good)',
    homeroomTeacher: 'Ato Girma Wolde',
    homeroomPhone: '0911-234567',
    busRoute: 'Bus #04 (Bole Medhanialem — Menelik II)',
    busDriver: 'Ato Kassahun (0911-889900)',
    todayGateStatus: 'Inside Campus (Checked In)',
    todayGateTime: '7:48 AM via RFID Turnstile #2',
    termFeeTotal: 5100,
    termFeePaid: 5100,
    termFeeDue: 0,
    termFeeStatus: 'PAID',
  },
  {
    id: 'ch-2',
    name: 'Blen Bikila Worku',
    nameAm: 'ብሌን ቢቂላ ወርቁ',
    grade: 'Grade 10',
    section: 'Section C',
    stream: 'General Secondary Stream',
    streamAm: 'ጠቅላላ 2ኛ ደረጃ ዘርፍ',
    admissionNo: 'ADM/2017/142',
    nationalId: 'ET-MOE-2024-99214',
    avatar: 'BB',
    overallAverage: '89.2%',
    rank: '2nd of 48',
    attendanceRate: '99.1%',
    conductGrade: 'A+ (Exceptional)',
    homeroomTeacher: 'W/ro Tigist Alemu',
    homeroomPhone: '0922-345678',
    busRoute: 'Bus #04 (Bole Medhanialem — Menelik II)',
    busDriver: 'Ato Kassahun (0911-889900)',
    todayGateStatus: 'Inside Campus (Checked In)',
    todayGateTime: '7:42 AM via RFID Turnstile #1',
    termFeeTotal: 4700,
    termFeePaid: 1500,
    termFeeDue: 3200,
    termFeeStatus: 'DUE',
  },
];

export default function ParentPortalPage() {
  const { locale, t } = useI18n();
  const [selectedChildId, setSelectedChildId] = useState<string>('ch-1');
  const [activeTab, setActiveTab] = useState<ParentTab>('CHILDREN');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Security / Scope Violation State
  const [scopeViolationAlert, setScopeViolationAlert] = useState<string | null>(null);

  // Telebirr Modal State
  const [telebirrOpen, setTelebirrOpen] = useState(false);
  const [telebirrPhone, setTelebirrPhone] = useState('0912345678');
  const [telebirrStep, setTelebirrStep] = useState<'INPUT' | 'PROCESSING' | 'SUCCESS'>('INPUT');
  const [transactionRef, setTransactionRef] = useState('');

  // Parent Message State
  const [selectedTeacher, setSelectedTeacher] = useState('Ato Girma Wolde');
  const [messageReason, setMessageReason] = useState('Absence Notification / Sick Leave');
  const [messageText, setMessageText] = useState('');
  const [messageSent, setMessageSent] = useState(false);

  // Active Child
  const activeChild = CHILDREN.find((c) => c.id === selectedChildId) || CHILDREN[0];

  // 1. Attendance Records for Active Child
  const attendanceLogs: Record<string, Array<{ date: string; gateIn: string; gateOut: string; homeroom: string; bus: string; status: string }>> = {
    'ch-1': [
      { date: 'Tikimt 20, 2017 (Today)', gateIn: '7:48 AM (Turnstile #2)', gateOut: 'Expected 3:55 PM', homeroom: 'PRESENT', bus: 'Bus #04 Alighted 7:44 AM', status: 'PRESENT' },
      { date: 'Tikimt 19, 2017', gateIn: '7:45 AM (Turnstile #1)', gateOut: '4:02 PM', homeroom: 'PRESENT', bus: 'Bus #04 Alighted 7:41 AM', status: 'PRESENT' },
      { date: 'Tikimt 18, 2017', gateIn: '7:52 AM (Turnstile #2)', gateOut: '4:00 PM', homeroom: 'PRESENT', bus: 'Bus #04 Alighted 7:47 AM', status: 'PRESENT' },
      { date: 'Tikimt 17, 2017', gateIn: '8:05 AM (Turnstile #3)', gateOut: '3:58 PM', homeroom: 'LATE (5 mins)', bus: 'Traffic Delay Bole', status: 'LATE' },
      { date: 'Tikimt 16, 2017', gateIn: '7:44 AM (Turnstile #1)', gateOut: '4:05 PM', homeroom: 'PRESENT', bus: 'Bus #04 Alighted 7:40 AM', status: 'PRESENT' },
      { date: 'Tikimt 15, 2017', gateIn: '7:47 AM (Turnstile #2)', gateOut: '4:00 PM', homeroom: 'PRESENT', bus: 'Bus #04 Alighted 7:43 AM', status: 'PRESENT' },
    ],
    'ch-2': [
      { date: 'Tikimt 20, 2017 (Today)', gateIn: '7:42 AM (Turnstile #1)', gateOut: 'Expected 3:55 PM', homeroom: 'PRESENT', bus: 'Bus #04 Alighted 7:38 AM', status: 'PRESENT' },
      { date: 'Tikimt 19, 2017', gateIn: '7:40 AM (Turnstile #1)', gateOut: '4:01 PM', homeroom: 'PRESENT', bus: 'Bus #04 Alighted 7:37 AM', status: 'PRESENT' },
      { date: 'Tikimt 18, 2017', gateIn: '7:46 AM (Turnstile #2)', gateOut: '3:59 PM', homeroom: 'PRESENT', bus: 'Bus #04 Alighted 7:41 AM', status: 'PRESENT' },
      { date: 'Tikimt 17, 2017', gateIn: '7:43 AM (Turnstile #1)', gateOut: '4:00 PM', homeroom: 'PRESENT', bus: 'Bus #04 Alighted 7:39 AM', status: 'PRESENT' },
      { date: 'Tikimt 16, 2017', gateIn: '7:41 AM (Turnstile #2)', gateOut: '4:04 PM', homeroom: 'PRESENT', bus: 'Bus #04 Alighted 7:37 AM', status: 'PRESENT' },
    ],
  };

  // 2. Grades Assessment Scheme
  const childGrades: Record<string, Array<{ subject: string; teacher: string; quiz: number; assignment: number; midterm: number; lab: number; final: string; total: number; grade: string }>> = {
    'ch-1': [
      { subject: 'Advanced Mathematics', teacher: 'Ato Girma Wolde', quiz: 9, assignment: 9, midterm: 18, lab: 10, final: '45 (Est)', total: 91, grade: 'A+' },
      { subject: 'Physics (Mechanics)', teacher: 'Teacher Birhanu Kebede', quiz: 9, assignment: 9, midterm: 18, lab: 10, final: '43 (Est)', total: 89, grade: 'A' },
      { subject: 'Chemistry (Organic)', teacher: 'W/ro Tigist Mengistu', quiz: 8, assignment: 8, midterm: 16, lab: 9, final: '41 (Est)', total: 82, grade: 'B+' },
      { subject: 'Biology (Cytology)', teacher: 'Ato Tesfaye Tadesse', quiz: 9, assignment: 10, midterm: 18, lab: 9, final: '43 (Est)', total: 89, grade: 'A' },
      { subject: 'English Communication', teacher: 'W/ro Marta Solomon', quiz: 9, assignment: 9, midterm: 17, lab: 9, final: '44 (Est)', total: 88, grade: 'A' },
      { subject: 'Civics & Ethics', teacher: 'W/ro Tigist Alemu', quiz: 10, assignment: 10, midterm: 19, lab: 10, final: '46 (Est)', total: 95, grade: 'A+' },
      { subject: 'Technical Drawing / ICT', teacher: 'Ato Daniel Assefa', quiz: 8, assignment: 9, midterm: 17, lab: 9, final: '42 (Est)', total: 85, grade: 'A' },
    ],
    'ch-2': [
      { subject: 'Mathematics Grade 10', teacher: 'Ato Yohannes Bekele', quiz: 10, assignment: 10, midterm: 19, lab: 10, final: '46 (Est)', total: 95, grade: 'A+' },
      { subject: 'Physics Grade 10', teacher: 'Teacher Birhanu Kebede', quiz: 9, assignment: 9, midterm: 18, lab: 9, final: '44 (Est)', total: 89, grade: 'A' },
      { subject: 'Chemistry Grade 10', teacher: 'W/ro Tigist Mengistu', quiz: 9, assignment: 9, midterm: 17, lab: 9, final: '43 (Est)', total: 87, grade: 'A' },
      { subject: 'Biology Grade 10', teacher: 'Ato Tesfaye Tadesse', quiz: 9, assignment: 10, midterm: 19, lab: 10, final: '44 (Est)', total: 92, grade: 'A+' },
      { subject: 'English Grade 10', teacher: 'W/ro Marta Solomon', quiz: 10, assignment: 10, midterm: 19, lab: 10, final: '45 (Est)', total: 94, grade: 'A+' },
      { subject: 'Geography Grade 10', teacher: 'Ato Kassahun Tessema', quiz: 9, assignment: 8, midterm: 17, lab: 8, final: '42 (Est)', total: 84, grade: 'A' },
      { subject: 'History Grade 10', teacher: 'Ato Melaku Tadesse', quiz: 8, assignment: 9, midterm: 16, lab: 9, final: '42 (Est)', total: 84, grade: 'A' },
    ],
  };

  // 3. Assignments Data
  const childAssignments: Record<string, Array<{ id: string; subject: string; title: string; teacher: string; deadline: string; points: string; status: 'PENDING' | 'SUBMITTED' | 'GRADED'; score?: string }>> = {
    'ch-1': [
      { id: 'asg-1', subject: 'Physics', title: 'Faraday’s Law & Induction Lab Report', teacher: 'Teacher Birhanu Kebede', deadline: 'Tikimt 22, 2017 (In 2 days)', points: '15 Marks', status: 'PENDING' },
      { id: 'asg-2', subject: 'Mathematics', title: 'Calculus Limits Problem Set #4', teacher: 'Ato Girma Wolde', deadline: 'Tikimt 25, 2017 (In 5 days)', points: '20 Marks', status: 'PENDING' },
      { id: 'asg-3', subject: 'Chemistry', title: 'Alkanes Reaction Mechanism Sheet', teacher: 'W/ro Tigist Mengistu', deadline: 'Tikimt 18, 2017', points: '10 Marks', status: 'GRADED', score: '9.5 / 10' },
    ],
    'ch-2': [
      { id: 'asg-11', subject: 'Mathematics', title: 'Linear Systems Quadratic Applications', teacher: 'Ato Yohannes Bekele', deadline: 'Tikimt 24, 2017 (In 4 days)', points: '15 Marks', status: 'SUBMITTED' },
      { id: 'asg-12', subject: 'Biology', title: 'Cell Mitosis Phases Diagram', teacher: 'Ato Tesfaye Tadesse', deadline: 'Tikimt 26, 2017 (In 6 days)', points: '10 Marks', status: 'PENDING' },
      { id: 'asg-13', subject: 'English', title: 'Narrative Essay on Digital Learning', teacher: 'W/ro Marta Solomon', deadline: 'Tikimt 17, 2017', points: '20 Marks', status: 'GRADED', score: '19 / 20' },
    ],
  };

  // 4. Timetable Data
  const childTimetable: Record<string, Array<{ period: string; time: string; subject: string; teacher: string; room: string }>> = {
    'ch-1': [
      { period: 'Period 1', time: '8:30 – 9:15 AM', subject: 'Advanced Mathematics', teacher: 'Ato Girma Wolde', room: 'Room 204' },
      { period: 'Period 2', time: '9:20 – 10:05 AM', subject: 'Physics (Mechanics)', teacher: 'Teacher Birhanu Kebede', room: 'Science Lab 2' },
      { period: 'Period 3', time: '10:20 – 11:05 AM', subject: 'Chemistry (Organic)', teacher: 'W/ro Tigist Mengistu', room: 'Room 204' },
      { period: 'Period 4', time: '11:10 – 11:55 AM', subject: 'English Communication', teacher: 'W/ro Marta Solomon', room: 'Room 204' },
      { period: 'Period 5', time: '1:30 – 2:15 PM', subject: 'Biology (Cytology)', teacher: 'Ato Tesfaye Tadesse', room: 'Biology Lab 1' },
      { period: 'Period 6', time: '2:20 – 3:05 PM', subject: 'Technical Drawing / ICT', teacher: 'Ato Daniel Assefa', room: 'ICT Suite A' },
      { period: 'Period 7', time: '3:10 – 3:55 PM', subject: 'Civics & Ethics', teacher: 'W/ro Tigist Alemu', room: 'Room 204' },
    ],
    'ch-2': [
      { period: 'Period 1', time: '8:30 – 9:15 AM', subject: 'English Grade 10', teacher: 'W/ro Marta Solomon', room: 'Room 108' },
      { period: 'Period 2', time: '9:20 – 10:05 AM', subject: 'Mathematics Grade 10', teacher: 'Ato Yohannes Bekele', room: 'Room 108' },
      { period: 'Period 3', time: '10:20 – 11:05 AM', subject: 'Physics Grade 10', teacher: 'Teacher Birhanu Kebede', room: 'Physics Lab 1' },
      { period: 'Period 4', time: '11:10 – 11:55 AM', subject: 'Biology Grade 10', teacher: 'Ato Tesfaye Tadesse', room: 'Room 108' },
      { period: 'Period 5', time: '1:30 – 2:15 PM', subject: 'Chemistry Grade 10', teacher: 'W/ro Tigist Mengistu', room: 'Chemistry Lab 2' },
      { period: 'Period 6', time: '2:20 – 3:05 PM', subject: 'Geography Grade 10', teacher: 'Ato Kassahun Tessema', room: 'Room 108' },
      { period: 'Period 7', time: '3:10 – 3:55 PM', subject: 'History Grade 10', teacher: 'Ato Melaku Tadesse', room: 'Room 108' },
    ],
  };

  // 5. Payment Ledger History
  const [paymentHistory, setPaymentHistory] = useState([
    {
      ref: 'TB-2017-88491',
      date: 'Meskerem 28, 2017',
      amount: '5,100 ETB',
      studentName: 'Abebe Bikila Worku (Grade 11-A)',
      items: 'Term 1 Tuition (3,500 ETB) + Lab (400 ETB) + Bus (1,200 ETB)',
      channel: 'Telebirr',
      status: 'SETTLED',
      receiptUrl: '#',
    },
    {
      ref: 'CBE-BIRR-99214',
      date: 'Meskerem 29, 2017',
      amount: '1,500 ETB',
      studentName: 'Blen Bikila Worku (Grade 10-C)',
      items: 'Bus Transport Term 1 (1,200 ETB) + Tech/Library Fee (300 ETB)',
      channel: 'Commercial Bank of Ethiopia (CBE Birr)',
      status: 'SETTLED',
      receiptUrl: '#',
    },
  ]);

  // 6. Messages Thread with Authorized Teachers
  const [messagesThread, setMessagesThread] = useState([
    {
      id: 'msg-1',
      sender: 'W/ro Almaz Tefera (Parent)',
      recipient: 'Ato Girma Wolde (Homeroom 11-A)',
      student: 'Abebe Bikila',
      date: 'Tikimt 17, 2017 (7:50 AM)',
      text: 'Good morning Ato Girma. Abebe was 5 minutes late today due to heavy rain congestion at Bole Medhanialem. He boarded Bus #04 on time.',
      status: 'DELIVERED',
    },
    {
      id: 'msg-2',
      sender: 'Ato Girma Wolde (Homeroom 11-A)',
      recipient: 'W/ro Almaz Tefera (Parent)',
      student: 'Abebe Bikila',
      date: 'Tikimt 17, 2017 (8:15 AM)',
      text: 'Received and noted W/ro Almaz. Turnstile scan confirmed entry at 8:05 AM. The late record was updated with weather excuse.',
      status: 'READ',
    },
  ]);

  // 7. Announcements
  const announcementsList = [
    {
      id: 'ann-1',
      title: 'Term 1 PTA General Assembly & Parent Consultation Day',
      department: 'Principal Office (Ato Yohannes Haile)',
      date: 'Tikimt 19, 2017',
      content: 'The PTA General Meeting will take place this Saturday, Tikimt 25, at 9:00 AM in the school main auditorium. Academic reports and school safety upgrades will be presented.',
    },
    {
      id: 'ann-2',
      title: 'Term 1 Midterm Examination Schedule for Grades 9–12',
      department: 'Academic Coordination Office',
      date: 'Tikimt 16, 2017',
      content: 'Midterm examinations will commence on Hidar 10, 2017 E.C. Parents are encouraged to review study timetables with their children.',
    },
    {
      id: 'ann-3',
      title: 'School Transport Fleet Safety & Route Optimization',
      department: 'Transport Department',
      date: 'Tikimt 12, 2017',
      content: 'All school buses (including Bus #04) have completed MoE safety inspection and speed regulator verification.',
    },
  ];

  // 8. Notifications
  const [notifications, setNotifications] = useState([
    { id: 'notif-1', title: 'Gate Check-In Confirmed', body: 'Blen checked in at campus main gate at 7:42 AM via Turnstile #1.', time: 'Today 7:42 AM', read: false },
    { id: 'notif-2', title: 'Gate Check-In Confirmed', body: 'Abebe checked in at campus main gate at 7:48 AM via Turnstile #2.', time: 'Today 7:48 AM', read: false },
    { id: 'notif-3', title: 'Assignment Due Reminder', body: 'Abebe has Physics Lab Report due in 2 days (Tikimt 22).', time: 'Yesterday', read: true },
    { id: 'notif-4', title: 'Term 1 Tuition Due Alert', body: 'Outstanding balance of 3,200 ETB for Blen Bikila Worku is due by Tikimt 30.', time: '2 days ago', read: false },
  ]);

  // 9. School Events
  const schoolEvents = [
    { date: 'Tikimt 25, 2017', title: 'PTA General Assembly & Teacher Consultation', venue: 'Main Auditorium', category: 'PARENT_MEETING' },
    { date: 'Hidar 10 – 15, 2017', title: 'Term 1 Midterm Examination Week', venue: 'Classrooms', category: 'EXAM' },
    { date: 'Hidar 20, 2017', title: 'National Science & STEM Exhibition Day', venue: 'Science Compound', category: 'ACADEMIC' },
    { date: 'Tahsas 29, 2017', title: 'Ethiopian Christmas (Genna) Recess', venue: 'School Closed', category: 'HOLIDAY' },
    { date: 'Tir 11, 2017', title: 'Ethiopian Epiphany (Timkat) Recess', venue: 'School Closed', category: 'HOLIDAY' },
    { date: 'Tir 20 – 28, 2017', title: 'Term 1 Final Examination Week', venue: 'Examination Halls', category: 'EXAM' },
  ];

  // Handlers
  const handlePayTelebirr = () => {
    setTelebirrStep('PROCESSING');
    setTimeout(() => {
      const generatedRef = `TB-2017-${Math.floor(100000 + Math.random() * 900000)}`;
      setTransactionRef(generatedRef);
      setTelebirrStep('SUCCESS');

      // Update Blen's fee state
      const target = CHILDREN.find((c) => c.id === 'ch-2');
      if (target) {
        target.termFeePaid += target.termFeeDue;
        target.termFeeDue = 0;
        target.termFeeStatus = 'PAID';
      }

      setPaymentHistory([
        {
          ref: generatedRef,
          date: 'Tikimt 20, 2017 (Today)',
          amount: '3,200 ETB',
          studentName: 'Blen Bikila Worku (Grade 10-C)',
          items: 'Term 1 Tuition Settlement (3,200 ETB)',
          channel: 'Telebirr SuperApp',
          status: 'SETTLED',
          receiptUrl: '#',
        },
        ...paymentHistory,
      ]);
    }, 1800);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;

    const newMsg = {
      id: `msg-${Date.now()}`,
      sender: 'W/ro Almaz Tefera (Parent)',
      recipient: selectedTeacher,
      student: activeChild.name,
      date: 'Just Now (Tikimt 20, 2017)',
      text: messageText,
      status: 'DELIVERED',
    };

    setMessagesThread([newMsg, ...messagesThread]);
    setMessageSent(true);
    setMessageText('');
    setTimeout(() => setMessageSent(false), 3500);
  };

  const handleAttemptUnauthorizedScope = (unauthorizedStudentName: string) => {
    setScopeViolationAlert(
      `PARENT CUSTODY VIOLATION (HTTP 403 FORBIDDEN): W/ro Almaz Tefera has verified parental custody solely for Abebe Bikila Worku (ADM/2017/001) and Blen Bikila Worku (ADM/2017/142). Access to records of other students ("${unauthorizedStudentName}") is strictly prohibited by Ethiopian Family Law and EduNexus Tenant RBAC Policy #SEC-403.`
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  // Sidebar navigation links
  const sidebarLinks: { key: ParentTab; labelEn: string; labelAm: string; icon: React.ElementType; badge?: string }[] = [
    { key: 'CHILDREN', labelEn: 'My Enrolled Children', labelAm: 'ልጆቼ', icon: Users, badge: '2 Wards' },
    { key: 'ATTENDANCE', labelEn: 'Attendance & Gate Scans', labelAm: 'የመገኘት መዝገብ', icon: Clock },
    { key: 'GRADES', labelEn: 'Grades & Continuous Marks', labelAm: 'ውጤቶች', icon: Award },
    { key: 'REPORT_CARDS', labelEn: 'Term Report Cards', labelAm: 'የውጤት ካርድ', icon: FileSpreadsheet },
    { key: 'ASSIGNMENTS', labelEn: 'Homework & Assignments', labelAm: 'የቤት ስራዎች', icon: FileText, badge: '2 Due' },
    { key: 'TIMETABLE', labelEn: 'Daily Class Timetable', labelAm: 'የክፍለ-ጊዜ ሰሌዳ', icon: Calendar },
    { key: 'FEES', labelEn: 'Fee Balances & Telebirr', labelAm: 'የትምህርት ክፍያ', icon: CreditCard, badge: activeChild.termFeeDue > 0 ? 'Due' : undefined },
    { key: 'PAYMENT_HISTORY', labelEn: 'Payment History & Receipts', labelAm: 'የክፍያ ታሪክ', icon: Receipt },
    { key: 'TEACHER_COMM', labelEn: 'Teacher Communication', labelAm: 'ከመምህራን ጋር ግንኙነት', icon: MessageSquare },
    { key: 'ANNOUNCEMENTS', labelEn: 'School Announcements', labelAm: 'ማስታወቂያዎች', icon: Megaphone },
    { key: 'NOTIFICATIONS', labelEn: 'Real-Time Notifications', labelAm: 'ማሳወቂያዎች', icon: Bell, badge: '3 New' },
    { key: 'EVENTS', labelEn: 'Academic Calendar & Events', labelAm: 'የት/ቤት ሁነቶች', icon: School },
  ];

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* =========================================================================
          CUSTODY VIOLATION SECURITY BANNER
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
                  <span>PARENT CUSTODIAL BOUNDARY ENFORCED</span>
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
                    setSelectedChildId('ch-1');
                    setScopeViolationAlert(null);
                  }}
                  className="px-3 py-1 rounded-md bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold transition-colors"
                >
                  Return to Verified Wards (Abebe & Blen)
                </button>
                <span className="text-[11px] text-rose-600 font-mono">
                  Audit Log #SEC-PARENT-{Date.now().toString().slice(-6)} recorded.
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Top Banner Ribbon */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-700 via-amber-800 to-amber-950 text-white p-6 sm:p-8 shadow-xl border border-amber-600/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-200 border border-amber-400/30 text-xs font-semibold">
              <ShieldCheck className="h-4 w-4 text-accent-300" />
              <span>{locale === 'am' ? 'የተረጋገጠ የወላጅ ፈቃድ' : 'Verified Guardian Profile'} • PTA Member</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {locale === 'am' ? 'ወ/ሮ አልማዝ ተፈራ' : 'W/ro Almaz Tefera'}
            </h1>
            <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed">
              {locale === 'am'
                ? 'የልጆችዎን የትምህርት አፈጻጸም፣ የቀን መገኘት፣ የቤት ስራዎች፣ የውጤት ካርድና የትምህርት ቤት ክፍያ በቴሌብር ይከታተሉ።'
                : 'Manage and monitor your children’s academic progress, RFID turnstile check-ins, homework submissions, and instant Telebirr tuition payments.'}
            </p>

            {/* Child Switcher Pills in Top Header */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="text-xs font-bold text-amber-200 mr-1">Switch Child:</span>
              {CHILDREN.map((c) => {
                const isSelected = c.id === activeChild.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => {
                      setSelectedChildId(c.id);
                      setScopeViolationAlert(null);
                    }}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      isSelected
                        ? 'bg-white text-slate-900 shadow-md ring-2 ring-accent-400'
                        : 'bg-white/10 text-amber-100 hover:bg-white/20'
                    }`}
                  >
                    <span className="h-5 w-5 rounded-full bg-amber-700 text-white flex items-center justify-center text-[10px] font-bold">
                      {c.avatar}
                    </span>
                    <span>{locale === 'am' ? c.nameAm.split(' ')[0] : c.name.split(' ')[0]}</span>
                    <span className="text-[10px] opacity-80">({c.grade})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Active Child Snapshot Pill */}
          <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 min-w-[240px] shrink-0 text-center sm:text-left space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-200">
                Active Ward
              </span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                CAMPUS SAFE
              </span>
            </div>
            <p className="text-base font-extrabold text-white leading-tight">
              {locale === 'am' ? activeChild.nameAm : activeChild.name}
            </p>
            <p className="text-xs text-amber-100 font-medium">
              {activeChild.grade} - {activeChild.section} • {activeChild.admissionNo}
            </p>
            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-amber-200">
              <span>Term Average: <strong>{activeChild.overallAverage}</strong></span>
              <span>Rank: <strong>{activeChild.rank}</strong></span>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          PARENT PORTAL TWO-COLUMN LAYOUT WITH DEDICATED SIDEBAR
          ========================================================================= */}
      <div className="flex flex-col lg:flex-row items-start gap-6">
        {/* =====================================================================
            PARENT DEDICATED SIDEBAR
            ===================================================================== */}
        <aside className="w-full lg:w-72 shrink-0 space-y-4">
          {/* Mobile Sidebar Toggle Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
              className="w-full flex items-center justify-between p-3.5 bg-white rounded-xl border border-slate-200 shadow-xs font-bold text-xs text-slate-800"
            >
              <div className="flex items-center gap-2">
                <Menu className="h-4 w-4 text-amber-700" />
                <span>Parent Portal Navigation Menu</span>
              </div>
              <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 text-[10px]">
                {activeTab.replace('_', ' ')}
              </span>
            </button>
          </div>

          <div className={`${mobileSidebarOpen ? 'block' : 'hidden'} lg:block space-y-4`}>
            {/* Sidebar Navigation Menu */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-2 space-y-1">
              <div className="p-3 border-b border-slate-100">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Parent Workspace Menu
                </p>
              </div>

              {sidebarLinks.map((item) => {
                const Icon = item.icon;
                const isSelected = activeTab === item.key;

                return (
                  <button
                    key={item.key}
                    onClick={() => {
                      setActiveTab(item.key);
                      setMobileSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all text-left ${
                      isSelected
                        ? 'bg-amber-700 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className={`h-4 w-4 ${isSelected ? 'text-accent-300' : 'text-slate-400'}`} />
                      <span>{locale === 'am' ? item.labelAm : item.labelEn}</span>
                    </div>
                    {item.badge && (
                      <span
                        className={`px-1.5 py-0.2 rounded text-[10px] font-mono font-bold ${
                          isSelected
                            ? 'bg-amber-900 text-amber-100'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Custody Scope Enforcement Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-xs">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>Verified Legal Custody</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                You have verified parental custody solely for your 2 enrolled children. Data isolation is strictly enforced:
              </p>

              <div className="space-y-1.5 text-xs">
                {CHILDREN.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => {
                      setSelectedChildId(c.id);
                      setScopeViolationAlert(null);
                    }}
                    className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors border ${
                      c.id === activeChild.id
                        ? 'bg-amber-50 border-amber-300 text-amber-950 font-bold'
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <span className="truncate">{c.name.split(' ')[0]} ({c.grade})</span>
                    <span className="text-[10px] text-emerald-700 font-bold">Verified</span>
                  </div>
                ))}
              </div>

              {/* Scope Boundary Tester Button */}
              <div className="pt-2 border-t border-slate-100">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                  Test Privacy Isolation:
                </span>
                <button
                  onClick={() => handleAttemptUnauthorizedScope('Chala Dejene Tolessa (ADM/2017/034)')}
                  className="w-full py-1.5 px-2 rounded-lg bg-slate-50 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 border border-slate-200 text-[11px] font-bold text-slate-600 transition-colors text-center"
                >
                  Try Access Other Student ⛔
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* =====================================================================
            PARENT MAIN CONTENT AREA
            ===================================================================== */}
        <main className="flex-1 w-full min-w-0 space-y-6">
          {/* ===================================================================
              MODULE 1: CHILDREN (VIEW ENROLLED CHILDREN)
              =================================================================== */}
          {activeTab === 'CHILDREN' && (
            <div className="space-y-6">
              {/* Selected Child Digital Profile Dossier */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 rounded-2xl bg-amber-100 text-amber-800 font-black flex items-center justify-center text-xl border border-amber-200 shadow-xs">
                      {activeChild.avatar}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-xl font-extrabold text-slate-900">
                          {locale === 'am' ? activeChild.nameAm : activeChild.name}
                        </h2>
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-100 text-amber-800 border border-amber-200">
                          {activeChild.admissionNo}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 font-medium mt-0.5">
                        {activeChild.grade} - {activeChild.section} • {locale === 'am' ? activeChild.streamAm : activeChild.stream}
                      </p>
                      <p className="text-xs text-slate-600 mt-1">
                        National Student ID: <span className="font-mono font-bold text-slate-800">{activeChild.nationalId}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveTab('FEES')}
                      className="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs transition-colors"
                    >
                      {activeChild.termFeeDue > 0 ? `Pay ${activeChild.termFeeDue} ETB` : 'Fee Status: Settled'}
                    </button>
                    <button
                      onClick={() => setActiveTab('REPORT_CARDS')}
                      className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs border border-slate-200 transition-colors"
                    >
                      View Report Card
                    </button>
                  </div>
                </div>

                {/* Academic & Welfare KPI Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-100">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-[10px] font-bold text-slate-500 uppercase">{locale === 'am' ? 'የትምህርት አማካይ' : 'Term Average'}</p>
                    <p className="text-2xl font-black text-emerald-600 mt-1">{activeChild.overallAverage}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">Rank: {activeChild.rank}</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-[10px] font-bold text-slate-500 uppercase">{locale === 'am' ? 'የመገኘት ምጣኔ' : 'Attendance Rate'}</p>
                    <p className="text-2xl font-black text-primary-700 mt-1">{activeChild.attendanceRate}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">Turnstile RFID verified</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-[10px] font-bold text-slate-500 uppercase">{locale === 'am' ? 'የስነ-ምግባር ውጤት' : 'Conduct Rating'}</p>
                    <p className="text-2xl font-black text-indigo-700 mt-1">{activeChild.conductGrade.split(' ')[0]}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">Exemplary behavior</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-[10px] font-bold text-slate-500 uppercase">{locale === 'am' ? 'የትምህርት ቤት ክፍያ' : 'Term Fee Status'}</p>
                    <p className={`text-2xl font-black mt-1 ${activeChild.termFeeDue > 0 ? 'text-amber-600' : 'text-emerald-600'}`}>
                      {activeChild.termFeeDue > 0 ? `${activeChild.termFeeDue} ETB` : 'Paid'}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{activeChild.termFeeStatus}</p>
                  </div>
                </div>

                {/* Safety & Transit Station Details */}
                <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/80 space-y-2">
                  <h4 className="font-bold text-xs text-amber-950 flex items-center gap-1.5">
                    <Bus className="h-4 w-4 text-amber-700" />
                    <span>Campus Safety & Transit Status</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-amber-900">
                    <div>
                      <span className="text-slate-500 block">Morning Campus Turnstile Scan:</span>
                      <strong className="text-slate-900">{activeChild.todayGateTime}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Designated School Bus Route:</span>
                      <strong className="text-slate-900">{activeChild.busRoute}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Homeroom Instructor:</span>
                      <strong className="text-slate-900">{activeChild.homeroomTeacher} ({activeChild.homeroomPhone})</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Transit Bus Driver:</span>
                      <strong className="text-slate-900">{activeChild.busDriver}</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ===================================================================
              MODULE 2: ATTENDANCE (VIEW ATTENDANCE)
              =================================================================== */}
          {activeTab === 'ATTENDANCE' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      {locale === 'am' ? 'የዕለት ተዕለት የመገኘት መዝገብ' : `Attendance & RFID Turnstile Log — ${activeChild.name}`}
                    </h3>
                    <p className="text-xs text-slate-500">
                      Automated gate turnstile readings and homeroom roll call records for Academic Year 2017 E.C.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                      Attendance Rate: {activeChild.attendanceRate}
                    </span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-700 border-y border-slate-200 font-semibold">
                      <tr>
                        <th className="py-2.5 px-3">Date (Ethiopian Calendar)</th>
                        <th className="py-2.5 px-3">Gate In Timestamp</th>
                        <th className="py-2.5 px-3">Homeroom Roll Call</th>
                        <th className="py-2.5 px-3">Bus Transit Tracking</th>
                        <th className="py-2.5 px-3 text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {(attendanceLogs[activeChild.id] || []).map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50/70">
                          <td className="py-3 px-3 font-bold text-slate-900">{row.date}</td>
                          <td className="py-3 px-3 font-mono text-sky-700 text-[11px]">{row.gateIn}</td>
                          <td className="py-3 px-3 font-semibold text-slate-700">{row.homeroom}</td>
                          <td className="py-3 px-3 text-slate-600">{row.bus}</td>
                          <td className="py-3 px-3 text-center">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                row.status === 'PRESENT'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-amber-100 text-amber-800'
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
            </div>
          )}

          {/* ===================================================================
              MODULE 3: GRADES (VIEW GRADES)
              =================================================================== */}
          {activeTab === 'GRADES' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      {locale === 'am' ? 'የተከታታይ ምዘና ውጤቶች' : `Continuous Assessment Marks — ${activeChild.name}`}
                    </h3>
                    <p className="text-xs text-slate-500">
                      Ethiopian Ministry of Education Scheme: Quiz (10), Asg (10), Midterm (20), Lab (10), Final (50)
                    </p>
                  </div>

                  <span className="text-xs font-bold text-primary-700 bg-primary-50 px-3 py-1 rounded-lg border border-primary-200">
                    Average: {activeChild.overallAverage} (Rank {activeChild.rank})
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-700 border-y border-slate-200 font-semibold">
                      <tr>
                        <th className="py-2.5 px-3">Subject Name</th>
                        <th className="py-2.5 px-3">Instructor</th>
                        <th className="py-2.5 px-2 text-center">Quiz (10)</th>
                        <th className="py-2.5 px-2 text-center">Asg (10)</th>
                        <th className="py-2.5 px-2 text-center">Mid (20)</th>
                        <th className="py-2.5 px-2 text-center">Lab (10)</th>
                        <th className="py-2.5 px-2 text-center">Final (50)</th>
                        <th className="py-2.5 px-3 text-center font-bold">Total (100)</th>
                        <th className="py-2.5 px-3 text-center font-bold">Grade</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {(childGrades[activeChild.id] || []).map((g, i) => (
                        <tr key={i} className="hover:bg-slate-50/70">
                          <td className="py-3 px-3 font-bold text-slate-900">{g.subject}</td>
                          <td className="py-3 px-3 text-slate-600">{g.teacher}</td>
                          <td className="py-3 px-2 text-center font-mono">{g.quiz}</td>
                          <td className="py-3 px-2 text-center font-mono">{g.assignment}</td>
                          <td className="py-3 px-2 text-center font-mono">{g.midterm}</td>
                          <td className="py-3 px-2 text-center font-mono">{g.lab}</td>
                          <td className="py-3 px-2 text-center font-mono text-slate-500">{g.final}</td>
                          <td className="py-3 px-3 text-center font-black text-primary-700">{g.total}</td>
                          <td className="py-3 px-3 text-center">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-black ${
                                g.grade.startsWith('A')
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-sky-100 text-sky-800'
                              }`}
                            >
                              {g.grade}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ===================================================================
              MODULE 4: REPORT CARDS (VIEW REPORT CARDS)
              =================================================================== */}
          {activeTab === 'REPORT_CARDS' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
                {/* Printable Header */}
                <div className="border-b-2 border-slate-900 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
                      Federal Democratic Republic of Ethiopia • Ministry of Education
                    </p>
                    <h2 className="text-xl font-extrabold text-slate-900">
                      Menelik II Secondary & Preparatory School
                    </h2>
                    <p className="text-xs text-slate-600 font-medium">
                      Official Term 1 Academic Performance Transcript • Academic Year 2017 E.C.
                    </p>
                  </div>

                  <button
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-sm transition-colors"
                  >
                    <Printer className="h-4 w-4" />
                    <span>Print Official Report Card</span>
                  </button>
                </div>

                {/* Student Particulars */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                  <div>
                    <span className="text-slate-500 block">Student Name:</span>
                    <strong className="text-slate-900 font-bold">{activeChild.name}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Admission Number:</span>
                    <strong className="font-mono text-slate-900">{activeChild.admissionNo}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Grade & Section:</span>
                    <strong className="text-slate-900">{activeChild.grade} - {activeChild.section}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Academic Stream:</span>
                    <strong className="text-slate-900">{activeChild.stream}</strong>
                  </div>
                </div>

                {/* Course Breakdown Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border border-slate-200">
                    <thead className="bg-slate-100 text-slate-800 border-b border-slate-200 font-bold">
                      <tr>
                        <th className="py-2.5 px-3">Course Title</th>
                        <th className="py-2.5 px-3 text-center">Continuous (50%)</th>
                        <th className="py-2.5 px-3 text-center">Final (50%)</th>
                        <th className="py-2.5 px-3 text-center">Total (100%)</th>
                        <th className="py-2.5 px-3 text-center">Letter Grade</th>
                        <th className="py-2.5 px-3">Subject Teacher Remarks</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {(childGrades[activeChild.id] || []).map((row, idx) => (
                        <tr key={idx}>
                          <td className="py-2.5 px-3 font-bold text-slate-900">{row.subject}</td>
                          <td className="py-2.5 px-3 text-center font-mono">{row.quiz + row.assignment + row.midterm + row.lab}</td>
                          <td className="py-2.5 px-3 text-center font-mono">{row.final.split(' ')[0]}</td>
                          <td className="py-2.5 px-3 text-center font-extrabold text-primary-700">{row.total}</td>
                          <td className="py-2.5 px-3 text-center font-bold">{row.grade}</td>
                          <td className="py-2.5 px-3 text-slate-600 text-[11px]">Consistent excellence</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Overall Standing & Principal Seal */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Term Average:</span>
                      <strong className="text-slate-900">{activeChild.overallAverage}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Section Rank:</span>
                      <strong className="text-slate-900">{activeChild.rank}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Conduct Rating:</span>
                      <strong className="text-emerald-700 font-bold">{activeChild.conductGrade}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Homeroom Advisor:</span>
                      <strong className="text-slate-900">{activeChild.homeroomTeacher}</strong>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between text-xs text-center">
                    <p className="text-[11px] text-slate-500 uppercase tracking-wider font-bold">
                      Institutional Certification & Seal
                    </p>
                    <div className="my-3">
                      <span className="inline-block px-4 py-2 border-2 border-emerald-700 text-emerald-800 font-black text-xs uppercase tracking-widest rounded-lg rotate-[-2deg]">
                        OFFICIALLY CERTIFIED • 2017 E.C.
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600">
                      Ato Yohannes Haile — Principal, Menelik II Secondary School
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ===================================================================
              MODULE 5: ASSIGNMENTS (VIEW ASSIGNMENTS)
              =================================================================== */}
          {activeTab === 'ASSIGNMENTS' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      {locale === 'am' ? 'የቤት ሥራዎች እና ምደባዎች' : `Active Assigned Coursework — ${activeChild.name}`}
                    </h3>
                    <p className="text-xs text-slate-500">
                      Monitor submission status, deadlines in Ethiopian calendar, and teacher marks.
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {(childAssignments[activeChild.id] || []).map((asg) => (
                    <div
                      key={asg.id}
                      className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-xs text-slate-900">{asg.title}</h4>
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">
                            {asg.subject}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500">
                          Teacher: {asg.teacher} • Total Points: {asg.points} • Due: {asg.deadline}
                        </p>
                        {asg.score && (
                          <p className="text-xs font-bold text-emerald-700">
                            Score Awarded: {asg.score}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold ${
                            asg.status === 'GRADED'
                              ? 'bg-emerald-100 text-emerald-800'
                              : asg.status === 'SUBMITTED'
                              ? 'bg-sky-100 text-sky-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {asg.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ===================================================================
              MODULE 6: TIMETABLE (VIEW TIMETABLE)
              =================================================================== */}
          {activeTab === 'TIMETABLE' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      {locale === 'am' ? 'ዕለታዊ የክፍለ-ጊዜ ሰሌዳ' : `Daily Class Timetable — ${activeChild.name}`}
                    </h3>
                    <p className="text-xs text-slate-500">
                      7 Periods Daily (8:30 AM – 3:55 PM) • {activeChild.grade} - {activeChild.section}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {(childTimetable[activeChild.id] || []).map((slot, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-xl bg-amber-100 text-amber-800 font-bold text-xs flex items-center justify-center shrink-0">
                          P{i + 1}
                        </div>
                        <div>
                          <h4 className="font-bold text-xs text-slate-900">{slot.subject}</h4>
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            {slot.time} • Instructor: <span className="font-semibold text-slate-700">{slot.teacher}</span>
                          </p>
                        </div>
                      </div>

                      <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-white border border-slate-200 text-slate-700 self-start sm:self-auto">
                        {slot.room}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ===================================================================
              MODULE 7: FEES (VIEW FEE BALANCES)
              =================================================================== */}
          {activeTab === 'FEES' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      {locale === 'am' ? 'የትምህርት ክፍያ ሂሳብ' : `Tuition & Fee Balance — ${activeChild.name}`}
                    </h3>
                    <p className="text-xs text-slate-500">
                      Academic Year 2017 E.C. • Telebirr & CBE Payment Integration
                    </p>
                  </div>

                  {activeChild.termFeeDue > 0 ? (
                    <button
                      onClick={() => setTelebirrOpen(true)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#005CB9] hover:bg-[#004A99] text-white font-extrabold text-xs shadow-md transition-all"
                    >
                      <DollarSign className="h-4 w-4" />
                      <span>Instant Pay with Telebirr ({activeChild.termFeeDue} ETB)</span>
                    </button>
                  ) : (
                    <span className="px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-800 font-bold text-xs border border-emerald-200 flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      <span>All Term Fees Fully Settled</span>
                    </span>
                  )}
                </div>

                {/* Balance Summary Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-500 uppercase">Term Total Invoiced</span>
                    <p className="text-2xl font-black text-slate-900 mt-1">{activeChild.termFeeTotal} ETB</p>
                  </div>
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                    <span className="text-[10px] font-bold text-emerald-700 uppercase">Settled to Date</span>
                    <p className="text-2xl font-black text-emerald-700 mt-1">{activeChild.termFeePaid} ETB</p>
                  </div>
                  <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
                    <span className="text-[10px] font-bold text-amber-700 uppercase">Outstanding Balance</span>
                    <p className="text-2xl font-black text-amber-700 mt-1">{activeChild.termFeeDue} ETB</p>
                  </div>
                </div>

                {/* Breakdown Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border border-slate-200">
                    <thead className="bg-slate-50 text-slate-700 border-b border-slate-200 font-bold">
                      <tr>
                        <th className="py-2.5 px-3">Item Description</th>
                        <th className="py-2.5 px-3">Due Date (E.C.)</th>
                        <th className="py-2.5 px-3 text-right">Invoiced Amount</th>
                        <th className="py-2.5 px-3 text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="py-3 px-3 font-semibold text-slate-900">Term 1 Regular Tuition</td>
                        <td className="py-3 px-3 text-slate-600">Tikimt 30, 2017</td>
                        <td className="py-3 px-3 text-right font-mono font-bold">
                          {activeChild.id === 'ch-1' ? '3,500 ETB' : '3,200 ETB'}
                        </td>
                        <td className="py-3 px-3 text-center">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              activeChild.termFeeDue === 0
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {activeChild.termFeeDue === 0 ? 'PAID' : 'DUE'}
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3 font-semibold text-slate-900">Term 1 School Bus Route #04</td>
                        <td className="py-3 px-3 text-slate-600">Meskerem 30, 2017</td>
                        <td className="py-3 px-3 text-right font-mono font-bold">1,200 ETB</td>
                        <td className="py-3 px-3 text-center">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                            PAID
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3 font-semibold text-slate-900">Laboratory & Technology Practical Access</td>
                        <td className="py-3 px-3 text-slate-600">Meskerem 30, 2017</td>
                        <td className="py-3 px-3 text-right font-mono font-bold">
                          {activeChild.id === 'ch-1' ? '400 ETB' : '300 ETB'}
                        </td>
                        <td className="py-3 px-3 text-center">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                            PAID
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ===================================================================
              MODULE 8: PAYMENT HISTORY (VIEW PAYMENT HISTORY)
              =================================================================== */}
          {activeTab === 'PAYMENT_HISTORY' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      {locale === 'am' ? 'የተከፈሉ ሂሳቦች ታሪክ' : 'Payment History & Official Receipts'}
                    </h3>
                    <p className="text-xs text-slate-500">
                      Verified transaction receipts via Telebirr and Commercial Bank of Ethiopia (CBE)
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {paymentHistory.map((item, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Receipt className="h-4 w-4 text-emerald-600 shrink-0" />
                          <span className="font-mono font-bold text-xs text-slate-900">{item.ref}</span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                            {item.status}
                          </span>
                        </div>
                        <span className="text-sm font-black text-emerald-700">{item.amount}</span>
                      </div>

                      <p className="text-xs text-slate-800 font-semibold">{item.studentName}</p>
                      <p className="text-xs text-slate-600">{item.items}</p>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-[11px] text-slate-500">
                        <span>Paid: {item.date} via <strong>{item.channel}</strong></span>
                        <button
                          onClick={() => alert(`Receipt #${item.ref} downloaded as PDF`)}
                          className="font-bold text-amber-700 hover:underline"
                        >
                          Download Receipt PDF →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ===================================================================
              MODULE 9: TEACHER COMMUNICATION (COMMUNICATE WITH AUTHORIZED TEACHERS)
              =================================================================== */}
          {activeTab === 'TEACHER_COMM' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Compose Message Form */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                <h3 className="font-bold text-slate-900 text-sm">
                  {locale === 'am' ? 'ለመምህራን መልእክት ላክ' : `Message Authorized Teacher for ${activeChild.name}`}
                </h3>

                <form onSubmit={handleSendMessage} className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Authorized Teacher
                    </label>
                    <select
                      value={selectedTeacher}
                      onChange={(e) => setSelectedTeacher(e.target.value)}
                      className="w-full text-xs rounded-lg border border-slate-300 p-2 font-bold"
                    >
                      {activeChild.id === 'ch-1' ? (
                        <>
                          <option value="Ato Girma Wolde">Ato Girma Wolde (Homeroom & Math)</option>
                          <option value="Teacher Birhanu Kebede">Teacher Birhanu Kebede (Physics)</option>
                          <option value="W/ro Tigist Mengistu">W/ro Tigist Mengistu (Chemistry)</option>
                        </>
                      ) : (
                        <>
                          <option value="W/ro Tigist Alemu">W/ro Tigist Alemu (Homeroom & Civics)</option>
                          <option value="Ato Yohannes Bekele">Ato Yohannes Bekele (Mathematics)</option>
                          <option value="Teacher Birhanu Kebede">Teacher Birhanu Kebede (Physics)</option>
                        </>
                      )}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Reason / Category</label>
                    <select
                      value={messageReason}
                      onChange={(e) => setMessageReason(e.target.value)}
                      className="w-full text-xs rounded-lg border border-slate-300 p-2 font-semibold"
                    >
                      <option value="Absence Notification / Sick Leave">Absence Notification / Sick Leave</option>
                      <option value="Academic Performance Inquiry">Academic Performance Inquiry</option>
                      <option value="Homework / Assignment Question">Homework / Assignment Question</option>
                      <option value="Parent-Teacher Meeting Request">Parent-Teacher Meeting Request</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Message Text</label>
                    <textarea
                      rows={4}
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      placeholder="Enter detailed message to instructor..."
                      className="w-full text-xs rounded-lg border border-slate-300 p-2 focus:outline-none focus:border-amber-500"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-bold text-xs shadow-sm transition-colors"
                  >
                    Send Message to Instructor
                  </button>
                </form>

                {messageSent && (
                  <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span>Message delivered to {selectedTeacher}’s portal!</span>
                  </div>
                )}
              </div>

              {/* Message Thread History */}
              <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                <h3 className="font-bold text-slate-900 text-sm">
                  {locale === 'am' ? 'የመልእክቶች ታሪክ' : 'Conversation History'}
                </h3>

                <div className="space-y-3">
                  {messagesThread.map((msg) => (
                    <div key={msg.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-slate-900">{msg.sender} → {msg.recipient}</span>
                        <span className="text-[10px] text-slate-500">{msg.date}</span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed font-medium">{msg.text}</p>
                      <span className="text-[10px] text-emerald-700 font-bold block pt-1 border-t border-slate-200">
                        Status: {msg.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ===================================================================
              MODULE 10: ANNOUNCEMENTS (VIEW ANNOUNCEMENTS)
              =================================================================== */}
          {activeTab === 'ANNOUNCEMENTS' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                <h3 className="font-bold text-slate-900 text-base">
                  {locale === 'am' ? 'የትምህርት ቤት ማስታወቂያዎች' : 'Official School Bulletins & Circulars'}
                </h3>

                <div className="space-y-4">
                  {announcementsList.map((ann) => (
                    <div key={ann.id} className="p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <h4 className="font-bold text-sm text-slate-900">{ann.title}</h4>
                        <span className="text-[11px] text-slate-500 font-medium">{ann.date}</span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed font-medium">{ann.content}</p>
                      <p className="text-[11px] text-slate-500 pt-2 border-t border-slate-200">
                        Issued by: <strong>{ann.department}</strong>
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ===================================================================
              MODULE 11: NOTIFICATIONS (RECEIVE NOTIFICATIONS)
              =================================================================== */}
          {activeTab === 'NOTIFICATIONS' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900 text-base">
                    {locale === 'am' ? 'የቀጥታ ማሳወቂያዎች' : 'Real-Time Ward & Campus Alerts'}
                  </h3>
                  <button
                    onClick={markAllNotificationsRead}
                    className="text-xs font-bold text-amber-700 hover:underline"
                  >
                    Mark All as Read
                  </button>
                </div>

                <div className="space-y-2.5">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`p-3.5 rounded-xl border flex items-start justify-between gap-3 ${
                        n.read ? 'bg-slate-50 border-slate-200 opacity-80' : 'bg-amber-50/70 border-amber-200'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-xs text-slate-900">{n.title}</h4>
                          {!n.read && (
                            <span className="h-2 w-2 rounded-full bg-amber-600 inline-block" />
                          )}
                        </div>
                        <p className="text-xs text-slate-700">{n.body}</p>
                        <span className="text-[10px] text-slate-500 block">{n.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ===================================================================
              MODULE 12: EVENTS (VIEW SCHOOL EVENTS)
              =================================================================== */}
          {activeTab === 'EVENTS' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                <h3 className="font-bold text-slate-900 text-base">
                  {locale === 'am' ? 'የትምህርት ዓመቱ ሁነቶች' : 'Academic Year 2017 E.C. School Milestones'}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {schoolEvents.map((ev, i) => (
                    <div key={i} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-slate-900">{ev.title}</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">
                          {ev.category}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-amber-700">{ev.date}</p>
                      <p className="text-[11px] text-slate-500">Venue / Location: {ev.venue}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* =========================================================================
          TELEBIRR INSTANT PAYMENT MODAL
          ========================================================================= */}
      {telebirrOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-scaleUp">
            {/* Telebirr Brand Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="h-10 w-10 rounded-xl bg-[#005CB9] flex items-center justify-center text-white font-black text-sm shadow-xs">
                  TB
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-sm">Telebirr SuperApp Gateway</h3>
                  <p className="text-[11px] text-slate-500">Menelik II Secondary School Bursar Merchant</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setTelebirrOpen(false);
                  setTelebirrStep('INPUT');
                }}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {telebirrStep === 'INPUT' && (
              <div className="space-y-4">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div className="flex justify-between text-xs text-slate-600">
                    <span>Student:</span>
                    <strong className="text-slate-900">Blen Bikila Worku (Grade 10-C)</strong>
                  </div>
                  <div className="flex justify-between text-xs text-slate-600">
                    <span>Invoice Purpose:</span>
                    <strong className="text-slate-900">Term 1 Tuition Settlement</strong>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-slate-900 pt-1 border-t border-slate-200">
                    <span>Amount Due:</span>
                    <span className="text-emerald-700 font-extrabold">3,200.00 ETB</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Telebirr Registered Mobile Number
                  </label>
                  <input
                    type="tel"
                    value={telebirrPhone}
                    onChange={(e) => setTelebirrPhone(e.target.value)}
                    placeholder="09XXXXXXXX"
                    className="w-full text-xs font-mono font-bold rounded-lg border border-slate-300 p-2.5 focus:border-[#005CB9] focus:outline-none"
                  />
                  <p className="text-[11px] text-slate-500 mt-1">
                    A USSD push prompt will be dispatched to your phone to confirm with your Telebirr PIN.
                  </p>
                </div>

                <button
                  onClick={handlePayTelebirr}
                  className="w-full py-3 rounded-xl bg-[#005CB9] hover:bg-[#004A99] text-white font-extrabold text-xs shadow-md transition-all"
                >
                  Confirm & Dispatch Telebirr Prompt (3,200 ETB)
                </button>
              </div>
            )}

            {telebirrStep === 'PROCESSING' && (
              <div className="py-8 text-center space-y-3">
                <div className="h-10 w-10 border-3 border-[#005CB9] border-t-transparent rounded-full animate-spin mx-auto" />
                <h4 className="font-bold text-sm text-slate-900">Dispatching Telebirr USSD Request...</h4>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  Please enter your 4-digit Telebirr PIN on your mobile phone to approve 3,200.00 ETB.
                </p>
              </div>
            )}

            {telebirrStep === 'SUCCESS' && (
              <div className="text-center space-y-4 py-2">
                <div className="h-14 w-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-base">Payment Completed Successfully!</h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Transaction Reference: <span className="font-mono font-bold text-slate-800">{transactionRef}</span>
                  </p>
                </div>
                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-900 font-medium">
                  3,200 ETB has been credited to Menelik II Secondary School Bursar account. An official receipt has been issued.
                </div>
                <button
                  onClick={() => {
                    setTelebirrOpen(false);
                    setTelebirrStep('INPUT');
                  }}
                  className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs"
                >
                  Done & Close Receipt
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
