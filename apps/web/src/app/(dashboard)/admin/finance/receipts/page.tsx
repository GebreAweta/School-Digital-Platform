"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Receipt,
  Printer,
  Download,
  Share2,
  Calendar,
  CheckCircle2,
  DollarSign,
  ChevronRight,
  Sparkles,
  QrCode,
  ShieldCheck,
  Building,
  CreditCard,
  Search,
  Check,
  Send,
  Lock,
  ArrowLeft
} from "lucide-react";

interface OfficialReceipt {
  receiptNumber: string;
  transactionRef: string;
  academicYear: string;
  term: string;
  studentId: string;
  studentNameEn: string;
  studentNameAm: string;
  faydaNid: string;
  rollNo: string;
  gradeSection: string;
  stream: string;
  payerName: string;
  payerPhone: string;
  paymentMethod: "Telebirr SuperApp" | "CBE Birr Core" | "Awash Bank" | "Cash Counter POS";
  issueDateEc: string;
  issueDateGc: string;
  bursarName: string;
  tinNumber: string;
  vatRegNumber: string;
  lineItems: {
    code: string;
    description: string;
    amountEtb: number;
  }[];
  subtotalEtb: number;
  discountWaiverEtb: number;
  totalPaidEtb: number;
  sha256VerificationHash: string;
}

const mockReceipts: OfficialReceipt[] = [
  {
    receiptNumber: "REC-2017-0981",
    transactionRef: "TLB9928371901",
    academicYear: "2017 E.C. (2024/25 G.C.)",
    term: "Semester II",
    studentId: "STU-11B-001",
    studentNameEn: "Natnael Hailemariam Tadesse",
    studentNameAm: "ናትናኤል ኃይለማሪያም ታደሰ",
    faydaNid: "FAN-8821-4402-9110",
    rollNo: "11B-042",
    gradeSection: "Grade 11 - Section B",
    stream: "Natural Sciences",
    payerName: "Ato Hailemariam Tadesse",
    payerPhone: "+251 91 142 8890",
    paymentMethod: "Telebirr SuperApp",
    issueDateEc: "Hidar 14, 2017 E.C. (08:42 AM)",
    issueDateGc: "Nov 23, 2024 08:42 AM",
    bursarName: "W/ro Aster Mekonnen (Chief Accountant)",
    tinNumber: "0019283741",
    vatRegNumber: "VAT-AA-99120",
    lineItems: [
      { code: "TUI-11B", description: "Tranche 2 Tuition Fee (Grade 11 Natural)", amountEtb: 4000 },
      { code: "LAB-STEM", description: "STEM Laboratory Practicum & Chemical Materials", amountEtb: 500 }
    ],
    subtotalEtb: 4500,
    discountWaiverEtb: 0,
    totalPaidEtb: 4500,
    sha256VerificationHash: "9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b"
  },
  {
    receiptNumber: "REC-2017-0982",
    transactionRef: "CBE24112300412",
    academicYear: "2017 E.C. (2024/25 G.C.)",
    term: "Semester II",
    studentId: "STU-11B-002",
    studentNameEn: "Bethlehem Alemayehu Worku",
    studentNameAm: "ቤተልሔም ዓለማየሁ ወርቁ",
    faydaNid: "FAN-3920-1192-8402",
    rollNo: "11B-018",
    gradeSection: "Grade 11 - Section B",
    stream: "Natural Sciences",
    payerName: "W/ro Aster Kebede",
    payerPhone: "+251 92 344 7711",
    paymentMethod: "CBE Birr Core",
    issueDateEc: "Hidar 14, 2017 E.C. (09:15 AM)",
    issueDateGc: "Nov 23, 2024 09:15 AM",
    bursarName: "W/ro Aster Mekonnen (Chief Accountant)",
    tinNumber: "0019283741",
    vatRegNumber: "VAT-AA-99120",
    lineItems: [
      { code: "TUI-11B", description: "Tranche 2 Tuition Fee (Grade 11 Natural)", amountEtb: 4000 },
      { code: "LAB-STEM", description: "STEM Laboratory Practicum & Chemical Materials", amountEtb: 500 }
    ],
    subtotalEtb: 4500,
    discountWaiverEtb: 0,
    totalPaidEtb: 4500,
    sha256VerificationHash: "1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c"
  }
];

