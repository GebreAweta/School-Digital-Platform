import React from 'react';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  Calendar,
  Clock,
  CheckSquare,
  FileText,
  Award,
  DollarSign,
  Receipt,
  Library,
  AlertTriangle,
  CalendarDays,
  FileCode,
  BarChart3,
  TrendingUp,
  ShieldCheck,
  Settings,
  Bell,
  MessageSquare,
  Grid,
  Heart,
  UserCheck,
  Building2,
  Lock,
  Layers,
  Sparkles,
  User,
  Shield,
  FileCheck,
  FileSpreadsheet,
} from 'lucide-react';

export interface NavItem {
  title: string;
  titleAm: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
  badgeColor?: 'primary' | 'success' | 'amber' | 'rose';
  exact?: boolean;
}

export interface NavSection {
  sectionTitle?: string;
  sectionTitleAm?: string;
  items: NavItem[];
}

export interface DashboardSidebarConfig {
  id: 'admin' | 'teacher' | 'student' | 'parent' | 'portal' | 'settings';
  nameEn: string;
  nameAm: string;
  subtitleEn: string;
  subtitleAm: string;
  badgeEn: string;
  badgeAm: string;
  badgeColor: string;
  icon: React.ElementType;
  sections: NavSection[];
}

// 1. ADMINISTRATOR & LEADERSHIP SIDEBAR
export const ADMIN_SIDEBAR_CONFIG: DashboardSidebarConfig = {
  id: 'admin',
  nameEn: 'School Administration',
  nameAm: 'የትምህርት ቤት አስተዳደር',
  subtitleEn: 'Menelik II Secondary & Prep.',
  subtitleAm: 'ዳግማዊ ምኒልክ 2ኛ ደረጃና መሰናዶ',
  badgeEn: 'Admin Suite',
  badgeAm: 'አስተዳደር ክፍል',
  badgeColor: 'bg-primary-50 text-primary-700 border-primary-200',
  icon: Building2,
  sections: [
    {
      sectionTitle: 'Executive Cockpit',
      sectionTitleAm: 'ዋና አመራር',
      items: [
        { title: 'Executive Overview', titleAm: 'አጠቃላይ እይታ', href: '/admin', icon: LayoutDashboard, exact: true },
        { title: 'Statutory Reports', titleAm: 'የስታቲስቲክስ ሪፖርቶች', href: '/admin/reports', icon: BarChart3 },
        { title: 'Longitudinal Analytics', titleAm: 'የትምህርት ትንተና', href: '/admin/analytics', icon: TrendingUp },
        { title: 'Forensic Audit Logs', titleAm: 'የስርዓት ኦዲት መዝገብ', href: '/admin/audit-logs', icon: ShieldCheck },
      ],
    },
    {
      sectionTitle: 'Academic Operations',
      sectionTitleAm: 'አካዳሚክ አስተዳደር',
      items: [
        { title: 'Academic Years', titleAm: 'የትምህርት ዘመናት', href: '/admin/academic-years', icon: Calendar },
        { title: 'Terms & Semesters', titleAm: 'ሴሚስተሮች', href: '/admin/terms', icon: Clock },
        { title: 'Classes & Sections', titleAm: 'ክፍሎችና ሴክሽኖች', href: '/admin/classes', icon: Grid },
        { title: 'Subjects Registry', titleAm: 'የትምህርት ዓይነቶች', href: '/admin/subjects', icon: BookOpen },
        { title: 'Master Timetable', titleAm: 'ዋና የክፍለ ጊዜ ሰንጠረዥ', href: '/admin/timetable', icon: CalendarDays },
      ],
    },
    {
      sectionTitle: 'People & Admissions',
      sectionTitleAm: 'ተማሪዎችና መምህራን',
      items: [
        { title: 'Students Directory', titleAm: 'የተማሪዎች ማውጫ', href: '/admin/students', icon: GraduationCap, badge: '1,420' },
        { title: 'New Admission (Fayda)', titleAm: 'አዲስ ምዝገባ (ፋይዳ)', href: '/admin/students/new', icon: Sparkles },
        { title: 'Bulk Student Import', titleAm: 'በጅምላ መመዝገቢያ', href: '/admin/students/import', icon: FileSpreadsheet },
        { title: 'Teachers Directory', titleAm: 'የመምህራን ማውጫ', href: '/admin/teachers', icon: Users, badge: '68' },
        { title: 'Faculty Induction', titleAm: 'አዲስ መምህር ቅጥር', href: '/admin/teachers/new', icon: UserCheck },
      ],
    },
    {
      sectionTitle: 'Attendance & Welfare',
      sectionTitleAm: 'ክትትልና ዲሲፕሊን',
      items: [
        { title: 'Daily Attendance', titleAm: 'የዕለት መገኘት', href: '/admin/attendance', icon: CheckSquare },
        { title: 'Rapid Roll-Call Grid', titleAm: 'ፈጣን የመገኘት ሰንጠረዥ', href: '/admin/attendance/grid', icon: Grid, badge: 'Live' },
        { title: 'Discipline Incidents', titleAm: 'የስነ-ምግባር ክትትል', href: '/admin/discipline', icon: AlertTriangle },
      ],
    },
    {
      sectionTitle: 'Exams & Evaluations',
      sectionTitleAm: 'ፈተናዎችና ውጤቶች',
      items: [
        { title: 'Examination Sessions', titleAm: 'የፈተና ክፍለ-ጊዜዎች', href: '/admin/examinations', icon: FileCheck },
        { title: 'Master Broadsheet', titleAm: 'ዋና የውጤት ዝርዝር', href: '/admin/results', icon: Award },
        { title: 'Ministry Report Cards', titleAm: 'የትምህርት ካርዶች', href: '/admin/report-cards', icon: FileText },
        { title: 'Continuous Assessment', titleAm: 'ተከታታይ ምዘናዎች', href: '/admin/assignments', icon: CheckSquare },
      ],
    },
    {
      sectionTitle: 'Finance & Resources',
      sectionTitleAm: 'ፋይናንስና ሀብት',
      items: [
        { title: 'Finance Cockpit', titleAm: 'የፋይናንስ ማዕከል', href: '/admin/finance', icon: DollarSign },
        { title: 'Fee Tariffs', titleAm: 'የክፍያ ተመኖች', href: '/admin/finance/fees', icon: FileText },
        { title: 'Payment Reconciliation', titleAm: 'የክፍያ ማስታረቂያ', href: '/admin/finance/payments', icon: DollarSign, badge: 'Telebirr' },
        { title: 'Official E-Receipts', titleAm: 'ኤሌክትሮኒክ ደረሰኞች', href: '/admin/finance/receipts', icon: Receipt },
        { title: 'Library Catalog', titleAm: 'ቤተ-መጽሐፍት', href: '/admin/library', icon: Library },
        { title: 'Curricular Vault', titleAm: 'የትምህርት ሰነዶች', href: '/admin/learning-materials', icon: BookOpen },
        { title: 'Campus Events', titleAm: 'የት/ቤት ሁነቶች', href: '/admin/events', icon: CalendarDays },
        { title: 'Policy Documents', titleAm: 'መመሪያዎችና ደንቦች', href: '/admin/documents', icon: FileCode },
      ],
    },
    {
      sectionTitle: 'Communications & System',
      sectionTitleAm: 'መልእክቶችና ቅንብሮች',
      items: [
        { title: 'School Broadcasts', titleAm: 'የት/ቤት ማስታወቂያዎች', href: '/admin/announcements', icon: Bell },
        { title: 'Alerts Center', titleAm: 'የማሳወቂያ ማዕከል', href: '/admin/notifications', icon: Bell },
        { title: 'Guardian Messaging', titleAm: 'የወላጅ መልእክቶች', href: '/admin/messages', icon: MessageSquare },
        { title: 'School Settings', titleAm: 'የት/ቤት ቅንብሮች', href: '/admin/settings', icon: Settings },
      ],
    },
  ],
};

