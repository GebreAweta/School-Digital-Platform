"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  DollarSign,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  Calendar,
  Layers,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Edit,
  Trash2,
  Lock,
  X,
  CreditCard,
  Receipt,
  Users,
  Award
} from "lucide-react";

interface FeeStructure {
  id: string;
  nameEn: string;
  nameAm: string;
  gradeLevels: string[];
  tranchesCount: number;
  totalAnnualAmountEtb: number;
  currency: string;
  academicYear: string;
  dueDateTranche1Ec: string;
  dueDateTranche2Ec: string;
  dueDateTranche3Ec: string;
  status: "ACTIVE" | "ARCHIVED" | "DRAFT";
  enrolledStudentsCount: number;
  waiverRecipientsCount: number; // MoE scholarship or pastoral discount
}

const mockFeeStructures: FeeStructure[] = [
  {
    id: "FEE-2017-G11-NAT",
    nameEn: "Grade 11 Natural Sciences Comprehensive Tuition & STEM Practicum",
    nameAm: "የ11ኛ ክፍል የተፈጥሮ ሳይንስ የትምህርት እና የቤተ-ሙከራ ክፍያ",
    gradeLevels: ["Grade 11"],
    tranchesCount: 3,
    totalAnnualAmountEtb: 13500,
    currency: "ETB",
    academicYear: "2017 E.C. (2024/25)",
    dueDateTranche1Ec: "Meskerem 30, 2017 E.C.",
    dueDateTranche2Ec: "Hidar 15, 2017 E.C.",
    dueDateTranche3Ec: "Megabit 15, 2017 E.C.",
    status: "ACTIVE",
    enrolledStudentsCount: 210,
    waiverRecipientsCount: 12
  },
  {
    id: "FEE-2017-G11-SOC",
    nameEn: "Grade 11 Social Sciences Tuition & Curricular Vault Tariff",
    nameAm: "የ11ኛ ክፍል የማኅበራዊ ሳይንስ የትምህርት ክፍያ",
    gradeLevels: ["Grade 11"],
    tranchesCount: 3,
    totalAnnualAmountEtb: 12000,
    currency: "ETB",
    academicYear: "2017 E.C. (2024/25)",
    dueDateTranche1Ec: "Meskerem 30, 2017 E.C.",
    dueDateTranche2Ec: "Hidar 15, 2017 E.C.",
    dueDateTranche3Ec: "Megabit 15, 2017 E.C.",
    status: "ACTIVE",
    enrolledStudentsCount: 160,
    waiverRecipientsCount: 8
  },
  {
    id: "FEE-2017-G12-PREP",
    nameEn: "Grade 12 Preparatory & National Examination (EUEE) Master Tariff",
    nameAm: "የ12ኛ ክፍል የመሰናዶ እና የብሔራዊ ፈተና ዝግጅት ክፍያ",
    gradeLevels: ["Grade 12"],
    tranchesCount: 3,
    totalAnnualAmountEtb: 15000,
    currency: "ETB",
    academicYear: "2017 E.C. (2024/25)",
    dueDateTranche1Ec: "Meskerem 30, 2017 E.C.",
    dueDateTranche2Ec: "Hidar 15, 2017 E.C.",
    dueDateTranche3Ec: "Megabit 15, 2017 E.C.",
    status: "ACTIVE",
    enrolledStudentsCount: 380,
    waiverRecipientsCount: 15
  },
  {
    id: "FEE-2017-G10-SEC",
    nameEn: "Grade 10 General Secondary Tuition & Matriculation Fee",
    nameAm: "የ10ኛ ክፍል የ2ኛ ደረጃ ትምህርት እና የክልል ፈተና ክፍያ",
    gradeLevels: ["Grade 10"],
    tranchesCount: 3,
    totalAnnualAmountEtb: 11400,
    currency: "ETB",
    academicYear: "2017 E.C. (2024/25)",
    dueDateTranche1Ec: "Meskerem 30, 2017 E.C.",
    dueDateTranche2Ec: "Hidar 15, 2017 E.C.",
    dueDateTranche3Ec: "Megabit 15, 2017 E.C.",
    status: "ACTIVE",
    enrolledStudentsCount: 340,
    waiverRecipientsCount: 14
  }
];

