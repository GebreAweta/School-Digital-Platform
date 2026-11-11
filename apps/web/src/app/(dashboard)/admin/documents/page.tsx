"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  Search,
  Filter,
  Plus,
  Download,
  Eye,
  Lock,
  Globe,
  Archive,
  CheckCircle2,
  Calendar,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  UploadCloud,
  X,
  FileCheck2,
  HardDrive,
  Clock,
  Layers,
  History
} from "lucide-react";

interface SovereignDocument {
  id: string;
  titleEn: string;
  titleAm: string;
  category: "POLICY" | "ACCREDITATION" | "CURRICULUM" | "FINANCE" | "LEGAL";
  categoryLabel: string;
  version: string;
  fileFormat: "PDF" | "DOCX" | "XLSX";
  fileSizeMb: number;
  uploadedBy: string;
  uploadedAtEc: string;
  uploadedAtGc: string;
  permissionScope: "ALL_COMMUNITY" | "FACULTY_ONLY" | "EXECUTIVE_CONFIDENTIAL";
  status: "ACTIVE" | "ARCHIVED" | "UNDER_REVIEW";
  downloadCount: number;
  sha256Checksum: string;
}

const mockDocuments: SovereignDocument[] = [
  {
    id: "DOC-2017-001",
    titleEn: "Ministry of Education Statutory Accreditation & Operational Charter (2015–2020 E.C.)",
    titleAm: "የትምህርት ሚኒስቴር ህጋዊ የፈቃድ እና እውቅና ሰርተፊኬት",
    category: "ACCREDITATION",
    categoryLabel: "MoE Accreditation",
    version: "v4.2 (Renewed)",
    fileFormat: "PDF",
    fileSizeMb: 8.4,
    uploadedBy: "Executive Principal Office",
    uploadedAtEc: "Meskerem 05, 2017 E.C.",
    uploadedAtGc: "Sep 15, 2024",
    permissionScope: "ALL_COMMUNITY",
    status: "ACTIVE",
    downloadCount: 412,
    sha256Checksum: "f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8"
  },
  {
    id: "DOC-2017-002",
    titleEn: "Institutional Child Safeguarding, Pastoral Welfare & Code of Conduct Protocol",
    titleAm: "የተማሪዎች ደህንነት ጥበቃ እና የስነ-ምግባር ደንብ መመሪያ",
    category: "POLICY",
    categoryLabel: "Institutional Policy",
    version: "v3.0",
    fileFormat: "PDF",
    fileSizeMb: 4.2,
    uploadedBy: "Counselor & Dean Office",
    uploadedAtEc: "Tikimt 10, 2017 E.C.",
    uploadedAtGc: "Oct 20, 2024",
    permissionScope: "ALL_COMMUNITY",
    status: "ACTIVE",
    downloadCount: 890,
    sha256Checksum: "a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2"
  },
  {
    id: "DOC-2017-003",
    titleEn: "Faculty Pedagogical Employment Contract & Academic Evaluation Matrix",
    titleAm: "የመምህራን የቅጥር ውል እና የሙያ ግምገማ ሰነድ",
    category: "LEGAL",
    categoryLabel: "Human Resources / Legal",
    version: "v2.1",
    fileFormat: "DOCX",
    fileSizeMb: 2.1,
    uploadedBy: "HR Directorate",
    uploadedAtEc: "Meskerem 18, 2017 E.C.",
    uploadedAtGc: "Sep 28, 2024",
    permissionScope: "FACULTY_ONLY",
    status: "ACTIVE",
    downloadCount: 68,
    sha256Checksum: "3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f"
  },
  {
    id: "DOC-2017-004",
    titleEn: "Annual Statutory Financial Audit & Ministry of Revenue Tax Clearance Ledger",
    titleAm: "ዓመታዊ የሂሳብ ምርመራ እና የግብር ማረጋገጫ ሪፖርት",
    category: "FINANCE",
    categoryLabel: "Financial Audit",
    version: "v1.0 (Audited)",
    fileFormat: "PDF",
    fileSizeMb: 12.8,
    uploadedBy: "Chief Accountant & External Auditor",
    uploadedAtEc: "Tikimt 25, 2017 E.C.",
    uploadedAtGc: "Nov 04, 2024",
    permissionScope: "EXECUTIVE_CONFIDENTIAL",
    status: "ACTIVE",
    downloadCount: 14,
    sha256Checksum: "9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d"
  }
];

