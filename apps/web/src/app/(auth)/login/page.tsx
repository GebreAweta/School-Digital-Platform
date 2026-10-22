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
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';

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

export default function LoginPage() {
  const { locale, toggleLocale, t } = useI18n();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      identifier: '',
      password: '',
      rememberMe: false,
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsSubmitting(true);
    setAuthError(null);

    try {
      // Frontend client login demo handler
      // In full integration this POSTs to /api/v1/auth/login
      await new Promise((res) => setTimeout(res, 900));
      // Navigate to dashboard
      window.location.href = '/dashboard';
    } catch {
      setAuthError('Authentication failed. Please verify your credentials.');
      setIsSubmitting(false);
    }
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
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/10 text-xs font-semibold tracking-wide transition-all shadow-lg hover:border-accent-400"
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
                <p className="text-xs text-white/80 font-medium">Secondary & Preparatory</p>
              </div>
            </div>

            <div className="pt-4">
              <h2 className="text-2xl font-extrabold text-white leading-snug">
                {locale === 'am' ? 'የኢትዮጵያ ሁለተኛና መሰናዶ ትምህርት ቤቶች መድረክ' : 'Empowering Ethiopian Secondary Education'}
              </h2>
              <p className="mt-3 text-sm text-white/85 leading-relaxed">
                {locale === 'am'
                  ? 'ከ9ኛ እስከ 12ኛ ክፍል ላሉ ተማሪዎች፣ መምህራን እና አስተዳዳሪዎች የተዘጋጀ ዘመናዊ የዲጂታል አስተዳደር ሥርዓት።'
                  : 'Tailored for Grades 9–12: General Secondary, Natural Science, and Social Science streams with full Ge’ez calendar synchronization.'}
              </p>
            </div>

            {/* Feature Badges */}
            <ul className="space-y-2.5 pt-2 text-xs text-white/90">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent-300 flex-shrink-0" />
                <span>2017 E.C. Academic Calendar Ready</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent-300 flex-shrink-0" />
                <span>Multi-Tenant School Isolation</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent-300 flex-shrink-0" />
                <span>Telebirr & CBE Birr Payment Workflows</span>
              </li>
            </ul>
          </div>

          <div className="pt-6 border-t border-white/15 text-[11px] text-white/70 flex items-center justify-between">
            <span className="flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-accent-300" /> ISO/IEC 27001 Grade
            </span>
            <span>EduNexus v1.0</span>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center bg-white">
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-primary-600">
              {t('common.ecYear')} • {t('common.academicYear')}
            </span>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">
              {t('auth.title')}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              {t('auth.subtitle')}
            </p>
          </div>

          {authError && (
            <div className="mb-4 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
              {authError}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Identifier Input */}
            <div>
              <label
                htmlFor="identifier"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                {t('auth.credentialLabel')}
              </label>
              <div className="relative rounded-lg shadow-sm">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <User className="h-4 w-4" />
                </div>
                <input
                  id="identifier"
                  type="text"
                  autoComplete="username"
                  placeholder={t('auth.credentialPlaceholder')}
                  {...register('identifier')}
                  className="block w-full rounded-lg border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-primary-600 focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all"
                />
              </div>
              {errors.identifier && (
                <p className="mt-1 text-xs text-rose-600">{errors.identifier.message}</p>
              )}
            </div>

            {/* Password Input */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label
                  htmlFor="password"
                  className="block text-xs font-semibold text-slate-700"
                >
                  {t('auth.passwordLabel')}
                </label>
                <a
                  href="#forgot"
                  className="text-xs font-semibold text-primary-600 hover:text-primary-700 hover:underline"
                >
                  {t('auth.forgotPassword')}
                </a>
              </div>
              <div className="relative rounded-lg shadow-sm">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder={t('auth.passwordPlaceholder')}
                  {...register('password')}
                  className="block w-full rounded-lg border border-slate-300 pl-10 pr-10 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-primary-600 focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-slate-600"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-rose-600">{errors.password.message}</p>
              )}
            </div>

            {/* Remember Me Checkbox */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  {...register('rememberMe')}
                  className="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                />
                <span className="text-xs text-slate-600 select-none">
                  {t('auth.rememberMe')}
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-2 flex items-center justify-center gap-2 rounded-lg bg-primary-600 hover:bg-primary-700 active:bg-primary-800 text-white font-bold py-2.5 px-4 text-sm shadow-md shadow-primary-600/20 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-500/40 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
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

          {/* Security Disclaimer */}
          <p className="mt-6 text-center text-[11px] text-slate-400 leading-normal">
            {t('auth.disclaimer')}
          </p>
        </div>
      </div>
    </main>
  );
}
