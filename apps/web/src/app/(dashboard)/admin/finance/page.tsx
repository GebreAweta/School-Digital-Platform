"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  DollarSign,
  TrendingUp,
  CreditCard,
  Building,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  Download,
  Calendar,
  Filter,
  Search,
  RefreshCw,
  FileSpreadsheet,
  Layers,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Receipt,
  Wallet,
  ArrowDownRight,
  Check,
  ExternalLink
} from "lucide-react";

interface RecentTransaction {
  id: string;
  receiptNumber: string;
  studentNameEn: string;
  studentNameAm: string;
  rollNo: string;
  gradeSection: string;
  gateway: "TELEBIRR" | "CBE_BIRR" | "AWASH_BANK" | "CASH_OFFICE";
  gatewayTxnRef: string;
  amountEtb: number;
  feeItem: string;
  timestampEc: string;
  timestampGc: string;
  reconciliationStatus: "SETTLED" | "PENDING_SETTLEMENT" | "DISPUTED";
}

const mockRecentTransactions: RecentTransaction[] = [
  {
    id: "TXN-99401",
    receiptNumber: "REC-2017-0981",
    studentNameEn: "Natnael Hailemariam",
    studentNameAm: "ናትናኤል ኃይለማሪያም",
    rollNo: "11B-042",
    gradeSection: "Section 11-B",
    gateway: "TELEBIRR",
    gatewayTxnRef: "TLB9928371901",
    amountEtb: 4500,
    feeItem: "Tranche 2 Tuition & STEM Lab Fee",
    timestampEc: "Hidar 14, 08:42 AM E.C.",
    timestampGc: "Nov 23, 2024 08:42 AM",
    reconciliationStatus: "SETTLED"
  },
  {
    id: "TXN-99402",
    receiptNumber: "REC-2017-0982",
    studentNameEn: "Bethlehem Alemayehu",
    studentNameAm: "ቤተልሔም ዓለማየሁ",
    rollNo: "11B-018",
    gradeSection: "Section 11-B",
    gateway: "CBE_BIRR",
    gatewayTxnRef: "CBE24112300412",
    amountEtb: 4500,
    feeItem: "Tranche 2 Tuition Fee",
    timestampEc: "Hidar 14, 09:15 AM E.C.",
    timestampGc: "Nov 23, 2024 09:15 AM",
    reconciliationStatus: "SETTLED"
  },
  {
    id: "TXN-99403",
    receiptNumber: "REC-2017-0983",
    studentNameEn: "Dawit Girma",
    studentNameAm: "ዳዊት ግርማ",
    rollNo: "10A-009",
    gradeSection: "Section 10-A",
    gateway: "TELEBIRR",
    gatewayTxnRef: "TLB9928372244",
    amountEtb: 3800,
    feeItem: "Tranche 2 Tuition & Library Deposit",
    timestampEc: "Hidar 14, 10:02 AM E.C.",
    timestampGc: "Nov 23, 2024 10:02 AM",
    reconciliationStatus: "SETTLED"
  },
  {
    id: "TXN-99404",
    receiptNumber: "REC-2017-0984",
    studentNameEn: "Kalkidan Yilma",
    studentNameAm: "ቃልኪዳን ይልማ",
    rollNo: "12A-031",
    gradeSection: "Section 12-A",
    gateway: "CASH_OFFICE",
    gatewayTxnRef: "CSH-AA-2017-042",
    amountEtb: 1500,
    feeItem: "EUEE National Examination Dossier Fee",
    timestampEc: "Hidar 13, 03:20 PM E.C.",
    timestampGc: "Nov 22, 2024 03:20 PM",
    reconciliationStatus: "SETTLED"
  },
  {
    id: "TXN-99405",
    receiptNumber: "REC-2017-0985",
    studentNameEn: "Yared Solomon",
    studentNameAm: "ያሬድ ሰሎሞን",
    rollNo: "11C-014",
    gradeSection: "Section 11-C",
    gateway: "AWASH_BANK",
    gatewayTxnRef: "AWT8839102",
    amountEtb: 4500,
    feeItem: "Tranche 2 Tuition Fee",
    timestampEc: "Hidar 13, 11:10 AM E.C.",
    timestampGc: "Nov 22, 2024 11:10 AM",
    reconciliationStatus: "PENDING_SETTLEMENT"
  }
];

