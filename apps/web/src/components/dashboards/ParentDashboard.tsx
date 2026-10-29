'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Heart,
  Users,
  CalendarCheck,
  CreditCard,
  Award,
  PhoneCall,
  CheckCircle2,
  AlertTriangle,
  Smartphone,
  Send,
  MessageSquare,
  ShieldCheck,
  Download,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';

interface ChildProfile {
  id: string;
  name: string;
  nameAm: string;
  admissionNo: string;
  gradeSection: string;
  stream: string;
  homeroomTeacher: string;
  attendanceRate: string;
  todayStatus: string;
  arrivalTime: string;
  pendingFee: string;
  feeStatus: 'PAID' | 'DUE' | 'PARTIAL';
  gpa: string;
}

const CHILDREN: ChildProfile[] = [
  {
    id: 'ch-01',
    name: 'Abebe Bikila Worku',
    nameAm: 'አበበ ቢቂላ ወርቁ',
    admissionNo: 'ADM/2017/001',
    gradeSection: 'Grade 11-A',
    stream: 'Natural Science',
    homeroomTeacher: 'Ato Girma Wolde',
    attendanceRate: '98.4%',
    todayStatus: 'Present on Campus',
    arrivalTime: '7:55 AM (Main Gate)',
    pendingFee: 'ETB 0 (Fully Paid)',
    feeStatus: 'PAID',
    gpa: '84.6% (Rank 4)',
  },
  {
    id: 'ch-02',
    name: 'Blen Bikila Worku',
    nameAm: 'ብሌን ቢቂላ ወርቁ',
    admissionNo: 'ADM/2017/148',
    gradeSection: 'Grade 10-B',
    stream: 'General Secondary',
    homeroomTeacher: 'W/ro Tigist Alemu',
    attendanceRate: '95.8%',
    todayStatus: 'Present on Campus',
    arrivalTime: '8:02 AM (Bus Terminal)',
    pendingFee: 'ETB 1,200',
    feeStatus: 'DUE',
    gpa: '76.2% (Rank 8)',
  },
];

