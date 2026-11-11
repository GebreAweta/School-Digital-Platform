"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CreditCard,
  CheckCircle2,
  Receipt,
  Download,
  Calendar,
  Clock,
  ShieldCheck,
  ChevronRight,
  Phone,
  ArrowRight,
  AlertCircle,
  X,
  Printer
} from "lucide-react";

interface FeeInvoice {
  id: string;
  childName: string;
  childId: string;
  grade: string;
  description: string;
  amountEtb: number;
  dueAtEc: string;
  status: "PENDING" | "PAID";
  receiptNo?: string;
  paymentRail?: "TELEBIRR" | "CBE_BIRR" | "AWASH";
  paidAt?: string;
}

const mockInvoices: FeeInvoice[] = [
  {
    id: "INV-2018-0441",
    childName: "Abebe Bekele",
    childId: "child-1",
    grade: "Grade 10-A",
    description: "Semester II Tuition & Science Lab Fee (Tranche 2)",
    amountEtb: 3450,
    dueAtEc: "Megabit 30, 2018 E.C. (April 8, 2026)",
    status: "PENDING",
  },
  {
    id: "INV-2018-0112",
    childName: "Abebe Bekele",
    childId: "child-1",
    grade: "Grade 10-A",
    description: "Semester I Tuition & Registration Fee (Tranche 1)",
    amountEtb: 4200,
    dueAtEc: "Tikimt 30, 2018 E.C.",
    status: "PAID",
    receiptNo: "REC-TB-94812",
    paymentRail: "TELEBIRR",
    paidAt: "Tikimt 28, 2018 E.C.",
  },
  {
    id: "INV-2018-0904",
    childName: "Bilen Bekele",
    childId: "child-2",
    grade: "Grade 12-A",
    description: "Semester II Preparatory Exam Registration & Tuition",
    amountEtb: 5100,
    dueAtEc: "Megabit 15, 2018 E.C.",
    status: "PAID",
    receiptNo: "REC-CBE-11849",
    paymentRail: "CBE_BIRR",
    paidAt: "Megabit 12, 2018 E.C.",
  },
];