export default function AdminFeesPage() {
  const [fees, setFees] = useState<FeeStructure[]>(mockFeeStructures);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGrade, setSelectedGrade] = useState("ALL");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Form State
  const [feeNameEn, setFeeNameEn] = useState("");
  const [feeNameAm, setFeeNameAm] = useState("");
  const [feeGrade, setFeeGrade] = useState("Grade 11");
  const [feeAmount, setFeeAmount] = useState("13500");

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4500);
  };

  const handleCreateFee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feeNameEn) return;

    const newFee: FeeStructure = {
      id: `FEE-2017-${Date.now().toString().slice(-4)}`,
      nameEn: feeNameEn,
      nameAm: feeNameAm || feeNameEn,
      gradeLevels: [feeGrade],
      tranchesCount: 3,
      totalAnnualAmountEtb: Number(feeAmount) || 12000,
      currency: "ETB",
      academicYear: "2017 E.C. (2024/25)",
      dueDateTranche1Ec: "Meskerem 30, 2017 E.C.",
      dueDateTranche2Ec: "Hidar 15, 2017 E.C.",
      dueDateTranche3Ec: "Megabit 15, 2017 E.C.",
      status: "ACTIVE",
      enrolledStudentsCount: 42,
      waiverRecipientsCount: 0
    };

    setFees((prev) => [newFee, ...prev]);
    setIsCreateModalOpen(false);
    showToast(`Fee structure "${feeNameEn}" provisioned and linked to Telebirr automated payment gateway!`);
    setFeeNameEn("");
    setFeeNameAm("");
  };

  const filteredFees = fees.filter((f) => {
    const matchesSearch =
      f.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.nameAm.includes(searchQuery) ||
      f.id.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesGrade = selectedGrade === "ALL" || f.gradeLevels.includes(selectedGrade);
    return matchesSearch && matchesGrade;
  });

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
            <span className="text-foreground font-medium">Fee Schedules &amp; Tariff Master</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                Fee Structures &amp; Tariffs
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-semibold font-mono">
                  3 Tranches (30-35-35%)
                </span>
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                የትምህርት ክፍያ መዋቅር እና ታሪፍ • Multi-installment tranches, waiver scholarships &amp; Telebirr merchant rule binding
              </p>
            </div>
          </div>
        </div>

        {/* Action Header Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/admin/finance/payments"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
          >
            <CreditCard className="h-3.5 w-3.5 text-blue-500" />
            Payment Ledger
          </Link>

          <Link
            href="/admin/finance/receipts"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
          >
            <Receipt className="h-3.5 w-3.5 text-emerald-500" />
            Official Receipts
          </Link>

          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-md"
          >
            <Plus className="h-4 w-4" />
            + Configure Fee Structure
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

      {/* Search and Filters */}
      <div className="bg-card border border-border p-4 rounded-xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative flex-1 w-full sm:max-w-md">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search fee tariff by grade, title, code..."
            className="w-full h-9 pl-9 pr-3 rounded-lg bg-background border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={selectedGrade}
            onChange={(e) => setSelectedGrade(e.target.value)}
            className="h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="ALL">All Grade Levels</option>
            <option value="Grade 11">Grade 11</option>
            <option value="Grade 12">Grade 12</option>
            <option value="Grade 10">Grade 10</option>
          </select>
        </div>
      </div>

      {/* Fee Structures Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredFees.map((fee) => (
          <div key={fee.id} className="p-5 rounded-2xl bg-card border border-border shadow-sm space-y-4 hover:border-primary/40 transition-colors">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-mono text-[10px] text-primary font-bold">{fee.id}</span>
                <h3 className="text-sm font-bold text-foreground mt-0.5">{fee.nameEn}</h3>
                <h4 className="text-xs text-muted-foreground font-ethiopic mt-0.5">{fee.nameAm}</h4>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 font-mono text-[10px] font-bold">
                {fee.status}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 bg-muted/40 p-3 rounded-xl border border-border text-center">
              <div>
                <span className="text-[10px] text-muted-foreground uppercase font-semibold block">Annual Total</span>
                <span className="text-base font-black text-foreground font-mono">
                  {fee.totalAnnualAmountEtb.toLocaleString()} <span className="text-[10px]">ETB</span>
                </span>
              </div>
              <div>
                <span className="text-[10px] text-muted-foreground uppercase font-semibold block">Tranches</span>
                <span className="text-base font-black text-foreground font-mono">
                  {fee.tranchesCount} <span className="text-[10px]">Installments</span>
                </span>
              </div>
              <div>
                <span className="text-[10px] text-muted-foreground uppercase font-semibold block">Scholars / Waivers</span>
                <span className="text-base font-black text-primary font-mono">
                  {fee.waiverRecipientsCount} <span className="text-[10px]">Students</span>
                </span>
              </div>
            </div>

            {/* Tranche Timeline */}
            <div className="space-y-1.5 text-xs">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block">
                Payment Installment Deadlines (E.C.):
              </span>
              <div className="grid grid-cols-3 gap-2 text-[11px] font-mono">
                <div className="p-2 rounded bg-background border border-border">
                  <div className="text-[9px] text-muted-foreground">Tranche 1 (30%)</div>
                  <div className="font-bold text-foreground">{(fee.totalAnnualAmountEtb * 0.3).toLocaleString()} ETB</div>
                  <div className="text-[9px] text-muted-foreground mt-0.5">{fee.dueDateTranche1Ec}</div>
                </div>
                <div className="p-2 rounded bg-background border border-border">
                  <div className="text-[9px] text-muted-foreground">Tranche 2 (35%)</div>
                  <div className="font-bold text-foreground">{(fee.totalAnnualAmountEtb * 0.35).toLocaleString()} ETB</div>
                  <div className="text-[9px] text-muted-foreground mt-0.5">{fee.dueDateTranche2Ec}</div>
                </div>
                <div className="p-2 rounded bg-background border border-border">
                  <div className="text-[9px] text-muted-foreground">Tranche 3 (35%)</div>
                  <div className="font-bold text-foreground">{(fee.totalAnnualAmountEtb * 0.35).toLocaleString()} ETB</div>
                  <div className="text-[9px] text-muted-foreground mt-0.5">{fee.dueDateTranche3Ec}</div>
                </div>
              </div>
            </div>

            {/* Card Actions */}
            <div className="pt-2 border-t border-border flex items-center justify-between text-xs">
              <div className="text-muted-foreground text-[11px] flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5" />
                <span>{fee.enrolledStudentsCount} Enrolled Students</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => showToast(`Waiver & scholarship grant manager opened for ${fee.id}.`)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-border hover:bg-muted text-xs font-medium text-foreground transition-colors"
                >
                  <Award className="h-3.5 w-3.5 text-primary" />
                  Grant Waiver
                </button>
                <button
                  onClick={() => showToast(`Editing tariff parameters for ${fee.id}.`)}
                  className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground"
                >
                  <Edit className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal: Create Fee Structure */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-card border border-border rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden animate-in zoom-in-95">
            <div className="p-5 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground">Configure New Fee Tariff</h3>
                  <p className="text-xs text-muted-foreground">Define academic annual fee and payment installment tranches</p>
                </div>
              </div>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateFee} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-foreground mb-1">Fee Structure Title (English)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Grade 12 Natural Sciences Tuition & Laboratory Fee"
                  value={feeNameEn}
                  onChange={(e) => setFeeNameEn(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-foreground mb-1">የክፍያ መዋቅር ስም (በአማርኛ)</label>
                <input
                  type="text"
                  placeholder="ለምሳሌ፡ የ12ኛ ክፍል የተፈጥሮ ሳይንስ የትምህርት ክፍያ"
                  value={feeNameAm}
                  onChange={(e) => setFeeNameAm(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs font-ethiopic"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-foreground mb-1">Target Grade Level</label>
                  <select
                    value={feeGrade}
                    onChange={(e) => setFeeGrade(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  >
                    <option value="Grade 11">Grade 11</option>
                    <option value="Grade 12">Grade 12</option>
                    <option value="Grade 10">Grade 10</option>
                    <option value="Grade 9">Grade 9</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-foreground mb-1">Total Annual Fee (ETB)</label>
                  <input
                    type="number"
                    required
                    value={feeAmount}
                    onChange={(e) => setFeeAmount(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs font-mono"
                  />
                </div>
              </div>

              <div className="p-3 bg-muted/40 rounded-xl border border-border text-[11px] text-muted-foreground space-y-1">
                <div className="font-semibold text-foreground flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                  Telebirr Automated Split Policy
                </div>
                <p>
                  By activating, invoices will be automatically pushed to parents via Telebirr USSD (*127*4#) and SuperApp mini-app with instantaneous webhook reconciliation.
                </p>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-3.5 py-2 rounded-lg border border-border text-muted-foreground hover:bg-muted font-medium text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 text-xs shadow-md"
                >
                  Publish Tariff &amp; Activate Invoices
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