// 2. TEACHER & HOMEROOM SIDEBAR
export const TEACHER_SIDEBAR_CONFIG: DashboardSidebarConfig = {
  id: 'teacher',
  nameEn: 'Faculty & Instruction',
  nameAm: 'መምህራን እና ትምህርት ክፍሎች',
  subtitleEn: 'Teacher Birhanu Kebede • Physics',
  subtitleAm: 'መምህር ብርሃኑ ከበደ • ፊዚክስ',
  badgeEn: 'Secondary Faculty',
  badgeAm: '2ኛ ደረጃ መምህር',
  badgeColor: 'bg-sky-50 text-sky-700 border-sky-200',
  icon: Award,
  sections: [
    {
      sectionTitle: 'Instruction & Classes',
      sectionTitleAm: 'ማስተማርና ክፍሎች',
      items: [
        { title: 'Dashboard', titleAm: 'ዳሽቦርድ', href: '/portal/teacher?tab=dashboard', icon: LayoutDashboard, exact: true },
        { title: 'Assigned Classes', titleAm: 'የተመደቡ ክፍሎች', href: '/portal/teacher?tab=assigned_classes', icon: Users, badge: '3 Sections' },
        { title: 'Assigned Subjects', titleAm: 'የተመደቡ ትምህርቶች', href: '/portal/teacher?tab=assigned_subjects', icon: BookOpen },
        { title: 'Attendance', titleAm: 'መገኘት', href: '/portal/teacher?tab=attendance', icon: CheckSquare },
        { title: 'Timetable', titleAm: 'የክፍለ-ጊዜ ሰሌዳ', href: '/portal/teacher?tab=timetable', icon: Clock },
      ],
    },
    {
      sectionTitle: 'Assessment & Marks',
      sectionTitleAm: 'ምዘናና ውጤቶች',
      items: [
        { title: 'Grade Entry', titleAm: 'ውጤት መዝገብ', href: '/portal/teacher?tab=grade_entry', icon: FileSpreadsheet },
        { title: 'Examination Management', titleAm: 'የፈተና አስተዳደር', href: '/portal/teacher?tab=exam_management', icon: Award },
        { title: 'Assignments', titleAm: 'የቤት ሥራዎች', href: '/portal/teacher?tab=assignments', icon: FileText, badge: '3 Active' },
        { title: 'Grading', titleAm: 'ውጤት አሰጣጥ', href: '/portal/teacher?tab=grading', icon: FileCheck, badge: '3 Pending', badgeColor: 'amber' },
        { title: 'Performance Analytics', titleAm: 'የትምህርት ትንተና', href: '/portal/teacher?tab=analytics', icon: BarChart3 },
      ],
    },
    {
      sectionTitle: 'Resources & Community',
      sectionTitleAm: 'መርጃዎችና ማሳወቂያዎች',
      items: [
        { title: 'Feedback', titleAm: 'አስተያየትና ምክር', href: '/portal/teacher?tab=feedback', icon: MessageSquare },
        { title: 'Learning Materials', titleAm: 'የትምህርት መርጃዎች', href: '/portal/teacher?tab=materials', icon: Library },
        { title: 'Announcements', titleAm: 'ማስታወቂያዎች', href: '/portal/teacher?tab=announcements', icon: Bell },
      ],
    },
  ],
};

