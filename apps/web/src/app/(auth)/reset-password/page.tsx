'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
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
  CheckCircle2,
  XCircle,
  ArrowRight,
  ArrowLeft,
  KeyRound,
  RotateCcw,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';

const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, { message: 'Password must be at least 8 characters long' })
      .regex(/[A-Z]/, { message: 'Must contain at least one uppercase letter' })
      .regex(/[a-z]/, { message: 'Must contain at least one lowercase letter' })
      .regex(/[0-9]/, { message: 'Must contain at least one number' })
      .regex(/[^A-Za-z0-9]/, { message: 'Must contain at least one special character' }),
    confirmPassword: z.string().min(1, { message: 'Please confirm your new password' }),
    invalidateSessions: z.boolean().default(true),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ['confirmPassword'],
  });

type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;

export default function ResetPasswordPage() {
  const { locale, setLocale } = useI18n();
  const router = useRouter();
  const isAm = locale === 'am';

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
      invalidateSessions: true,
    },
  });

  const pwd = watch('password') || '';

  // Password criteria verification
  const criteria = [
    { label: isAm ? 'ቢያንስ 8 ፊደላት' : 'At least 8 characters', met: pwd.length >= 8 },
    { label: isAm ? 'አንድ ትልቅ ፊደል (A-Z)' : 'One uppercase letter (A-Z)', met: /[A-Z]/.test(pwd) },
    { label: isAm ? 'አንድ ትንሽ ፊደል (a-z)' : 'One lowercase letter (a-z)', met: /[a-z]/.test(pwd) },
    { label: isAm ? 'አንድ ቁጥር (0-9)' : 'At least one number (0-9)', met: /[0-9]/.test(pwd) },
    { label: isAm ? 'ልዩ ምልክት (!@#$%^&*)' : 'Special character (!@#$%^&*)', met: /[^A-Za-z0-9]/.test(pwd) },
  ];

  const score = criteria.filter((c) => c.met).length;
  const strengthColor =
    score <= 2 ? 'bg-red-500' : score <= 4 ? 'bg-amber-500' : 'bg-emerald-500';
  const strengthText =
    score <= 2
      ? isAm
        ? 'ደካማ'
        : 'Weak'
      : score <= 4
      ? isAm
        ? 'መካከለኛ'
        : 'Good'
      : isAm
      ? 'ሉዓላዊ ደረጃ (ጠንካራ)'
      : 'Sovereign Grade (Strong)';

  const onSubmit = async (data: ResetPasswordValues) => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        router.push('/login');
      }, 2000);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#FAF8FF] font-sans text-[#131B2E] antialiased flex flex-col justify-between selection:bg-[#DCE1FF] selection:text-[#001551]">
      {/* Header */}
      <header className="w-full bg-white/95 backdrop-blur-md border-b border-[#EAEDFF] shadow-[0_1px_4px_rgba(15,23,42,0.04)] sticky top-0 z-30">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4">
          <Link href="/login" className="flex items-center gap-3">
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
                {isAm ? 'የትምህርት ሚኒስቴር • አዲስ የይለፍ ቃል' : 'FDRE Ministry of Education • Password Setup'}
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAEDFF] text-[#131B2E] text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-[#0D9488]" />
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

      {/* Main Password Reset Card */}
      <main className="flex-1 w-full max-w-xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col justify-center">
        <div className="bg-white rounded-2xl shadow-xl border border-[#DAE2FD] p-6 sm:p-10 relative overflow-hidden">
          <div className="flex items-center justify-between pb-4 border-b border-[#EAEDFF]">
            <div className="flex items-center gap-2 text-xs text-[#434655]">
              <KeyRound className="w-4 h-4 text-[#1D4ED8]" />
              <span className="font-medium">INSA Federal Cryptographic Standard</span>
            </div>
            <span className="text-[11px] font-semibold text-[#1D4ED8] bg-[#DCE1FF] px-2.5 py-0.5 rounded-full">
              Screen 03 (AUTH-03)
            </span>
          </div>

          {!isSuccess ? (
            <div className="space-y-6 pt-6">
              <div>
                <h2 className="font-headline font-bold text-2xl sm:text-3xl text-[#131B2E] tracking-tight">
                  {isAm ? 'አዲስ ጠንካራ የይለፍ ቃል ይፍጠሩ' : 'Create New Strong Password'}
                </h2>
                <p className="text-sm text-[#434655] mt-1.5 leading-relaxed">
                  {isAm
                    ? 'አዲሱ የይለፍ ቃልዎ የሀገራዊ የኢንሳ ደህንነት መስፈርቶችን ማሟላት አለበት እና ካለፉት 3 የይለፍ ቃሎች ጋር አንድ አይነት መሆን አይችልም።'
                    : 'Your new password must satisfy federal INSA security standards and cannot match your previous 3 passwords.'}
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* New Password */}
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-[#131B2E]">
                    {isAm ? 'አዲስ የይለፍ ቃል *' : 'New Master Password *'}
                  </label>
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

                {/* Password Strength Meter */}
                {pwd.length > 0 && (
                  <div className="space-y-2 p-3 rounded-xl bg-[#F8FAFC] border border-[#EAEDFF]">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#434655]">
                        {isAm ? 'የይለፍ ቃል ጥንካሬ፡' : 'Password Strength:'}
                      </span>
                      <span className="font-bold text-[#131B2E]">{strengthText}</span>
                    </div>

                    <div className="w-full h-1.5 bg-[#DAE2FD] rounded-full overflow-hidden">
                      <div
                        className={`h-full ${strengthColor} transition-all duration-300`}
                        style={{ width: `${(score / 5) * 100}%` }}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 pt-1">
                      {criteria.map((c, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-[11px]">
                          {c.met ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                          )}
                          <span className={c.met ? 'text-[#131B2E] font-medium' : 'text-[#747686]'}>
                            {c.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Confirm Password */}
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-[#131B2E]">
                    {isAm ? 'አዲሱን የይለፍ ቃል ያረጋግጡ *' : 'Confirm New Password *'}
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirm ? 'text' : 'password'}
                      {...register('confirmPassword')}
                      placeholder="••••••••••••"
                      className="w-full pl-3.5 pr-10 py-2.5 bg-[#F2F3FF] rounded-lg text-xs text-[#131B2E] border border-[#DAE2FD] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#747686] hover:text-[#131B2E] cursor-pointer"
                    >
                      {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-[11px] text-[#DC2626] font-medium">
                      {errors.confirmPassword.message}
                    </p>
                  )}
                </div>

                {/* Invalidate Global Sessions Checkbox */}
                <div className="pt-1">
                  <label className="flex items-start gap-2.5 cursor-pointer select-none p-3 rounded-xl bg-[#F2F3FF] border border-[#DAE2FD]">
                    <input
                      type="checkbox"
                      {...register('invalidateSessions')}
                      className="w-4 h-4 mt-0.5 rounded text-[#1D4ED8] focus:ring-[#1D4ED8] accent-[#1D4ED8] cursor-pointer"
                    />
                    <div className="text-xs">
                      <span className="font-semibold text-[#131B2E] block">
                        {isAm ? 'ሁሉንም ንቁ ክፍለ-ጊዜዎች ዘግተህ ውጣ (Global Invalidation)' : 'Global Session Invalidation'}
                      </span>
                      <span className="text-[#434655] text-[11px] mt-0.5 block leading-snug">
                        {isAm
                          ? 'በሌሎች ስልኮችና የት/ቤት ኮምፒውተሮች ላይ የተከፈቱ መለያዎችን በሙሉ ወዲያውኑ ይዘጋል።'
                          : 'Sign out of all other active sessions and mobile devices across EthSwitch and school terminals.'}
                      </span>
                    </div>
                  </label>
                </div>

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
                        <RotateCcw className="w-4 h-4" />
                        <span>{isAm ? 'የይለፍ ቃል አድስ እና ወደ መድረክ ግባ' : 'Update Password & Access Portal'}</span>
                      </>
                    )}
                  </button>

                  <Link
                    href="/login"
                    className="w-full py-2.5 px-4 rounded-lg bg-[#F2F3FF] hover:bg-[#EAEDFF] text-[#131B2E] font-semibold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4 text-[#747686]" />
                    <span>{isAm ? 'ሰርዝና ወደ መግቢያ ተመለስ' : 'Cancel & Return to Login'}</span>
                  </Link>
                </div>
              </form>
            </div>
          ) : (
            /* Success State */
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-headline font-bold text-2xl text-[#131B2E]">
                  {isAm ? 'የይለፍ ቃልዎ በተሳካ ሁኔታ ተቀይሯል!' : 'Password Successfully Updated!'}
                </h3>
                <p className="text-sm text-[#434655] mt-1 max-w-sm mx-auto">
                  {isAm
                    ? 'አዲሱ የይለፍ ቃልዎ ተመዝግቧል። ወደ ሉዓላዊ መግቢያ ገጽ እየተላለፉ ነው...'
                    : 'Your sovereign credentials have been updated securely. Redirecting to login portal...'}
                </p>
              </div>
              <div className="pt-2">
                <div className="w-6 h-6 border-2 border-[#1D4ED8] border-t-transparent rounded-full animate-spin mx-auto" />
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full bg-white border-t border-[#EAEDFF] py-3">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#747686]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0D9488]" />
            <span>Federal Democratic Republic of Ethiopia • Ministry of Education</span>
          </div>
          <div className="text-[11px] text-[#747686]">
            Screen 03 (AUTH-03) • INSA Grade Security
          </div>
        </div>
      </footer>
    </div>
  );
}