export default function ParentFeesPage() {
  const [selectedRail, setSelectedRail] = useState<"TELEBIRR" | "CBE_BIRR">("TELEBIRR");
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [invoices, setInvoices] = useState<FeeInvoice[]>(mockInvoices);

  const pendingTotal = invoices
    .filter((inv) => inv.status === "PENDING")
    .reduce((acc, inv) => acc + inv.amountEtb, 0);

  const handleSimulatePayment = () => {
    setPaymentSuccess(true);
    setTimeout(() => {
      setInvoices((prev) =>
        prev.map((inv) =>
          inv.status === "PENDING"
            ? {
                ...inv,
                status: "PAID",
                receiptNo: `REC-TB-${Date.now().toString().slice(-5)}`,
                paymentRail: selectedRail,
                paidAt: "Just now",
              }
            : inv
        )
      );
      setPaymentModalOpen(false);
      setPaymentSuccess(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#0F172A] p-4 lg:p-8 space-y-6 font-sans">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EAEDFF] pb-4">
        <div>
          <nav className="text-xs text-slate-500 flex items-center gap-1.5 mb-1">
            <Link href="/parent" className="hover:text-[#1D4ED8]">
              Guardian Portal
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="font-semibold text-slate-800">
              Screen 71: Tuition Accounts &amp; Telebirr Settlement
            </span>
          </nav>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              School Fees &amp; Digital Payments
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-[#1D4ED8] border border-blue-200">
              Telebirr &amp; CBE Birr Gateway
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Official multi-channel tuition settlements with instant tax-compliant electronic receipts.
          </p>
        </div>

        {pendingTotal > 0 && (
          <button
            onClick={() => setPaymentModalOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-md transition-colors"
          >
            <CreditCard className="w-4 h-4" />
            Pay Outstanding ({pendingTotal.toLocaleString()} ETB)
          </button>
        )}
      </div>

      {/* Financial Health Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Outstanding Balance
            </div>
            <div className="text-2xl font-black text-rose-600 mt-1">
              {pendingTotal.toLocaleString()} ETB
            </div>
            <div className="text-[11px] font-semibold text-rose-600 mt-0.5">
              Due Megabit 30 (12 Days Left)
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
            <AlertCircle className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Total Settled (Year to Date)
            </div>
            <div className="text-2xl font-black text-emerald-600 mt-1">
              {invoices
                .filter((i) => i.status === "PAID")
                .reduce((a, b) => a + b.amountEtb, 0)
                .toLocaleString()}{" "}
              ETB
            </div>
            <div className="text-[11px] font-semibold text-emerald-600 mt-0.5">
              ● All Prior Tranches Cleared
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Payment Gateway
            </div>
            <div className="text-base font-extrabold text-slate-900 mt-1">
              Telebirr &amp; CBE Birr
            </div>
            <div className="text-[11px] font-medium text-slate-500 mt-0.5">
              Instant Reconciliation
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1D4ED8] flex items-center justify-center font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Invoices and Receipts Ledger Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-[#EAEDFF] bg-[#FAF8FF] flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-slate-900">
            Tuition Fee Ledger &amp; Official Receipts
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                <th className="py-3 px-4">Invoice / Description</th>
                <th className="py-3 px-3">Ward</th>
                <th className="py-3 px-3 text-center">Due Date</th>
                <th className="py-3 px-3 text-center font-extrabold text-slate-800">
                  Amount (ETB)
                </th>
                <th className="py-3 px-3 text-center">Status</th>
                <th className="py-3 px-4">Receipt &amp; Payment Rail</th>
                <th className="py-3 px-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-bold text-slate-900">{inv.description}</div>
                    <div className="text-[11px] text-slate-500 font-mono">{inv.id}</div>
                  </td>
                  <td className="py-3 px-3">
                    <div className="font-semibold text-slate-800">{inv.childName}</div>
                    <div className="text-[11px] text-slate-500">{inv.grade}</div>
                  </td>
                  <td className="py-3 px-3 text-center text-slate-600 font-medium">
                    {inv.dueAtEc}
                  </td>
                  <td className="py-3 px-3 text-center font-mono font-black text-sm text-slate-900">
                    {inv.amountEtb.toLocaleString()} ETB
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full font-bold text-[11px] ${
                        inv.status === "PAID"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-rose-100 text-rose-800"
                      }`}
                    >
                      {inv.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    {inv.receiptNo ? (
                      <div>
                        <div className="font-mono font-bold text-emerald-700">
                          {inv.receiptNo}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          Via {inv.paymentRail} • {inv.paidAt}
                        </div>
                      </div>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-center">
                    {inv.status === "PAID" ? (
                      <button
                        onClick={() => window.print()}
                        className="px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs inline-flex items-center gap-1 shadow-sm"
                      >
                        <Download className="w-3 h-3" />
                        Receipt
                      </button>
                    ) : (
                      <button
                        onClick={() => setPaymentModalOpen(true)}
                        className="px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-sm"
                      >
                        Pay
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Rail SuperApp Dialog Modal */}
      {paymentModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-[#1D4ED8]" />
                <h3 className="text-base font-bold text-slate-900">
                  Select Digital Payment Rail
                </h3>
              </div>
              <button
                onClick={() => setPaymentModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Student:</span>
                <span className="font-bold text-slate-800">Abebe Bekele (Grade 10-A)</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Total Settlement:</span>
                <span className="font-mono font-extrabold text-[#1D4ED8] text-base">
                  {pendingTotal.toLocaleString()} ETB
                </span>
              </div>
            </div>

            {/* Rail Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 block">
                Choose Payment Method:
              </label>

              <div
                onClick={() => setSelectedRail("TELEBIRR")}
                className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  selectedRail === "TELEBIRR"
                    ? "bg-blue-50 border-[#1D4ED8] ring-2 ring-[#1D4ED8]/20"
                    : "border-slate-200 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-600 text-white font-extrabold flex items-center justify-center text-xs">
                    tb
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 text-xs">Telebirr SuperApp</div>
                    <div className="text-[11px] text-slate-500">
                      Ethio Telecom Instant USSD &amp; App Push
                    </div>
                  </div>
                </div>
                <div className="w-4 h-4 rounded-full border-2 border-[#1D4ED8] flex items-center justify-center">
                  {selectedRail === "TELEBIRR" && (
                    <div className="w-2 h-2 rounded-full bg-[#1D4ED8]" />
                  )}
                </div>
              </div>

              <div
                onClick={() => setSelectedRail("CBE_BIRR")}
                className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  selectedRail === "CBE_BIRR"
                    ? "bg-purple-50 border-purple-600 ring-2 ring-purple-600/20"
                    : "border-slate-200 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-purple-700 text-white font-extrabold flex items-center justify-center text-xs">
                    CBE
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 text-xs">CBE Birr</div>
                    <div className="text-[11px] text-slate-500">
                      Commercial Bank of Ethiopia Direct
                    </div>
                  </div>
                </div>
                <div className="w-4 h-4 rounded-full border-2 border-purple-600 flex items-center justify-center">
                  {selectedRail === "CBE_BIRR" && (
                    <div className="w-2 h-2 rounded-full bg-purple-600" />
                  )}
                </div>
              </div>
            </div>

            <button
              onClick={handleSimulatePayment}
              disabled={paymentSuccess}
              className="w-full py-3 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs inline-flex items-center justify-center gap-2 shadow-md transition-colors"
            >
              {paymentSuccess ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Settlement Confirmed! Generating E-Receipt...</span>
                </>
              ) : (
                <>
                  <CreditCard className="w-4 h-4" />
                  <span>Authorize Payment of {pendingTotal.toLocaleString()} ETB</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