// 3. STUDENT SIDEBAR
export const STUDENT_SIDEBAR_CONFIG: DashboardSidebarConfig = {
  id: 'student',
  nameEn: 'Student Learner Portal',
  nameAm: 'የተማሪ መማሪያ ፖርታል',
  subtitleEn: 'Abebe Bikila Worku • Grade 11-A',
  subtitleAm: 'አበበ ቢቂላ ወርቁ • ክፍል 11-ሀ',
  badgeEn: 'Grade 11 Natural Science',
  badgeAm: '11ኛ ክፍል የተፈጥሮ ሳይንስ',
  badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  icon: GraduationCap,
  sections: [
    {
      sectionTitle: 'Academic Operations',
      sectionTitleAm: 'አካዳሚክ ክፍሎች',
      items: [
        { title: 'Dashboard', titleAm: 'ዋና ገጽ', href: '/portal/student?tab=dashboard', icon: LayoutDashboard, exact: true },
        { title: 'Timetable', titleAm: 'የክፍለ ጊዜ ሰንጠረዥ', href: '/portal/student?tab=timetable', icon: Clock, badge: '7 Periods' },
        { title: 'Subjects', titleAm: 'የትምህርት አይነቶች', href: '/portal/student?tab=subjects', icon: BookOpen, badge: '7 Active' },
        { title: 'Teachers', titleAm: 'መምህራን', href: '/portal/student?tab=teachers', icon: Users, badge: 'Faculty' },
      ],
    },
    {
      sectionTitle: 'Coursework & Grades',
      sectionTitleAm: 'ስራዎችና ውጤቶች',
      items: [
        { title: 'Assignments', titleAm: 'የቤት ስራዎች', href: '/portal/student?tab=assignments', icon: CheckSquare, badge: '2 Due', badgeColor: 'amber' },
        { title: 'Submissions', titleAm: 'የተረከቡ ስራዎች', href: '/portal/student?tab=submissions', icon: FileCheck, badge: '3 Graded' },
        { title: 'Grades', titleAm: 'ውጤት እና ደረጃ', href: '/portal/student?tab=grades', icon: Award, badge: '84.6%' },
        { title: 'Attendances', titleAm: 'የመገኘት መዝገብ', href: '/portal/student?tab=attendance', icon: CalendarDays, badge: '98.4%' },
      ],
    },
    {
      sectionTitle: 'Materials & Updates',
      sectionTitleAm: 'መርጃዎችና ማሳወቂያዎች',
      items: [
        { title: 'Learning Materials', titleAm: 'የትምህርት መርጃዎች', href: '/portal/student?tab=materials', icon: Library, badge: '6 PDFs' },
        { title: 'Announcements', titleAm: 'ማስታወቂያዎች', href: '/portal/student?tab=announcements', icon: Bell, badge: 'New' },
        { title: 'Report Card', titleAm: 'የትምህርት ካርድ', href: '/portal/student?tab=report_card', icon: FileSpreadsheet },
        { title: 'School Events', titleAm: 'የት/ቤት ሁነቶች', href: '/portal/student?tab=events', icon: Calendar },
      ],
    },
  ],
};