export default function AdminFinanceDashboardPage() {
  const [academicYear, setAcademicYear] = useState("2017 E.C. (2024/25)");
  const [selectedGateway, setSelectedGateway] = useState("ALL");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4500);
  };

  const filteredTransactions = mockRecentTransactions.filter((txn) => {
    return selectedGateway === "ALL" || txn.gateway === selectedGateway;
  });

  return (
    <div className="space-y-6 pb-20">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <Link href="/admin" className="hover:text-foreground transition-colors">
              Admin Console
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground font-medium">Bursar &amp; Financial Governance Desk</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
              <DollarSign className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                Finance &amp; Revenue Terminal
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-semibold font-mono">
                  Telebirr Settlement Active
                </span>
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                የፋይናንስ እና ክፍያ አስተዳደር • Telebirr API, CBE Birr core reconciliation, tuition billing &amp; Ministry audit ledger
              </p>
            </div>
          </div>
        </div>

        {/* Quick Nav Links */}
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/admin/finance/fees"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
          >
            <Layers className="h-3.5 w-3.5 text-primary" />
            Fee Tariffs &amp; Schedules
          </Link>

          <Link
            href="/admin/finance/payments"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
          >
            <CreditCard className="h-3.5 w-3.5 text-blue-500" />
            Gateway Reconciliation
          </Link>

          <Link
            href="/admin/finance/receipts"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
          >
            <Receipt className="h-3.5 w-3.5 text-emerald-500" />
            Official E-Receipts
          </Link>

          <button
            onClick={() => showToast("Bank payout sweep initiated: 485,000 ETB transferring to CBE Main Account #...47291.")}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-md"
          >
            <Wallet className="h-4 w-4" />
            Initiate CBE Sweep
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

      {/* Financial KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Total Revenue */}
        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Collected Revenue</span>
            <DollarSign className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-foreground font-mono">
            14,820,500 <span className="text-xs font-semibold text-muted-foreground">ETB</span>
          </div>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
            <TrendingUp className="h-3 w-3" /> +14.2% vs previous term
          </p>
        </div>

        {/* Outstanding Receivables */}
        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Outstanding Unpaid</span>
            <Clock className="h-4 w-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-amber-500 font-mono">
            2,140,000 <span className="text-xs font-semibold text-muted-foreground">ETB</span>
          </div>
          <p className="text-[11px] text-muted-foreground mt-1">Tranche 2 &amp; 3 remaining balances</p>
        </div>

        {/* Overdue Accounts */}
        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Overdue Accounts</span>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </div>
          <div className="text-2xl font-black text-destructive font-mono">
            48 <span className="text-xs font-semibold text-muted-foreground">Students</span>
          </div>
          <p className="text-[11px] text-muted-foreground mt-1">Dunning SMS alerts dispatched</p>
        </div>

        {/* Collection Efficiency */}
        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Settlement Health</span>
            <CheckCircle2 className="h-4 w-4 text-primary" />
          </div>
          <div className="text-2xl font-black text-primary font-mono">87.4%</div>
          <p className="text-[11px] text-muted-foreground mt-1">Direct electronic payment ratio</p>
        </div>
      </div>

      {/* Gateway Revenue Share Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-card border border-border space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-foreground">Telebirr SuperApp &amp; USSD</span>
            <span className="text-emerald-500 font-bold">54.2%</span>
          </div>
          <div className="text-lg font-black text-foreground font-mono">8,032,710 ETB</div>
          <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
            <div className="h-full bg-emerald-500 rounded-full" style={{ width: "54.2%" }} />
          </div>
          <div className="text-[10px] text-muted-foreground">Till: AA-PREP-7720 • 0% Merchant Surcharge</div>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-foreground">CBE Birr &amp; Branch Core</span>
            <span className="text-blue-500 font-bold">32.8%</span>
          </div>
          <div className="text-lg font-black text-foreground font-mono">4,861,120 ETB</div>
          <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
            <div className="h-full bg-blue-500 rounded-full" style={{ width: "32.8%" }} />
          </div>
          <div className="text-[10px] text-muted-foreground">Commercial Bank of Ethiopia Direct API</div>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-foreground">Awash Bank Core</span>
            <span className="text-amber-500 font-bold">8.4%</span>
          </div>
          <div className="text-lg font-black text-foreground font-mono">1,244,920 ETB</div>
          <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
            <div className="h-full bg-amber-500 rounded-full" style={{ width: "8.4%" }} />
          </div>
          <div className="text-[10px] text-muted-foreground">Direct Account Transfer &amp; AwashPay</div>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-foreground">Cash Office Terminal</span>
            <span className="text-muted-foreground font-bold">4.6%</span>
          </div>
          <div className="text-lg font-black text-foreground font-mono">681,750 ETB</div>
          <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
            <div className="h-full bg-muted-foreground rounded-full" style={{ width: "4.6%" }} />
          </div>
          <div className="text-[10px] text-muted-foreground">Counter Cash with Automated Receipt Printing</div>
        </div>
      </div>

      {/* Recent Transactions & Audit Stream */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden space-y-3">
        <div className="p-4 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold text-foreground">Live Financial Inflow Stream</h2>
            <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 font-mono font-semibold">
              Bank Reconciled
            </span>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={selectedGateway}
              onChange={(e) => setSelectedGateway(e.target.value)}
              className="h-8 px-2.5 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none"
            >
              <option value="ALL">All Payment Gateways</option>
              <option value="TELEBIRR">Telebirr Only</option>
              <option value="CBE_BIRR">CBE Birr Only</option>
              <option value="AWASH_BANK">Awash Bank Only</option>
              <option value="CASH_OFFICE">Cash Counter</option>
            </select>

            <button
              onClick={() => showToast("Exporting financial ledger (.xlsx) conforming to Ethiopian Ministry of Revenue standards...")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-accent text-xs font-medium text-foreground transition-colors"
            >
              <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-500" />
              Export Excel (.xlsx)
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-muted/80 border-b border-border text-muted-foreground font-semibold text-[11px]">
                <th className="py-2.5 px-4">Receipt &amp; Student</th>
                <th className="py-2.5 px-3">Class &amp; Roll</th>
                <th className="py-2.5 px-3">Fee Category</th>
                <th className="py-2.5 px-3">Gateway &amp; Txn Ref</th>
                <th className="py-2.5 px-3 text-right">Amount (ETB)</th>
                <th className="py-2.5 px-3">Timestamp (E.C. / G.C.)</th>
                <th className="py-2.5 px-3 text-center">Reconciliation</th>
                <th className="py-2.5 px-4 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredTransactions.map((txn) => (
                <tr key={txn.id} className="hover:bg-muted/30 transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-bold text-foreground text-xs">{txn.studentNameEn}</div>
                    <div className="text-[10px] text-muted-foreground font-ethiopic">{txn.studentNameAm}</div>
                    <div className="font-mono text-[10px] text-primary">{txn.receiptNumber}</div>
                  </td>

                  <td className="py-3 px-3">
                    <div className="font-medium text-foreground">{txn.gradeSection}</div>
                    <div className="text-[10px] text-muted-foreground font-mono">{txn.rollNo}</div>
                  </td>

                  <td className="py-3 px-3">
                    <span className="font-medium text-foreground">{txn.feeItem}</span>
                  </td>

                  <td className="py-3 px-3">
                    <div className="font-semibold text-foreground text-xs">{txn.gateway}</div>
                    <div className="text-[10px] text-muted-foreground font-mono">{txn.gatewayTxnRef}</div>
                  </td>

                  <td className="py-3 px-3 text-right font-mono font-bold text-foreground text-sm">
                    {txn.amountEtb.toLocaleString()} <span className="text-[10px] text-muted-foreground">ETB</span>
                  </td>

                  <td className="py-3 px-3 font-mono text-[11px] text-muted-foreground">
                    <div>{txn.timestampEc}</div>
                    <div className="text-[10px]">{txn.timestampGc}</div>
                  </td>

                  <td className="py-3 px-3 text-center">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold font-mono ${
                        txn.reconciliationStatus === "SETTLED"
                          ? "bg-emerald-500/10 text-emerald-600"
                          : "bg-amber-500/10 text-amber-600"
                      }`}
                    >
                      {txn.reconciliationStatus === "SETTLED" ? <Check className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                      {txn.reconciliationStatus}
                    </span>
                  </td>

                  <td className="py-3 px-4 text-right">
                    <Link
                      href="/admin/finance/receipts"
                      className="inline-flex items-center gap-1 text-xs text-primary hover:underline font-medium"
                    >
                      <Receipt className="h-3.5 w-3.5" />
                      Print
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
