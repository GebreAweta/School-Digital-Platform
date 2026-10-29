'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CreditCard,
  DollarSign,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  Search,
  Filter,
  Download,
  Send,
  Building,
  Smartphone,
  Check,
  X,
  Printer,
  Sparkles,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';

interface Transaction {
  id: string;
  txRef: string;
  studentName: string;
  admissionNo: string;
  payerName: string;
  channel: 'TELEBIRR' | 'CBE_BIRR' | 'CBE_DEPOSIT' | 'AWASH';
  amount: number;
  date: string;
  status: 'SETTLED' | 'PENDING_RECONCILIATION';
}

interface PendingSlip {
  id: string;
  slipRef: string;
  bank: string;
  branch: string;
  amount: number;
  studentName: string;
  admissionNo: string;
  date: string;
  slipImage: string;
}

export default function FinancePortalPage() {
  const { locale, t } = useI18n();
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'TRANSACTIONS' | 'RECONCILIATION' | 'LEDGER'>('OVERVIEW');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGradeFilter, setSelectedGradeFilter] = useState('ALL');

  // Pending Bank Slips State
  const [pendingSlips, setPendingSlips] = useState<PendingSlip[]>([
    {
      id: 'slip-1',
      slipRef: 'CBE-ADD-202410-44910',
      bank: 'Commercial Bank of Ethiopia (CBE)',
      branch: 'Arat Kilo Branch',
      amount: 3200,
      studentName: 'Dawit Yohannes',
      admissionNo: 'ADM/2017/048',
      date: 'Tikimt 20, 2017 E.C.',
      slipImage: 'CBE Deposit Slip #44910 Verified Stamp',
    },
    {
      id: 'slip-2',
      slipRef: 'AWASH-SL-89214',
      bank: 'Awash International Bank',
      branch: 'Bole Medhanialem Branch',
      amount: 2400,
      studentName: 'Helen Girma',
      admissionNo: 'ADM/2017/115',
      date: 'Tikimt 19, 2017 E.C.',
      slipImage: 'Awash Teller Validation Slip',
    },
  ]);

  // Reconciliation feedback
  const [reconcileSuccess, setReconcileSuccess] = useState<string | null>(null);

  // SMS reminder dispatch feedback
  const [smsDispatched, setSmsDispatched] = useState(false);

  // Sample student fee ledger
  const studentLedger = [
    { id: '1', name: 'Abebe Bikila Worku', adm: 'ADM/2017/001', grade: '11-A', billed: 3200, paid: 3200, balance: 0, status: 'PAID' },
    { id: '2', name: 'Blen Bikila Worku', adm: 'ADM/2017/142', grade: '10-C', billed: 3200, paid: 0, balance: 3200, status: 'OVERDUE' },
    { id: '3', name: 'Chala Dejene Tolessa', adm: 'ADM/2017/034', grade: '11-A', billed: 3200, paid: 1600, balance: 1600, status: 'PARTIAL' },
    { id: '4', name: 'Desta Woldegebriel', adm: 'ADM/2017/058', grade: '11-B', billed: 3200, paid: 3200, balance: 0, status: 'PAID' },
    { id: '5', name: 'Eden Tesfaye Lemma', adm: 'ADM/2017/072', grade: '12-A', billed: 3200, paid: 3200, balance: 0, status: 'PAID' },
    { id: '6', name: 'Fasil Kenenisa Benti', adm: 'ADM/2017/089', grade: '9-B', billed: 2800, paid: 0, balance: 2800, status: 'OVERDUE' },
  ];

  const handleReconcileSlip = (id: string, ref: string) => {
    setPendingSlips((prev) => prev.filter((s) => s.id !== id));
    setReconcileSuccess(`Bank deposit ${ref} reconciled successfully. Official receipt auto-generated.`);
    setTimeout(() => setReconcileSuccess(null), 4000);
  };

  const handleDispatchSmsReminders = () => {
    setSmsDispatched(true);
    setTimeout(() => setSmsDispatched(false), 3500);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 text-white p-6 shadow-lg border border-indigo-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 text-xs font-semibold mb-2">
              <CreditCard className="h-3.5 w-3.5" />
              <span>{locale === 'am' ? 'የፋይናንስና ክፍያ አስተዳደር ፖርታል' : 'Finance, Bursar & Revenue Portal'}</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">
              {locale === 'am' ? 'የትምህርት ቤት ፋይናንስ አስተዳደር' : 'School Bursar & Fee Collection Center'}
            </h1>
            <p className="text-xs text-indigo-200/90 mt-1">
              {locale === 'am'
                ? 'የቴሌብርና የንግድ ባንክ ክፍያዎች፣ የባንክ ደረሰኞች ማረጋገጫ እና የተማሪዎች ክፍያ መዝገብ'
                : 'Automated Telebirr payment reconciliations, CBE bank deposit audit, and student billing ledger.'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDispatchSmsReminders}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-md transition-colors"
            >
              <Send className="h-4 w-4" />
              <span>{locale === 'am' ? 'የኤስኤምኤስ ማሳሰቢያ ላክ' : 'Dispatch Overdue SMS'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
          <p className="text-xs font-semibold text-slate-500 uppercase">{locale === 'am' ? 'ጠቅላላ የተጠየቀ ክፍያ' : 'Term 1 Total Billed'}</p>
          <p className="text-2xl font-black text-slate-900 mt-1">4,544,000 <span className="text-xs font-bold text-slate-500">ETB</span></p>
          <p className="text-[11px] text-slate-500 mt-1">1,420 enrolled students (Term 1)</p>
        </div>

        <div className="bg-white rounded-xl border border-emerald-200 p-4 shadow-xs bg-emerald-50/20">
          <p className="text-xs font-semibold text-emerald-700 uppercase">{locale === 'am' ? 'የተሰበሰበ ክፍያ' : 'Total Revenue Collected'}</p>
          <p className="text-2xl font-black text-emerald-600 mt-1">4,198,656 <span className="text-xs font-bold">ETB</span></p>
          <p className="text-[11px] text-emerald-700 font-semibold mt-1">92.4% Collection Target Achieved</p>
        </div>

        <div className="bg-white rounded-xl border border-rose-200 p-4 shadow-xs bg-rose-50/20">
          <p className="text-xs font-semibold text-rose-700 uppercase">{locale === 'am' ? 'ያልተሰበሰበ ቀሪ' : 'Outstanding Balance'}</p>
          <p className="text-2xl font-black text-rose-600 mt-1">345,344 <span className="text-xs font-bold">ETB</span></p>
          <p className="text-[11px] text-rose-700 font-semibold mt-1">108 Accounts Pending</p>
        </div>

        <div className="bg-white rounded-xl border border-indigo-200 p-4 shadow-xs bg-indigo-50/20">
          <p className="text-xs font-semibold text-indigo-700 uppercase">{locale === 'am' ? 'በቴሌብር የተፈጸመ' : 'Telebirr Gateway Total'}</p>
          <p className="text-2xl font-black text-indigo-700 mt-1">2,695,537 <span className="text-xs font-bold">ETB</span></p>
          <p className="text-[11px] text-indigo-700 font-semibold mt-1">64.2% of Total Settlements</p>
        </div>
      </div>

      {smsDispatched && (
        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-amber-600 shrink-0" />
          <span>Ethio Telecom SMS broadcast sent to 108 parents with pending Term 1 balances!</span>
        </div>
      )}

      {reconcileSuccess && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>{reconcileSuccess}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex border-b border-slate-200 space-x-1 sm:space-x-4 overflow-x-auto">
        <button
          onClick={() => setActiveTab('OVERVIEW')}
          className={`pb-3 px-3 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-1.5 ${
            activeTab === 'OVERVIEW'
              ? 'border-indigo-600 text-indigo-700'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <TrendingUp className="h-4 w-4" />
          <span>{locale === 'am' ? 'አጠቃላይ የገቢ እይታ' : 'Revenue Analytics'}</span>
        </button>

        <button
          onClick={() => setActiveTab('TRANSACTIONS')}
          className={`pb-3 px-3 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-1.5 ${
            activeTab === 'TRANSACTIONS'
              ? 'border-indigo-600 text-indigo-700'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <CreditCard className="h-4 w-4" />
          <span>{locale === 'am' ? 'የቀጥታ ዝውውሮች መዝገብ' : 'Live Gateway Transactions'}</span>
        </button>

        <button
          onClick={() => setActiveTab('RECONCILIATION')}
          className={`pb-3 px-3 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-1.5 ${
            activeTab === 'RECONCILIATION'
              ? 'border-indigo-600 text-indigo-700'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <Building className="h-4 w-4" />
          <span>{locale === 'am' ? 'የባንክ ደረሰኞች ማረጋገጫ' : 'Bank Slip Reconciliation'}</span>
          {pendingSlips.length > 0 && (
            <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-amber-500 text-slate-950 font-mono">
              {pendingSlips.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('LEDGER')}
          className={`pb-3 px-3 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-1.5 ${
            activeTab === 'LEDGER'
              ? 'border-indigo-600 text-indigo-700'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <FileText className="h-4 w-4" />
          <span>{locale === 'am' ? 'የተማሪዎች ክፍያ መዝገብ' : 'Student Billing Ledger'}</span>
        </button>
      </div>

      {/* TAB: OVERVIEW */}
      {activeTab === 'OVERVIEW' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Breakdown */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <h3 className="font-bold text-slate-900 text-base mb-1">
              Payment Gateway Distribution (Term 1)
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Real-time payment channel distribution across digital vs banking rails
            </p>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="flex items-center gap-1.5 text-blue-700">
                    <Smartphone className="h-4 w-4" /> Telebirr Direct Gateway (64.2%)
                  </span>
                  <span>2,695,537 ETB</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: '64.2%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="flex items-center gap-1.5 text-purple-700">
                    <Building className="h-4 w-4" /> CBE Birr & CBE Branch Transfer (31.5%)
                  </span>
                  <span>1,322,576 ETB</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-600 rounded-full" style={{ width: '31.5%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="flex items-center gap-1.5 text-amber-700">
                    <CreditCard className="h-4 w-4" /> Awash Bank & Manual Bursar Counter (4.3%)
                  </span>
                  <span>180,543 ETB</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: '4.3%' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Quick Bursar Actions */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
            <h3 className="font-bold text-slate-900 text-base mb-1">Bursar Operations</h3>
            <p className="text-xs text-slate-500 mb-3">Daily cashbook reconciliation & statement generation</p>

            <button
              onClick={() => alert('Official Term 1 Financial Audit Report exported as PDF.')}
              className="w-full py-2.5 px-3 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-900 font-semibold text-xs border border-indigo-200 flex items-center justify-center gap-2 transition-colors"
            >
              <Download className="h-4 w-4" />
              <span>Export Revenue Report (PDF)</span>
            </button>

            <button
              onClick={() => setActiveTab('RECONCILIATION')}
              className="w-full py-2.5 px-3 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 font-semibold text-xs border border-amber-200 flex items-center justify-center gap-2 transition-colors"
            >
              <Building className="h-4 w-4" />
              <span>Reconcile Pending Slips ({pendingSlips.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('LEDGER')}
              className="w-full py-2.5 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs border border-slate-200 flex items-center justify-center gap-2 transition-colors"
            >
              <FileText className="h-4 w-4" />
              <span>View Full Fee Ledger</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB: TRANSACTIONS */}
      {activeTab === 'TRANSACTIONS' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Live Payment Gateway Transaction Stream</h3>
              <p className="text-xs text-slate-500">Automated webhook confirmations from Ethio Telecom & CBE</p>
            </div>
            <button
              onClick={() => alert('Transactions exported')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export CSV</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-700 border-y border-slate-200 font-semibold">
                <tr>
                  <th className="py-2.5 px-3">Transaction Ref</th>
                  <th className="py-2.5 px-3">Student & Admission</th>
                  <th className="py-2.5 px-3">Payer</th>
                  <th className="py-2.5 px-3">Channel</th>
                  <th className="py-2.5 px-3 text-right">Amount (ETB)</th>
                  <th className="py-2.5 px-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { ref: 'ET-TB-202410-91823', student: 'Abebe Bikila (ADM/2017/001)', payer: 'W/ro Almaz Tefera', channel: 'Telebirr', amount: 3200, status: 'SETTLED' },
                  { ref: 'CBE-TX-202410-44910', student: 'Dawit Yohannes (ADM/2017/048)', payer: 'Ato Yohannes Haile', channel: 'CBE Mobile', amount: 3200, status: 'SETTLED' },
                  { ref: 'ET-TB-202410-88129', student: 'Eden Tesfaye (ADM/2017/072)', payer: 'W/ro Sara Tadesse', channel: 'Telebirr', amount: 3200, status: 'SETTLED' },
                  { ref: 'AWASH-TX-202410-3310', student: 'Helen Girma (ADM/2017/115)', payer: 'Ato Girma Wolde', channel: 'Awash Bank', amount: 2400, status: 'SETTLED' },
                ].map((tx, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/70">
                    <td className="py-3 px-3 font-mono font-bold text-slate-900">{tx.ref}</td>
                    <td className="py-3 px-3 font-semibold text-slate-800">{tx.student}</td>
                    <td className="py-3 px-3 text-slate-600">{tx.payer}</td>
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                        {tx.channel}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right font-extrabold text-slate-900">
                      {tx.amount.toLocaleString()} ETB
                    </td>
                    <td className="py-3 px-3 text-right">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB: RECONCILIATION */}
      {activeTab === 'RECONCILIATION' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="mb-4">
            <h3 className="font-bold text-slate-900 text-base">
              Bank Deposit Slip Reconciliation Queue ({pendingSlips.length})
            </h3>
            <p className="text-xs text-slate-500">
              Verify offline deposit receipts against CBE and Awash Bank branch daily settlement files
            </p>
          </div>

          {pendingSlips.length === 0 ? (
            <div className="p-8 text-center bg-slate-50 rounded-xl border border-dashed border-slate-300">
              <CheckCircle2 className="h-10 w-10 text-emerald-600 mx-auto mb-2" />
              <p className="text-sm font-bold text-slate-900">All Bank Slips Cleared & Reconciled!</p>
              <p className="text-xs text-slate-500 mt-1">No pending offline receipts awaiting bursar approval.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {pendingSlips.map((slip) => (
                <div
                  key={slip.id}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-xs text-slate-900">{slip.slipRef}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800">
                        {slip.bank}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-800 mt-1">
                      Student: {slip.studentName} ({slip.admissionNo}) • Branch: {slip.branch}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">Submitted: {slip.date}</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-base font-black text-slate-900">{slip.amount.toLocaleString()} ETB</p>
                      <p className="text-[10px] text-amber-700 font-semibold">Pending Audit</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleReconcileSlip(slip.id, slip.slipRef)}
                        className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition-colors"
                      >
                        <Check className="h-4 w-4" />
                        <span>Verify & Approve</span>
                      </button>
                      <button
                        onClick={() => alert(`Flagged deposit ${slip.slipRef} for branch investigation.`)}
                        className="px-3 py-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs border border-rose-200 transition-colors"
                      >
                        Flag Discrepancy
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB: LEDGER */}
      {activeTab === 'LEDGER' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Student Fee Ledger</h3>
              <p className="text-xs text-slate-500">Term 1 2017 E.C. Tuition Status per Enrolled Student</p>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="search"
                placeholder="Search student or ADM..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="text-xs rounded-lg border border-slate-300 px-3 py-1.5 focus:border-indigo-500 focus:outline-none"
              />
              <button
                onClick={handleDispatchSmsReminders}
                className="px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-600 transition-colors"
              >
                Remind Overdue
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-700 border-y border-slate-200 font-semibold">
                <tr>
                  <th className="py-2.5 px-3">Student Name</th>
                  <th className="py-2.5 px-3">Admission No</th>
                  <th className="py-2.5 px-3">Grade & Section</th>
                  <th className="py-2.5 px-3 text-right">Billed (ETB)</th>
                  <th className="py-2.5 px-3 text-right">Paid (ETB)</th>
                  <th className="py-2.5 px-3 text-right">Balance</th>
                  <th className="py-2.5 px-3 text-center">Status</th>
                  <th className="py-2.5 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {studentLedger
                  .filter((s) => s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.adm.toLowerCase().includes(searchTerm.toLowerCase()))
                  .map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-3 font-semibold text-slate-900">{row.name}</td>
                      <td className="py-3 px-3 font-mono text-slate-500">{row.adm}</td>
                      <td className="py-3 px-3 text-slate-700">{row.grade}</td>
                      <td className="py-3 px-3 text-right font-semibold">{row.billed.toLocaleString()}</td>
                      <td className="py-3 px-3 text-right text-emerald-600 font-bold">{row.paid.toLocaleString()}</td>
                      <td className="py-3 px-3 text-right font-black text-rose-600">{row.balance.toLocaleString()}</td>
                      <td className="py-3 px-3 text-center">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            row.status === 'PAID'
                              ? 'bg-emerald-100 text-emerald-800'
                              : row.status === 'PARTIAL'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right">
                        <button
                          onClick={() => alert(`Official Receipt generated for ${row.name}`)}
                          className="p-1 rounded text-slate-500 hover:text-indigo-600 hover:bg-indigo-50"
                          title="Print Receipt"
                        >
                          <Printer className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