// 4. PARENT & GUARDIAN SIDEBAR
export const PARENT_SIDEBAR_CONFIG: DashboardSidebarConfig = {
  id: 'parent',
  nameEn: 'Guardian Portal',
  nameAm: 'የወላጅ ፖርታል',
  subtitleEn: 'W/ro Almaz Tefera • 2 Wards',
  subtitleAm: 'ወ/ሮ አልማዝ ተፈራ • 2 ልጆች',
  badgeEn: 'Parent Portal',
  badgeAm: 'የወላጅ ማዕከል',
  badgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
  icon: Heart,
  sections: [
    {
      sectionTitle: 'Family Overview',
      sectionTitleAm: 'የቤተሰብ ማጠቃለያ',
      items: [
        { title: 'Guardian Cockpit', titleAm: 'ዋና ገጽ', href: '/parent', icon: LayoutDashboard, exact: true },
        { title: 'Enrolled Wards', titleAm: 'የልጆቼ ዝርዝር', href: '/parent/children', icon: Users, badge: '2 Students' },
      ],
    },
    {
      sectionTitle: 'Financials & Obligations',
      sectionTitleAm: 'ክፍያዎች',
      items: [
        { title: 'Tuition Fees & Pay', titleAm: 'የትምህርት ክፍያና ቴሌብር', href: '/parent/fees', icon: DollarSign, badge: 'Telebirr/CBE' },
        { title: 'PTA & School Events', titleAm: 'የወላጅ ስብሰባዎችና ሁነቶች', href: '/parent/events', icon: CalendarDays },
      ],
    },
    {
      sectionTitle: 'Direct Dialogue',
      sectionTitleAm: 'መልእክትና ግንኙነት',
      items: [
        { title: 'Homeroom Teacher Chat', titleAm: 'ከመምህራን ጋር ውይይት', href: '/parent/messages', icon: MessageSquare, badge: '1' },
        { title: 'Attendance & Alerts', titleAm: 'የመገኘት ማሳወቂያዎች', href: '/parent/notifications', icon: Bell },
      ],
    },
  ],
};

