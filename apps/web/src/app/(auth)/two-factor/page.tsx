'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  School,
  Shield,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
  ArrowLeft,
  Smartphone,
  Fingerprint,
  KeyRound,
  RotateCcw,
  Check,
  AlertCircle,
  Radio,
  Lock,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { useRoleStore, ROLE_PORTAL_PATHS } from '@/lib/role-store';

type TwoFactorChannel = 'app' | 'sms' | 'fayda';

export default function TwoFactorPage() {
  const { locale, setLocale } = useI18n();
  const router = useRouter();
  const { currentRole } = useRoleStore();
  const isAm = locale === 'am';

  const [channel, setChannel] = useState<TwoFactorChannel>('app');
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const [countdown, setCountdown] = useState(30);
  const [trustDevice, setTrustDevice] = useState(true);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showBackupCode, setShowBackupCode] = useState(false);
  const [backupCode, setBackupCode] = useState('');

  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 30));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleDigitChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newDigits = [...digits];
    newDigits[index] = value.slice(-1);
    setDigits(newDigits);
    setErrorMessage(null);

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

  const handleAuthenticate = (e: React.FormEvent) => {
    e.preventDefault();
    if (showBackupCode) {
      if (backupCode.length < 8) {
        setErrorMessage(isAm ? 'እባክዎን ትክክለኛ ባለ 8-አሃዝ የመጠባበቂያ ኮድ ያስገቡ' : 'Please enter a valid 8-character backup code');
        return;
      }
    } else {
      if (fullCode.length !== 6) {
        setErrorMessage(isAm ? 'እባክዎን ባለ 6-አሃዝ የማረጋገጫ ኮድ ያስገቡ' : 'Please enter the 6-digit authentication pin');
        return;
      }
    }

    setIsAuthenticating(true);
    setTimeout(() => {
      setIsAuthenticating(false);
      setIsSuccess(true);
      setTimeout(() => {
        const dest = ROLE_PORTAL_PATHS[currentRole] || '/admin';
        router.push(dest);
      }, 1500);
    }, 1200);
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
                {isAm ? 'የትምህርት ሚኒስቴር • ባለ ሁለት ደረጃ ማረጋገጫ' : 'FDRE Ministry of Education • Multi-Factor Gate'}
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

      {/* Main 2FA Verification Workspace */}
      <main className="flex-1 w-full max-w-xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col justify-center">
        <div className="bg-white rounded-2xl shadow-xl border border-[#DAE2FD] p-6 sm:p-10 relative overflow-hidden">
          {/* Top Compliance Badge */}
          <div className="flex items-center justify-between pb-4 border-b border-[#EAEDFF]">
            <div className="flex items-center gap-2 text-xs text-[#434655]">
              <ShieldCheck className="w-4 h-4 text-[#0D9488]" />
              <span className="font-medium">Mandatory 2FA • MoE Directive #AA-942</span>
            </div>
            <span className="text-[11px] font-semibold text-[#1D4ED8] bg-[#DCE1FF] px-2.5 py-0.5 rounded-full">
              Screen 05 (AUTH-05)
            </span>
          </div>

          {!isSuccess ? (
            <div className="space-y-6 pt-6">
              <div>
                <h2 className="font-headline font-bold text-2xl sm:text-3xl text-[#131B2E] tracking-tight">
                  {isAm ? 'ሁለት-ደረጃ ማረጋገጫ (2FA)' : 'Two-Factor Authentication'}
                </h2>
                <p className="text-sm text-[#434655] mt-1.5 leading-relaxed">
                  {isAm
                    ? 'በተረጋገጠው የማረጋገጫ መተግበሪያዎ የተፈጠረውን ወይም በኢትዮ ቴሌኮም ኤስኤምኤስ የተላከውን ባለ 6-አሃዝ ኮድ ያስገቡ።'
                    : 'Enter the 6-digit verification code generated by your sovereign authenticator app or sent via Ethio Telecom secure SMS.'}
                </p>
              </div>

              {/* 3 Channel Selector Pills */}
              <div className="grid grid-cols-3 gap-2 p-1 rounded-xl bg-[#F2F3FF] border border-[#DAE2FD]">
                <button
                  type="button"
                  onClick={() => {
                    setChannel('app');
                    setShowBackupCode(false);
                  }}
                  className={`py-2 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    channel === 'app' && !showBackupCode
                      ? 'bg-white text-[#1D4ED8] shadow-[0_1px_3px_rgba(15,23,42,0.08)]'
                      : 'text-[#434655] hover:text-[#131B2E]'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Authenticator</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setChannel('sms');
                    setShowBackupCode(false);
                  }}
                  className={`py-2 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    channel === 'sms' && !showBackupCode
                      ? 'bg-white text-[#0D9488] shadow-[0_1px_3px_rgba(15,23,42,0.08)]'
                      : 'text-[#434655] hover:text-[#131B2E]'
                  }`}
                >
                  <Radio className="w-3.5 h-3.5 text-[#0D9488]" />
                  <span>Ethio Telecom</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setChannel('fayda');
                    setShowBackupCode(false);
                  }}
                  className={`py-2 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    channel === 'fayda' && !showBackupCode
                      ? 'bg-white text-[#D97706] shadow-[0_1px_3px_rgba(15,23,42,0.08)]'
                      : 'text-[#434655] hover:text-[#131B2E]'
                  }`}
                >
                  <Fingerprint className="w-3.5 h-3.5 text-[#D97706]" />
                  <span>Fayda Biometric</span>
                </button>
              </div>

              {channel === 'sms' && !showBackupCode && (
                <div className="p-3 rounded-xl bg-[#F0FDFA] border border-[#99F6E4] text-xs text-[#0F766E] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0" />
                  <span>
                    {isAm
                      ? 'የኤስኤምኤስ ኮድ ወደ +251 91 123 **** ተልኳል።'
                      : 'A 6-digit sovereign authentication pin was delivered to +251 91 123 ****.'}
                  </span>
                </div>
              )}

              {errorMessage && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-[#BA1A1A] text-xs font-medium">
                  {errorMessage}
                </div>
              )}

              <form onSubmit={handleAuthenticate} className="space-y-5">
                {!showBackupCode ? (
                  /* 6-Digit Segmented Code Input */
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-[#131B2E]">
                      {isAm ? 'ባለ 6-አሃዝ የደህንነት ኮድ (TOTP)' : 'Security Token (TOTP)'}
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

                    <div className="flex items-center justify-between text-xs text-[#747686] pt-1">
                      <div className="flex items-center gap-1.5 font-medium">
                        <Clock className="w-3.5 h-3.5 text-[#0D9488]" />
                        <span>Code expires in</span>
                        <span className="font-mono font-bold text-[#131B2E]">{countdown}s</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setCountdown(30)}
                        className="text-[#1D4ED8] font-semibold hover:underline cursor-pointer"
                      >
                        Request sync
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Emergency Recovery Backup Code Input */
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-[#131B2E]">
                      {isAm ? 'የመጠባበቂያ ድንገተኛ ኮድ (8-አሃዝ)' : 'Emergency Recovery Backup Code (8-Character)'}
                    </label>
                    <input
                      type="text"
                      value={backupCode}
                      onChange={(e) => setBackupCode(e.target.value.toUpperCase())}
                      placeholder="REC-8492-X1"
                      className="w-full px-3.5 py-3 text-center text-base font-mono tracking-widest bg-[#F2F3FF] rounded-lg text-[#131B2E] border border-[#DAE2FD] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                    />
                    <p className="text-[11px] text-[#747686]">
                      {isAm
                        ? 'መለያዎን ሲፈጥሩ የተሰጠዎትን ባለ 8-አሃዝ የማገገሚያ ኮድ ይጠቀሙ።'
                        : 'Use one of the one-time emergency backup keys generated during account provisioning.'}
                    </p>
                  </div>
                )}

                {/* Trust Device Option */}
                <div className="pt-1">
                  <label className="flex items-start gap-2.5 cursor-pointer select-none p-3 rounded-xl bg-[#F8FAFC] border border-[#EAEDFF]">
                    <input
                      type="checkbox"
                      checked={trustDevice}
                      onChange={(e) => setTrustDevice(e.target.checked)}
                      className="w-4 h-4 mt-0.5 rounded text-[#1D4ED8] focus:ring-[#1D4ED8] accent-[#1D4ED8] cursor-pointer"
                    />
                    <div className="text-xs">
                      <span className="font-semibold text-[#131B2E] block">
                        {isAm ? 'ይህን ኮምፒውተር ለ30 ቀናት እመነው' : 'Trust this computer for 30 days'}
                      </span>
                      <span className="text-[#434655] text-[11px] mt-0.5 block">
                        Institutional Workstation #ET-WS-09 • Addis Ababa Registry Cluster
                      </span>
                    </div>
                  </label>
                </div>

                {/* Primary Submit Button */}
                <button
                  type="submit"
                  disabled={isAuthenticating || (!showBackupCode && fullCode.length !== 6)}
                  className="w-full py-3 px-4 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] active:scale-[0.99] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-60"
                >
                  {isAuthenticating ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>{isAm ? 'አረጋግጥና ወደ ዳሽቦርድ ግባ' : 'Authenticate & Enter Dashboard'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                {/* Fallback Backup Code Switcher */}
                <div className="pt-2 text-center">
                  {!showBackupCode ? (
                    <button
                      type="button"
                      onClick={() => setShowBackupCode(true)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                    >
                      <KeyRound className="w-3.5 h-3.5" />
                      <span>{isAm ? 'የመጠባበቂያ ድንገተኛ ኮድ ይጠቀሙ' : 'Use recovery emergency backup code'}</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowBackupCode(false)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                      <span>{isAm ? 'ወደ መደበኛ 2FA ኮድ ተመለስ' : 'Return to 6-digit Authenticator TOTP'}</span>
                    </button>
                  )}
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
                  {isAm ? 'ማረጋገጫው ተሳክቷል!' : '2FA Verification Successful!'}
                </h3>
                <p className="text-sm text-[#434655] mt-1 max-w-sm mx-auto">
                  {isAm
                    ? 'ክፍለ-ጊዜው በደህንነት ተመዝግቧል። ወደ ዳሽቦርድዎ እየተላለፉ ነው...'
                    : 'Session authenticated with sovereign cryptographic lease. Entering portal...'}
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
            <span>Federal Democratic Republic of Ethiopia • Ministry of Education</span>
          </div>
          <div className="text-[11px] text-[#747686]">
            Screen 05 (AUTH-05) • Mandatory Multi-Factor Gate
          </div>
        </div>
      </footer>
    </div>
  );
}
