'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CreditCard,
  DollarSign,
  TrendingUp,
  Receipt,
  FileSpreadsheet,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  Download,
  Building,
  Smartphone,
  Send,
  Plus,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { ROLE_PROFILES } from '@/lib/role-store';

export function AccountantDashboard() {
  const { locale, t } = useI18n();
  const profile = ROLE_PROFILES.ACCOUNTANT;

  const kpis = [
    {
      title: locale === 'am' ? 'የተሰበሰበ ጠቅላላ የትምህርት ክፍያ' : 'Total Revenue Collected',
      value: 'ETB 1,842,500',
      change: '88.5%',
      subtext: 'Semester 1 Target: 2.08M',
      icon: CreditCard,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      title: locale === 'am' ? 'ያልተከፈለ ቀሪ እዳ' : 'Outstanding Receivables',
      value: 'ETB 238,000',
      change: '64 Invoices',
      subtext: 'Due past 30 days',
      icon: AlertTriangle,
      color: 'bg-rose-50 text-rose-700 border-rose-200',
    },
    {
      title: locale === 'am' ? 'የዲጂታል ክፍያዎች ድርሻ' : 'Digital Gateway Share',
      value: '76.4%',
      change: '+14%',
      subtext: 'Telebirr & CBE Birr auto-matched',
      icon: Smartphone,
      color: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      title: locale === 'am' ? 'የዛሬው ገቢ' : 'Today’s Verified Inflow',
      value: 'ETB 42,500',
      change: '18 Payments',
      subtext: 'Reconciled via API Webhook',
      icon: Receipt,
      color: 'bg-amber-50 text-amber-700 border-amber-200',
    },
  ];

  const recentTransactions = [
    { id: 'TXN-9021', student: 'Abel Tadesse (12A)', amount: 'ETB 1,200', method: 'Telebirr', date: 'Today, 11:24 AM', ref: 'TB-9982710' },
    { id: 'TXN-9020', student: 'Bethlehem Haile (11B)', amount: 'ETB 2,400', method: 'CBE Birr', date: 'Today, 10:15 AM', ref: 'CBE-4482019' },
    { id: 'TXN-9019', student: 'Dawit Solomon (10A)', amount: 'ETB 1,200', method: 'Bank Slip', date: 'Today, 09:40 AM', ref: 'SLIP-091823' },
    { id: 'TXN-9018', student: 'Eleni Kebede (9C)', amount: 'ETB 1,200', method: 'Telebirr', date: 'Yesterday, 4:10 PM', ref: 'TB-9981244' },
  ];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-emerald-950 rounded-2xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-accent-300 text-xs font-semibold mb-3 border border-white/10">
            <CreditCard className="h-3.5 w-3.5" />
            <span>{locale === 'am' ? 'የፋይናንስና ሂሳብ ሹም ዳሽቦርድ' : 'Finance & Accounting Cockpit'} • 2017 E.C.</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {t('dashboard.welcome')}, {locale === 'am' ? profile.nameAm : profile.name}
          </h1>
          <p className="mt-2 text-sm text-slate-200 leading-relaxed">
            {locale === 'am'
              ? 'የትምህርት ቤት ክፍያዎችን፣ የቴሌብር እና ሲቢኢ ዲጂታል ማስታረቂያዎችን፣ ደረሰኞችን እና ያልተከፈሉ እዳዎችን ከዚህ ገጽ ይቆጣጠሩ።'
              : 'Audit tuition revenue streams, oversee automated Telebirr & Commercial Bank of Ethiopia reconciliations, and generate fiscal receipts.'}
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className="px-2.5 py-1 bg-white/10 rounded-md border border-white/10 text-slate-200">
              {profile.schoolName}
            </span>
            <span className="px-2.5 py-1 bg-amber-400 text-slate-950 font-bold rounded-md">
              {profile.badge}
            </span>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div
              key={idx}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  {kpi.title}
                </span>
                <div className={`p-2 rounded-lg border ${kpi.color}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-slate-900">{kpi.value}</span>
                <span className="inline-flex items-center text-xs font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                  {kpi.change}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-400">{kpi.subtext}</p>
            </div>
          );
        })}
      </div>

      {/* Middle Grid: Gateways & Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Payment Gateways Breakdown */}
        <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {locale === 'am' ? 'የክፍያ ቻናሎች ክፍፍል' : 'Payment Gateways Performance'}
              </h2>
              <p className="text-xs text-slate-500">Automated Webhook & Bank Slip Reconciliation</p>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              Auto-Reconciled
            </span>
          </div>

          <div className="mt-5 space-y-4">
            <div className="p-3.5 rounded-xl border border-emerald-100 bg-emerald-50/50">
              <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                <span className="flex items-center gap-2">
                  <Smartphone className="h-4 w-4 text-emerald-600" />
                  Telebirr SuperApp Integration
                </span>
                <span className="font-mono text-emerald-800">ETB 980,000 (53.2%)</span>
              </div>
              <div className="w-full bg-emerald-200 h-2 rounded-full mt-2 overflow-hidden">
                <div className="bg-emerald-600 h-full rounded-full" style={{ width: '53.2%' }} />
              </div>
              <p className="text-[11px] text-slate-500 mt-1">Direct API settlement • Payout to School Account</p>
            </div>

            <div className="p-3.5 rounded-xl border border-blue-100 bg-blue-50/50">
              <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                <span className="flex items-center gap-2">
                  <Building className="h-4 w-4 text-blue-600" />
                  Commercial Bank of Ethiopia (CBE / CBE Birr)
                </span>
                <span className="font-mono text-blue-800">ETB 624,500 (33.9%)</span>
              </div>
              <div className="w-full bg-blue-200 h-2 rounded-full mt-2 overflow-hidden">
                <div className="bg-blue-600 h-full rounded-full" style={{ width: '33.9%' }} />
              </div>
              <p className="text-[11px] text-slate-500 mt-1">Instant CBE-API confirmation & Reference check</p>
            </div>

            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50">
              <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                <span className="flex items-center gap-2">
                  <Receipt className="h-4 w-4 text-slate-600" />
                  Cash & Bank Branch Deposit Slips
                </span>
                <span className="font-mono text-slate-800">ETB 238,000 (12.9%)</span>
              </div>
              <div className="w-full bg-slate-200 h-2 rounded-full mt-2 overflow-hidden">
                <div className="bg-slate-600 h-full rounded-full" style={{ width: '12.9%' }} />
              </div>
              <p className="text-[11px] text-slate-500 mt-1">Manual teller validation & Paper slip scanning</p>
            </div>
          </div>
        </div>

        {/* Live Recent Transactions */}
        <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  {locale === 'am' ? 'የቅርብ ጊዜ የተመዘገቡ ክፍያዎች' : 'Recent Verified Payments'}
                </h2>
                <p className="text-xs text-slate-500">Real-time tuition transaction receipts</p>
              </div>
              <Link href="/fees" className="text-xs font-bold text-primary-600 hover:underline">
                View Ledger →
              </Link>
            </div>

            <div className="mt-4 divide-y divide-slate-100">
              {recentTransactions.map((tx) => (
                <div key={tx.id} className="py-2.5 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-900">{tx.student}</span>
                    <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                      <span className="font-mono">{tx.ref}</span>
                      <span>•</span>
                      <span>{tx.method}</span>
                      <span>•</span>
                      <span>{tx.date}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-extrabold font-mono text-emerald-700">{tx.amount}</span>
                    <span className="block text-[10px] font-bold text-slate-400">VERIFIED</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex gap-2">
            <button
              type="button"
              className="flex-1 text-xs font-bold bg-primary-600 hover:bg-primary-700 text-white py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 shadow-xs"
            >
              <Plus className="h-3.5 w-3.5" />
              Record Manual Payment
            </button>
            <button
              type="button"
              className="text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 px-3 rounded-lg flex items-center justify-center gap-1"
            >
              <Send className="h-3.5 w-3.5" />
              SMS Reminders
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
