'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  GraduationCap,
  Calendar,
  CreditCard,
  BookOpen,
  Users,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Globe,
  Layers,
  BarChart3,
  Award,
  Bus,
  Clock,
  ChevronRight,
  Menu,
  X,
  FileCheck,
  HelpCircle,
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  Laptop,
  Check,
  ChevronDown,
  Compass,
  Cpu,
  UserCheck,
  HeartHandshake,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import {
  gregorianToEthiopian,
  formatEthiopianDate,
  ETHIOPIAN_MONTH_NAMES_EN,
  ETHIOPIAN_MONTH_NAMES_AM,
} from '@edunexus/shared';

export default function LandingPage() {
  const { locale, toggleLocale } = useI18n();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedRoleGroup, setSelectedRoleGroup] = useState<'leadership' | 'teachers' | 'students' | 'finance'>('leadership');
  const [selectedStream, setSelectedStream] = useState<'natural' | 'social'>('natural');
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  // Calculate live Ethiopian date
  const todayEth = useMemo(() => {
    const today = new Date();
    const eth = gregorianToEthiopian(today);
    const monthName = locale === 'am' ? ETHIOPIAN_MONTH_NAMES_AM[eth.month - 1] : ETHIOPIAN_MONTH_NAMES_EN[eth.month - 1];
    return {
      formatted: formatEthiopianDate(eth, locale),
      short: `${monthName} ${eth.day}, ${eth.year} ${locale === 'am' ? 'ዓ.ም.' : 'E.C.'}`,
      eth,
    };
  }, [locale]);

  const isAm = locale === 'am';

  const roleCategories = [
    {
      id: 'leadership',
      label: isAm ? 'የትምህርት ቤት አመራር' : 'School Leadership',
      roles: isAm
        ? ['ርዕሰ-መምህር', 'ምክትል ርዕሰ-መምህር', 'የትምህርት አስተባባሪ', 'አስተዳዳሪ']
        : ['Principals', 'Vice Principals', 'Academic Coordinators', 'School Admins'],
      description: isAm
        ? 'የተሟላ የትምህርት ቤት ቁጥጥር፣ የአካዳሚክ ካላንደር ማዋቀር፣ የሰራተኞች ምደባ እና አጠቃላይ የውጤት ትንተና።'
        : 'Holistic multi-campus governance, academic calendar configuration, staff allocation, and institutional analytics.',
      highlights: isAm
        ? [
            'የተሟላ የትምህርት ቤት እና ካምፓስ አስተዳደር',
            'የመምህራን እና ክፍለ-ጊዜዎች ድልድል',
            'የተማሪዎች ቅበላ እና የክፍል ምደባ ታሪክ',
            'የፈተና ውጤት መቆለፊያ እና ኦዲት ቁጥጥር',
          ]
        : [
            'Multi-campus tenant configuration & governance',
            'Teacher subject & section workload balancing',
            'Enrolment & historical section tracking',
            'Tamper-evident mark-locking & compliance audit',
          ],
    },
    {
      id: 'teachers',
      label: isAm ? 'መምህራን' : 'Faculty & Teachers',
      roles: isAm
        ? ['የትምህርት መምህራን', 'የክፍል ኃላፊ መምህራን']
        : ['Subject Instructors', 'Homeroom Class Teachers'],
      description: isAm
        ? 'ቀላል የዕለታዊ ክትትል ምዝገባ፣ የፈተና እና የቤት ሥራ ውጤቶች ማስገቢያ፣ እና የትምህርት ሚኒስቴር ማስተማሪያ ዕቅዶች።'
        : 'Streamlined period attendance, 70/30 MoE continuous assessments, homework distribution, and AI lesson planners.',
      highlights: isAm
        ? [
            'በአንድ ንክኪ የሚሞላ የክፍል መገኘት (Roll-Call)',
            'የፈተና፣ የፈተና ውጤት እና የክፍል ሥራ ምዝገባ',
            'በኢትዮጵያ ስርአተ-ትምህርት የተደገፈ የትምህርት ዕቅድ አዘጋጅ (AI)',
            'ከወላጆች ጋር የቀጥታ የኤስኤምኤስ እና የውስጥ መልእክት መገናኛ',
          ]
        : [
            'One-click homeroom & period roll-call',
            'Continuous assessment (quizzes, tests, mid & final)',
            'Socratic AI lesson planner matching MoE syllabus',
            'Direct SMS & portal notices to guardians',
          ],
    },
    {
      id: 'students',
      label: isAm ? 'ተማሪዎች እና ወላጆች' : 'Students & Parents',
      roles: isAm
        ? ['የ9-12ኛ ክፍል ተማሪዎች', 'ወላጆች እና አሳዳጊዎች']
        : ['Grades 9–12 Learners', 'Parents & Guardians'],
      description: isAm
        ? 'የውጤት ካርድ፣ የጊዜ ሰሌዳ፣ የቤት ሥራዎች እና የልጆች ዕለታዊ የትምህርት ክትትል በቴሌብር ክፍያ የተሟላ።'
        : 'Live report cards, weekly period timetables, homework tracking, absence alerts, and instant Telebirr tuition payments.',
      highlights: isAm
        ? [
            'ዲጂታል የውጤት ካርድ እና ደረጃ ማሳወቂያ',
            'የዕለታዊ ክፍለ-ጊዜ የሰሌዳ ሰንጠረዥ',
            'በቴሌብር እና በቻፓ የቀጥታ የትምህርት ክፍያ',
            'የጠፉ እና የቀሩ ቀናት አፋጣኝ የስልክ መልእክት',
          ]
        : [
            'Instant digital grade cards with semester ranking',
            'Real-time period clash-free timetable viewer',
            'One-touch tuition payments via Telebirr & Chapa',
            'Instant SMS alerts on unexcused absences',
          ],
    },
    {
      id: 'finance',
      label: isAm ? 'ፋይናንስ እና አገልግሎቶች' : 'Finance & Operations',
      roles: isAm
        ? ['የሂሳብ ሹም', 'የቤተ-መጽሐፍት ባለሙያ', 'የትራንስፖርት ኃላፊ', 'አማካሪ']
        : ['Accountants / Bursars', 'Librarians', 'Transport Managers', 'Counselors'],
      description: isAm
        ? 'የዲጂታል ክፍያ ማስታረቂያ፣ የቤተ-መጽሐፍት መጽሐፍ ዝውውር እና የተማሪዎች የትምህርት ቤት አውቶቡስ አስተዳደር።'
        : 'Automated payment reconciliations, ISBN library book circulation, student bus route manifests, and student counseling.',
      highlights: isAm
        ? [
            'ራስ-ሰር የቴሌብር ክፍያ ማረጋገጫ እና ደረሰኝ',
            'የመማሪያ መጽሐፍት ምዝገባ እና ክትትል',
            'የተማሪዎች የትራንስፖርት መስመሮች እና አውቶቡሶች',
            'ምስጢራዊ የተማሪዎች የማማከር መዝገቦች',
          ]
        : [
            'Automated Telebirr payment webhooks & receipts',
            'ISBN catalog, copy barcoding & lending tracking',
            'Bus fleet routes, drivers & student assignments',
            'Confidential PII student welfare counseling logs',
          ],
    },
  ];

  const faqs = [
    {
      q: isAm
        ? 'EduNexus ከኢትዮጵያ የትምህርት ሚኒስቴር (MoE) ስርአተ-ትምህርት ጋር ይጣጣማል?'
        : 'Does EduNexus comply with the Ethiopian Ministry of Education (MoE) standards?',
      a: isAm
        ? 'አዎ! EduNexus የተዘጋጀው በተለይ ለኢትዮጵያ 2ኛ ደረጃ እና መሰናዶ ትምህርት ቤቶች (ከ9ኛ እስከ 12ኛ ክፍል) ነው። የ70/30 የፈተና ምዘና ስሌት፣ የተፈጥሮ ሳይንስ እና ማህበራዊ ሳይንስ የዥረት ምደባ፣ እንዲሁም የኢትዮጵያ ካላንደርን ሙሉ በሙሉ ያሟላል።'
        : 'Yes, absolutely. EduNexus is purpose-engineered for Ethiopian Secondary & Preparatory Schools (Grades 9–12). It natively supports the standard 70/30 continuous assessment framework, Grade 11-12 Natural Science vs Social Science stream division, and regional/national exam readiness.',
    },
    {
      q: isAm
        ? 'የኢትዮጵያ ዘመን አቆጣጠር (Ge\'ez Calendar) እንዴት ይሰራል?'
        : 'How does the Ethiopian Ge\'ez Calendar work across the system?',
      a: isAm
        ? 'EduNexus ባለሁለት አቅጣጫ የቀን መቁጠሪያ ሥርዓት አለው። መረጃዎች በዓለም አቀፉ (Gregorian) ሥርዓት በታማኝነት ሲቀመጡ፤ ለተጠቃሚው በሙሉ በኢትዮጵያ ዘመን አቆጣጠር ከመስከረም እስከ ጳጉሜ (የዘመን መለወጫ እና የዓመተ ሉቃስ/ዮሐንስ የቀን ስሌቶችን ጨምሮ) ያቀርባል።'
        : 'EduNexus employs a dual-calendar engine: all canonical database records are stored in temporal UTC/Gregorian format for bulletproof international synchronization, while presentation, date pickers, timetables, and report cards render seamlessly in Ge\'ez Ethiopian calendar format (including Pagume leap year math).',
    },
    {
      q: isAm
        ? 'ወላጆች የትምህርት ክፍያ በቴሌብር መክፈል ይችላሉ?'
        : 'Can parents pay school fees directly using Telebirr and Chapa?',
      a: isAm
        ? 'አዎ! ስርዓቱ ከኢትዮ ቴሌኮም ቴሌብር (Telebirr) እና ከቻፓ (Chapa) ጋር በቀጥታ የተገናኘ ነው። ወላጆች በስልካቸው ክፍያ ሲፈጽሙ ወዲያውኑ ዲጂታል ደረሰኝ ይደርሳቸዋል፤ የትምህርት ቤቱ የሂሳብ ክፍልም ያለእጅ ንክኪ የተረጋገጠ የሂሳብ ሪፖርት ያገኛል።'
        : 'Yes. EduNexus features built-in gateway integration for Telebirr (Ethio Telecom Mobile Money) and Chapa. Parents receive instant digital receipts and SMS confirmation, while school bursars eliminate cash handling with automated reconciliation.',
    },
    {
      q: isAm
        ? 'ኢንተርኔት በማይኖርበት ጊዜ ወይም ዝቅተኛ ሲሆን ይሰራል?'
        : 'Does it support low-bandwidth environments and intermittent internet?',
      a: isAm
        ? 'አዎ! ስርዓቱ የተገነባው በኢትዮጵያ ባሉ ተጨባጭ ሁኔታዎች ላይ ተመስርቶ ነው። ፈጣን እና አነስተኛ ዳታ የሚወስዱ ገጾች አሉት፤ እንዲሁም የሞባይል አፕሊኬሽኑ ከመስመር ውጭ (Offline) የመገኘት ምዝገባን በማከናወን ኢንተርኔት ሲገኝ ራስ-ሰር ያመሳስላል።'
        : 'Yes. Designed specifically for low-bandwidth environments, the web application delivers ultra-compact page bundles, responsive mobile rendering down to 360px screens, and offline roll-call synchronization.',
    },
    {
      q: isAm
        ? 'ትምህርት ቤታችንን እንዴት ማስመዝገብ እና ማስጀመር እንችላለን?'
        : 'How do we onboard our school onto EduNexus Ethiopia?',
      a: isAm
        ? 'የትምህርት ቤቱ አስተዳዳሪ በደቂቃዎች ውስጥ ካምፓሶችን፣ የክፍል ደረጃዎችን (9-12)፣ እና መምህራንን መመዝገብ ይችላል። በኤክሴል (Excel/CSV) ተማሪዎችን በአንድ ጊዜ ማስገባት ይቻላል።'
        : 'School administrators can onboard within minutes. You can configure campuses, generate Grades 9–12 sections, bulk-import students and teachers via CSV/Excel, and generate branded login credentials.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950 overflow-x-hidden">
      {/* Ethiopian Tricolor Accent Ribbon */}
      <div className="h-1.5 w-full flex fixed top-0 left-0 right-0 z-50">
        <div className="h-full w-1/3 bg-emerald-600 shadow-sm" />
        <div className="h-full w-1/3 bg-amber-400 shadow-sm" />
        <div className="h-full w-1/3 bg-red-600 shadow-sm" />
      </div>

      {/* Sticky Header */}
      <header className="sticky top-1.5 z-40 bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-3.5 group">
            <div className="h-11 w-11 rounded-xl bg-gradient-to-tr from-emerald-600 to-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-950/60 ring-1 ring-emerald-400/30 group-hover:scale-105 transition-transform">
              <GraduationCap className="h-6 w-6 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-xl tracking-tight text-white group-hover:text-emerald-400 transition-colors">
                  EduNexus
                </span>
                <span className="text-[10px] font-black uppercase tracking-widest bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 px-1.5 py-0.5 rounded font-mono shadow-sm">
                  ETHIOPIA
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">
                {isAm ? 'የሁለተኛ እና መሰናዶ ትምህርት ቤት ፖርታል' : 'Secondary & Preparatory Platform'}
              </p>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300">
            <a href="#features" className="hover:text-emerald-400 transition-colors">
              {isAm ? 'ዋና ዋና ገጽታዎች' : 'Features'}
            </a>
            <a href="#roles" className="hover:text-emerald-400 transition-colors">
              {isAm ? 'ለ14ቱ ሚናዎች' : 'Solutions by Role'}
            </a>
            <a href="#curriculum" className="hover:text-emerald-400 transition-colors">
              {isAm ? 'ስርአተ-ትምህርት (MoE)' : 'Curriculum & Streams'}
            </a>
            <a href="#payments" className="hover:text-emerald-400 transition-colors">
              {isAm ? 'ቴሌብር ክፍያ' : 'Telebirr & Finance'}
            </a>
            <a href="#faq" className="hover:text-emerald-400 transition-colors">
              {isAm ? 'ጥያቄና መልስ' : 'FAQ'}
            </a>
          </nav>

          {/* Right Header Actions */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Live Ethiopian Calendar Date Badge */}
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 shadow-inner">
              <Calendar className="h-3.5 w-3.5 text-amber-400" />
              <span className="font-semibold text-emerald-400">{todayEth.short}</span>
            </div>

            {/* Language Toggle */}
            <button
              onClick={toggleLocale}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-800 bg-slate-900/90 hover:bg-slate-800 text-xs font-semibold text-slate-200 transition-all hover:border-slate-700"
              title="Switch language between English and Amharic"
            >
              <Globe className="h-3.5 w-3.5 text-amber-400" />
              <span>{isAm ? 'English' : 'አማርኛ'}</span>
            </button>

            {/* Sign In */}
            <Link
              href="/login"
              className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:text-white hover:bg-slate-800/80 transition-all"
            >
              {isAm ? 'ግባ' : 'Sign In'}
            </Link>

            {/* Launch Demo / Portal CTA */}
            <Link
              href="/login"
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white shadow-md shadow-emerald-950/50 hover:shadow-emerald-900/40 transition-all"
            >
              <span>{isAm ? 'ወደ ፖርታል ግባ' : 'Open Portal'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={toggleLocale}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-xs font-bold text-amber-400"
            >
              {isAm ? 'EN' : 'አማ'}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="sm:hidden bg-slate-900/95 border-b border-slate-800 px-4 py-5 space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs text-slate-400">{isAm ? 'የዛሬ ቀን' : 'Today'}:</span>
              <span className="text-xs font-bold text-emerald-400">{todayEth.short}</span>
            </div>
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-slate-300 py-1.5"
            >
              {isAm ? 'ዋና ዋና ገጽታዎች' : 'Features'}
            </a>
            <a
              href="#roles"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-slate-300 py-1.5"
            >
              {isAm ? 'ለ14ቱ ሚናዎች' : 'Solutions by Role'}
            </a>
            <a
              href="#curriculum"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-slate-300 py-1.5"
            >
              {isAm ? 'ስርአተ-ትምህርት (MoE)' : 'Curriculum & Streams'}
            </a>
            <a
              href="#payments"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-slate-300 py-1.5"
            >
              {isAm ? 'ቴሌብር ክፍያ' : 'Telebirr & Finance'}
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-slate-300 py-1.5"
            >
              {isAm ? 'ጥያቄና መልስ' : 'FAQ'}
            </a>
            <div className="pt-3 flex flex-col gap-2">
              <Link
                href="/login"
                className="w-full text-center py-2.5 rounded-lg bg-slate-800 text-sm font-bold text-slate-100"
              >
                {isAm ? 'ግባ' : 'Sign In'}
              </Link>
              <Link
                href="/login"
                className="w-full text-center py-2.5 rounded-lg bg-emerald-600 text-sm font-bold text-white shadow-md shadow-emerald-950"
              >
                {isAm ? 'ወደ ፖርታል ግባ' : 'Launch Demo Portal'}
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative pt-12 pb-24 md:pt-20 md:pb-32 overflow-hidden">
          {/* Subtle Background Glows */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-emerald-600/15 rounded-full blur-[140px] pointer-events-none" />
          <div className="absolute top-1/3 left-1/4 w-[400px] h-[350px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute top-1/2 right-1/4 w-[350px] h-[300px] bg-slate-800/40 rounded-full blur-[100px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* National Badge Eyebrow */}
            <div className="flex justify-center mb-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/30 text-xs font-semibold text-emerald-300 shadow-md backdrop-blur-md">
                <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>
                  {isAm
                    ? '🇪🇹 ለኢትዮጵያ 2ኛ ደረጃ እና መሰናዶ ትምህርት ቤቶች (ከ9–12ኛ ክፍል) የተዘጋጀ'
                    : '🇪🇹 Tailored for Ethiopian Secondary & Preparatory Schools (Grades 9–12)'}
                </span>
                <span className="text-amber-400 font-mono text-[11px] font-bold">2017 E.C.</span>
              </div>
            </div>

            {/* Hero Main Headline */}
            <div className="text-center max-w-4xl mx-auto space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.12]">
                {isAm ? (
                  <>
                    የትምህርት ቤቶን አስተዳደር{' '}
                    <span className="bg-gradient-to-r from-emerald-400 via-amber-300 to-emerald-300 bg-clip-text text-transparent">
                      በዘመናዊ ቴክኖሎጂ
                    </span>{' '}
                    ይቀይሩ
                  </>
                ) : (
                  <>
                    Next-Generation Operating Platform for{' '}
                    <span className="bg-gradient-to-r from-emerald-400 via-amber-300 to-emerald-300 bg-clip-text text-transparent">
                      Ethiopian Secondary Schools
                    </span>
                  </>
                )}
              </h1>

              <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed">
                {isAm
                  ? 'ከኢትዮጵያ ካላንደር (Ge\'ez)፣ ከቴሌብር ክፍያ ሥርዓት፣ ከትምህርት ሚኒስቴር 70/30 የፈተና ምዘና እና ከAI ረዳት ጋር የተዋሃደ አጠቃላይ የትምህርት ቤት ዲጂታል ማኔጅመንት።'
                  : 'Engineered for seamless institutional excellence: native Ge\'ez Ethiopian calendar synchronization, Telebirr digital fee collection, MoE continuous assessment frameworks, and Socratic AI curriculum assistance.'}
              </p>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/login"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white shadow-xl shadow-emerald-950/80 hover:shadow-emerald-900/50 flex items-center justify-center gap-3 transition-all transform hover:-translate-y-0.5"
                >
                  <Sparkles className="h-5 w-5 text-amber-300" />
                  <span>{isAm ? 'ግባና የራስህን ገጽ ክፈት' : 'Sign In to Your Workspace'}</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>

                <Link
                  href="/login"
                  className="w-full sm:w-auto px-7 py-4 rounded-xl text-base font-semibold bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-800 hover:border-slate-700 flex items-center justify-center gap-2 transition-all"
                >
                  <ShieldCheck className="h-5 w-5 text-emerald-400" />
                  <span>{isAm ? 'ወደ ሲስተሙ ይግቡ' : 'Sign In to School Portal'}</span>
                </Link>

                <a
                  href="http://localhost:4000/docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-4 rounded-xl text-xs font-mono font-semibold text-slate-400 hover:text-slate-200 bg-slate-950/60 border border-slate-800/80 hover:border-slate-700 flex items-center justify-center gap-1.5 transition-all"
                >
                  <Cpu className="h-4 w-4 text-amber-400" />
                  <span>Swagger API Docs</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              {/* Key Trust Highlights Strip */}
              <div className="pt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left border-t border-slate-800/80 mt-12">
                <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/60">
                  <div className="flex items-center gap-2 text-emerald-400 font-black text-2xl">
                    <span>14</span>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-800/60 text-emerald-300">
                      RBAC
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 font-medium">
                    {isAm ? 'ልዩ የሥራ ሚናዎች' : 'Distinct System Roles'}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/60">
                  <div className="flex items-center gap-2 text-amber-400 font-black text-2xl">
                    <span>9–12</span>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-amber-950/80 border border-amber-800/60 text-amber-300">
                      MoE
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 font-medium">
                    {isAm ? 'የ2ኛ ደረጃ እና መሰናዶ ክፍሎች' : 'Secondary & Preparatory'}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/60">
                  <div className="flex items-center gap-2 text-emerald-400 font-black text-2xl">
                    <span>100%</span>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-800/60 text-emerald-300">
                      Ge&apos;ez
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 font-medium">
                    {isAm ? 'የኢትዮጵያ ዘመን አቆጣጠር' : 'Ethiopian Calendar Sync'}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/60">
                  <div className="flex items-center gap-2 text-amber-400 font-black text-2xl">
                    <span>telebirr</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 font-medium">
                    {isAm ? 'የቴሌብር እና ቻፓ ክፍያ' : 'Instant Digital Tuition'}
                  </p>
                </div>
              </div>
            </div>

            {/* LIVE HERO SHOWCASE / DASHBOARD PREVIEW MOCKUP */}
            <div className="mt-14 relative max-w-5xl mx-auto">
              <div className="rounded-2xl p-1 bg-gradient-to-b from-slate-700 via-slate-800 to-slate-900 shadow-2xl shadow-emerald-950/40">
                <div className="rounded-[14px] bg-slate-900 border border-slate-800 p-4 sm:p-6 overflow-hidden">
                  {/* Mock Window Controls Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-red-500/80" />
                      <div className="h-3 w-3 rounded-full bg-amber-500/80" />
                      <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
                      <span className="ml-3 text-xs font-mono text-slate-400">
                        portal.edunexus.et/school/ENS-AA-001/dashboard
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-medium text-emerald-400 bg-emerald-950/80 border border-emerald-800/80 px-2 py-0.5 rounded">
                        ● System Active & Isolated
                      </span>
                    </div>
                  </div>

                  {/* Showcase 3-Column Preview Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Card 1: Live Academic Calendar & Period Tracker */}
                    <div className="rounded-xl bg-slate-950/80 border border-slate-800/80 p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="p-2 rounded-lg bg-emerald-950 border border-emerald-800/60 text-emerald-400">
                            <Clock className="h-4 w-4" />
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-white">
                              {isAm ? 'የክፍለ-ጊዜ መርሃግብር' : 'Current Period Matrix'}
                            </h4>
                            <p className="text-[10px] text-slate-400">Grade 11 Natural Science (A)</p>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold text-amber-400 bg-amber-950/60 px-1.5 py-0.5 rounded">
                          Period 4
                        </span>
                      </div>
                      <div className="space-y-1.5 text-xs">
                        <div className="p-2 rounded bg-slate-900 border border-slate-800 flex justify-between items-center">
                          <span className="text-slate-300 font-medium">Physics (Lab)</span>
                          <span className="text-emerald-400 text-[11px] font-semibold">T. Abebe K.</span>
                        </div>
                        <div className="p-2 rounded bg-slate-900 border border-slate-800 flex justify-between items-center">
                          <span className="text-slate-400">Next: Chemistry</span>
                          <span className="text-slate-400 text-[11px]">11:15 AM</span>
                        </div>
                      </div>
                      <div className="pt-1 flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800/60">
                        <span>{isAm ? 'መገኘት' : 'Attendance'}:</span>
                        <span className="text-emerald-400 font-bold">48 / 50 Present (96%)</span>
                      </div>
                    </div>

                    {/* Card 2: Student Grade & Assessment Matrix */}
                    <div className="rounded-xl bg-slate-950/80 border border-slate-800/80 p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="p-2 rounded-lg bg-amber-950 border border-amber-800/60 text-amber-400">
                            <BarChart3 className="h-4 w-4" />
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-white">
                              {isAm ? 'የትምህርት ውጤት (MoE 70/30)' : 'Continuous Assessment'}
                            </h4>
                            <p className="text-[10px] text-slate-400">Semester 1 Cumulative</p>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded">
                          Locked
                        </span>
                      </div>
                      <div className="space-y-2 text-xs">
                        <div>
                          <div className="flex justify-between text-[11px] mb-1">
                            <span className="text-slate-300">Mathematics</span>
                            <span className="text-emerald-400 font-bold">92.5%</span>
                          </div>
                          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-emerald-500 h-full rounded-full" style={{ width: '92.5%' }} />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-[11px] mb-1">
                            <span className="text-slate-300">Biology</span>
                            <span className="text-amber-400 font-bold">88.0%</span>
                          </div>
                          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-amber-400 h-full rounded-full" style={{ width: '88%' }} />
                          </div>
                        </div>
                      </div>
                      <div className="pt-1 flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800/60">
                        <span>{isAm ? 'ደረጃ' : 'Rank'}:</span>
                        <span className="text-amber-300 font-bold">2nd of 52 in Section</span>
                      </div>
                    </div>

                    {/* Card 3: Telebirr Instant Receipt Verification */}
                    <div className="rounded-xl bg-slate-950/80 border border-slate-800/80 p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="p-2 rounded-lg bg-blue-950 border border-blue-800/60 text-blue-400">
                            <CreditCard className="h-4 w-4" />
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-white">
                              {isAm ? 'የቴሌብር ዲጂታል ደረሰኝ' : 'Telebirr Payment'}
                            </h4>
                            <p className="text-[10px] text-slate-400">Txn: TB-2026-98124</p>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded">
                          Paid
                        </span>
                      </div>
                      <div className="p-2.5 rounded bg-slate-900 border border-slate-800 space-y-1 text-xs">
                        <div className="flex justify-between">
                          <span className="text-slate-400">{isAm ? 'የክፍያ ዓይነት' : 'Item'}:</span>
                          <span className="text-white font-medium">Semester 1 Tuition</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">{isAm ? 'መጠን' : 'Amount'}:</span>
                          <span className="text-emerald-400 font-bold">3,500.00 ETB</span>
                        </div>
                        <div className="flex justify-between text-[10px]">
                          <span className="text-slate-500">Method:</span>
                          <span className="text-slate-300">Telebirr SuperApp</span>
                        </div>
                      </div>
                      <div className="pt-1 flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800/60">
                        <span>SMS Receipt:</span>
                        <span className="text-emerald-400 font-bold">Delivered to Parent</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CORE PLATFORM PILLARS (FEATURES) */}
        <section id="features" className="py-20 bg-slate-900/60 border-y border-slate-800/80 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
              <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400 font-mono">
                {isAm ? 'የስርዓቱ ልዩ ጥንካሬዎች' : 'Platform Architecture'}
              </h2>
              <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {isAm
                  ? 'የኢትዮጵያን ተጨባጭ የትምህርት ቤት ፍላጎት ያማከለ'
                  : 'Purpose-Built for the Ethiopian Secondary School Ecosystem'}
              </p>
              <p className="text-slate-400 text-base">
                {isAm
                  ? 'ከአጠቃላይ የትምህርት አስተዳደር ጀምሮ እስከ ዝርዝር የፈተና እና የፋይናንስ ሥርዓት ድረስ።'
                  : 'From multi-tenant school governance down to granular period attendance and national curriculum streams.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Feature 1: Ge'ez Calendar */}
              <div className="rounded-2xl bg-slate-950 border border-slate-800/80 p-6 space-y-4 hover:border-emerald-500/40 transition-all group">
                <div className="h-12 w-12 rounded-xl bg-emerald-950/80 border border-emerald-800/60 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                  <Calendar className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                  {isAm ? 'የኢትዮጵያ ዘመን አቆጣጠር (Ge\'ez Engine)' : 'Dual-Calendar Ge\'ez Engine'}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {isAm
                    ? 'ከመስከረም እስከ ጳጉሜ ድረስ የዘመን መለወጫ እና የጳጉሜ 5/6 ቀናት ስሌትን የሚያካትት ሙሉ የቀን መቁጠሪያ።'
                    : 'Canonical UTC Gregorian storage with native Ethiopian Ge\'ez conversion, Pagume leap year arithmetic, and Ethiopian term schedules.'}
                </p>
                <div className="pt-2 text-xs text-emerald-400 font-semibold flex items-center gap-1">
                  <span>{isAm ? 'መስከረም 1 – ጳጉሜ 6 ሙሉ ሽፋን' : 'Full 13-Month MoE Calendar'}</span>
                </div>
              </div>

              {/* Feature 2: Telebirr & Chapa */}
              <div className="rounded-2xl bg-slate-950 border border-slate-800/80 p-6 space-y-4 hover:border-amber-500/40 transition-all group">
                <div className="h-12 w-12 rounded-xl bg-amber-950/80 border border-amber-800/60 flex items-center justify-center text-amber-400 group-hover:scale-105 transition-transform">
                  <CreditCard className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                  {isAm ? 'ቴሌብር እና ቻፓ ክፍያ' : 'Telebirr & Chapa Payment Gateway'}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {isAm
                    ? 'ወላጆች የትምህርት ክፍያዎችን በቴሌብር እና በባንክ ካርዶች በቀጥታ እንዲከፍሉ የሚያስችል ደህንነቱ አስተማማኝ ስርዓት።'
                    : 'Frictionless tuition fee schedules, invoice generation, Telebirr mobile money webhooks, and automated PDF receipt generation.'}
                </p>
                <div className="pt-2 text-xs text-amber-400 font-semibold flex items-center gap-1">
                  <span>{isAm ? 'ዜሮ የጥሬ ገንዘብ ስህተት' : 'Zero Cash-Handling Discrepancy'}</span>
                </div>
              </div>

              {/* Feature 3: MoE Curriculum & Streams */}
              <div className="rounded-2xl bg-slate-950 border border-slate-800/80 p-6 space-y-4 hover:border-emerald-500/40 transition-all group">
                <div className="h-12 w-12 rounded-xl bg-emerald-950/80 border border-emerald-800/60 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                  <BookOpen className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                  {isAm ? 'የ9-12ኛ ክፍል ስርአተ-ትምህርት' : 'MoE Stream Tracking (Grades 9-12)'}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {isAm
                    ? 'ከ9-10ኛ ክፍል አጠቃላይ ስርአተ-ትምህርት እና ከ11-12ኛ ክፍል የተፈጥሮ እና ማህበራዊ ሳይንስ የዥረት ምደባ።'
                    : 'Grade 9-10 general foundational curriculum + Grade 11-12 Natural Science and Social Science stream allocations.'}
                </p>
                <div className="pt-2 text-xs text-emerald-400 font-semibold flex items-center gap-1">
                  <span>{isAm ? 'የ70/30 የውጤት አሰጣጥ ስሌት' : 'Continuous 70/30 Assessment Model'}</span>
                </div>
              </div>

              {/* Feature 4: Socratic AI Curriculum Tutor */}
              <div className="rounded-2xl bg-slate-950 border border-slate-800/80 p-6 space-y-4 hover:border-purple-500/40 transition-all group">
                <div className="h-12 w-12 rounded-xl bg-purple-950/80 border border-purple-800/60 flex items-center justify-center text-purple-400 group-hover:scale-105 transition-transform">
                  <Sparkles className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
                  {isAm ? 'የAI ትምህርት ረዳት' : 'Socratic AI Educational Assistant'}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {isAm
                    ? 'በኢትዮጵያ ስርአተ-ትምህርት መማሪያ መጽሐፍት ላይ የተመሰረተ ለተማሪዎች አጋዥ እና ለመምህራን የትምህርት ዕቅድ አዘጋጅ።'
                    : 'Ministry-aligned generative AI assistant: Socratic question-based student tutor, automated teacher lesson planner, and bilingual parent summaries.'}
                </p>
                <div className="pt-2 text-xs text-purple-400 font-semibold flex items-center gap-1">
                  <span>{isAm ? 'በአማርኛ እና በእንግሊዝኛ' : 'Bilingual English & Amharic'}</span>
                </div>
              </div>

              {/* Feature 5: Multi-Tenant Zero-Trust Isolation */}
              <div className="rounded-2xl bg-slate-950 border border-slate-800/80 p-6 space-y-4 hover:border-emerald-500/40 transition-all group">
                <div className="h-12 w-12 rounded-xl bg-emerald-950/80 border border-emerald-800/60 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                  {isAm ? 'የተሟላ የዳታ ደህንነት እና ምስጢራዊነት' : 'Multi-Tenant Zero-Trust Security'}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {isAm
                    ? 'የትምህርት ቤቶች ዳታ ሙሉ በሙሉ የተከፋፈለ እና የተጠበቀ ነው። የተማሪዎች የግል መረጃዎች (PII) በከፍተኛ ጥበቃ ይጠበቃሉ።'
                    : 'Absolute multi-tenant row-level isolation, RBAC/ABAC guard hierarchy, PII masking for student health/welfare records, and immutable audit logs.'}
                </p>
                <div className="pt-2 text-xs text-emerald-400 font-semibold flex items-center gap-1">
                  <span>{isAm ? '14 የተፈተሹ ሚናዎች' : '14 Granular Role Enforcements'}</span>
                </div>
              </div>

              {/* Feature 6: Low-Bandwidth & Offline Sync */}
              <div className="rounded-2xl bg-slate-950 border border-slate-800/80 p-6 space-y-4 hover:border-amber-500/40 transition-all group">
                <div className="h-12 w-12 rounded-xl bg-amber-950/80 border border-amber-800/60 flex items-center justify-center text-amber-400 group-hover:scale-105 transition-transform">
                  <Laptop className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                  {isAm ? 'በዝቅተኛ ኢንተርኔት የሚሰራ (Optimized)' : 'Low-Bandwidth & Offline Resilient'}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {isAm
                    ? 'ቀላል እና ፈጣን የገጽ አቀራረብ። በሞባይል ስልኮች ላይ ያለምንም መቆራረጥ የሚሰራ እና ከመስመር ውጭ መረጃ የሚያስቀምጥ።'
                    : 'Super-compact payloads, aggressive HTTP caching, mobile-first responsiveness down to 360px screens, and offline write-queues.'}
                </p>
                <div className="pt-2 text-xs text-amber-400 font-semibold flex items-center gap-1">
                  <span>{isAm ? 'ለስልክ እና ለኮምፒዩተር ተስማሚ' : 'Works Smoothly on 3G Connections'}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SOLUTIONS BY ROLE (14 ROLES SHOWCASE) */}
        <section id="roles" className="py-20 bg-slate-950 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
              <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400 font-mono">
                {isAm ? '14 ልዩ የሥራ ሚናዎች' : '14 Specialized Stakeholder Roles'}
              </h2>
              <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {isAm ? 'ለሁሉም የትምህርት ቤቱ ማህበረሰብ የተዘጋጀ' : 'Engineered for Every School Stakeholder'}
              </p>
              <p className="text-slate-400 text-base">
                {isAm
                  ? 'ከስርዓት አስተዳዳሪዎች እስከ መምህራን፣ ተማሪዎች፣ ወላጆች እና የአውቶቡስ አሽከርካሪዎች ድረስ።'
                  : 'Tailored UX workflows for administrative executives, subject teachers, enrolled learners, guardians, and support staff.'}
              </p>
            </div>

            {/* Role Filter Tabs */}
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              {roleCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedRoleGroup(cat.id as any)}
                  className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                    selectedRoleGroup === cat.id
                      ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-950/60 ring-2 ring-emerald-400/40'
                      : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Active Role Content Card */}
            {(() => {
              const active = roleCategories.find((c) => c.id === selectedRoleGroup) || roleCategories[0];
              return (
                <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-10 max-w-4xl mx-auto shadow-xl">
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    {active.roles.map((r, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-amber-300 border border-slate-700 font-mono"
                      >
                        {r}
                      </span>
                    ))}
                  </div>

                  <p className="text-lg text-slate-200 mb-6 font-medium leading-relaxed">
                    {active.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-800">
                    {active.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-slate-400 font-medium">
                      {isAm ? 'ለዚህ ሚና የተዘጋጀውን ፖርታል ይመልከቱ' : 'Explore authenticated role experience:'}
                    </span>
                    <Link
                      href="/login"
                      className="inline-flex items-center gap-2 text-sm font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
                    >
                      <span>{isAm ? 'የሙከራ ገጽ ክፈት' : 'Access Role Workflows'}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })()}
          </div>
        </section>

        {/* CURRICULUM & STREAM DIVISION (GRADES 9–12) */}
        <section id="curriculum" className="py-20 bg-slate-900/60 border-y border-slate-800/80 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
              <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400 font-mono">
                {isAm ? 'የትምህርት ሚኒስቴር ስርአተ-ትምህርት' : 'MoE Curriculum Framework'}
              </h2>
              <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {isAm
                  ? 'ከ9ኛ እስከ 12ኛ ክፍል: የተፈጥሮ እና ማህበራዊ ሳይንስ ዥረቶች'
                  : 'Grades 9–12: Natural & Social Science Stream Tracking'}
              </p>
              <p className="text-slate-400 text-base">
                {isAm
                  ? 'በ11ኛ እና 12ኛ ክፍል ተማሪዎች ወደ ተፈጥሮ ሳይንስ እና ማህበራዊ ሳይንስ ሲመደቡ ትክክለኛ የትምህርት ዓይነቶች እና የፈተና መዝገብ ይያዛል።'
                  : 'Automatic curriculum segregation for preparatory streams, national university entrance readiness, and continuous mark management.'}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* Natural Science Card */}
              <div
                onClick={() => setSelectedStream('natural')}
                className={`cursor-pointer rounded-2xl p-6 sm:p-8 transition-all border ${
                  selectedStream === 'natural'
                    ? 'bg-slate-900 border-emerald-500 shadow-xl shadow-emerald-950/60 ring-1 ring-emerald-500/50'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-400 flex items-center justify-center">
                      <Cpu className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {isAm ? 'የተፈጥሮ ሳይንስ ዥረት' : 'Natural Science Stream'}
                      </h3>
                      <p className="text-xs text-slate-400">Preparatory (Grades 11–12)</p>
                    </div>
                  </div>
                  {selectedStream === 'natural' && (
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-950 border border-emerald-800 px-2.5 py-1 rounded-full">
                      {isAm ? 'የተመረጠ' : 'Selected'}
                    </span>
                  )}
                </div>

                <p className="text-sm text-slate-300 mb-5 leading-relaxed">
                  {isAm
                    ? 'የፊዚክስ፣ ኬሚስትሪ፣ ባዮሎጂ፣ ከፍተኛ ሒሳብ እና ቴክኒካል ድሮዊንግ የትምህርት ክፍለ-ጊዜዎች እና የላብራቶሪ ምደባ።'
                    : 'Curriculum configuration for Engineering, Medicine, and Physical Science aspirants with laboratory period assignments.'}
                </p>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between p-2.5 rounded bg-slate-950/80 border border-slate-800">
                    <span className="font-semibold text-slate-200">Physics, Chemistry, Biology</span>
                    <span className="text-emerald-400 font-mono font-bold">Theory + Lab</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded bg-slate-950/80 border border-slate-800">
                    <span className="font-semibold text-slate-200">Advanced Mathematics</span>
                    <span className="text-emerald-400 font-mono font-bold">5 Periods / Week</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded bg-slate-950/80 border border-slate-800">
                    <span className="font-semibold text-slate-200">Technical Drawing / IT</span>
                    <span className="text-emerald-400 font-mono font-bold">Applied Practice</span>
                  </div>
                </div>
              </div>

              {/* Social Science Card */}
              <div
                onClick={() => setSelectedStream('social')}
                className={`cursor-pointer rounded-2xl p-6 sm:p-8 transition-all border ${
                  selectedStream === 'social'
                    ? 'bg-slate-900 border-amber-500 shadow-xl shadow-amber-950/60 ring-1 ring-amber-500/50'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-amber-950 border border-amber-800 text-amber-400 flex items-center justify-center">
                      <Compass className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {isAm ? 'የማህበራዊ ሳይንስ ዥረት' : 'Social Science Stream'}
                      </h3>
                      <p className="text-xs text-slate-400">Preparatory (Grades 11–12)</p>
                    </div>
                  </div>
                  {selectedStream === 'social' && (
                    <span className="text-xs font-bold text-amber-400 bg-amber-950 border border-amber-800 px-2.5 py-1 rounded-full">
                      {isAm ? 'የተመረጠ' : 'Selected'}
                    </span>
                  )}
                </div>

                <p className="text-sm text-slate-300 mb-5 leading-relaxed">
                  {isAm
                    ? 'የኢኮኖሚክስ፣ ጂኦግራፊ፣ ታሪክ፣ አጠቃላይ ቢዝነስ እና ማህበራዊ ሳይንስ ትምህርቶች አጠቃላይ አደረጃጀት።'
                    : 'Dedicated subject allocations for Economics, Geography, Ethiopian History, Business, and Social Studies.'}
                </p>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between p-2.5 rounded bg-slate-950/80 border border-slate-800">
                    <span className="font-semibold text-slate-200">Economics & Business Education</span>
                    <span className="text-amber-400 font-mono font-bold">4 Periods / Week</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded bg-slate-950/80 border border-slate-800">
                    <span className="font-semibold text-slate-200">Ethiopian & World History</span>
                    <span className="text-amber-400 font-mono font-bold">Core Syllabus</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded bg-slate-950/80 border border-slate-800">
                    <span className="font-semibold text-slate-200">Geography & Social Research</span>
                    <span className="text-amber-400 font-mono font-bold">Field Study Ready</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TELEBIRR & CHAPA PAYMENT INTEGRATION */}
        <section id="payments" className="py-20 bg-slate-950 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Column: Description & Benefits */}
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/60 border border-amber-800/80 text-xs font-semibold text-amber-300">
                  <CreditCard className="h-3.5 w-3.5 text-amber-400" />
                  <span>{isAm ? 'የዲጂታል ክፍያ ሥርዓት' : 'National Digital Payments'}</span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                  {isAm ? (
                    <>
                      የትምህርት ክፍያን በቴሌብር{' '}
                      <span className="text-amber-400">በቀላሉ እና በደህንነት</span> ይሰብስቡ
                    </>
                  ) : (
                    <>
                      Effortless Fee Collection via{' '}
                      <span className="text-amber-400">Telebirr & Chapa</span>
                    </>
                  )}
                </h2>

                <p className="text-base text-slate-300 leading-relaxed">
                  {isAm
                    ? 'ወላጆች በባንክ ረጅም ሰልፍ ሳይቆሙ በቴሌብር እና በሞባይል ባንኪንግ በሰከንዶች ውስጥ ይከፍላሉ። ትምህርት ቤቱም ወዲያውኑ የተረጋገጠ ዲጂታል ደረሰኝ ያገኛል።'
                    : 'Eliminate bank lines, lost paper bank slips, and cash reconciliation headaches. Parents settle tuition, lab fees, and transport subscriptions directly via Telebirr or Chapa with instant cryptographic verification.'}
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-3 text-sm text-slate-200">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
                    <span>
                      {isAm
                        ? 'ራስ-ሰር የቴሌብር ዌብሁክ (Instant Webhook Reconciliation)'
                        : 'Instant webhook verification linked directly to student invoice records'}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-200">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
                    <span>
                      {isAm
                        ? 'ወዲያውኑ በስልክ የሚላክ የኤስኤምኤስ ደረሰኝ ማረጋገጫ'
                        : 'Real-time parent SMS confirmation with official Ethiopian fiscal receipt number'}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-200">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
                    <span>
                      {isAm
                        ? 'የተማሪ የክፍያ ሁኔታ (የተከፈለ፣ ያልተከፈለ፣ የዘገየ) በግልጽ ማሳወቂያ'
                        : 'Clear fee status tracking: Paid, Partial, and Overdue with graceful grace periods'}
                    </span>
                  </div>
                </div>

                <div className="pt-4">
                  <Link
                    href="/fees"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold shadow-lg shadow-amber-950/60 transition-all"
                  >
                    <span>{isAm ? 'የክፍያ ሞጁሉን ይመልከቱ' : 'Explore Finance & Billing'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Visual Telebirr Payment Card Mock */}
              <div className="relative">
                <div className="rounded-2xl bg-gradient-to-tr from-slate-900 to-slate-800 border border-slate-700/80 p-6 sm:p-8 shadow-2xl space-y-6">
                  {/* Brand Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-700">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-amber-400 flex items-center justify-center font-black text-slate-950 text-sm">
                        tb
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">Telebirr Checkout</h4>
                        <p className="text-[11px] text-slate-400">Ethio Telecom Payment Gateway</p>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/80 px-2 py-1 rounded border border-emerald-800">
                      LIVE GATEWAY
                    </span>
                  </div>

                  {/* Payment Details Box */}
                  <div className="bg-slate-950/80 rounded-xl border border-slate-800 p-4 space-y-3">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">{isAm ? 'ትምህርት ቤት' : 'School'}:</span>
                      <span className="text-white font-medium">Menelik II Secondary School</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">{isAm ? 'የተማሪ ስም' : 'Student'}:</span>
                      <span className="text-white font-medium">Yonas Bekele (Grade 10B)</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">{isAm ? 'ክፍለ-ጊዜ' : 'Academic Term'}:</span>
                      <span className="text-white font-medium">Semester 1 (2017 E.C.)</span>
                    </div>
                    <div className="pt-2 border-t border-slate-800 flex justify-between items-baseline">
                      <span className="text-xs text-slate-300 font-bold">{isAm ? 'ጠቅላላ ክፍያ' : 'Total Amount'}:</span>
                      <span className="text-xl font-black text-amber-400">3,500.00 ETB</span>
                    </div>
                  </div>

                  {/* Quick Action Button Demo */}
                  <div className="p-3 rounded-lg bg-emerald-950/40 border border-emerald-800/60 flex items-center gap-3 text-xs text-emerald-300">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span>
                      {isAm
                        ? 'ክፍያው ሲጠናቀቅ ለትምህርት ቤቱ መዝገብ ወዲያውኑ ጸድቆ ይሰየማል።'
                        : 'Webhooks instantly confirm transaction and unlock official digital receipts.'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FREQUENTLY ASKED QUESTIONS (FAQ) */}
        <section id="faq" className="py-20 bg-slate-900/60 border-t border-slate-800/80 relative">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-14">
              <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400 font-mono">
                {isAm ? 'የተለመዱ ጥያቄዎች' : 'FAQ'}
              </h2>
              <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {isAm ? 'ተደጋግመው የሚጠየቁ ጥያቄዎች' : 'Frequently Asked Questions'}
              </p>
              <p className="text-slate-400 text-base">
                {isAm
                  ? 'ስለ EduNexus አሰራር፣ የኢትዮጵያ ካላንደር እና ክፍያዎች ማወቅ የሚፈልጉት ነገር ሁሉ'
                  : 'Everything you need to know about EduNexus Ethiopia platform implementation'}
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => {
                const isOpen = activeFaq === index;
                return (
                  <div
                    key={index}
                    className="rounded-xl bg-slate-950 border border-slate-800 overflow-hidden transition-colors"
                  >
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : index)}
                      className="w-full text-left p-5 flex items-center justify-between gap-4 hover:bg-slate-900/50 transition-colors"
                    >
                      <span className="text-base font-bold text-white">{faq.q}</span>
                      <ChevronDown
                        className={`h-5 w-5 text-emerald-400 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="p-5 pt-0 text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 mt-2">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* BOTTOM CALL TO ACTION */}
        <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-900 relative text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="h-16 w-16 mx-auto rounded-2xl bg-gradient-to-tr from-emerald-600 to-amber-500 flex items-center justify-center text-white shadow-xl shadow-emerald-950">
              <GraduationCap className="h-9 w-9 text-slate-950" />
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              {isAm
                ? 'ትምህርት ቤቶን ዛሬውኑ ወደ ዲጂታል ያሸጋግሩ'
                : 'Experience the Future of Ethiopian School Operations Today'}
            </h2>

            <p className="text-slate-300 text-base max-w-2xl mx-auto leading-relaxed">
              {isAm
                ? 'ያለ ምንም ቅድመ ሁኔታ የሙከራ ፖርታሉን ይክፈቱ እና 14ቱንም ሚናዎች፣ የውጤት ካርዶችን እና የጊዜ ሰሌዳውን በተግባር ይሞክሩ።'
                : 'Test drive all 14 roles, explore student admission custody workflows, period roll-call, and live Telebirr billing in our sandbox environment.'}
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/login"
                className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl shadow-emerald-950 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
              >
                <span>{isAm ? 'ግባና ጀምር' : 'Sign In to Portal'}</span>
                <ArrowRight className="h-5 w-5" />
              </Link>

              <Link
                href="/login"
                className="w-full sm:w-auto px-7 py-4 rounded-xl text-base font-semibold bg-slate-900 text-slate-200 border border-slate-800 hover:border-slate-700 flex items-center justify-center gap-2 transition-all"
              >
                <span>{isAm ? 'የሰራተኛ እና የተማሪ መግቢያ' : 'Staff & Student Login'}</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Brand Column */}
            <div className="space-y-4 md:col-span-1">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-bold">
                  <GraduationCap className="h-5 w-5 text-amber-300" />
                </div>
                <span className="text-lg font-bold text-white tracking-tight">EduNexus Ethiopia</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                {isAm
                  ? 'ለኢትዮጵያ 2ኛ ደረጃ እና መሰናዶ ትምህርት ቤቶች (ከ9-12ኛ ክፍል) የተዘጋጀ ሁለገብ ዲጂታል መድረክ።'
                  : 'Comprehensive secondary & preparatory school operating system built specifically for the Ethiopian educational context.'}
              </p>
              <div className="flex items-center gap-2 text-xs text-amber-400 font-mono">
                <span>2017 E.C. (2024–2025 G.C.)</span>
              </div>
            </div>

            {/* Quick Links Column */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3">
                {isAm ? 'ፈጣን ማገናኛዎች' : 'Platform Modules'}
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/portal" className="hover:text-emerald-400 transition-colors">
                    {isAm ? 'የሚና መግቢያዎች' : 'Role Portals'}
                  </Link>
                </li>
                <li>
                  <Link href="/students" className="hover:text-emerald-400 transition-colors">
                    {isAm ? 'የተማሪዎች መዝገብ' : 'Student Records & Admissions'}
                  </Link>
                </li>
                <li>
                  <Link href="/grades" className="hover:text-emerald-400 transition-colors">
                    {isAm ? 'የፈተና ውጤት እና ሪፖርት' : 'Grades & Report Cards'}
                  </Link>
                </li>
                <li>
                  <Link href="/timetable" className="hover:text-emerald-400 transition-colors">
                    {isAm ? 'የክፍለ-ጊዜ ሰሌዳ' : 'Timetable Matrix'}
                  </Link>
                </li>
                <li>
                  <Link href="/fees" className="hover:text-emerald-400 transition-colors">
                    {isAm ? 'የቴሌብር ክፍያ' : 'Fees & Telebirr Invoicing'}
                  </Link>
                </li>
                <li>
                  <Link href="/ai-assistant" className="hover:text-emerald-400 transition-colors">
                    {isAm ? 'የAI ትምህርት ረዳት' : 'Socratic AI Tutor'}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Technical & API Column */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3">
                {isAm ? 'ቴክኖሎጂ እና ኤፒአይ' : 'Developer & API'}
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <a
                    href="http://localhost:4000/docs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-emerald-400 transition-colors flex items-center gap-1.5"
                  >
                    <span>Swagger REST API</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a
                    href="http://localhost:4000/api/v1/health"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-emerald-400 transition-colors"
                  >
                    {isAm ? 'የስርዓት ጤና ምርመራ' : 'API Health Check'}
                  </a>
                </li>
                <li>
                  <Link href="/admin/schools" className="hover:text-emerald-400 transition-colors">
                    {isAm ? 'የካምፓስ አስተዳደር' : 'Multi-Campus Tenancy'}
                  </Link>
                </li>
                <li>
                  <Link href="/admin/users" className="hover:text-emerald-400 transition-colors">
                    {isAm ? 'የተጠቃሚዎች ደህንነት' : 'RBAC Access Control'}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Regional & National Office */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3">
                {isAm ? 'አድራሻ እና ድጋፍ' : 'Support & Region'}
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Addis Ababa, Arada Sub-City, Ethiopia</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-amber-400 shrink-0" />
                  <span>+251 11 122 3344</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>support@edunexus.et</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright & National Disclaimer */}
          <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>
              © {todayEth.eth.year} E.C. (2026 G.C.) EduNexus Ethiopia. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <span>Ethiopian MoE Curriculum Aligned</span>
              <span>•</span>
              <span>Telebirr Integrated</span>
              <span>•</span>
              <span>Ge&apos;ez Calendar Enabled</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
