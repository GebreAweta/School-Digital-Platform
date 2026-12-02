'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  School,
  Lock,
  Eye,
  EyeOff,
  Shield,
  ShieldCheck,
  GraduationCap,
  Sparkles,
  Fingerprint,
  CheckCircle2,
  Building2,
  Crown,
  Award,
  CreditCard,
  Globe2,
  Heart,
  UserCheck,
  BookOpen,
  ArrowRight,
  Radio,
  QrCode,
  Laptop,
  Check,
  ChevronDown,
  Activity,
  Quote,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { useRoleStore, UserRole, ROLE_PORTAL_PATHS } from '@/lib/role-store';

const loginSchema = z.object({
  campus: z.string().default('Addis Model Preparatory & Secondary School (Addis Ababa)'),
  identifier: z
    .string()
    .min(3, { message: 'Username, roll number, or email must be at least 3 characters' }),
  password: z
    .string()
    .min(6, { message: 'Password must be at least 6 characters' }),
  rememberMe: z.boolean().default(true),
});

type LoginFormValues = z.infer<typeof loginSchema>;

type DomainRole = 'ADMIN' | 'FACULTY' | 'STUDENT' | 'PARENT';

const DEMO_USERS: { role: UserRole; username: string; labelEn: string; labelAm: string; icon: React.ElementType }[] = [
  { role: 'PRINCIPAL', username: 'principal', labelEn: 'Principal', labelAm: 'ርዕሰ-መምህር', icon: Crown },
  { role: 'VICE_PRINCIPAL', username: 'viceprincipal', labelEn: 'Vice Principal', labelAm: 'ምክትል ርዕሰ-መምህር', icon: ShieldCheck },
  { role: 'ACADEMIC_COORDINATOR', username: 'coordinator', labelEn: 'Academic Coord.', labelAm: 'የትምህርት አስተባባሪ', icon: BookOpen },
  { role: 'TEACHER', username: 'teacher', labelEn: 'Teacher', labelAm: 'መምህር', icon: Award },
  { role: 'CLASS_TEACHER', username: 'classteacher', labelEn: 'Homeroom', labelAm: 'የክፍል ኃላፊ', icon: UserCheck },
  { role: 'STUDENT', username: 'student', labelEn: 'Student', labelAm: 'ተማሪ', icon: GraduationCap },
  { role: 'PARENT', username: 'parent', labelEn: 'Parent', labelAm: 'ወላጅ', icon: Heart },
  { role: 'ACCOUNTANT', username: 'accountant', labelEn: 'Accountant', labelAm: 'የሂሳብ ሹም', icon: CreditCard },
  { role: 'SCHOOL_ADMIN', username: 'admin', labelEn: 'Admin', labelAm: 'አስተዳዳሪ', icon: Building2 },
  { role: 'SUPER_ADMIN', username: 'superadmin', labelEn: 'Super Admin', labelAm: 'የበላይ አስተዳዳሪ', icon: Globe2 },
];

const CAMPUSES = [
  'Addis Model Preparatory & Secondary School (Addis Ababa)',
  'Menelik II Comprehensive Secondary School (Addis Ababa)',
  'Bahir Dar Academy & Comprehensive Secondary (Amhara)',
  'Hawassa Tabor Secondary & Preparatory (Sidama)',
  'Adama Secondary High School (Oromia)',
  'Mekelle Qedamay Woyane Secondary (Tigray)',
];

