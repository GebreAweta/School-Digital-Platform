"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CreditCard,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Download,
  Calendar,
  ChevronRight,
  Sparkles,
  RefreshCw,
  FileSpreadsheet,
  Receipt,
  ExternalLink,
  ShieldCheck,
  Check,
  RotateCcw,
  SlidersHorizontal,
  Wallet,
  Smartphone
} from "lucide-react";

interface PaymentTransaction {
  id: string;
  studentId: string;
  studentNameEn: string;
  studentNameAm: string;
  rollNo: string;
  section: string;
  amountEtb: number;
  paymentMethod: "TELEBIRR" | "CBE_BIRR" | "AWASH_BANK" | "CASH_POS" | "DIRECT_DEPOSIT";
  paymentReference: string;
  payerName: string;
  payerPhone: string;
  feeItemDescription: string;
  settledAtEc: string;
  settledAtGc: string;
  status: "SETTLED" | "PENDING_SETTLEMENT" | "FAILED" | "DISPUTED";
  receiptNumber: string;
}

const mockPayments: PaymentTransaction[] = [
  {
    id: "PAY-2017-0091",
    studentId: "STU-11B-001",
    studentNameEn: "Natnael Hailemariam",
    studentNameAm: "ናትናኤል ኃይለማሪያም",
    rollNo: "11B-042",
    section: "Section 11-B",
    amountEtb: 4500,
    paymentMethod: "TELEBIRR",
    paymentReference: "TLB9928371901",
    payerName: "Ato Hailemariam Tadesse",
    payerPhone: "+251 91 142 8890",
    feeItemDescription: "Tranche 2 Tuition Fee",
    settledAtEc: "Hidar 14, 2017 08:42 AM E.C.",
    settledAtGc: "Nov 23, 2024 08:42 AM",
    status: "SETTLED",
    receiptNumber: "REC-2017-0981"
  },
  {
    id: "PAY-2017-0092",
    studentId: "STU-11B-002",
    studentNameEn: "Bethlehem Alemayehu",
    studentNameAm: "ቤተልሔም ዓለማየሁ",
    rollNo: "11B-018",
    section: "Section 11-B",
    amountEtb: 4500,
    paymentMethod: "CBE_BIRR",
    paymentReference: "CBE24112300412",
    payerName: "W/ro Aster Kebede",
    payerPhone: "+251 92 344 7711",
    feeItemDescription: "Tranche 2 Tuition Fee",
    settledAtEc: "Hidar 14, 2017 09:15 AM E.C.",
    settledAtGc: "Nov 23, 2024 09:15 AM",
    status: "SETTLED",
    receiptNumber: "REC-2017-0982"
  },
  {
    id: "PAY-2017-0093",
    studentId: "STU-10A-009",
    studentNameEn: "Dawit Girma",
    studentNameAm: "ዳዊት ግርማ",
    rollNo: "10A-009",
    section: "Section 10-A",
    amountEtb: 3800,
    paymentMethod: "TELEBIRR",
    paymentReference: "TLB9928372244",
    payerName: "Ato Girma Wolde",
    payerPhone: "+251 91 220 9911",
    feeItemDescription: "Tranche 2 Tuition & STEM Lab Deposit",
    settledAtEc: "Hidar 14, 2017 10:02 AM E.C.",
    settledAtGc: "Nov 23, 2024 10:02 AM",
    status: "SETTLED",
    receiptNumber: "REC-2017-0983"
  },
  {
    id: "PAY-2017-0094",
    studentId: "STU-12A-031",
    studentNameEn: "Kalkidan Yilma",
    studentNameAm: "ቃልኪዳን ይልማ",
    rollNo: "12A-031",
    section: "Section 12-A",
    amountEtb: 5000,
    paymentMethod: "CASH_POS",
    paymentReference: "POS-AA-2017-042",
    payerName: "W/ro Almaz Tefera",
    payerPhone: "+251 91 330 4455",
    feeItemDescription: "Tranche 2 Preparatory EUEE Fee",
    settledAtEc: "Hidar 13, 2017 03:20 PM E.C.",
    settledAtGc: "Nov 22, 2024 03:20 PM",
    status: "SETTLED",
    receiptNumber: "REC-2017-0984"
  },
  {
    id: "PAY-2017-0095",
    studentId: "STU-11C-014",
    studentNameEn: "Yared Solomon",
    studentNameAm: "ያሬድ ሰሎሞን",
    rollNo: "11C-014",
    section: "Section 11-C",
    amountEtb: 4000,
    paymentMethod: "AWASH_BANK",
    paymentReference: "AWT8839102",
    payerName: "Ato Solomon Desta",
    payerPhone: "+251 92 110 9988",
    feeItemDescription: "Tranche 2 Social Sciences Tuition",
    settledAtEc: "Hidar 13, 2017 11:10 AM E.C.",
    settledAtGc: "Nov 22, 2024 11:10 AM",
    status: "PENDING_SETTLEMENT",
    receiptNumber: "REC-2017-0985"
  }
];

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState<PaymentTransaction[]>(mockPayments);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMethod, setSelectedMethod] = useState("ALL");
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleManualSync = () => {
    showToast("Ethio Telecom & CBE Webhook reconciliation complete: 142 new micro-transactions confirmed!");
  };

  const filteredPayments = payments.filter((p) => {
    const matchesSearch =
      p.studentNameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.studentNameAm.includes(searchQuery) ||
      p.paymentReference.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.receiptNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.payerName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesMethod = selectedMethod === "ALL" || p.paymentMethod === selectedMethod;
    const matchesStatus = selectedStatus === "ALL" || p.status === selectedStatus;

    return matchesSearch && matchesMethod && matchesStatus;
  });

  const totalSettledAmount = payments
    .filter((p) => p.status === "SETTLED")
    .reduce((acc, curr) => acc + curr.amountEtb, 0);

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <Link href="/admin" className="hover:text-foreground transition-colors">
              Admin Console
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/admin/finance" className="hover:text-foreground transition-colors">
              Finance
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground font-medium">Gateway Payments &amp; Settlement Stream</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
              <CreditCard className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                Payment Transactions &amp; Gateway Desk
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-semibold font-mono">
                  Real-Time Webhook Feed
                </span>
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                የተከፈሉ ክፍያዎች መዝገብ • Telebirr USSD, CBE Birr, Awash &amp; Cash counter automated reconciliation
              </p>
            </div>
          </div>
        </div>

        {/* Action Header Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleManualSync}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
          >
            <RefreshCw className="h-3.5 w-3.5 text-primary" />
            Sync Gateway Webhooks
          </button>

          <button
            onClick={() => showToast("Exporting settlement ledger (.xlsx) conforming to Ethiopian MoR formats...")}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
          >
            <Download className="h-3.5 w-3.5 text-emerald-500" />
            Export Settlement (.XLSX)
          </button>
        </div>
      </div>

      {/* Toast Alert */}
      {toastMessage && (
        <div className="p-3.5 rounded-xl bg-primary/10 border border-primary/20 text-foreground flex items-center justify-between text-xs animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-4 w-4 text-primary shrink-0" />
            <span>{toastMessage}</span>
          </div>
          <button onClick={() => setToastMessage(null)} className="text-muted-foreground hover:text-foreground font-semibold">
            Dismiss
          </button>
        </div>
      )}

      {/* Gateway Quick Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Settled Inflow</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-foreground font-mono">
            {totalSettledAmount.toLocaleString()} <span className="text-xs text-muted-foreground font-normal">ETB</span>
          </div>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1">Confirmed bank deposits</p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Telebirr SuperApp</span>
            <Smartphone className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-foreground font-mono">
            {payments.filter((p) => p.paymentMethod === "TELEBIRR").length} <span className="text-xs font-medium text-muted-foreground">Txns</span>
          </div>
          <p className="text-[11px] text-muted-foreground mt-1">Shortcode &amp; USSD *127*4#</p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">CBE Birr &amp; Branch</span>
            <Wallet className="h-4 w-4 text-blue-500" />
          </div>
          <div className="text-2xl font-black text-foreground font-mono">
            {payments.filter((p) => p.paymentMethod === "CBE_BIRR").length} <span className="text-xs font-medium text-muted-foreground">Txns</span>
          </div>
          <p className="text-[11px] text-muted-foreground mt-1">Commercial Bank direct API</p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Pending Clearance</span>
            <Clock className="h-4 w-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-amber-500 font-mono">
            {payments.filter((p) => p.status === "PENDING_SETTLEMENT").length}
          </div>
          <p className="text-[11px] text-muted-foreground mt-1">Awaiting bank batch clearing</p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-card border border-border p-4 rounded-xl shadow-sm space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by student, payer, or reference..."
              className="w-full h-9 pl-9 pr-3 rounded-lg bg-background border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="ALL">All Payment Channels</option>
              <option value="TELEBIRR">Telebirr SuperApp &amp; USSD</option>
              <option value="CBE_BIRR">CBE Birr &amp; Branch</option>
              <option value="AWASH_BANK">Awash Bank Core</option>
              <option value="CASH_POS">Cash Office Terminal</option>
            </select>
          </div>

          <div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="ALL">All Reconciliation Statuses</option>
              <option value="SETTLED">Settled &amp; Reconciled</option>
              <option value="PENDING_SETTLEMENT">Pending Bank Clearing</option>
              <option value="FAILED">Failed / Timed Out</option>
            </select>
          </div>

          <div className="flex items-center justify-end">
            <span className="text-xs text-muted-foreground font-mono">
              Showing {filteredPayments.length} transactions
            </span>
          </div>
        </div>
      </div>

      {/* Payments Table */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-muted/80 border-b border-border text-muted-foreground font-semibold text-[11px]">
                <th className="py-3 px-4">Student &amp; Section</th>
                <th className="py-3 px-3">Payer &amp; Phone</th>
                <th className="py-3 px-3">Gateway &amp; Reference</th>
                <th className="py-3 px-3">Fee Item Description</th>
                <th className="py-3 px-3 text-right">Amount (ETB)</th>
                <th className="py-3 px-3">Date (E.C. &amp; G.C.)</th>
                <th className="py-3 px-3 text-center">Status</th>
                <th className="py-3 px-4 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredPayments.map((p) => (
                <tr key={p.id} className="hover:bg-muted/30 transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-bold text-foreground text-xs">{p.studentNameEn}</div>
                    <div className="text-[10px] text-muted-foreground font-ethiopic">{p.studentNameAm}</div>
                    <div className="text-[10px] text-muted-foreground font-mono">
                      {p.rollNo} • {p.section}
                    </div>
                  </td>

                  <td className="py-3 px-3">
                    <div className="font-medium text-foreground">{p.payerName}</div>
                    <div className="text-[10px] text-muted-foreground font-mono">{p.payerPhone}</div>
                  </td>

                  <td className="py-3 px-3">
                    <span className="font-semibold text-foreground text-xs">{p.paymentMethod}</span>
                    <div className="text-[10px] text-primary font-mono">{p.paymentReference}</div>
                  </td>

                  <td className="py-3 px-3">
                    <span className="text-foreground">{p.feeItemDescription}</span>
                  </td>

                  <td className="py-3 px-3 text-right font-mono font-bold text-foreground text-sm">
                    {p.amountEtb.toLocaleString()} <span className="text-[10px] text-muted-foreground">ETB</span>
                  </td>

                  <td className="py-3 px-3 font-mono text-[11px] text-muted-foreground">
                    <div>{p.settledAtEc}</div>
                    <div className="text-[10px]">{p.settledAtGc}</div>
                  </td>

                  <td className="py-3 px-3 text-center">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold font-mono ${
                        p.status === "SETTLED"
                          ? "bg-emerald-500/10 text-emerald-600"
                          : "bg-amber-500/10 text-amber-600"
                      }`}
                    >
                      {p.status === "SETTLED" ? <Check className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                      {p.status}
                    </span>
                  </td>

                  <td className="py-3 px-4 text-right">
                    <Link
                      href="/admin/finance/receipts"
                      className="inline-flex items-center gap-1 px-2 py-1 rounded border border-border bg-background hover:bg-muted text-xs font-semibold text-primary transition-colors"
                    >
                      <Receipt className="h-3.5 w-3.5" />
                      {p.receiptNumber}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