export default function AdminDocumentsPage() {
  const [documents, setDocuments] = useState<SovereignDocument[]>(mockDocuments);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Upload Form
  const [docTitleEn, setDocTitleEn] = useState("");
  const [docTitleAm, setDocTitleAm] = useState("");
  const [docCategory, setDocCategory] = useState<SovereignDocument["category"]>("POLICY");
  const [docScope, setDocScope] = useState<SovereignDocument["permissionScope"]>("ALL_COMMUNITY");

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docTitleEn) return;

    const newDoc: SovereignDocument = {
      id: `DOC-2017-00${documents.length + 1}`,
      titleEn: docTitleEn,
      titleAm: docTitleAm || docTitleEn,
      category: docCategory,
      categoryLabel: docCategory,
      version: "v1.0",
      fileFormat: "PDF",
      fileSizeMb: 3.5,
      uploadedBy: "Admin Office",
      uploadedAtEc: "Hidar 14, 2017 E.C.",
      uploadedAtGc: "Nov 23, 2024",
      permissionScope: docScope,
      status: "ACTIVE",
      downloadCount: 0,
      sha256Checksum: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
    };

    setDocuments((prev) => [newDoc, ...prev]);
    setIsUploadModalOpen(false);
    showToast(`Document "${docTitleEn}" validated and sealed in secure S3 vault!`);
    setDocTitleEn("");
    setDocTitleAm("");
  };

  const filteredDocs = documents.filter((d) => {
    const matchesSearch =
      d.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.titleAm.includes(searchQuery) ||
      d.id.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === "ALL" || d.category === selectedCategory;
    return matchesSearch && matchesCategory;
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
            <span className="text-foreground font-medium">Institutional Archives &amp; Policy Vault</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                Document Library &amp; Policy Vault
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-semibold font-mono">
                  AES-256 Encrypted
                </span>
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                የትምህርት ቤት ህጋዊ ሠነዶች እና መመሪያዎች • Versioned governance policies, MoE accreditations &amp; audit reports
              </p>
            </div>
          </div>
        </div>

        {/* Action Header Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsUploadModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-md"
          >
            <UploadCloud className="h-4 w-4" />
            + Upload Official Document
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
            placeholder="Search documents by title, policy code, or keyword..."
            className="w-full h-9 pl-9 pr-3 rounded-lg bg-background border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="ALL">All Categories</option>
            <option value="ACCREDITATION">MoE Accreditation</option>
            <option value="POLICY">Institutional Policies</option>
            <option value="LEGAL">HR &amp; Legal</option>
            <option value="FINANCE">Financial Audits</option>
          </select>
        </div>
      </div>

      {/* Documents Table */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-muted/80 border-b border-border text-muted-foreground font-semibold text-[11px]">
                <th className="py-3 px-4">Document Title &amp; Version</th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-3 text-center">Format &amp; Size</th>
                <th className="py-3 px-3">Uploader &amp; Date</th>
                <th className="py-3 px-3 text-center">Permissions</th>
                <th className="py-3 px-3 text-center">Downloads</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredDocs.map((doc) => (
                <tr key={doc.id} className="hover:bg-muted/30 transition-colors">
                  <td className="py-3 px-4 max-w-sm">
                    <div className="font-bold text-foreground text-xs leading-snug">{doc.titleEn}</div>
                    <div className="text-[10px] text-muted-foreground font-ethiopic mt-0.5">{doc.titleAm}</div>
                    <div className="flex items-center gap-2 font-mono text-[10px] text-primary mt-1">
                      <span>{doc.id}</span>
                      <span>•</span>
                      <span className="font-bold">{doc.version}</span>
                    </div>
                  </td>

                  <td className="py-3 px-3">
                    <span className="font-semibold text-foreground text-xs">{doc.categoryLabel}</span>
                  </td>

                  <td className="py-3 px-3 text-center font-mono">
                    <span className="inline-block px-2 py-0.5 rounded bg-muted text-[10px] font-bold">
                      {doc.fileFormat} • {doc.fileSizeMb} MB
                    </span>
                  </td>

                  <td className="py-3 px-3">
                    <div className="font-medium text-foreground">{doc.uploadedBy}</div>
                    <div className="text-[10px] text-muted-foreground font-mono">{doc.uploadedAtEc}</div>
                  </td>

                  <td className="py-3 px-3 text-center">
                    {doc.permissionScope === "ALL_COMMUNITY" ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600">
                        <Globe className="h-3 w-3" /> Public Campus
                      </span>
                    ) : doc.permissionScope === "FACULTY_ONLY" ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-blue-600">
                        <Lock className="h-3 w-3" /> Faculty Only
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-destructive">
                        <Lock className="h-3 w-3" /> Confidential
                      </span>
                    )}
                  </td>

                  <td className="py-3 px-3 text-center font-mono text-xs text-muted-foreground">
                    {doc.downloadCount}
                  </td>

                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() =>
                          showToast(`Document preview initialized for ${doc.titleEn}.`)
                        }
                        className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground"
                        title="Preview"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() =>
                          showToast(`Presigned download token generated for ${doc.titleEn}.`)
                        }
                        className="p-1.5 rounded hover:bg-muted text-primary hover:text-primary/80"
                        title="Download"
                      >
                        <Download className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Upload Document */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-card border border-border rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden animate-in zoom-in-95">
            <div className="p-5 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                  <UploadCloud className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground">Upload Official Document</h3>
                  <p className="text-xs text-muted-foreground">Encrypted institutional vault storage with SHA-256 hash</p>
                </div>
              </div>
              <button
                onClick={() => setIsUploadModalOpen(false)}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-foreground mb-1">Document Title (English)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Campus Emergency Evacuation & Health Protocol"
                  value={docTitleEn}
                  onChange={(e) => setDocTitleEn(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-foreground mb-1">የሰነዱ ርእስ (በአማርኛ)</label>
                <input
                  type="text"
                  placeholder="ለምሳሌ፡ የአደጋ ጊዜ መከላከያ እና የደህንነት መመሪያ"
                  value={docTitleAm}
                  onChange={(e) => setDocTitleAm(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs font-ethiopic"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-foreground mb-1">Category</label>
                  <select
                    value={docCategory}
                    onChange={(e) => setDocCategory(e.target.value as any)}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  >
                    <option value="POLICY">Institutional Policy</option>
                    <option value="ACCREDITATION">MoE Accreditation</option>
                    <option value="CURRICULUM">Curriculum Framework</option>
                    <option value="FINANCE">Financial Audit</option>
                    <option value="LEGAL">HR &amp; Legal Contract</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-foreground mb-1">Visibility Scope</label>
                  <select
                    value={docScope}
                    onChange={(e) => setDocScope(e.target.value as any)}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  >
                    <option value="ALL_COMMUNITY">Public Campus Community</option>
                    <option value="FACULTY_ONLY">Faculty &amp; Staff Only</option>
                    <option value="EXECUTIVE_CONFIDENTIAL">Executive Confidential</option>
                  </select>
                </div>
              </div>

              <div className="border-2 border-dashed border-border rounded-xl p-6 text-center hover:border-primary/50 transition-colors bg-muted/20">
                <UploadCloud className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                <p className="font-semibold text-foreground">Click to select document or drag file here</p>
                <p className="text-[11px] text-muted-foreground mt-1">Accepted: PDF, DOCX, XLSX (Max 100 MB)</p>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(false)}
                  className="px-3.5 py-2 rounded-lg border border-border text-muted-foreground hover:bg-muted font-medium text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 text-xs shadow-md"
                >
                  Seal &amp; Upload Document
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