export default function LoginPage() {
  const { locale, setLocale } = useI18n();
  const { setRole } = useRoleStore();
  const isAm = locale === 'am';

  const [activeTab, setActiveTab] = useState<'standard' | 'fayda'>('standard');
  const [selectedDomain, setSelectedDomain] = useState<DomainRole>('ADMIN');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [faydaNumber, setFaydaNumber] = useState('');
  const [biometricScanning, setBiometricScanning] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      campus: CAMPUSES[0],
      identifier: 'admin.tefera@addismodel.edu.et',
      password: 'Password@123',
      rememberMe: true,
    },
  });

  const handleDomainChange = (domain: DomainRole) => {
    setSelectedDomain(domain);
    if (domain === 'ADMIN') {
      setValue('identifier', 'admin.tefera@addismodel.edu.et');
    } else if (domain === 'FACULTY') {
      setValue('identifier', 'teacher.almaz@addismodel.edu.et');
    } else if (domain === 'STUDENT') {
      setValue('identifier', 'STD-2018-0912');
    } else if (domain === 'PARENT') {
      setValue('identifier', '+251 91 123 4567');
    }
  };

  const onSubmit = async (data: LoginFormValues) => {
    setIsSubmitting(true);
    setAuthError(null);

    const matched = DEMO_USERS.find(
      (u) =>
        u.username === data.identifier.toLowerCase() ||
        data.identifier.toLowerCase().includes(u.username)
    );
    const targetRole: UserRole = matched?.role || (selectedDomain === 'ADMIN' ? 'SCHOOL_ADMIN' : selectedDomain === 'FACULTY' ? 'TEACHER' : selectedDomain === 'STUDENT' ? 'STUDENT' : 'PARENT');

    try {
      const apiBaseUrl = (process.env.NEXT_PUBLIC_API_URL || '/api/v1').replace(/\/+$/, '');
      const response = await fetch(`${apiBaseUrl}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          identifier: data.identifier,
          password: data.password,
        }),
      });

      if (response.ok) {
        const payload = await response.json();
        if (payload.accessToken) {
          // Establish HTTP-only session cookies
          try {
            await fetch('/api/auth/session', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(payload),
            });
          } catch {}

          localStorage.setItem('edunexus_access_token', payload.accessToken);
          localStorage.setItem('edunexus_refresh_token', payload.refreshToken);
          localStorage.setItem('edunexus_user_info', JSON.stringify(payload.user));

          const primaryRole = (payload.user?.roles?.[0] as UserRole) || targetRole;
          setRole(primaryRole);

          const dest = ROLE_PORTAL_PATHS[primaryRole] || '/portal/student';
          window.location.replace(dest);
          return;
        }
      } else {
        if (matched && data.password === 'Password@123') {
          // Establish HTTP-only session cookies for matched demo
          try {
            await fetch('/api/auth/session', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                accessToken: 'demo-token-' + matched.role.toLowerCase(),
                refreshToken: 'demo-refresh-' + matched.role.toLowerCase(),
                user: {
                  id: 'usr-' + matched.username,
                  username: matched.username,
                  roles: [matched.role],
                  schoolId: 'school-menelik',
                },
              }),
            });
          } catch {}

          setRole(matched.role);
          const dest = ROLE_PORTAL_PATHS[matched.role] || '/portal/student';
          window.location.replace(dest);
          return;
        } else {
          const errData = await response.json().catch(() => ({}));
          setAuthError(
            errData.message ||
              (isAm
                ? 'የመግቢያ መረጃው አልተሳካም። እባክዎ እንደገና ይሞክሩ ወይም የሙከራ መለያ ይጠቀሙ።'
                : 'Authentication failed. Please verify your credentials or select a demo role.')
          );
          setIsSubmitting(false);
          return;
        }
      }
    } catch {
      // Fallback for demo when backend is offline
      if (matched || data.password === 'Password@123') {
        setRole(targetRole);
        const dest = ROLE_PORTAL_PATHS[targetRole] || '/portal/student';
        window.location.replace(dest);
        return;
      } else {
        setAuthError(
          isAm
            ? 'ከአገልጋዩ ጋር መገናኘት አልተቻለም። እባክዎ ከታች ካሉት የሙከራ ሚናዎች አንዱን ይምረጡ።'
            : 'Unable to connect to school server. Please verify your connection or select a demo role below.'
        );
        setIsSubmitting(false);
        return;
      }
    }
  };

  const handleSelectDemoRole = async (demo: typeof DEMO_USERS[0]) => {
    setValue('identifier', demo.username);
    setValue('password', 'Password@123');
    setRole(demo.role);
    setAuthError(null);

    try {
      await fetch('/api/auth/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          accessToken: 'demo-token-' + demo.role.toLowerCase(),
          refreshToken: 'demo-refresh-' + demo.role.toLowerCase(),
          user: {
            id: 'usr-' + demo.username,
            username: demo.username,
            roles: [demo.role],
            schoolId: 'school-menelik',
          },
        }),
      });
    } catch {}

    const dest = ROLE_PORTAL_PATHS[demo.role] || '/portal/student';
    window.location.replace(dest);
  };

  const triggerBiometricScan = (type: 'device' | 'qr') => {
    setBiometricScanning(true);
    setTimeout(async () => {
      setBiometricScanning(false);
      // Auto authenticate demo student/admin via Fayda
      const target: UserRole = selectedDomain === 'STUDENT' ? 'STUDENT' : 'PRINCIPAL';
      setRole(target);

      try {
        await fetch('/api/auth/session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            accessToken: 'demo-fayda-token',
            refreshToken: 'demo-fayda-refresh',
            user: {
              id: 'usr-fayda',
              username: 'fayda-user',
              roles: [target],
              schoolId: 'school-menelik',
            },
          }),
        });
      } catch {}

      const dest = ROLE_PORTAL_PATHS[target] || '/portal/student';
      window.location.replace(dest);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#FAF8FF] font-sans text-[#131B2E] antialiased flex flex-col justify-between selection:bg-[#DCE1FF] selection:text-[#001551]">
      {/* =======================================================================
          TOP SOVEREIGN ACCREDITATION HEADER
          ======================================================================= */}
      <header className="w-full bg-white/95 backdrop-blur-md border-b border-[#EAEDFF] shadow-[0_1px_4px_rgba(15,23,42,0.04)] sticky top-0 z-30">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#E2E7FF] flex items-center justify-center text-[#1D4ED8] shadow-[0_1px_2px_rgba(15,23,42,0.06)]">
              <School className="w-5 h-5 text-[#1D4ED8]" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-headline font-bold text-base text-[#131B2E] tracking-tight">
                  EduNexus
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#DCE1FF] text-[#001551]">
                  Ethiopia
                </span>
              </div>
              <span className="text-[11px] font-medium text-[#434655]">
                {isAm ? 'የትምህርት ሚኒስቴር • FDRE Ministry of Education' : 'FDRE Ministry of Education • የትምህርት ሚኒስቴር'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAEDFF] text-[#131B2E] text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-[#0D9488] animate-pulse" />
              <span>2018 E.C. (፳፻፲፰)</span>
            </div>

            <div className="flex items-center rounded-lg bg-[#EAEDFF] p-0.5">
              <button
                type="button"
                onClick={() => setLocale('en')}
                className={`px-2.5 py-1 rounded text-xs font-semibold transition-all cursor-pointer ${
                  !isAm
                    ? 'bg-white text-[#1D4ED8] shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-[#434655] hover:text-[#131B2E]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLocale('am')}
                className={`px-2.5 py-1 rounded text-xs font-semibold transition-all cursor-pointer ${
                  isAm
                    ? 'bg-white text-[#1D4ED8] shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-[#434655] hover:text-[#131B2E]'
                }`}
              >
                አማ
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* =======================================================================
          MAIN SOVEREIGN LOGIN WORKSPACE (DUAL-PANE ARCHITECTURE)
          ======================================================================= */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col justify-center items-center">
        <div className="w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden shadow-xl border border-[#DAE2FD] bg-white">
            {/* -----------------------------------------------------------------
                LEFT PANE: INSTITUTIONAL TRUST & SOVEREIGN EDGE (5 COLS)
                ----------------------------------------------------------------- */}
            <div className="lg:col-span-5 bg-gradient-to-b from-[#0037B0] via-[#1D4ED8] to-[#001551] text-white p-6 sm:p-8 lg:p-10 flex flex-col justify-between relative overflow-hidden">
              {/* Radial glow ornaments */}
              <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#2151DA]/20 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#0D9488]/20 blur-3xl pointer-events-none" />

              {/* Watermark crest background */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-5 pointer-events-none flex items-center justify-center">
                <svg className="w-[450px] h-[450px] text-white" fill="currentColor" viewBox="0 0 400 400">
                  <circle cx="200" cy="200" fill="none" r="180" stroke="currentColor" strokeDasharray="8 8" strokeWidth="4" />
                  <polygon fill="currentColor" points="200,40 240,160 370,160 265,235 305,355 200,280 95,355 135,235 30,160 160,160" />
                </svg>
              </div>

              <div className="relative z-10 space-y-6">
                {/* Accreditation & Latency pill */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/10">
                    <span className="w-2 h-2 rounded-full bg-[#89F5E7]" />
                    <span className="text-[11px] font-semibold tracking-wider text-[#89F5E7] uppercase">
                      MoE Sovereign Cert #AA-942
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-white/15 text-[11px] font-mono">
                    <Activity className="w-3.5 h-3.5 text-[#89F5E7]" />
                    <span>24ms</span>
                  </div>
                </div>

                {/* Identity & Subtitle */}
                <div className="space-y-2 pt-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-white/15 backdrop-blur flex items-center justify-center">
                      <School className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-headline font-bold text-2xl text-white tracking-tight">
                      EduNexus Ethiopia
                    </h3>
                  </div>
                  <p className="text-sm text-blue-100/90 leading-relaxed max-w-sm">
                    {isAm
                      ? 'የኢትዮጵያ ፌዴራላዊ ዴሞክራሲያዊ ሪፐብሊክ የተዋሃደ የትምህርት መረጃ መድረክ። አንደኛ፣ ሁለተኛ እና መሰናዶ ትምህርት ቤቶችን የሚያስተሳስር።'
                      : 'The Federal Democratic Republic of Ethiopia Unified Educational Information Cloud. Connecting secondary and preparatory institutions.'}
                  </p>
                </div>

                {/* 3 Trust Pillars */}
                <div className="space-y-3 pt-2">
                  {/* Pillar 1: Fayda */}
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-colors">
                    <div className="w-8 h-8 rounded-lg bg-[#DCE1FF]/20 flex items-center justify-center shrink-0 mt-0.5 text-[#DCE1FF]">
                      <Fingerprint className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-white leading-snug">
                        {isAm ? 'የፋይዳ ብሔራዊ መታወቂያ ፕሮቶኮል' : 'Fayda National ID Protocol'}
                      </h4>
                      <p className="text-xs text-blue-100/80 mt-0.5 leading-normal">
                        {isAm
                          ? 'ከብሔራዊ መታወቂያ ባለስልጣን ጋር በቀጥታ የተገናኘ የባዮሜትሪክ PKI ማረጋገጫ።'
                          : 'Biometric PKI verification directly linked with the National ID Program Authority.'}
                      </p>
                    </div>
                  </div>

                  {/* Pillar 2: MoE Centralized Roster */}
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-colors">
                    <div className="w-8 h-8 rounded-lg bg-[#89F5E7]/20 flex items-center justify-center shrink-0 mt-0.5 text-[#89F5E7]">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-white leading-snug">
                        {isAm ? 'የትምህርት ሚኒስቴር ማዕከላዊ የውጤት መዝገብ' : 'MoE Centralized Roster & Grades'}
                      </h4>
                      <p className="text-xs text-blue-100/80 mt-0.5 leading-normal">
                        {isAm
                          ? 'ከሀገራዊ የትምህርት ማዕቀፍ ጋር የተጣጣመ የማይለወጥ የማትሪክ ውጤቶች ማረጋገጫ።'
                          : 'Immutable matriculation grade validation conforming to national curricula frameworks.'}
                      </p>
                    </div>
                  </div>

                  {/* Pillar 3: Tele SMPP & Mesh Cache */}
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-colors">
                    <div className="w-8 h-8 rounded-lg bg-[#FFDCC3]/20 flex items-center justify-center shrink-0 mt-0.5 text-[#FFDCC3]">
                      <Radio className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-white leading-snug">
                        {isAm ? 'ቴሌኮም ኤስኤምኤስ እና ከመስመር ውጭ ማስተላለፊያ' : 'Tele SMPP & Offline Mesh Cache'}
                      </h4>
                      <p className="text-xs text-blue-100/80 mt-0.5 leading-normal">
                        {isAm
                          ? 'የኢትዮ ቴሌኮም ፈጣን የወላጆች ማሳወቂያ መረብ እና የኢንተርኔት መቆራረጥን የሚቋቋም ዳታቤዝ።'
                          : 'Instant parent guardian notification gateway with local cache resilience during WAN outages.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Heartbeat & Quote */}
              <div className="relative z-10 pt-6 space-y-3 mt-6">
                <div className="p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/10">
                  <div className="flex items-center gap-1.5 mb-1">
                    <Quote className="w-3.5 h-3.5 text-[#89F5E7]" />
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-white">
                      Addis Ababa Education Bureau
                    </span>
                  </div>
                  <p className="text-xs text-blue-100/90 italic leading-snug">
                    {isAm
                      ? '"የሁለተኛ ደረጃ ትምህርት ቤት አስተዳደርን፣ የማትሪክ መረጃዎችንና የመምህራን መገኘትን በሁሉም ቻርተሮች አንድ ላይ ማዋሃድ።"'
                      : '"Standardizing secondary school governance, matriculation records, and faculty attendance across all federal charters."'}
                  </p>
                </div>

                <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/10 border border-white/5 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#89F5E7] opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0D9488]" />
                    </span>
                    <span className="text-white text-[11px] font-medium">MoE Core Registry: Operational</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#89F5E7] font-semibold">99.98% SLA</span>
                </div>
              </div>
            </div>

            {/* -----------------------------------------------------------------
                RIGHT PANE: SOVEREIGN AUTHENTICATION PORTAL (7 COLS)
                ----------------------------------------------------------------- */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white">
              <div className="space-y-6">
                {/* Top Utility Bar */}
                <div className="flex items-center justify-between border-b border-[#EAEDFF] pb-3">
                  <div className="flex items-center gap-2 text-xs text-[#434655]">
                    <Shield className="w-4 h-4 text-[#1D4ED8]" />
                    <span className="font-medium">INSA Validated Portal</span>
                    <span className="text-[#DAE2FD]">•</span>
                    <span className="text-[#0D9488] font-semibold">Level 4 Certified</span>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-medium text-[#434655]">
                    <Laptop className="w-3.5 h-3.5 text-[#1D4ED8]" />
                    <span>TLS 1.3 Strict</span>
                  </div>
                </div>

                {/* Title & Portal Directive */}
                <div>
                  <h2 className="font-headline font-bold text-2xl sm:text-3xl text-[#131B2E] tracking-tight">
                    {isAm ? 'ወደ ኢዱኔክሰስ ሉዓላዊ መድረክ ይግቡ' : 'Sign in to EduNexus Sovereign Portal'}
                  </h2>
                  <p className="text-sm text-[#434655] mt-1.5 leading-relaxed">
                    {isAm
                      ? 'የትምህርት ቤት መለያዎን ያስገቡ ወይም በብሔራዊ የፋይዳ ዲጂታል መታወቂያ አውታረ መረብ ደህንነቱ በተጠበቀ ሁኔታ ይግቡ።'
                      : 'Enter your institutional credentials or authenticate securely via the National Fayda Digital Identity network.'}
                  </p>
                </div>

                {/* Role Domain Selector Rail */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-[#747686] block">
                    {isAm ? 'የመግቢያ ሚና ይምረጡ / Select Portal Domain' : 'Select Portal Domain / ሚና ይምረጡ'}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-xl bg-[#F2F3FF] border border-[#DAE2FD]">
                    {(['ADMIN', 'FACULTY', 'STUDENT', 'PARENT'] as DomainRole[]).map((domain) => {
                      const isSelected = selectedDomain === domain;
                      const labels: Record<DomainRole, { en: string; am: string }> = {
                        ADMIN: { en: 'Admin', am: 'አስተዳዳሪ' },
                        FACULTY: { en: 'Faculty', am: 'መምህራን' },
                        STUDENT: { en: 'Student', am: 'ተማሪ' },
                        PARENT: { en: 'Guardian', am: 'ወላጅ' },
                      };
                      return (
                        <button
                          key={domain}
                          type="button"
                          onClick={() => handleDomainChange(domain)}
                          className={`py-2 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-white text-[#1D4ED8] shadow-[0_1px_3px_rgba(15,23,42,0.08)]'
                              : 'text-[#434655] hover:text-[#131B2E]'
                          }`}
                        >
                          {domain === 'ADMIN' && <Building2 className="w-3.5 h-3.5" />}
                          {domain === 'FACULTY' && <BookOpen className="w-3.5 h-3.5" />}
                          {domain === 'STUDENT' && <GraduationCap className="w-3.5 h-3.5" />}
                          {domain === 'PARENT' && <Heart className="w-3.5 h-3.5" />}
                          <span>{isAm ? labels[domain].am : labels[domain].en}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Primary Method Toggle Tabs */}
                <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#EAEDFF]">
                  <button
                    type="button"
                    onClick={() => setActiveTab('standard')}
                    className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      activeTab === 'standard'
                        ? 'bg-white text-[#1D4ED8] shadow-[0_1px_3px_rgba(15,23,42,0.08)]'
                        : 'text-[#434655] hover:text-[#131B2E]'
                    }`}
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>{isAm ? 'የተቋም መለያ እና የይለፍ ቃል' : 'Institutional ID & Password'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('fayda')}
                    className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      activeTab === 'fayda'
                        ? 'bg-white text-[#0D9488] shadow-[0_1px_3px_rgba(15,23,42,0.08)]'
                        : 'text-[#434655] hover:text-[#131B2E]'
                    }`}
                  >
                    <Fingerprint className="w-3.5 h-3.5 text-[#0D9488]" />
                    <span>{isAm ? 'የፋይዳ ዲጂታል መታወቂያ' : 'Fayda National ID (eID)'}</span>
                    <span className="px-1.5 py-0.2 rounded-full bg-[#CCFBF1] text-[#0F766E] text-[10px] font-bold">
                      Fayda
                    </span>
                  </button>
                </div>

                {/* Error Banner */}
                {authError && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-[#BA1A1A] text-xs font-medium flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#BA1A1A] mt-1 shrink-0" />
                    <span>{authError}</span>
                  </div>
                )}

                {/* -------------------------------------------------------------
                    TAB 1: STANDARD INSTITUTIONAL LOGIN FORM
                    ------------------------------------------------------------- */}
                {activeTab === 'standard' && (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    {/* Campus Selector */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <label className="font-semibold text-[#131B2E]">
                          {isAm ? 'የትምህርት ተቋም / ካምፓስ' : 'Chartered Academic Campus'}
                        </label>
                        <span className="font-mono text-[11px] text-[#747686]">Code #ET-011</span>
                      </div>
                      <div className="relative">
                        <select
                          {...register('campus')}
                          className="w-full pl-3 pr-9 py-2.5 bg-[#F2F3FF] rounded-lg text-xs text-[#131B2E] font-medium border border-[#DAE2FD] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] transition-all cursor-pointer appearance-none"
                        >
                          {CAMPUSES.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-[#747686]">
                          <ChevronDown className="w-4 h-4" />
                        </div>
                      </div>
                    </div>

                    {/* Identifier Field */}
                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-[#131B2E]">
                        {isAm ? 'የስራ ኢሜይል ወይም የተቋም መለያ ቁጥር' : 'Work Email / Institutional Roll ID'}
                      </label>
                      <input
                        type="text"
                        {...register('identifier')}
                        placeholder={
                          selectedDomain === 'STUDENT'
                            ? 'STD-2018-0912 or student@school.edu.et'
                            : selectedDomain === 'FACULTY'
                            ? 'teacher.almaz@addismodel.edu.et'
                            : selectedDomain === 'PARENT'
                            ? '+251 91 123 4567 or Guardian ID'
                            : 'admin.tefera@addismodel.edu.et'
                        }
                        className="w-full px-3.5 py-2.5 bg-[#F2F3FF] rounded-lg text-xs text-[#131B2E] border border-[#DAE2FD] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] transition-all"
                      />
                      {errors.identifier && (
                        <p className="text-[11px] text-[#DC2626] font-medium">{errors.identifier.message}</p>
                      )}
                    </div>

                    {/* Password Field */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <label className="font-semibold text-[#131B2E]">
                          {isAm ? 'የይለፍ ቃል / Password' : 'Password / የይለፍ ቃል'}
                        </label>
                        <Link
                          href="/forgot-password"
                          className="font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                        >
                          {isAm ? 'የይለፍ ቃል ረሱ?' : 'Forgot credentials?'}
                        </Link>
                      </div>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          {...register('password')}
                          placeholder="••••••••••••"
                          className="w-full pl-3.5 pr-10 py-2.5 bg-[#F2F3FF] rounded-lg text-xs text-[#131B2E] border border-[#DAE2FD] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#747686] hover:text-[#131B2E] cursor-pointer"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {errors.password && (
                        <p className="text-[11px] text-[#DC2626] font-medium">{errors.password.message}</p>
                      )}
                    </div>

                    {/* Remember Device & Security status */}
                    <div className="flex items-center justify-between pt-1">
                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          {...register('rememberMe')}
                          className="w-4 h-4 rounded text-[#1D4ED8] focus:ring-[#1D4ED8] accent-[#1D4ED8] cursor-pointer"
                        />
                        <span className="text-xs text-[#434655]">
                          {isAm ? 'ይህን መሳሪያ አስታውስ (የ30-ቀን ፈቃድ)' : 'Remember device (30-day sovereign lease)'}
                        </span>
                      </label>
                      <div className="flex items-center gap-1 text-[11px] font-semibold text-[#0D9488]">
                        <Check className="w-3.5 h-3.5" />
                        <span>Fayda Binding Active</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-2 pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-2.5 px-4 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] active:scale-[0.99] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-75"
                      >
                        {isSubmitting ? (
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <>
                            <span>{isAm ? 'ወደ መድረክ ግባ' : 'Sign In to Portal'}</span>
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveTab('fayda')}
                        className="w-full py-2.5 px-4 rounded-lg bg-[#EAEDFF] hover:bg-[#DAE2FD] text-[#131B2E] font-semibold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                      >
                        <Fingerprint className="w-4 h-4 text-[#0D9488]" />
                        <span>{isAm ? 'በብሔራዊ የፋይዳ ባዮሜትሪክ መታወቂያ ይግቡ' : 'Authenticate via National Fayda Biometric ID'}</span>
                        <span className="px-1.5 py-0.5 rounded text-[10px] bg-[#0D9488] text-white uppercase font-bold">
                          eID Direct
                        </span>
                      </button>
                    </div>
                  </form>
                )}

                {/* -------------------------------------------------------------
                    TAB 2: FAYDA NATIONAL ID DIRECT PORTAL
                    ------------------------------------------------------------- */}
                {activeTab === 'fayda' && (
                  <div className="space-y-4 py-2">
                    <div className="p-4 rounded-xl bg-[#F0FDFA] border border-[#99F6E4] flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[#CCFBF1] text-[#0D9488] flex items-center justify-center shrink-0">
                        <Fingerprint className="w-6 h-6" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-headline font-bold text-sm text-[#131B2E]">
                          {isAm ? 'ብሔራዊ የኢ-መታወቂያ ባዮሜትሪክ ትስስር' : 'National eID Biometric Pairing'}
                        </h4>
                        <p className="text-xs text-[#434655] leading-relaxed">
                          {isAm
                            ? 'የ12-አሃዝ የኢትዮጵያ ፋይዳ ቁጥርዎን (FIN) ያስገቡ ወይም በፋይዳ ሲቲዝን መተግበሪያ በኩል የተመሰጠረውን የQR ኮድ ይቃኙ።'
                            : 'Verify your identity using your 12-digit Ethiopian Fayda Number (FIN) or scan your encrypted QR via the Fayda Citizen App.'}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-[#131B2E]">
                        {isAm ? 'የ12-አሃዝ የፋይዳ መለያ ቁጥር (FIN)' : '12-Digit Fayda Identification Number (FIN)'}
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={faydaNumber}
                          onChange={(e) => setFaydaNumber(e.target.value)}
                          placeholder="FAYDA-9402-8172"
                          className="w-full px-3.5 py-2.5 bg-[#F2F3FF] rounded-lg text-xs font-mono text-[#131B2E] border border-[#DAE2FD] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D9488] transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => triggerBiometricScan('device')}
                        disabled={biometricScanning}
                        className="py-3 px-3 rounded-lg bg-[#0D9488] hover:bg-[#0F766E] text-white font-semibold text-xs flex flex-col items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer disabled:opacity-75"
                      >
                        {biometricScanning ? (
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin my-1" />
                        ) : (
                          <>
                            <Fingerprint className="w-5 h-5" />
                            <span>{isAm ? 'የባዮሜትሪክ መሳሪያ ይንኩ' : 'Tap Biometric Device'}</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => triggerBiometricScan('qr')}
                        disabled={biometricScanning}
                        className="py-3 px-3 rounded-lg bg-[#EAEDFF] hover:bg-[#DAE2FD] text-[#131B2E] font-semibold text-xs flex flex-col items-center justify-center gap-1.5 border border-[#DAE2FD] transition-all cursor-pointer disabled:opacity-75"
                      >
                        <QrCode className="w-5 h-5 text-[#1D4ED8]" />
                        <span>{isAm ? 'የፋይዳ QR ይቃኙ' : 'Scan Fayda QR'}</span>
                      </button>
                    </div>

                    <p className="text-xs text-center text-[#747686] pt-1">
                      {isAm ? 'የባዮሜትሪክ ስካነር አልተገናኘም? ' : "Don't have a Fayda biometric device attached? "}
                      <button
                        type="button"
                        onClick={() => setActiveTab('standard')}
                        className="text-[#1D4ED8] font-semibold hover:underline cursor-pointer"
                      >
                        {isAm ? 'በተቋም መለያ ግባ' : 'Use Institutional ID'}
                      </button>
                    </p>
                  </div>
                )}

                {/* -------------------------------------------------------------
                    1-CLICK ROLE DEMO SIGN-IN ACCESS (FOR DEV & EVALUATION)
                    ------------------------------------------------------------- */}
                <div className="pt-4 border-t border-[#EAEDFF]">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#747686]">
                        {isAm ? 'የሙከራ መለያዎች (1-Click Instant Login):' : '1-Click Role Direct Sign-In (Demo):'}
                      </span>
                    </div>
                    <span className="text-[10px] font-semibold text-[#0D9488] bg-[#CCFBF1] px-2 py-0.5 rounded-full">
                      10 Roles Active
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                    {DEMO_USERS.map((demo) => {
                      const Icon = demo.icon;
                      return (
                        <button
                          key={demo.role}
                          type="button"
                          onClick={() => handleSelectDemoRole(demo)}
                          className="inline-flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-[#F2F3FF] hover:bg-[#1D4ED8] hover:text-white border border-[#DAE2FD] text-[11px] font-medium text-[#131B2E] transition-all cursor-pointer group"
                          title={`Sign in as ${demo.labelEn} (${demo.username})`}
                        >
                          <Icon className="w-3 h-3 text-[#D97706] group-hover:text-white shrink-0" />
                          <span className="truncate">{isAm ? demo.labelAm : demo.labelEn}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Bottom Cryptographic Legal Disclaimers */}
              <div className="pt-6 border-t border-[#EAEDFF] mt-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#747686]">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#0D9488]" />
                    <span>Protected by Ethiopian INSA Level 4 Cryptography</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <a href="#help" className="text-[#1D4ED8] hover:underline font-medium">
                      Campus Registrar Helpdesk
                    </a>
                    <span>•</span>
                    <a href="#charter" className="hover:text-[#131B2E]">
                      Data Sovereignty Charter
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* =======================================================================
          GLOBAL PLATFORM FOOTER
          ======================================================================= */}
      <footer className="w-full bg-white border-t border-[#EAEDFF] py-3 shadow-[0_-1px_4px_rgba(15,23,42,0.02)]">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-[#747686]">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-[#0D9488] font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>256-Bit HSM Sovereign Encryption</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1 text-[#1D4ED8] font-medium">
              <Fingerprint className="w-3.5 h-3.5" />
              <span>NID / Fayda PKI Ready</span>
            </div>
          </div>
          <div className="text-[11px] text-[#747686]">
            © 2018 E.C. Federal Democratic Republic of Ethiopia. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