// 5. PORTALS DIRECTORY SIDEBAR
export const PORTAL_SIDEBAR_CONFIG: DashboardSidebarConfig = {
  id: 'portal',
  nameEn: 'All Portals Hub',
  nameAm: 'ሁሉም ፖርታሎች',
  subtitleEn: 'EduNexus Ethiopia Multi-Role',
  subtitleAm: 'የተጠቃሚዎች ማውጫ',
  badgeEn: 'Role Directory',
  badgeAm: 'የሚናዎች ዝርዝር',
  badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
  icon: Layers,
  sections: [
    {
      sectionTitle: 'Institutional Leadership',
      sectionTitleAm: 'አመራርና አስተዳደር',
      items: [
        { title: 'Portals Directory', titleAm: 'የፖርታሎች ማውጫ', href: '/portal', icon: Layers, exact: true },
        { title: 'Executive Leadership', titleAm: 'ዋና አመራር (ርዕሰ-መምህር)', href: '/portal/leadership', icon: Shield },
        { title: 'Academic Coordination', titleAm: 'የትምህርት አስተባባሪ', href: '/portal/academics', icon: BookOpen },
        { title: 'School Administration', titleAm: 'አስተዳዳሪ ፖርታል', href: '/portal/admin', icon: Building2 },
        { title: 'Finance & Tuition Desk', titleAm: 'ፋይናንስና ሂሳብ ሹም', href: '/portal/finance', icon: DollarSign },
      ],
    },
    {
      sectionTitle: 'Academic Community',
      sectionTitleAm: 'የማስተማር ማህበረሰብ',
      items: [
        { title: 'Teacher & Faculty Portal', titleAm: 'የመምህራን ፖርታል', href: '/portal/teacher', icon: Award },
        { title: 'Student Learner Portal', titleAm: 'የተማሪ ፖርታል', href: '/portal/student', icon: GraduationCap },
        { title: 'Parent Guardian Portal', titleAm: 'የወላጅ ፖርታል', href: '/portal/parent', icon: Heart },
      ],
    },
  ],
};

// 6. SETTINGS & SECURITY SIDEBAR
export const SETTINGS_SIDEBAR_CONFIG: DashboardSidebarConfig = {
  id: 'settings',
  nameEn: 'Settings & Security',
  nameAm: 'ቅንብሮችና ደህንነት',
  subtitleEn: 'User Profile & Preferences',
  subtitleAm: 'የግል መረጃና ቅንብሮች',
  badgeEn: 'Account Suite',
  badgeAm: 'የመለያ ቅንብሮች',
  badgeColor: 'bg-slate-100 text-slate-700 border-slate-300',
  icon: Settings,
  sections: [
    {
      sectionTitle: 'Account & Identity',
      sectionTitleAm: 'የግል መለያ',
      items: [
        { title: 'User Profile', titleAm: 'የግል መረጃዬ', href: '/profile', icon: User, exact: true },
        { title: 'Security & Active Sessions', titleAm: 'ደህንነትና ክፍለ-ጊዜዎች', href: '/settings/security', icon: Lock },
        { title: 'Notification Rules', titleAm: 'የማሳወቂያ ምርጫዎች', href: '/settings/notifications', icon: Bell },
        { title: 'System Configuration', titleAm: 'የስርዓት ቅንብሮች', href: '/admin/settings', icon: Settings },
      ],
    },
  ],
};
