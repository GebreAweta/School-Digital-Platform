'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  School,
  Mail,
  Shield,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Smartphone,
  Edit2,
  Lock,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';

export default function VerifyEmailPage() {
  const { locale, setLocale } = useI18n();
  const router = useRouter();
  const isAm = locale === 'am';

  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const [emailAddress, setEmailAddress] = useState('s.tefera@addismodel.edu.et');
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [newEmail, setNewEmail] = useState(emailAddress);
  const [countdown, setCountdown] = useState(102); // 1m 42s
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [smsDispatched, setSmsDispatched] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleDigitChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newDigits = [...digits];
    newDigits[index] = value.slice(-1);
    setDigits(newDigits);
    setErrorMessage(null);

    // Auto-advance to next input
    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').trim();
    if (/^\d{6}$/.test(pasted)) {
      setDigits(pasted.split(''));
      inputsRef.current[5]?.focus();
    }
  };

  const fullCode = digits.join('');
  const filledCount = digits.filter((d) => d !== '').length;

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullCode.length !== 6) {
      setErrorMessage(isAm ? 'እባክዎን ባለ 6-አሃዝ የማረጋገጫ ኮድ ሙሉውን ያስገቡ' : 'Please enter the complete 6-digit security code');
      return;
    }

    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setIsSuccess(true);
      setTimeout(() => {
        router.push('/admin');
      }, 1800);
    }, 1200);
  };

  const formatCountdown = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m < 10 ? `0${m}` : m}:${s < 10 ? `0${s}` : s}`;
  };

  const handleResendEmail = () => {
    setCountdown(120);
    setSmsDispatched(false);
    setErrorMessage(null);
  };

  const handleDispatchSms = () => {
    setSmsDispatched(true);
    setCountdown(90);
    setErrorMessage(null);
  };

  const handleSaveEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (newEmail.includes('@') && newEmail.includes('.')) {
      setEmailAddress(newEmail);
      setIsEditingEmail(false);
      setCountdown(120);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8FF] font-sans text-[#131B2E] antialiased flex flex-col justify-between selection:bg-[#DCE1FF] selection:text-[#001551]">
      {/* Top Header */}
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
                {isAm ? 'የትምህርት ሚኒስቴር • የማረጋገጫ አገልግሎት' : 'FDRE Ministry of Education • Central Authentication Service'}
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

      {/* Main Email Verification Workspace */}
      <main className="flex-1 w-full max-w-xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col justify-center">
        <div className="bg-white rounded-2xl shadow-xl border border-[#DAE2FD] p-6 sm:p-10 relative overflow-hidden">
          {/* Top Compliance Badge */}
          <div className="flex items-center justify-between pb-4 border-b border-[#EAEDFF]">
            <div className="flex items-center gap-2 text-xs text-[#434655]">
              <Shield className="w-4 h-4 text-[#1D4ED8]" />
              <span className="font-medium">FDRE MoE CAS 2018 Protocol</span>
            </div>
            <span className="text-[11px] font-semibold text-[#0D9488] bg-[#CCFBF1] px-2.5 py-0.5 rounded-full">
              Screen 04 (AUTH-04)
            </span>
          </div>

          {!isSuccess ? (
            <div className="space-y-6 pt-6">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#E2E7FF] text-[#1D4ED8] mb-2 uppercase tracking-wide">
                  {isAm ? 'የ2018 ዓ.ም የሂሳብ ተገዢነት ማረጋገጫ' : 'Academic Year 2018 E.C. Account Compliance'}
                </span>
                <h2 className="font-headline font-bold text-2xl sm:text-3xl text-[#131B2E] tracking-tight">
                  {isAm ? 'የተቋም ኢሜይልዎን ያረጋግጡ' : 'Verify Your Institutional Email'}
                </h2>
                <div className="text-sm text-[#434655] mt-1.5 flex flex-wrap items-center gap-1.5 leading-relaxed">
                  <span>
                    {isAm
                      ? 'ባለ 6-አሃዝ የደህንነት ማረጋገጫ ኮድ ወደዚህ አድራሻ ልከናል፡'
                      : 'We sent an official 6-digit cryptographic verification code to'}
                  </span>
                  {!isEditingEmail ? (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#1D4ED8] bg-[#F2F3FF] px-2 py-0.5 rounded-md text-xs font-mono">
                      <Mail className="w-3.5 h-3.5" />
                      <span>{emailAddress}</span>
                      <button
                        type="button"
                        onClick={() => setIsEditingEmail(true)}
                        className="text-[#747686] hover:text-[#1D4ED8] cursor-pointer ml-1"
                        title="Edit email"
                      >
                        <Edit2 className="w-3 h-3" />
                      </button>
                    </span>
                  ) : (
                    <form onSubmit={handleSaveEmail} className="inline-flex items-center gap-1 mt-1">
                      <input
                        type="email"
                        value={newEmail}
                        onChange={(e) => setNewEmail(e.target.value)}
                        className="px-2 py-1 text-xs border border-[#1D4ED8] rounded bg-white text-[#131B2E]"
                        required
                      />
                      <button
                        type="submit"
                        className="px-2 py-1 text-[11px] bg-[#1D4ED8] text-white font-semibold rounded cursor-pointer"
                      >
                        Save
                      </button>
                    </form>
                  )}
                </div>
              </div>

              {smsDispatched && (
                <div className="p-3 rounded-xl bg-[#F0FDFA] border border-[#99F6E4] text-xs text-[#0F766E] flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-[#0D9488] shrink-0" />
                  <span>
                    {isAm
                      ? 'ኮዱ በኢትዮ ቴሌኮም ኤስኤምኤስ በኩል ወደ +251 91 123 •••• ተልኳል!'
                      : 'Code dispatched via Ethio Telecom SMS to +251 91 123 ••••!'}
                  </span>
                </div>
              )}

              {errorMessage && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-[#BA1A1A] text-xs font-medium">
                  {errorMessage}
                </div>
              )}

              <form onSubmit={handleVerify} className="space-y-5">
                {/* 6-Digit Segmented OTP Input Grid */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-[#131B2E]">
                    {isAm ? 'ባለ 6-አሃዝ የደህንነት ኮድ ያስገቡ፡' : 'Enter 6-digit security token:'}
                  </label>
                  <div className="grid grid-cols-6 gap-2 sm:gap-3" onPaste={handlePaste}>
                    {digits.map((digit, index) => (
                      <input
                        key={index}
                        ref={(el) => {
                          inputsRef.current[index] = el;
                        }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleDigitChange(index, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                        className={`h-12 sm:h-14 text-center text-xl font-mono font-bold rounded-xl border transition-all ${
                          digit
                            ? 'border-[#1D4ED8] bg-[#F2F3FF] text-[#1D4ED8] ring-2 ring-[#1D4ED8]/20'
                            : 'border-[#DAE2FD] bg-white text-[#131B2E] focus:border-[#1D4ED8] focus:bg-[#FAF8FF] focus:outline-none'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-[#747686] pt-1">
                    <span>
                      {isAm
                        ? `የተረጋገጠ፡ ${filledCount} ከ 6 አሃዝ`
                        : `Input status: ${filledCount} of 6 digits entered`}
                    </span>
                    <span className="font-mono text-[#434655]">Session: #ET-7719-X</span>
                  </div>
                </div>

                {/* Resend & Timer Info */}
                <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#EAEDFF] flex items-center justify-between text-xs text-[#747686]">
                  <div className="flex items-center gap-1.5 font-medium">
                    <Clock className="w-3.5 h-3.5 text-[#D97706]" />
                    <span>{isAm ? 'ኮዱ የሚቆይበት ጊዜ፡' : 'Resend code in'}</span>
                    <span className="font-mono font-bold text-[#131B2E]">{formatCountdown(countdown)}</span>
                  </div>
                  <button
                    type="button"
                    disabled={countdown > 0}
                    onClick={handleResendEmail}
                    className="text-[#1D4ED8] font-semibold hover:underline disabled:text-[#747686] cursor-pointer"
                  >
                    {isAm ? 'ኢሜይል በድጋሚ ላክ' : 'Resend Code'}
                  </button>
                </div>

                {/* Primary Submit Button */}
                <button
                  type="submit"
                  disabled={isVerifying || fullCode.length !== 6}
                  className="w-full py-3 px-4 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] active:scale-[0.99] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-60"
                >
                  {isVerifying ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>{isAm ? 'አረጋግጥ እና ወደ ስርዓቱ ቀጥል' : 'Verify & Continue to Onboarding'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                {/* Secondary Dispatch Options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleResendEmail}
                    disabled={countdown > 0}
                    className="py-2.5 px-3 rounded-lg border border-[#DAE2FD] hover:bg-[#F2F3FF] text-[#131B2E] font-medium text-xs flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#1D4ED8]" />
                    <span>{isAm ? 'በኢሜይል በድጋሚ ላክ' : 'Resend via Email'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDispatchSms}
                    className="py-2.5 px-3 rounded-lg border border-[#DAE2FD] hover:bg-[#F0FDFA] text-[#131B2E] font-medium text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <Smartphone className="w-3.5 h-3.5 text-[#0D9488]" />
                    <span>{isAm ? 'በኢትዮ ቴሌኮም ኤስኤምኤስ ላክ' : 'Dispatch via SMS'}</span>
                  </button>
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
                  {isAm ? 'ኢሜይልዎ በተሳካ ሁኔታ ተረጋግጧል!' : 'Email Verified Successfully!'}
                </h3>
                <p className="text-sm text-[#434655] mt-1 max-w-sm mx-auto">
                  {isAm
                    ? 'የተቋም መለያዎ ንቁ ሆኗል። ወደ ዋናው ዳሽቦርድ እየተላለፉ ነው...'
                    : 'Your institutional account is verified and ready. Directing to administrative workspace...'}
                </p>
              </div>
              <div className="pt-2">
                <div className="w-6 h-6 border-2 border-[#1D4ED8] border-t-transparent rounded-full animate-spin mx-auto" />
              </div>
            </div>
          )}

          {/* Footer Back Link */}
          <div className="pt-6 border-t border-[#EAEDFF] text-center mt-6">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{isAm ? 'ወደ መግቢያ ገጽ ተመለስ' : 'Return to Sovereign Login'}</span>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full bg-white border-t border-[#EAEDFF] py-3">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#747686]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0D9488]" />
            <span>Federal Democratic Republic of Ethiopia • Ministry of Education CAS</span>
          </div>
          <div className="text-[11px] text-[#747686]">
            Screen 04 (AUTH-04) • Canonical Stitch Specification
          </div>
        </div>
      </footer>
    </div>
  );
}
