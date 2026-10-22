'use client';

import React, { useState, useMemo } from 'react';
import {
  CreditCard,
  Plus,
  Receipt,
  QrCode,
  DollarSign,
  CheckCircle2,
  AlertCircle,
  Clock,
  ArrowUpRight,
  Search,
  Filter,
  X,
  Smartphone,
  Check,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';

interface InvoiceRecord {
  id: string;
  invoiceNumber: string;
  studentName: string;
  studentNameAmharic: string;
  admissionNumber: string;
  sectionName: string;
  ethiopianMonth: number;
  monthName: string;
  monthNameAm: string;
  totalAmount: number;
  paidAmount: number;
  status: 'PAID' | 'PARTIALLY_PAID' | 'PENDING' | 'OVERDUE';
  dueDate: string;
}

interface FeeScheduleItem {
  id: string;
  name: string;
  gradeLevel: string;
  stream: string;
  amount: number;
  frequency: string;
}

const INITIAL_INVOICES: InvoiceRecord[] = [
  {
    id: 'inv-01',
    invoiceNumber: 'INV-2017-02-001',
    studentName: 'Yonas Taye Kebede',
    studentNameAmharic: 'ዮናስ ታየ ከበደ',
    admissionNumber: 'ADM/2017/001',
    sectionName: 'Grade 11-Nat-A',
    ethiopianMonth: 2,
    monthName: 'Tikimt (ጥቅምት)',
    monthNameAm: 'ጥቅምት',
    totalAmount: 2500,
    paidAmount: 2500,
    status: 'PAID',
    dueDate: '2026-11-10',
  },
  {
    id: 'inv-02',
    invoiceNumber: 'INV-2017-02-002',
    studentName: 'Bethlehem Haile Wolde',
    studentNameAmharic: 'ቤተልሔም ኃይሌ ወልዴ',
    admissionNumber: 'ADM/2017/002',
    sectionName: 'Grade 11-Nat-A',
    ethiopianMonth: 2,
    monthName: 'Tikimt (ጥቅምት)',
    monthNameAm: 'ጥቅምት',
    totalAmount: 2500,
    paidAmount: 1500,
    status: 'PARTIALLY_PAID',
    dueDate: '2026-11-10',
  },
  {
    id: 'inv-03',
    invoiceNumber: 'INV-2017-02-003',
    studentName: 'Kassahun Desta Mengistu',
    studentNameAmharic: 'ካሳሁን ደስታ መንግስቱ',
    admissionNumber: 'ADM/2017/003',
    sectionName: 'Grade 11-Nat-A',
    ethiopianMonth: 2,
    monthName: 'Tikimt (ጥቅምት)',
    monthNameAm: 'ጥቅምት',
    totalAmount: 2500,
    paidAmount: 0,
    status: 'PENDING',
    dueDate: '2026-11-10',
  },
  {
    id: 'inv-04',
    invoiceNumber: 'INV-2017-02-004',
    studentName: 'Meron Alemayehu Tadesse',
    studentNameAmharic: 'ሜሮን አለማየሁ ታደሰ',
    admissionNumber: 'ADM/2017/004',
    sectionName: 'Grade 11-Nat-A',
    ethiopianMonth: 2,
    monthName: 'Tikimt (ጥቅምት)',
    monthNameAm: 'ጥቅምት',
    totalAmount: 2500,
    paidAmount: 2500,
    status: 'PAID',
    dueDate: '2026-11-10',
  },
  {
    id: 'inv-05',
    invoiceNumber: 'INV-2017-02-005',
    studentName: 'Dawit Solomon Berhanu',
    studentNameAmharic: 'ዳዊት ሰለሞን በርሀኑ',
    admissionNumber: 'ADM/2017/005',
    sectionName: 'Grade 11-Nat-A',
    ethiopianMonth: 2,
    monthName: 'Tikimt (ጥቅምት)',
    monthNameAm: 'ጥቅምት',
    totalAmount: 2500,
    paidAmount: 0,
    status: 'PENDING',
    dueDate: '2026-11-10',
  },
];

const INITIAL_SCHEDULES: FeeScheduleItem[] = [
  { id: 'sch-1', name: 'Grade 9 General Secondary Tuition', gradeLevel: 'Grade 9', stream: 'GENERAL', amount: 1800, frequency: 'MONTHLY' },
  { id: 'sch-2', name: 'Grade 10 General Secondary Tuition', gradeLevel: 'Grade 10', stream: 'GENERAL', amount: 2000, frequency: 'MONTHLY' },
  { id: 'sch-3', name: 'Grade 11 Natural Science Tuition & Lab Fee', gradeLevel: 'Grade 11', stream: 'NATURAL_SCIENCE', amount: 2500, frequency: 'MONTHLY' },
  { id: 'sch-4', name: 'Grade 11 Social Science Tuition', gradeLevel: 'Grade 11', stream: 'SOCIAL_SCIENCE', amount: 2300, frequency: 'MONTHLY' },
  { id: 'sch-5', name: 'Grade 12 Natural Science Preparatory & Exam Prep', gradeLevel: 'Grade 12', stream: 'NATURAL_SCIENCE', amount: 2800, frequency: 'MONTHLY' },
];

export default function FeesPage() {
  const { t } = useI18n();

  const [activeTab, setActiveTab] = useState<'invoices' | 'schedules'>('invoices');
  const [invoices, setInvoices] = useState<InvoiceRecord[]>(INITIAL_INVOICES);
  const [schedules] = useState<FeeScheduleItem[]>(INITIAL_SCHEDULES);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  // Modal States
  const [activePaymentInvoice, setActivePaymentInvoice] = useState<InvoiceRecord | null>(null);
  const [activeTelebirrInvoice, setActiveTelebirrInvoice] = useState<InvoiceRecord | null>(null);
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Cash payment form state
  const [paymentAmount, setPaymentAmount] = useState<number>(0);
  const [paymentNotes, setPaymentNotes] = useState('');

  // Financial KPIs
  const kpis = useMemo(() => {
    const totalInvoiced = invoices.reduce((sum, inv) => sum + inv.totalAmount, 0);
    const totalCollected = invoices.reduce((sum, inv) => sum + inv.paidAmount, 0);
    const outstanding = totalInvoiced - totalCollected;
    const rate = totalInvoiced > 0 ? ((totalCollected / totalInvoiced) * 100).toFixed(1) : '100.0';

    return { totalInvoiced, totalCollected, outstanding, rate };
  }, [invoices]);

  const filteredInvoices = useMemo(() => {
    return invoices.filter((inv) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        inv.studentName.toLowerCase().includes(q) ||
        inv.studentNameAmharic.includes(q) ||
        inv.admissionNumber.toLowerCase().includes(q) ||
        inv.invoiceNumber.toLowerCase().includes(q);

      const matchesStatus = statusFilter === 'ALL' || inv.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [invoices, searchQuery, statusFilter]);

  const handleCollectCash = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePaymentInvoice) return;

    const remaining = activePaymentInvoice.totalAmount - activePaymentInvoice.paidAmount;
    if (paymentAmount <= 0 || paymentAmount > remaining) return;

    const newPaid = activePaymentInvoice.paidAmount + paymentAmount;
    const newStatus = newPaid >= activePaymentInvoice.totalAmount ? 'PAID' : 'PARTIALLY_PAID';

    setInvoices((prev) =>
      prev.map((inv) =>
        inv.id === activePaymentInvoice.id
          ? { ...inv, paidAmount: newPaid, status: newStatus }
          : inv,
      ),
    );

    const rcpNo = `RCP-${Date.now().toString(36).toUpperCase()}`;
    setActivePaymentInvoice(null);
    setPaymentAmount(0);
    setPaymentNotes('');
    setToastMessage(`Cash Payment of ${paymentAmount.toLocaleString()} ETB Recorded. Receipt #${rcpNo}`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleGenerateInvoices = (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerateModalOpen(false);
    setToastMessage('Monthly tuition invoices generated for all enrolled students');
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <div className="space-y-6">
      {/* Toast Feedback */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-emerald-700 text-white px-4 py-3 rounded-lg shadow-xl text-sm font-medium animate-in slide-in-from-bottom duration-300">
          <CheckCircle2 className="w-5 h-5 text-emerald-200" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="p-3 bg-emerald-50 rounded-xl text-emerald-700 border border-emerald-100">
            <CreditCard className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              {t('fees.title')}
            </h1>
            <p className="text-sm text-slate-500 mt-0.5">
              {t('fees.subtitle')}
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsGenerateModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-700 text-white rounded-lg text-sm font-semibold hover:bg-emerald-800 transition-colors shadow-sm"
        >
          <Receipt className="w-4 h-4" />
          <span>{t('fees.generateInvoices')}</span>
        </button>
      </div>

      {/* Financial KPIs Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-xs font-semibold text-slate-500">{t('fees.totalInvoiced')}</div>
          <div className="text-2xl font-bold text-slate-900 font-mono mt-1">
            ETB {kpis.totalInvoiced.toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">2017 E.C. Academic Year</div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-xs font-semibold text-emerald-700">{t('fees.totalCollected')}</div>
          <div className="text-2xl font-bold text-emerald-700 font-mono mt-1">
            ETB {kpis.totalCollected.toLocaleString()}
          </div>
          <div className="text-[11px] text-emerald-600 font-medium mt-0.5">Via Telebirr & Cash</div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-xs font-semibold text-rose-600">{t('fees.outstandingBalance')}</div>
          <div className="text-2xl font-bold text-rose-600 font-mono mt-1">
            ETB {kpis.outstanding.toLocaleString()}
          </div>
          <div className="text-[11px] text-rose-500 mt-0.5">Pending Student Settlements</div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-xs font-semibold text-blue-700">{t('fees.collectionRate')}</div>
          <div className="text-2xl font-bold text-blue-700 font-mono mt-1">
            {kpis.rate}%
          </div>
          <div className="text-[11px] text-blue-600 mt-0.5">Recovery target: 95.0%</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 bg-white rounded-xl px-4 shadow-xs">
        <button
          onClick={() => setActiveTab('invoices')}
          className={`py-3.5 px-4 text-sm font-semibold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'invoices'
              ? 'border-emerald-600 text-emerald-700'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Receipt className="w-4 h-4" />
          <span>{t('fees.tabInvoices')}</span>
        </button>
        <button
          onClick={() => setActiveTab('schedules')}
          className={`py-3.5 px-4 text-sm font-semibold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'schedules'
              ? 'border-emerald-600 text-emerald-700'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <CreditCard className="w-4 h-4" />
          <span>{t('fees.tabSchedules')}</span>
        </button>
      </div>

      {activeTab === 'invoices' ? (
        <div className="space-y-4">
          {/* Filters Bar */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by student, admission #, invoice #..."
                className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Filter className="w-4 h-4 text-slate-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                <option value="ALL">All Payment Statuses</option>
                <option value="PAID">PAID (Settled)</option>
                <option value="PARTIALLY_PAID">PARTIALLY PAID</option>
                <option value="PENDING">PENDING</option>
              </select>
            </div>
          </div>

          {/* Invoices Table */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/80 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    <th className="py-3 px-4">{t('fees.invoiceNo')}</th>
                    <th className="py-3 px-4">{t('fees.student')}</th>
                    <th className="py-3 px-4">{t('fees.ethiopianMonth')}</th>
                    <th className="py-3 px-4">{t('fees.totalAmount')}</th>
                    <th className="py-3 px-4">{t('fees.paidAmount')}</th>
                    <th className="py-3 px-4">{t('fees.balance')}</th>
                    <th className="py-3 px-4">{t('fees.status')}</th>
                    <th className="py-3 px-4 text-right">{t('fees.actions')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                  {filteredInvoices.map((inv) => {
                    const balance = inv.totalAmount - inv.paidAmount;

                    return (
                      <tr key={inv.id} className="hover:bg-slate-50/60 transition-colors">
                        <td className="py-3 px-4 font-mono text-xs font-semibold text-slate-800">
                          {inv.invoiceNumber}
                        </td>

                        <td className="py-3 px-4">
                          <div className="font-semibold text-slate-900">{inv.studentName}</div>
                          <div className="text-xs text-emerald-800 font-medium">{inv.studentNameAmharic}</div>
                          <div className="text-[11px] text-slate-400 font-mono">{inv.admissionNumber}</div>
                        </td>

                        <td className="py-3 px-4 text-xs font-medium text-slate-600">
                          {inv.monthName}
                        </td>

                        <td className="py-3 px-4 font-mono text-xs font-bold text-slate-900">
                          {inv.totalAmount.toLocaleString()} ETB
                        </td>

                        <td className="py-3 px-4 font-mono text-xs font-bold text-emerald-700">
                          {inv.paidAmount.toLocaleString()} ETB
                        </td>

                        <td className="py-3 px-4 font-mono text-xs font-bold text-rose-600">
                          {balance.toLocaleString()} ETB
                        </td>

                        <td className="py-3 px-4">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold ${
                              inv.status === 'PAID'
                                ? 'bg-emerald-100 text-emerald-800'
                                : inv.status === 'PARTIALLY_PAID'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {inv.status}
                          </span>
                        </td>

                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {balance > 0 && (
                              <>
                                <button
                                  onClick={() => {
                                    setActivePaymentInvoice(inv);
                                    setPaymentAmount(balance);
                                  }}
                                  className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1"
                                  title="Record in-person cash payment"
                                >
                                  <DollarSign className="w-3 h-3" />
                                  <span>Cash</span>
                                </button>

                                <button
                                  onClick={() => setActiveTelebirrInvoice(inv)}
                                  className="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-800 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1"
                                  title="Pay with Telebirr SuperApp"
                                >
                                  <Smartphone className="w-3 h-3 text-amber-600" />
                                  <span>Telebirr</span>
                                </button>
                              </>
                            )}

                            {inv.status === 'PAID' && (
                              <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
                                <Check className="w-3.5 h-3.5" /> Settled
                              </span>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* Fee Schedules Tab */
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-base">
              Configured Institutional Fee Schedules (2017 E.C.)
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {schedules.map((sch) => (
              <div
                key={sch.id}
                className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between"
              >
                <div>
                  <div className="font-bold text-slate-900 text-sm">{sch.name}</div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {sch.gradeLevel} • <span className="font-mono text-emerald-700">{sch.stream}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-base font-bold text-slate-900 font-mono">
                    ETB {sch.amount.toLocaleString()}
                  </div>
                  <div className="text-[11px] text-slate-400 uppercase font-semibold">
                    {sch.frequency}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Cash Payment Modal */}
      {activePaymentInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50/50">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-emerald-100 text-emerald-800 rounded-lg">
                  <DollarSign className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{t('fees.collectPayment')}</h3>
                  <p className="text-xs text-slate-500 font-mono">{activePaymentInvoice.invoiceNumber}</p>
                </div>
              </div>
              <button
                onClick={() => setActivePaymentInvoice(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCollectCash} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Student</label>
                <div className="p-2.5 bg-slate-50 rounded-lg text-xs font-semibold text-slate-900">
                  {activePaymentInvoice.studentName} ({activePaymentInvoice.admissionNumber})
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Cash Amount Collected (ETB) *
                </label>
                <input
                  type="number"
                  required
                  min={1}
                  max={activePaymentInvoice.totalAmount - activePaymentInvoice.paidAmount}
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-base font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  Remaining balance: {(activePaymentInvoice.totalAmount - activePaymentInvoice.paidAmount).toLocaleString()} ETB
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Bursar Notes / Memo</label>
                <input
                  type="text"
                  value={paymentNotes}
                  onChange={(e) => setPaymentNotes(e.target.value)}
                  placeholder="e.g. In-person cash collection by bursar"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 focus:outline-none"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setActivePaymentInvoice(null)}
                  className="px-4 py-2 border border-slate-200 text-slate-700 rounded-lg text-xs font-medium hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-700 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 transition-colors shadow-sm"
                >
                  Record Payment & Issue Receipt
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Telebirr Payment Simulation Modal */}
      {activeTelebirrInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-sm overflow-hidden text-center animate-in zoom-in-95 duration-200">
            <div className="bg-amber-500 p-4 text-white">
              <Smartphone className="w-8 h-8 mx-auto mb-1 text-white" />
              <h3 className="font-bold text-lg">Telebirr SuperApp Pay</h3>
              <p className="text-xs text-amber-100">Ethio Telecom Digital Financial Service</p>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <div className="text-xs text-slate-400">Total Settlement Due</div>
                <div className="text-2xl font-bold font-mono text-slate-900 mt-0.5">
                  {(activeTelebirrInvoice.totalAmount - activeTelebirrInvoice.paidAmount).toLocaleString()} ETB
                </div>
              </div>

              {/* QR Code Container */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl inline-block">
                <QrCode className="w-36 h-36 mx-auto text-slate-900" />
                <div className="text-[10px] text-slate-400 font-mono mt-1">Scan via Telebirr SuperApp</div>
              </div>

              <div className="text-xs text-slate-500 space-y-1 text-left bg-slate-50 p-3 rounded-lg border border-slate-200">
                <div>1. Open Telebirr on your mobile phone</div>
                <div>2. Tap <strong>Pay by QR</strong> or enter Merchant Code <strong>EDUNEXUS</strong></div>
                <div>3. Confirm payment with your Telebirr PIN</div>
              </div>

              <button
                onClick={() => {
                  setActiveTelebirrInvoice(null);
                  setToastMessage('Telebirr payment webhook callback received & settled');
                  setTimeout(() => setToastMessage(null), 3500);
                }}
                className="w-full py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-bold shadow-sm transition-colors"
              >
                Simulate Successful Telebirr Callback
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Generate Invoices Modal */}
      {isGenerateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50/50">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-emerald-100 text-emerald-800 rounded-lg">
                  <Receipt className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{t('fees.generateInvoices')}</h3>
                  <p className="text-xs text-slate-500">Automated monthly billing run for enrolled learners</p>
                </div>
              </div>
              <button
                onClick={() => setIsGenerateModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleGenerateInvoices} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Ethiopian Calendar Month (ወር) *
                </label>
                <select className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800">
                  <option value={1}>1. Meskerem / መስከረም</option>
                  <option value={2}>2. Tikimt / ጥቅምት</option>
                  <option value={3}>3. Hidar / ኅዳር</option>
                  <option value={4}>4. Tahsas / ታኅሣሥ</option>
                  <option value={5}>5. Tir / ጥር</option>
                  <option value={6}>6. Yakatit / የካቲት</option>
                  <option value={7}>7. Magabit / መጋቢት</option>
                  <option value={8}>8. Miyazya / ሚያዝያ</option>
                  <option value={9}>9. Ginbot / ግንቦት</option>
                  <option value={10}>10. Sene / ሰኔ</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Payment Due Date
                </label>
                <input
                  type="date"
                  required
                  defaultValue="2026-11-10"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsGenerateModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-700 rounded-lg text-xs font-medium hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-700 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 transition-colors shadow-sm"
                >
                  Generate Invoices
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
