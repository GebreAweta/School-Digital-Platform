'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  GraduationCap,
  Lock,
  User,
  Eye,
  EyeOff,
  Globe,
  ShieldCheck,
  CheckCircle2,
  BookOpen,
  Sparkles,
  Crown,
  Award,
  CreditCard,
  Building2,
  Globe2,
  Heart,
  UserCheck,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { useRoleStore, UserRole, ROLE_PORTAL_PATHS } from '@/lib/role-store';

const loginSchema = z.object({
  identifier: z
    .string()
    .min(3, { message: 'Username or phone must be at least 3 characters' }),
  password: z
    .string()
    .min(6, { message: 'Password must be at least 6 characters' }),
  rememberMe: z.boolean().default(false),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const DEMO_USERS: { role: UserRole; username: string; labelEn: string; labelAm: string; icon: React.ElementType }[] = [
  { role: 'PRINCIPAL', username: 'principal', labelEn: 'Principal', labelAm: 'ርዕሰ-መምህር', icon: Crown },
  { role: 'VICE_PRINCIPAL', username: 'viceprincipal', labelEn: 'Vice Principal', labelAm: 'ምክትል ርዕሰ-መምህር', icon: ShieldCheck },
  { role: 'ACADEMIC_COORDINATOR', username: 'coordinator', labelEn: 'Academic Coord.', labelAm: 'የትምህርት አስተባባሪ', icon: BookOpen },
  { role: 'TEACHER', username: 'teacher', labelEn: 'Teacher', labelAm: 'መምህር', icon: Award },
  { role: 'CLASS_TEACHER', username: 'classteacher', labelEn: 'Homeroom', labelAm: 'የክፍል ኃላፊ', icon: UserCheck },
  { role: 'ACCOUNTANT', username: 'accountant', labelEn: 'Accountant', labelAm: 'የሂሳብ ሹም', icon: CreditCard },
  { role: 'SCHOOL_ADMIN', username: 'admin', labelEn: 'Admin', labelAm: 'አስተዳዳሪ', icon: Building2 },
  { role: 'SUPER_ADMIN', username: 'superadmin', labelEn: 'Super Admin', labelAm: 'የበላይ አስተዳዳሪ', icon: Globe2 },
  { role: 'STUDENT', username: 'student', labelEn: 'Student', labelAm: 'ተማሪ', icon: GraduationCap },
  { role: 'PARENT', username: 'parent', labelEn: 'Parent', labelAm: 'ወላጅ', icon: Heart },
];

export default function LoginPage() {
  const { locale, toggleLocale, t } = useI18n();
  const { setRole } = useRoleStore();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      identifier: 'principal',
      password: 'Password@123',
      rememberMe: true,
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsSubmitting(true);
    setAuthError(null);

    const matched = DEMO_USERS.find(
      (u) =>
        u.username === data.identifier.toLowerCase() ||
        data.identifier.toLowerCase().includes(u.username)
    );
    let targetRole: UserRole = matched?.role || 'PRINCIPAL';

    try {
      // Connect to NestJS backend API /api/v1/auth/login
      const response = await fetch('http://localhost:4000/api/v1/auth/login', {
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
          localStorage.setItem('edunexus_access_token', payload.accessToken);
          localStorage.setItem('edunexus_refresh_token', payload.refreshToken);
          localStorage.setItem('edunexus_user_info', JSON.stringify(payload.user));

          // Set user's primary role from API response
          const primaryRole = (payload.user?.roles?.[0] as UserRole) || targetRole;
          setRole(primaryRole);

          // Direct immediately to the user's own dedicated page (NOT /dashboard)
          const dest = ROLE_PORTAL_PATHS[primaryRole] || '/portal/student';
          window.location.replace(dest);
          return;
        }
      } else {
        // Fallback for offline demo mode
        if (matched && data.password === 'Password@123') {
          setRole(matched.role);
          const dest = ROLE_PORTAL_PATHS[matched.role] || '/portal/student';
          window.location.replace(dest);
          return;
        } else {
          const errData = await response.json().catch(() => ({}));
          setAuthError(errData.message || 'Authentication failed. Please verify your credentials or click a demo role below.');
          setIsSubmitting(false);
          return;
        }
      }
    } catch {
      // Local network fallback for dev/demo testing
      if (matched) {
        setRole(matched.role);
        const dest = ROLE_PORTAL_PATHS[matched.role] || '/portal/student';
        window.location.replace(dest);
        return;
      } else {
        setAuthError('Unable to connect to school server. Please verify your connection or click a demo role below.');
        setIsSubmitting(false);
        return;
      }
    }
  };

  const handleSelectDemoRole = (demo: typeof DEMO_USERS[0]) => {
    setValue('identifier', demo.username);
    setValue('password', 'Password@123');
    setRole(demo.role);
    setAuthError(null);
    // Direct immediately to his/her own dedicated page (NOT /dashboard)
    const dest = ROLE_PORTAL_PATHS[demo.role] || '/portal/student';
    window.location.replace(dest);
  };

  return (
    <main className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-4 sm:p-6 lg:p-8 relative overflow-hidden">
      {/* Decorative Ethiopian Tricolor Accent Ribbon */}
      <div className="absolute top-0 left-0 right-0 h-1.5 flex">
        <div className="h-full w-1/3 bg-[#007A3D]" />
        <div className="h-full w-1/3 bg-[#FDB913]" />
        <div className="h-full w-1/3 bg-[#DA121A]" />
      </div>

      {/* Language Switcher Float */}
      <header className="absolute top-5 right-5 sm:top-8 sm:right-8 z-10">
        <button
          type="button"
          onClick={toggleLocale}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/10 text-xs font-semibold tracking-wide transition-all shadow-lg hover:border-accent-400 cursor-pointer"
          aria-label="Switch Language / ቋንቋ ቀይር"
        >
          <Globe className="h-3.5 w-3.5 text-accent-400" />
          <span>{locale === 'en' ? 'አማርኛ' : 'English'}</span>
        </button>
      </header>

      {/* Main Container */}
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden shadow-2xl border border-slate-700/60 bg-white">
        {/* Left Side: Ethiopian Educational Context & Hero Banner */}
        <div className="lg:col-span-5 bg-gradient-to-b from-[#005229] via-[#007A3D] to-[#003d1e] p-8 text-white flex flex-col justify-between relative">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-xl bg-white/15 flex items-center justify-center border border-white/20 backdrop-blur-sm shadow-inner">
                <GraduationCap className="h-6 w-6 text-accent-300" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
                  EduNexus <span className="text-accent-300 font-extrabold text-xs uppercase tracking-widest px-1.5 py-0.5 rounded bg-black/20">ET</span>
                </h1>
                <p className="text-xs text-emerald-100 font-medium tracking-wide">
                  {locale === 'am' ? 'የኢትዮጵያ ሁለተኛና መሰናዶ ት/ቤት' : 'Ethiopian Secondary & Prep'}
                </p>
              </div>
            </div>

            <div className="space-y-4 pt-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1 text-[11px] font-bold text-accent-300 uppercase tracking-widest">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>2017 E.C. Academic Year</span>
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-white leading-snug">
                  {locale === 'am' ? 'የተሟላ የትምህርት ቤት ዲጂታል ስርዓት' : 'Unified High School Digital Ecosystem'}
                </h2>
                <p className="text-xs text-emerald-100/90 leading-relaxed pt-1">
                  {locale === 'am'
                    ? 'የተማሪዎች ውጤት፣ የ11ኛ እና 12ኛ ክፍል የተፈጥሮና ማህበራዊ ሳይንስ ዘርፎች፣ የቴሌብር ክፍያዎች እና የዘመናት አቆጣጠር (13 ወራት)።'
                    : 'Stream allocations (Natural vs Social), continuous assessment scoring, Telebirr/CBE reconciliation, and dual Ethiopian Ge’ez calendar.'}
                </p>
              </div>

              <div className="space-y-2 pt-2 text-xs">
                <div className="flex items-center gap-2 text-emerald-100">
                  <CheckCircle2 className="h-4 w-4 text-accent-300 flex-shrink-0" />
                  <span>Argon2id & Multi-Tenant Segregation</span>
                </div>
                <div className="flex items-center gap-2 text-emerald-100">
                  <CheckCircle2 className="h-4 w-4 text-accent-300 flex-shrink-0" />
                  <span>Telebirr SuperApp & CBE-Birr Gateway</span>
                </div>
                <div className="flex items-center gap-2 text-emerald-100">
                  <CheckCircle2 className="h-4 w-4 text-accent-300 flex-shrink-0" />
                  <span>MoE Curriculum & National ESSLCE Readiness</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 text-[11px] text-emerald-200/80">
            Federal Ministry of Education & Regional Bureau Standards
          </div>
        </div>

        {/* Right Side: Form and Quick Demo Buttons */}
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-white">
          <div>
            <div className="mb-6">
              <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                {t('auth.title')}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {t('auth.subtitle')}
              </p>
            </div>

            {authError && (
              <div className="mb-4 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                {authError}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
              {/* Identifier */}
              <div>
                <label
                  htmlFor="identifier"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  {t('auth.credentialLabel')}
                </label>
                <div className="relative rounded-lg shadow-xs">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <User className="h-4 w-4" />
                  </div>
                  <input
                    id="identifier"
                    type="text"
                    autoComplete="username"
                    placeholder={t('auth.credentialPlaceholder')}
                    {...register('identifier')}
                    className="block w-full rounded-lg border border-slate-300 pl-10 pr-3.5 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-primary-600 focus:ring-1 focus:ring-primary-500 focus:outline-none transition-all"
                  />
                </div>
                {errors.identifier && (
                  <p className="mt-1 text-xs text-rose-600">{errors.identifier.message}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label
                    htmlFor="password"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    {t('auth.passwordLabel')}
                  </label>
                  <span className="text-[11px] text-primary-600 font-medium">
                    Default: Password@123
                  </span>
                </div>
                <div className="relative rounded-lg shadow-xs">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <Lock className="h-4 w-4" />
                  </div>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder={t('auth.passwordPlaceholder')}
                    {...register('password')}
                    className="block w-full rounded-lg border border-slate-300 pl-10 pr-10 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-primary-600 focus:ring-1 focus:ring-primary-500 focus:outline-none transition-all font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-xs text-rose-600">{errors.password.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-2 flex items-center justify-center gap-2 rounded-lg bg-primary-600 hover:bg-primary-700 active:bg-primary-800 text-white font-bold py-2.5 px-4 text-xs shadow-md shadow-primary-600/20 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-500/40 transition-all disabled:opacity-60 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>{t('auth.authenticating')}</span>
                  </>
                ) : (
                  <>
                    <BookOpen className="h-4 w-4" />
                    <span>{t('auth.signInButton')}</span>
                  </>
                )}
              </button>
            </form>

            {/* Quick Demo Roles 1-Click Fill */}
            <div className="mt-5 pt-4 border-t border-slate-200">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                {locale === 'am' ? 'ፈጣን የሙከራ መለያዎች (1-ክሊክ)' : '1-Click Quick Demo Login (Password: Password@123)'}
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                {DEMO_USERS.map((demo) => {
                  const Icon = demo.icon;
                  return (
                    <button
                      key={demo.role}
                      type="button"
                      onClick={() => handleSelectDemoRole(demo)}
                      className="p-1.5 rounded-lg border border-slate-200 hover:border-primary-400 bg-slate-50 hover:bg-primary-50 text-slate-700 text-left transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <Icon className="h-3 w-3 text-primary-600 flex-shrink-0" />
                      <span className="text-[10px] font-bold truncate">
                        {locale === 'am' ? demo.labelAm : demo.labelEn}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Security Disclaimer */}
          <p className="mt-4 text-center text-[10px] text-slate-400 leading-normal">
            {t('auth.disclaimer')}
          </p>
        </div>
      </div>
    </main>
  );
}
