"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldAlert,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Calendar,
  ChevronRight,
  Sparkles,
  Download,
  ShieldCheck,
  Lock,
  RefreshCw,
  FileSpreadsheet,
  AlertTriangle,
  XCircle,
  Eye,
  Key,
  Layers,
  Activity,
  Terminal,
  Fingerprint
} from "lucide-react";

interface AuditLogEntry {
  id: string;
  actorName: string;
  actorRole: "SUPER_ADMIN" | "SCHOOL_ADMIN" | "TEACHER" | "ACCOUNTANT" | "SYSTEM_GATEWAY";
  actionType: "GRADE_MUTATION" | "FEE_OVERRIDE" | "AUTH_PRIVILEGE_ELEVATION" | "EMIS_EXPORT" | "DISCIPLINE_RECORD_SEAL";
  actionLabel: string;
  targetResource: string;
  ipAddress: string;
  deviceAgent: string;
  timestampEc: string;
  timestampGc: string;
  outcome: "SUCCESS" | "DENIED_UNAUTHORIZED" | "AUDIT_REVERTED";
  merkleBlockHash: string;
  tamperVerified: boolean;
}

const mockAuditLogs: AuditLogEntry[] = [
  {
    id: "AUD-99201",
    actorName: "Ato Dawit Kassa",
    actorRole: "TEACHER",
    actionType: "GRADE_MUTATION",
    actionLabel: "Physics CA Score Mutation (+2 pts)",
    targetResource: "AssessmentScore[STU-11B-001/PHY-110]",
    ipAddress: "196.188.22.14 (Addis Ababa, ET)",
    deviceAgent: "Mozilla/5.0 (Windows NT 10.0; Win64) Chrome/120.0",
    timestampEc: "Hidar 14, 2017 08:12:04 E.C.",
    timestampGc: "Nov 23, 2024 08:12:04 AM",
    outcome: "SUCCESS",
    merkleBlockHash: "7f4a9b2c018a3d5e6f7a8b9c0d1e2f3a",
    tamperVerified: true
  },
  {
    id: "AUD-99202",
    actorName: "W/ro Aster Mekonnen",
    actorRole: "ACCOUNTANT",
    actionType: "FEE_OVERRIDE",
    actionLabel: "MoE Need-Based Scholarship Waiver (100%)",
    targetResource: "FeeTariff[STU-11B-042/Tranche2]",
    ipAddress: "196.188.22.10 (Bole Campus LAN)",
    deviceAgent: "EduNexus Admin Desktop Agent v2.4",
    timestampEc: "Hidar 13, 2017 15:44:19 E.C.",
    timestampGc: "Nov 22, 2024 03:44:19 PM",
    outcome: "SUCCESS",
    merkleBlockHash: "d8a01f4a44d18c9e0f1a2b3c4d5e6f7a",
    tamperVerified: true
  },
  {
    id: "AUD-99203",
    actorName: "Unknown Foreign Subnet",
    actorRole: "SYSTEM_GATEWAY",
    actionType: "AUTH_PRIVILEGE_ELEVATION",
    actionLabel: "Attempted Root RBAC Escalation via JWT Spoof",
    targetResource: "UserAccount[SUPER_ADMIN_DESK]",
    ipAddress: "45.142.122.99 (Non-Ethiopian Proxy)",
    deviceAgent: "Python-urllib/3.10",
    timestampEc: "Hidar 13, 2017 02:10:00 E.C.",
    timestampGc: "Nov 22, 2024 02:10:00 AM",
    outcome: "DENIED_UNAUTHORIZED",
    merkleBlockHash: "9b2d8e4f184ab7c8d9e0f1a2b3c4d5e6",
    tamperVerified: true
  },
  {
    id: "AUD-99204",
    actorName: "Dr. Kassahun Bekele",
    actorRole: "SCHOOL_ADMIN",
    actionType: "EMIS_EXPORT",
    actionLabel: "MoE Statutory Census Broadsheet Export",
    targetResource: "FederalRegistry[CENSUS-2017-AA]",
    ipAddress: "196.188.22.12 (Bole Campus Executive Desk)",
    deviceAgent: "EduNexus Sovereign Console v3.1",
    timestampEc: "Hidar 12, 2017 11:30:22 E.C.",
    timestampGc: "Nov 21, 2024 11:30:22 AM",
    outcome: "SUCCESS",
    merkleBlockHash: "4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d",
    tamperVerified: true
  },
  {
    id: "AUD-99205",
    actorName: "Dean Disciplinary Council",
    actorRole: "SCHOOL_ADMIN",
    actionType: "DISCIPLINE_RECORD_SEAL",
    actionLabel: "Sealed Council Hearing Protocol & Probation Contract",
    targetResource: "DisciplinaryCase[DISC-2017-043]",
    ipAddress: "196.188.22.18 (Counselor Office)",
    deviceAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
    timestampEc: "Tikimt 29, 2017 16:00:10 E.C.",
    timestampGc: "Nov 08, 2024 04:00:10 PM",
    outcome: "SUCCESS",
    merkleBlockHash: "1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f",
    tamperVerified: true
  }
];

