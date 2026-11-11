'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  School,
  Mail,
  Phone,
  Fingerprint,
  Shield,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Send,
  Lock,
  Sparkles,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';

type RecoveryMethod = 'email' | 'phone' | 'fayda';

const forgotPasswordSchema = z.object({
  identifier: z
    .string()
    .min(3, { message: 'Please enter a valid email, phone (+251), or Fayda number' }),
});

type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordPage() {
  const { locale, setLocale } = useI18n();
  const router = useRouter();
  const isAm = locale === 'am';

  const [method, setMethod] = useState<RecoveryMethod>('email');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dispatched, setDispatched] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [countdown, setCountdown] = useState(60);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      identifier: 'admin.tefera@addismodel.edu.et',
    },
  });

  const handleMethodChange = (m: RecoveryMethod) => {
    setMethod(m);
    if (m === 'email') {
      setValue('identifier', 'admin.tefera@addismodel.edu.et');
    } else if (m === 'phone') {
      setValue('identifier', '+251 91 123 4567');
    } else {
      setValue('identifier', 'FAYDA-9402-8172');
    }
  };

  const onSubmit = async (data: ForgotPasswordValues) => {
    setIsSubmitting(true);
    // Simulate backend token / OTP generation via Ethio Telecom or Mail server
    setTimeout(() => {
      setIsSubmitting(false);
      setDispatched(true);
      // Start countdown
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }, 1000);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode.length >= 4) {
      router.push('/reset-password');
    }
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
                {isAm ? 'የትምህርት ሚኒስቴር • የመለያ ማደሻ' : 'FDRE Ministry of Education • Credential Recovery'}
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

      {/* Main Recovery Form */}
      <main className="flex-1 w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-14 flex flex-col justify-center">
        <div className="bg-white rounded-2xl shadow-xl border border-[#DAE2FD] p-6 sm:p-10 relative overflow-hidden">
          {/* Top Banner & INSA Badge */}
          <div className="flex items-center justify-between pb-4 border-b border-[#EAEDFF]">
            <div className="flex items-center gap-2 text-xs text-[#434655]">
              <Shield className="w-4 h-4 text-[#1D4ED8]" />
              <span className="font-medium">INSA Recovery Protocol #REC-2026</span>
            </div>
            <span className="text-[11px] font-semibold text-[#0D9488] bg-[#CCFBF1] px-2.5 py-0.5 rounded-full">
              Sovereign TLS Active
            </span>
          </div>

          <div className="space-y-6 pt-6">
            <div>
              <h2 className="font-headline font-bold text-2xl sm:text-3xl text-[#131B2E] tracking-tight">
                {isAm ? 'የይለፍ ቃልዎን ረሱ?' : 'Forgot Your Portal Password?'}
              </h2>
              <p className="text-sm text-[#434655] mt-1.5 leading-relaxed">
                {isAm
                  ? 'የተረጋገጠውን የመለያ መልሶ ማግኛ ዘዴዎን በመምረጥ የተመሰጠረውን የማረጋገጫ ኮድ ወይም ማስፈንጠሪያ ይቀበሉ።'
                  : 'Select your verified identity recovery vector to dispatch an authenticated reset token or OTP.'}
              </p>
            </div>

            {/* 3 Recovery Vector Options */}
            <div className="space-y-2">
              <label className="text-[11px] font-semibold uppercase tracking-wider text-[#747686] block">
                {isAm ? 'የመልሶ ማግኛ መንገድ ይምረጡ / Recovery Vector' : 'Select Recovery Vector / የመልሶ ማግኛ መንገድ'}
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {/* Method 1: Email */}
                <button
                  type="button"
                  onClick={() => handleMethodChange('email')}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    method === 'email'
                      ? 'border-[#1D4ED8] bg-[#F2F3FF] shadow-sm'
                      : 'border-[#DAE2FD] bg-white hover:bg-[#FAF8FF]'
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-2">
                    <div className="w-8 h-8 rounded-lg bg-[#DCE1FF] text-[#1D4ED8] flex items-center justify-center">
                      <Mail className="w-4 h-4" />
                    </div>
                    {method === 'email' && <CheckCircle2 className="w-4 h-4 text-[#1D4ED8]" />}
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-[#131B2E]">
                      {isAm ? 'ተቋማዊ ኢሜይል' : 'Institutional Email'}
                    </h4>
                    <p className="text-[11px] text-[#434655] mt-0.5 leading-snug">
                      {isAm ? 'የተመሰጠረ የማደሻ ማስፈንጠሪያ' : 'Encrypted link & 6-digit key'}
                    </p>
                  </div>
                </button>

                {/* Method 2: Phone */}
                <button
                  type="button"
                  onClick={() => handleMethodChange('phone')}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    method === 'phone'
                      ? 'border-[#0D9488] bg-[#F0FDFA] shadow-sm'
                      : 'border-[#DAE2FD] bg-white hover:bg-[#FAF8FF]'
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-2">
                    <div className="w-8 h-8 rounded-lg bg-[#CCFBF1] text-[#0D9488] flex items-center justify-center">
                      <Phone className="w-4 h-4" />
                    </div>
                    {method === 'phone' && <CheckCircle2 className="w-4 h-4 text-[#0D9488]" />}
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-[#131B2E]">
                      {isAm ? 'ኢትዮ ቴሌኮም (+251)' : 'Ethio Telecom (+251)'}
                    </h4>
                    <p className="text-[11px] text-[#434655] mt-0.5 leading-snug">
                      {isAm ? 'ፈጣን ኤስኤምኤስ በ8440' : 'Instant SMS OTP via #8440'}
                    </p>
                  </div>
                </button>

                {/* Method 3: Fayda */}
                <button
                  type="button"
                  onClick={() => handleMethodChange('fayda')}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    method === 'fayda'
                      ? 'border-[#D97706] bg-[#FFFBEB] shadow-sm'
                      : 'border-[#DAE2FD] bg-white hover:bg-[#FAF8FF]'
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-2">
                    <div className="w-8 h-8 rounded-lg bg-[#FEF3C7] text-[#D97706] flex items-center justify-center">
                      <Fingerprint className="w-4 h-4" />
                    </div>
                    {method === 'fayda' && <CheckCircle2 className="w-4 h-4 text-[#D97706]" />}
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-[#131B2E]">
                      {isAm ? 'የፋይዳ ብሔራዊ መለያ' : 'Fayda National ID'}
                    </h4>
                    <p className="text-[11px] text-[#434655] mt-0.5 leading-snug">
                      {isAm ? 'የቀጥታ ባዮሜትሪክ ዳሰሳ' : 'Biometric NID API verification'}
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* Input & Action Form */}
            {!dispatched ? (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-2">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-[#131B2E]">
                    {method === 'email'
                      ? isAm
                        ? 'የተመዘገበ ተቋማዊ ኢሜይል አድራሻ'
                        : 'Registered Institutional Email Address'
                      : method === 'phone'
                      ? isAm
                        ? 'የኢትዮ ቴሌኮም ስልክ መስመር (+251)'
                        : 'Ethio Telecom SIM Line (+251)'
                      : isAm
                      ? 'የፋይዳ መለያ ቁጥር (FIN / FCN)'
                      : 'Fayda Identification Number (FIN / FCN)'}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      {...register('identifier')}
                      placeholder={
                        method === 'email'
                          ? 'admin.tefera@addismodel.edu.et'
                          : method === 'phone'
                          ? '+251 91 123 4567'
                          : 'FAYDA-9402-8172'
                      }
                      className="w-full px-3.5 py-2.5 bg-[#F2F3FF] rounded-lg text-xs text-[#131B2E] border border-[#DAE2FD] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] transition-all"
                    />
                  </div>
                  {errors.identifier && (
                    <p className="text-[11px] text-[#DC2626] font-medium">{errors.identifier.message}</p>
                  )}
                </div>

                <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#EAEDFF] text-[11px] text-[#747686] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#0D9488] shrink-0" />
                  <span>
                    {isAm
                      ? 'በኢትዮጵያ ኢንሳ የተጠበቀ (በ15 ደቂቃ ቢበዛ 3 ሙከራዎች ይፈቀዳሉ)'
                      : 'Protected by INSA Rate-Limiter (Maximum 3 reset dispatches per 15 mins)'}
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 px-4 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] active:scale-[0.99] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-75"
                >
                  {isSubmitting ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>{isAm ? 'የይለፍ ቃል ማደሻ ኮድ ላክ' : 'Send Cryptographic Reset Instructions'}</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* Success & OTP Input Phase */
              <form onSubmit={handleVerifyOtp} className="space-y-4 pt-2">
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs space-y-1">
                  <div className="flex items-center gap-2 font-bold text-emerald-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>{isAm ? 'ማረጋገጫው በተሳካ ሁኔታ ተልኳል!' : 'Recovery token dispatched!'}</span>
                  </div>
                  <p className="text-emerald-700">
                    {method === 'email'
                      ? isAm
                        ? 'ወደ ኢሜይልዎ የተላከውን የ6-አሃዝ ኮድ ያስገቡ ወይም በማስፈንጠሪያው ይቀጥሉ።'
                        : 'A 6-digit cryptographic verification key has been sent to your institutional email.'
                      : isAm
                      ? 'ወደ ስልክዎ በኤስኤምኤስ የተላከውን የ6-አሃዝ ኮድ ያስገቡ።'
                      : 'An instant SMS OTP has been delivered via shortcode 8440 to your phone.'}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-[#131B2E]">
                    {isAm ? 'የ6-አሃዝ ማረጋገጫ ኮድ (OTP)' : 'Enter 6-Digit Verification Code (OTP)'}
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    placeholder="948210"
                    className="w-full px-3.5 py-3 text-center text-lg font-mono tracking-widest bg-[#F2F3FF] rounded-lg text-[#131B2E] border border-[#DAE2FD] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                    required
                  />
                </div>

                <div className="flex items-center justify-between text-xs text-[#747686]">
                  <div className="flex items-center gap-1 font-mono">
                    <Clock className="w-3.5 h-3.5" />
                    <span>00:{countdown < 10 ? `0${countdown}` : countdown}</span>
                  </div>
                  <button
                    type="button"
                    disabled={countdown > 0}
                    onClick={() => {
                      setCountdown(60);
                      setDispatched(false);
                    }}
                    className="text-[#1D4ED8] hover:underline font-semibold disabled:text-[#747686] cursor-pointer"
                  >
                    {isAm ? 'ኮዱን በድጋሚ ላክ' : 'Resend Code'}
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] active:scale-[0.99] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                >
                  <Lock className="w-4 h-4" />
                  <span>{isAm ? 'ኮዱን አረጋግጥ እና የይለፍ ቃል ቀይር' : 'Verify Code & Set New Password'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}

            {/* Back to Login Footer */}
            <div className="pt-4 border-t border-[#EAEDFF] text-center">
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{isAm ? 'የይለፍ ቃልዎን አስታውሰዋል? ወደ መግቢያ ይመለሱ' : 'Remembered your credentials? Return to Sovereign Login'}</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Global Platform Footer */}
      <footer className="w-full bg-white border-t border-[#EAEDFF] py-3">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#747686]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0D9488]" />
            <span>Federal Democratic Republic of Ethiopia • Ministry of Education</span>
          </div>
          <div className="text-[11px] text-[#747686]">
            Screen 02 (AUTH-02) • Canonical Stitch Specification
          </div>
        </div>
      </footer>
    </div>
  );
}
