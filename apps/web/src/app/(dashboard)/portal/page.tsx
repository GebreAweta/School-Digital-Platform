'use client';

import React from 'react';
import Link from 'next/link';
import {
  GraduationCap,
  Users,
  BookOpen,
  CreditCard,
  Shield,
  Layers,
  Award,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  School,
  Calendar,
  Lock,
  ExternalLink,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { useRoleStore, UserRole, ROLE_PORTAL_PATHS } from '@/lib/role-store';

interface PortalCard {
  id: string;
  titleEn: string;
  titleAm: string;
  href: string;
  roles: UserRole[];
  roleBadges: string[];
  icon: React.ElementType;
  color: string;
  bgColor: string;
  borderColor: string;
  descriptionEn: string;
  descriptionAm: string;
  highlights: { en: string; am: string }[];
}

const PORTALS_LIST: PortalCard[] = [
  {
    id: 'student',
    titleEn: 'Student Learner Portal',
    titleAm: 'የተማሪ መግቢያ ፖርታል',
    href: '/portal/student',
    roles: ['STUDENT'],
    roleBadges: ['STUDENT'],
    icon: GraduationCap,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/20',
    borderColor: 'border-emerald-200 hover:border-emerald-500',
    descriptionEn: 'Daily class timetables, continuous assessment marks, homework submissions, and digital student ID card.',
    descriptionAm: 'የዕለት የክፍለ-ጊዜ ሰሌዳ፣ ተከታታይ ምዘናዎች፣ የቤት ሥራ ማስረከቢያ እና ዲጂታል የተማሪ መታወቂያ።',
    highlights: [
      { en: '7-Period Daily Schedule', am: 'የ7 ክፍለ-ጊዜ ዕለታዊ የጊዜ ሰሌዳ' },
      { en: 'Continuous Assessment Marks', am: 'የትምህርት ውጤቶችና ተከታታይ ምዘና' },
      { en: 'Digital Student QR Pass', am: 'ዲጂታል የተማሪ መታወቂያ ካርድ' },
    ],
  },
  {
    id: 'parent',
    titleEn: 'Parent & Guardian Portal',
    titleAm: 'የወላጅና አሳዳጊ መግቢያ ፖርታል',
    href: '/portal/parent',
    roles: ['PARENT'],
    roleBadges: ['PARENT'],
    icon: Users,
    color: 'text-amber-600',
    bgColor: 'bg-amber-50 dark:bg-amber-950/20',
    borderColor: 'border-amber-200 hover:border-amber-500',
    descriptionEn: 'Multi-child tracking, real-time campus gate & bus arrival notifications, report cards, and Telebirr fee checkout.',
    descriptionAm: 'የልጆች ክትትል፣ የቀን መግቢያና የአውቶቡስ መድረሻ ማሳወቂያ፣ የውጤት ካርድ እና በቴሌብር ክፍያ።',
    highlights: [
      { en: 'Multi-Child Switcher', am: 'የበርካታ ልጆች መረጃ መመልከቻ' },
      { en: 'Gate & Bus Arrival Feed', am: 'የግቢ መግቢያና አውቶቡስ መረጃ' },
      { en: 'Instant Telebirr Settlement', am: 'በቴሌብር ፈጣን ክፍያ መፈጸሚያ' },
    ],
  },
  {
    id: 'teacher',
    titleEn: 'Teacher & Homeroom Portal',
    titleAm: 'የመምህራን እና ክፍል ኃላፊ ፖርታል',
    href: '/portal/teacher',
    roles: ['TEACHER', 'CLASS_TEACHER'],
    roleBadges: ['TEACHER', 'CLASS_TEACHER'],
    icon: BookOpen,
    color: 'text-sky-600',
    bgColor: 'bg-sky-50 dark:bg-sky-950/20',
    borderColor: 'border-sky-200 hover:border-sky-500',
    descriptionEn: 'Class timetables, interactive continuous assessment mark entry grid, section morning roll-call, and assignments.',
    descriptionAm: 'የትምህርት ሰሌዳ፣ በይነተገናኝ የውጤት መመዝገቢያ ሠንጠረዥ፣ የጠዋት የክፍል መገኘት እና የቤት ሥራ።',
    highlights: [
      { en: 'Mark Entry Grid with Auto-Grades', am: 'ውጤት መመዝገቢያ ከደረጃ ስሌት ጋር' },
      { en: '1-Click Morning Roll Call', am: 'ፈጣን የጠዋት የክፍል መገኘት ምዝገባ' },
      { en: 'Assignment & Homework Manager', am: 'የቤት ሥራና ፕሮጀክት ማስተዳደሪያ' },
    ],
  },
  {
    id: 'finance',
    titleEn: 'Finance & Bursar Portal',
    titleAm: 'የፋይናንስና የክፍያ ፖርታል',
    href: '/portal/finance',
    roles: ['ACCOUNTANT'],
    roleBadges: ['ACCOUNTANT'],
    icon: CreditCard,
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-50 dark:bg-indigo-950/20',
    borderColor: 'border-indigo-200 hover:border-indigo-500',
    descriptionEn: 'Tuition collection analytics, live Telebirr & CBE transaction feed, bank slip reconciliation, and official receipts.',
    descriptionAm: 'የትምህርት ክፍያ ትንታኔ፣ የቴሌብርና ንግድ ባንክ ዝውውሮች፣ የባንክ ደረሰኝ ማረጋገጫ እና ደረሰኝ መስጫ።',
    highlights: [
      { en: 'Live Gateway Transactions', am: 'የቴሌብርና ንግድ ባንክ ክፍያ መዝገብ' },
      { en: 'Bank Slip Reconciliation', am: 'የባንክ ደረሰኞች ማረጋገጫ' },
      { en: 'Official Student Fee Ledgers', am: 'የተማሪዎች ክፍያ መዝገብ' },
    ],
  },
  {
    id: 'leadership',
    titleEn: 'Leadership & Executive Portal',
    titleAm: 'የአመራርና ርዕሰ-መምህር ፖርታል',
    href: '/portal/leadership',
    roles: ['PRINCIPAL', 'VICE_PRINCIPAL'],
    roleBadges: ['PRINCIPAL', 'VICE_PRINCIPAL'],
    icon: Award,
    color: 'text-rose-600',
    bgColor: 'bg-rose-50 dark:bg-rose-950/20',
    borderColor: 'border-rose-200 hover:border-rose-500',
    descriptionEn: 'School-wide academic performance, Grade 12 ESSLCE mock pass predictor, disciplinary incident hearings, and faculty cover.',
    descriptionAm: 'የትምህርት ቤት አጠቃላይ አፈጻጸም፣ የ12ኛ ክፍል ብሔራዊ ፈተና ትንበያ፣ የዲሲፕሊን ውሳኔዎችና የተተኪ መምህራን ምደባ።',
    highlights: [
      { en: 'Grade 12 ESSLCE Mock Forecast', am: 'የ12ኛ ክፍል ብሔራዊ ፈተና ትንበያ' },
      { en: 'Disciplinary Incident Escalation', am: 'የተማሪዎች ዲሲፕሊን ጉዳዮች ክትትል' },
      { en: 'Faculty Substitute Roster', am: 'የተተኪ መምህራን ዕለታዊ ምደባ' },
    ],
  },
  {
    id: 'academics',
    titleEn: 'Academic Coordinator Portal',
    titleAm: 'የትምህርት አስተባባሪ ፖርታል',
    href: '/portal/academics',
    roles: ['ACADEMIC_COORDINATOR'],
    roleBadges: ['ACADEMIC_COORDINATOR'],
    icon: Layers,
    color: 'text-violet-600',
    bgColor: 'bg-violet-50 dark:bg-violet-950/20',
    borderColor: 'border-violet-200 hover:border-violet-500',
    descriptionEn: 'National curriculum syllabus tracking, Grade 10 Natural vs Social Science stream allocations, and master timetables.',
    descriptionAm: 'የስርዓተ-ትምህርት ሽፋን ክትትል፣ የ10ኛ ክፍል የተፈጥሮና ማህበራዊ ሳይንስ ምደባ እና አጠቃላይ የክፍለ-ጊዜ ሰሌዳ።',
    highlights: [
      { en: 'Curriculum & Syllabus Progress', am: 'የስርዓተ-ትምህርት ሽፋን መከታተያ' },
      { en: 'Natural vs Social Streaming', am: 'የተፈጥሮና ማህበራዊ ሳይንስ ዘርፍ ምደባ' },
      { en: 'Master Section Timetable Grid', am: 'አጠቃላይ የክፍለ-ጊዜ ሰንጠረዥ' },
    ],
  },
  {
    id: 'admin',
    titleEn: 'School Admin & Operations Portal',
    titleAm: 'የትምህርት ቤት አስተዳዳሪ ፖርታል',
    href: '/portal/admin',
    roles: ['SCHOOL_ADMIN', 'SUPER_ADMIN'],
    roleBadges: ['SCHOOL_ADMIN', 'SUPER_ADMIN'],
    icon: Shield,
    color: 'text-slate-700',
    bgColor: 'bg-slate-100 dark:bg-slate-800/40',
    borderColor: 'border-slate-300 hover:border-slate-600',
    descriptionEn: 'User provisioning, password & 2FA resets, term grade locks, facility utilization, and security audit log streams.',
    descriptionAm: 'የተጠቃሚዎች ምዝገባ፣ የይለፍ ቃል እድሳት፣ የውጤት መመዝገቢያ መቆጣጠሪያ እና የደህንነት ኦዲት መዝገብ።',
    highlights: [
      { en: 'User Provisioning & 2FA Resets', am: 'የተጠቃሚዎች መለያና የይለፍ ቃል ቁጥጥር' },
      { en: 'Term Grade Lock Manager', am: 'የውጤት መመዝገቢያ መቆለፊያ' },
      { en: 'Security Audit Log Stream', am: 'የደህንነት እንቅስቃሴ መዝገብ' },
    ],
  },
];

export default function PortalsHubPage() {
  const { locale, t } = useI18n();
  const { currentRole, getProfile } = useRoleStore();
  const profile = getProfile();

  const activePortalPath = ROLE_PORTAL_PATHS[currentRole] || '/portal/student';
  const matchingPortal = PORTALS_LIST.find((p) => p.roles.includes(currentRole)) || PORTALS_LIST[0];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Banner Ribbon */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-primary-950 to-slate-900 text-white p-6 sm:p-8 shadow-xl border border-slate-800">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-accent-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-8 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/20 text-accent-300 border border-accent-400/30 text-xs font-semibold">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{locale === 'am' ? 'የተለዩ የትምህርት ቤት መግቢያ ፖርታሎች' : 'EduNexus Dedicated Role Portals'}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {locale === 'am' ? 'የሚና መግቢያ ፖርታሎች ማዕከል' : 'Dedicated Role Portals Hub'}
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              {locale === 'am'
                ? 'ለተማሪዎች፣ ወላጆች፣ መምህራን፣ የፋይናንስ ሹሞች፣ አስተባባሪዎችና አመራሮች የተዘጋጁ ራሳቸውን የቻሉ ልዩ የስራ መግቢያዎች።'
                : 'Role-optimized, fully functional digital work environments tailored to Ethiopian Secondary & Preparatory Schools (Grades 9–12).'}
            </p>
          </div>

          {/* Quick Active Role Card */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/15 min-w-[280px]" suppressHydrationWarning>
            <p className="text-xs text-slate-300 mb-1 font-medium">
              {locale === 'am' ? 'የአሁኑ የተጠቃሚ ሚና:' : 'Your Active Role:'}
            </p>
            <div className="flex items-center gap-2 mb-3">
              <span className="px-2 py-0.5 rounded bg-accent-400 text-slate-950 font-mono text-xs font-bold uppercase">
                {currentRole}
              </span>
              <span className="text-sm font-semibold truncate text-white">
                {locale === 'am' ? profile.nameAm : profile.name}
              </span>
            </div>
            <Link
              href={activePortalPath}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-primary-600 hover:bg-primary-500 text-white font-semibold text-xs shadow-md shadow-primary-950/40 transition-colors"
            >
              <span>{locale === 'am' ? 'ወደ እርስዎ ፖርታል ይግቡ' : `Open ${matchingPortal.titleEn.split(' ')[0]} Portal`}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Recommended Portal Spotlight */}
      <div className="bg-white rounded-xl border border-primary-200 shadow-sm p-5 relative overflow-hidden" suppressHydrationWarning>
        <div className="absolute top-0 left-0 w-2 h-full bg-primary-600" />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-primary-100 text-primary-700">
              <matchingPortal.icon className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-primary-700 uppercase tracking-wider">
                  {locale === 'am' ? 'ለእርስዎ የሚመከር መግቢያ' : 'Recommended For Your Role'}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary-50 text-primary-700 border border-primary-200">
                  {currentRole}
                </span>
              </div>
              <h2 className="text-lg font-bold text-slate-900 mt-0.5">
                {locale === 'am' ? matchingPortal.titleAm : matchingPortal.titleEn}
              </h2>
              <p className="text-xs text-slate-600 mt-1">
                {locale === 'am' ? matchingPortal.descriptionAm : matchingPortal.descriptionEn}
              </p>
            </div>
          </div>
          <Link
            href={activePortalPath}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white font-semibold text-xs transition-colors shrink-0 shadow-sm"
          >
            <span>{locale === 'am' ? 'አሁን ፖርታሉን ይክፈቱ' : 'Launch Portal'}</span>
            <ExternalLink className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Portals Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-900">
            {locale === 'am' ? 'ሁሉም የተለዩ መግቢያ ፖርታሎች' : 'All 7 Dedicated Role Portals'}
          </h2>
          <span className="text-xs text-slate-500 font-medium">
            {locale === 'am' ? '7 የተለዩ ፖርታሎች ይገኛሉ' : '7 Specialized Workspaces Available'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTALS_LIST.map((portal) => {
            const Icon = portal.icon;
            const isCurrentRolePortal = portal.roles.includes(currentRole);

            return (
              <div
                key={portal.id}
                className={`bg-white rounded-2xl border transition-all duration-200 hover:shadow-lg flex flex-col justify-between p-6 ${portal.borderColor} ${
                  isCurrentRolePortal ? 'ring-2 ring-primary-500 shadow-md' : 'shadow-xs'
                }`}
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl ${portal.bgColor} ${portal.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex flex-wrap gap-1 justify-end">
                      {portal.roleBadges.map((rb) => (
                        <span
                          key={rb}
                          className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-slate-100 text-slate-700 border border-slate-200"
                        >
                          {rb}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-base font-bold text-slate-900 mb-1">
                    {locale === 'am' ? portal.titleAm : portal.titleEn}
                  </h3>
                  <p className="text-xs text-slate-600 mb-4 line-clamp-2">
                    {locale === 'am' ? portal.descriptionAm : portal.descriptionEn}
                  </p>

                  {/* Feature Highlights */}
                  <div className="space-y-1.5 mb-5 border-t border-slate-100 pt-3">
                    {portal.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">{locale === 'am' ? h.am : h.en}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Launch Action */}
                <div className="pt-2">
                  {isCurrentRolePortal ? (
                    <Link
                      href={portal.href}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs transition-colors bg-primary-600 hover:bg-primary-700 text-white shadow-sm"
                    >
                      <span>
                        {locale === 'am' ? 'ወደ የእኔ ፖርታል ይግቡ' : 'Enter My Role Portal'}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : (
                    <Link
                      href="/login"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs transition-colors bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-200"
                    >
                      <Lock className="h-3.5 w-3.5 text-slate-400" />
                      <span>
                        {locale === 'am' ? 'በዚህ ሚና ይግቡ' : `Sign in as ${portal.roleBadges[0]}`}
                      </span>
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