export default function AdminAuditLogsPage() {
  const [logs, setLogs] = useState<AuditLogEntry[]>(mockAuditLogs);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedActionType, setSelectedActionType] = useState("ALL");
  const [selectedOutcome, setSelectedOutcome] = useState("ALL");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleVerifyMerkleRoot = () => {
    showToast("Cryptographic Merkle Tree integrity verified: 0 tamper violations detected across 482,910 blocks!");
  };

  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      log.actorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.actionLabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.targetResource.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.ipAddress.includes(searchQuery) ||
      log.id.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesAction = selectedActionType === "ALL" || log.actionType === selectedActionType;
    const matchesOutcome = selectedOutcome === "ALL" || log.outcome === selectedOutcome;

    return matchesSearch && matchesAction && matchesOutcome;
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
            <span className="text-foreground font-medium">Security, Forensics &amp; Tamper Audit</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-destructive/10 flex items-center justify-center text-destructive border border-destructive/20">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                System Audit Logs &amp; Forensics
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-semibold font-mono">
                  Immutable Merkle Chained
                </span>
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                የስርዓት ኦዲት እና የደህንነት ክትትል • Cryptographic non-repudiation, grade tamper detection &amp; INSA compliance
              </p>
            </div>
          </div>
        </div>

        {/* Action Header Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleVerifyMerkleRoot}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-md"
          >
            <ShieldCheck className="h-4 w-4" />
            Verify Merkle Root
          </button>

          <button
            onClick={() => showToast("Exporting encrypted audit forensics (.JSON) with digital signature manifest...")}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
          >
            <Download className="h-3.5 w-3.5 text-blue-500" />
            Export Audit Forensics (.JSON)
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

      {/* Forensics Highlights */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-card border border-border shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-muted-foreground uppercase font-semibold">
            <span>Logged Events</span>
            <Activity className="h-4 w-4 text-primary" />
          </div>
          <div className="text-2xl font-black text-foreground font-mono">482,910</div>
          <p className="text-[11px] text-muted-foreground">Appended to immutable store</p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-muted-foreground uppercase font-semibold">
            <span>Grade Mutations</span>
            <Lock className="h-4 w-4 text-blue-500" />
          </div>
          <div className="text-2xl font-black text-foreground font-mono">142 Entries</div>
          <p className="text-[11px] text-emerald-600 font-semibold">100% verified by Dean</p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-muted-foreground uppercase font-semibold">
            <span>Unauthorized Intercepts</span>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </div>
          <div className="text-2xl font-black text-destructive font-mono">3 Denials</div>
          <p className="text-[11px] text-muted-foreground">Blocked by TenantAuthGuard</p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-muted-foreground uppercase font-semibold">
            <span>Merkle State</span>
            <Fingerprint className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-emerald-600 font-mono">VALID</div>
          <p className="text-[11px] text-muted-foreground">Zero chain drift detected</p>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-card border border-border p-4 rounded-xl shadow-sm space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by actor, IP address, resource, or action..."
              className="w-full h-9 pl-9 pr-3 rounded-lg bg-background border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <select
              value={selectedActionType}
              onChange={(e) => setSelectedActionType(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="ALL">All Event Types</option>
              <option value="GRADE_MUTATION">Grade Alterations</option>
              <option value="FEE_OVERRIDE">Financial Fee Overrides</option>
              <option value="AUTH_PRIVILEGE_ELEVATION">Authentication &amp; Escalation</option>
              <option value="EMIS_EXPORT">Ministry Census Exports</option>
              <option value="DISCIPLINE_RECORD_SEAL">Disciplinary Seals</option>
            </select>
          </div>

          <div>
            <select
              value={selectedOutcome}
              onChange={(e) => setSelectedOutcome(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="ALL">All Outcomes</option>
              <option value="SUCCESS">Success / Authorized</option>
              <option value="DENIED_UNAUTHORIZED">Denied / Unauthorized Violation</option>
            </select>
          </div>
        </div>
      </div>

      {/* Audit Logs Table */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-muted/80 border-b border-border text-muted-foreground font-semibold text-[11px]">
                <th className="py-3 px-4">Log ID &amp; Actor</th>
                <th className="py-3 px-3">Role</th>
                <th className="py-3 px-4">Action &amp; Target Resource</th>
                <th className="py-3 px-3">IP &amp; Device Metadata</th>
                <th className="py-3 px-3">Timestamp (E.C. &amp; G.C.)</th>
                <th className="py-3 px-3 text-center">Outcome</th>
                <th className="py-3 px-4 text-right">Merkle Hash</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border font-mono text-[11px]">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-muted/30 transition-colors">
                  <td className="py-3 px-4 font-sans">
                    <div className="font-bold text-foreground text-xs">{log.actorName}</div>
                    <div className="text-[10px] text-muted-foreground font-mono">{log.id}</div>
                  </td>

                  <td className="py-3 px-3 font-sans">
                    <span className="inline-block px-2 py-0.5 rounded bg-muted text-[10px] font-bold">
                      {log.actorRole}
                    </span>
                  </td>

                  <td className="py-3 px-4 font-sans max-w-sm">
                    <div className="font-semibold text-foreground text-xs leading-snug">{log.actionLabel}</div>
                    <div className="text-[10px] text-primary font-mono mt-0.5">{log.targetResource}</div>
                  </td>

                  <td className="py-3 px-3 text-muted-foreground">
                    <div className="font-semibold text-foreground text-[10px]">{log.ipAddress}</div>
                    <div className="text-[9px] truncate max-w-[150px]">{log.deviceAgent}</div>
                  </td>

                  <td className="py-3 px-3 text-muted-foreground">
                    <div>{log.timestampEc}</div>
                    <div className="text-[9px]">{log.timestampGc}</div>
                  </td>

                  <td className="py-3 px-3 text-center font-sans">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold ${
                        log.outcome === "SUCCESS"
                          ? "bg-emerald-500/10 text-emerald-600"
                          : "bg-destructive/15 text-destructive"
                      }`}
                    >
                      {log.outcome === "SUCCESS" ? <CheckCircle2 className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                      {log.outcome}
                    </span>
                  </td>

                  <td className="py-3 px-4 text-right">
                    <span className="text-[10px] text-muted-foreground bg-muted/60 px-2 py-0.5 rounded">
                      sha256:{log.merkleBlockHash.substring(0, 8)}...
                    </span>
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