export function ParentDashboard() {
  const { locale, t } = useI18n();
  const [selectedChildId, setSelectedChildId] = useState<string>('ch-01');
  const [payModal, setPayModal] = useState(false);
  const [paySuccess, setPaySuccess] = useState(false);

  const activeChild = CHILDREN.find((c) => c.id === selectedChildId) || CHILDREN[0];

  const handlePayTelebirr = () => {
    setPaySuccess(true);
    setTimeout(() => {
      setPaySuccess(false);
      setPayModal(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-teal-950 via-slate-900 to-primary-950 rounded-2xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-accent-300 text-xs font-semibold mb-3 border border-white/10">
            <Heart className="h-3.5 w-3.5" />
            <span>{locale === 'am' ? 'የወላጅ ፖርታል' : 'Parent & Guardian Portal'} • 2017 E.C.</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {t('dashboard.welcome')}, W/ro Almaz Tefera
          </h1>
          <p className="mt-2 text-sm text-slate-200 leading-relaxed">
            {locale === 'am'
              ? 'የልጆችዎ የዕለት ተገኝነት፣ የትምህርት ውጤት እና የትምህርት ክፍያዎችን በቴሌብር በቀላሉ ከዚህ ይክፈሉ።'
              : 'Monitor live campus arrival, track continuous assessment marks, communicate with homeroom teachers, and settle tuition fees via Telebirr or CBE Birr.'}
          </p>

          {/* Child Selector Pill */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-300 font-semibold mr-1">Select Child:</span>
            {CHILDREN.map((child) => (
              <button
                key={child.id}
                type="button"
                onClick={() => setSelectedChildId(child.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  selectedChildId === child.id
                    ? 'bg-accent-400 text-slate-950 shadow-md ring-2 ring-white/30'
                    : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
              >
                <span>{locale === 'am' ? child.nameAm : child.name}</span>
                <span className="text-[10px] opacity-80">({child.gradeSection})</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Selected Child KPI Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 uppercase">Today's Campus Status</span>
          <div className="mt-2 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-base font-extrabold text-emerald-800">{activeChild.todayStatus}</span>
          </div>
          <span className="text-xs text-slate-400 mt-1 block font-mono">{activeChild.arrivalTime}</span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 uppercase">Attendance Reliability</span>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">{activeChild.attendanceRate}</p>
          <span className="text-xs text-emerald-600 font-semibold mt-1 block">Good Academic Record</span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 uppercase">Academic Standing</span>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">{activeChild.gpa}</p>
          <span className="text-xs text-primary-700 font-semibold mt-1 block">{activeChild.stream}</span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase">Semester Tuition Fee</span>
            <p className="text-2xl font-extrabold text-slate-900 mt-2">{activeChild.pendingFee}</p>
          </div>
          {activeChild.feeStatus === 'DUE' ? (
            <button
              type="button"
              onClick={() => setPayModal(true)}
              className="mt-2 w-full py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
            >
              <Smartphone className="h-3.5 w-3.5" />
              Pay with Telebirr
            </button>
          ) : (
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 self-start mt-2">
              Receipt Verified
            </span>
          )}
        </div>
      </div>

      {/* Child Information & Homeroom Communication */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {locale === 'am' ? 'የተማሪው የቅርብ ጊዜ ውጤት' : 'Continuous Academic Progress'}
              </h2>
              <p className="text-xs text-slate-500">{activeChild.name} • {activeChild.gradeSection}</p>
            </div>
            <Link href="/grades" className="text-xs font-bold text-primary-600 hover:underline">
              Download Full Report Card →
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-900">Homeroom Teacher</span>
                <p className="text-xs text-slate-600 mt-0.5">{activeChild.homeroomTeacher}</p>
              </div>
              <button
                type="button"
                className="text-xs font-semibold bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer"
              >
                <MessageSquare className="h-3.5 w-3.5 text-primary-600" />
                Message Teacher
              </button>
            </div>

            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-900">School Bus Transport</span>
                <p className="text-xs text-slate-600 mt-0.5">Route #4 • Arada to Piazza Morning Shuttle</p>
              </div>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                Active Passenger
              </span>
            </div>
          </div>
        </div>

        {/* Telebirr Payment Card Modal or Inline Prompt */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900">
                {locale === 'am' ? 'ዲጂታል ክፍያ (ቴሌብር / ሲቢኢ)' : 'Tuition & Fees Settlement'}
              </h2>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                Instant Receipt
              </span>
            </div>

            <div className="mt-4 p-4 rounded-xl border border-emerald-200 bg-emerald-50/50 space-y-3">
              <div className="flex items-center gap-2">
                <Smartphone className="h-5 w-5 text-emerald-600" />
                <span className="text-xs font-bold text-slate-900">Telebirr SuperApp Express Pay</span>
              </div>
              <p className="text-xs text-slate-600">
                Direct integration with Ethio Telecom Telebirr. Settle tuition securely from your mobile wallet with instant school notification.
              </p>
              <div className="text-xs text-slate-500 font-mono">
                Merchant: Menelik II School • Code: 882910
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex gap-2">
            <Link
              href="/fees"
              className="flex-1 text-xs font-bold bg-primary-600 hover:bg-primary-700 text-white py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 shadow-xs"
            >
              <CreditCard className="h-3.5 w-3.5" />
              View Fee Invoices
            </Link>
          </div>
        </div>
      </div>

      {/* Pay Modal */}
      {payModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 text-center space-y-4">
            <div className="h-12 w-12 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
              <Smartphone className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Telebirr Checkout</h3>
              <p className="text-xs text-slate-500 mt-1">Paying for: {activeChild.name} ({activeChild.gradeSection})</p>
              <p className="text-xl font-extrabold text-slate-900 mt-2 font-mono">{activeChild.pendingFee}</p>
            </div>

            {paySuccess ? (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 text-xs font-bold flex items-center justify-center gap-2">
                <CheckCircle2 className="h-4 w-4" />
                Payment Confirmed via Telebirr!
              </div>
            ) : (
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={handlePayTelebirr}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md cursor-pointer"
                >
                  Confirm & Pay with Telebirr PIN
                </button>
                <button
                  type="button"
                  onClick={() => setPayModal(false)}
                  className="w-full py-2 text-xs font-semibold text-slate-500 hover:bg-slate-100 rounded-lg cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