export default function AdminReceiptsPage() {
  const [selectedReceiptNum, setSelectedReceiptNum] = useState<string>("REC-2017-0981");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const receipt = mockReceipts.find((r) => r.receiptNumber === selectedReceiptNum) || mockReceipts[0];

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSendSms = () => {
    showToast(`E-Receipt confirmation SMS & PDF download link dispatched to ${receipt.payerPhone}.`);
  };

  return (
    <div className="space-y-6 pb-20 print:p-0 print:m-0 print:space-y-0">
      {/* Control Bar (Hidden during print) */}
      <div className="print:hidden space-y-4">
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
              <span className="text-foreground font-medium">Official Payment Receipts &amp; Vouchers</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                <Receipt className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                  Official Printable Receipts &amp; Vouchers
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-semibold font-mono">
                    Ministry of Revenue Validated
                  </span>
                </h1>
                <p className="text-xs text-muted-foreground mt-0.5">
                  የክፍያ ደረሰኝ • Electronic cash voucher with INSA cryptographic QR stamp &amp; Telebirr reference
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleSendSms}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
            >
              <Send className="h-3.5 w-3.5 text-blue-500" />
              SMS E-Receipt to Payer
            </button>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-md"
            >
              <Printer className="h-4 w-4" />
              Print Official Receipt (.PDF)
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

        {/* Receipt Selector Bar */}
        <div className="bg-card border border-border p-3.5 rounded-xl shadow-sm flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 flex-1 max-w-md">
            <span className="font-semibold text-muted-foreground shrink-0 uppercase text-[11px] tracking-wider">
              Select Receipt:
            </span>
            <select
              value={selectedReceiptNum}
              onChange={(e) => setSelectedReceiptNum(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground font-medium text-xs focus:outline-none focus:ring-1 focus:ring-primary"
            >
              {mockReceipts.map((r) => (
                <option key={r.receiptNumber} value={r.receiptNumber}>
                  {r.receiptNumber} • {r.studentNameEn} ({r.totalPaidEtb.toLocaleString()} ETB via {r.paymentMethod})
                </option>
              ))}
            </select>
          </div>

          <div className="text-muted-foreground font-mono text-[11px] hidden sm:block">
            TIN: {receipt.tinNumber} • VAT: {receipt.vatRegNumber}
          </div>
        </div>
      </div>

      {/* Printable Official Receipt Document */}
      <div className="bg-card print:bg-white text-card-foreground print:text-neutral-900 border border-border print:border-none rounded-2xl print:rounded-none shadow-xl print:shadow-none p-6 sm:p-10 max-w-3xl mx-auto font-sans relative overflow-hidden transition-all">
        {/* Subtle Watermark Emblem */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] print:opacity-[0.04] pointer-events-none select-none">
          <svg className="w-[450px] h-[450px]" viewBox="0 0 200 200" fill="currentColor">
            <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="4" fill="none" />
            <polygon points="100,20 124,78 186,82 138,122 153,182 100,148 47,182 62,122 14,82 76,78" />
          </svg>
        </div>

        <div className="space-y-6 relative z-10">
          {/* Header */}
          <div className="border-b-2 border-border print:border-neutral-800 pb-5 text-center">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="text-left">
                <div className="text-[10px] uppercase font-bold text-muted-foreground print:text-neutral-600">
                  Federal Democratic Republic of Ethiopia
                </div>
                <div className="text-xs font-semibold text-foreground print:text-neutral-900 font-ethiopic">
                  የኢትዮጵያ ፌዴራላዊ ዴሞክራሲያዊ ሪፐብሊክ
                </div>
                <div className="text-[10px] text-muted-foreground print:text-neutral-500">
                  Ministry of Revenue Registered Institution
                </div>
              </div>

              <div className="text-center">
                <h2 className="text-lg font-black tracking-tight text-foreground print:text-neutral-900 uppercase">
                  ADDIS MODEL PREPARATORY &amp; SECONDARY SCHOOL
                </h2>
                <h3 className="text-sm font-bold text-foreground/90 print:text-neutral-800 font-ethiopic">
                  አዲስ ሞዴል የመሰናዶ እና 2ኛ ደረጃ ትምህርት ቤት
                </h3>
                <div className="text-[10px] text-muted-foreground print:text-neutral-600">
                  TIN: {receipt.tinNumber} • VAT Reg: {receipt.vatRegNumber}
                </div>
              </div>

              <div className="text-right">
                <span className="inline-block px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 font-mono text-xs font-bold">
                  OFFICIAL RECEIPT
                </span>
                <div className="text-xs font-mono font-bold text-foreground mt-1">{receipt.receiptNumber}</div>
              </div>
            </div>
          </div>

          {/* Demographic & Transaction Meta */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-muted/30 print:bg-neutral-100 p-4 rounded-xl border border-border print:border-neutral-300 text-xs">
            <div>
              <span className="text-[10px] uppercase text-muted-foreground print:text-neutral-500 font-semibold block">
                Student Name
              </span>
              <span className="font-bold text-foreground print:text-neutral-900">{receipt.studentNameEn}</span>
              <div className="text-[10px] text-muted-foreground font-ethiopic">{receipt.studentNameAm}</div>
            </div>
            <div>
              <span className="text-[10px] uppercase text-muted-foreground print:text-neutral-500 font-semibold block">
                Fayda NID &amp; Roll No
              </span>
              <span className="font-mono font-bold text-primary print:text-neutral-900">{receipt.faydaNid}</span>
              <div className="font-mono text-[10px] text-muted-foreground">Roll: {receipt.rollNo}</div>
            </div>
            <div>
              <span className="text-[10px] uppercase text-muted-foreground print:text-neutral-500 font-semibold block">
                Cohort &amp; Stream
              </span>
              <span className="font-medium text-foreground print:text-neutral-900">
                {receipt.gradeSection} ({receipt.stream})
              </span>
              <div className="text-[10px] text-muted-foreground">{receipt.academicYear}</div>
            </div>
            <div>
              <span className="text-[10px] uppercase text-muted-foreground print:text-neutral-500 font-semibold block">
                Payment Channel
              </span>
              <span className="font-semibold text-foreground print:text-neutral-900">{receipt.paymentMethod}</span>
              <div className="font-mono text-[10px] text-primary">{receipt.transactionRef}</div>
            </div>
          </div>

          {/* Line Items Table */}
          <div className="rounded-xl border border-border print:border-neutral-300 overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-muted/80 print:bg-neutral-200 border-b border-border print:border-neutral-400 font-semibold text-[11px] text-muted-foreground print:text-neutral-700">
                  <th className="py-2.5 px-4">Item Code</th>
                  <th className="py-2.5 px-4">Description of Fee / Service</th>
                  <th className="py-2.5 px-4 text-right">Amount (ETB)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border print:divide-neutral-300">
                {receipt.lineItems.map((item) => (
                  <tr key={item.code}>
                    <td className="py-2.5 px-4 font-mono font-medium text-muted-foreground print:text-neutral-600">
                      {item.code}
                    </td>
                    <td className="py-2.5 px-4 font-medium text-foreground print:text-neutral-900">
                      {item.description}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono font-bold text-foreground print:text-neutral-900">
                      {item.amountEtb.toLocaleString()} ETB
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals Summary */}
          <div className="flex justify-end">
            <div className="w-full sm:w-72 space-y-2 text-xs bg-muted/20 print:bg-neutral-50 p-4 rounded-xl border border-border print:border-neutral-300">
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Subtotal:</span>
                <span className="font-mono">{receipt.subtotalEtb.toLocaleString()} ETB</span>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Scholarship / Waiver:</span>
                <span className="font-mono">{receipt.discountWaiverEtb.toLocaleString()} ETB</span>
              </div>
              <div className="flex items-center justify-between font-bold text-sm text-foreground print:text-neutral-900 pt-2 border-t border-border print:border-neutral-400">
                <span>Total Amount Paid:</span>
                <span className="font-mono text-base text-primary print:text-neutral-900">
                  {receipt.totalPaidEtb.toLocaleString()} ETB
                </span>
              </div>
              <div className="text-[10px] text-muted-foreground font-mono text-right italic">
                (Four Thousand Five Hundred Ethiopian Birr Only)
              </div>
            </div>
          </div>

          {/* Signatures & INSA QR Verification */}
          <div className="pt-6 border-t-2 border-border print:border-neutral-400 grid grid-cols-1 sm:grid-cols-2 gap-6 items-end">
            <div className="space-y-1">
              <div className="font-signature text-xl text-primary print:text-neutral-900 italic font-serif">
                A. Mekonnen
              </div>
              <div className="border-t border-dashed border-border print:border-neutral-600 pt-1 text-xs">
                <div className="font-bold text-foreground print:text-neutral-900">{receipt.bursarName}</div>
                <div className="text-[10px] text-muted-foreground print:text-neutral-600">Chief Cashier &amp; Bursar</div>
                <div className="text-[10px] font-mono text-muted-foreground">{receipt.issueDateEc}</div>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-muted/40 print:bg-neutral-100 p-3 rounded-xl border border-border print:border-neutral-300 justify-end">
              <div className="text-right text-[10px] space-y-0.5">
                <div className="font-bold text-foreground print:text-neutral-900 flex items-center justify-end gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                  INSA Certified Digital Stamp
                </div>
                <div className="text-muted-foreground font-mono text-[9px]">
                  SHA: {receipt.sha256VerificationHash.substring(0, 16)}...
                </div>
                <div className="text-[9px] text-muted-foreground">
                  Valid for Ethiopian Revenue &amp; MoE reporting.
                </div>
              </div>
              <QrCode className="h-12 w-12 text-foreground print:text-neutral-900 shrink-0" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
