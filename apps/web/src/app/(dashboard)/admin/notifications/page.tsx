"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Bell,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Filter,
  RefreshCw,
  Search,
  ChevronRight,
  Sparkles,
  AlertTriangle,
  Radio,
  Smartphone,
  Layers,
  ArrowUpRight,
  ShieldCheck,
  Check,
  XCircle,
  RotateCcw,
  SlidersHorizontal,
  Activity,
  FileSpreadsheet
} from "lucide-react";

interface NotificationLog {
  id: string;
  recipientName: string;
  recipientRole: "GUARDIAN" | "STUDENT" | "TEACHER" | "STAFF";
  destinationPhone: string;
  category: "ATTENDANCE" | "ACADEMIC" | "FINANCE" | "DISCIPLINE" | "SYSTEM";
  channel: "SMS_SMPP" | "TELEGRAM" | "IN_APP";
  summary: string;
  summaryAm: string;
  dispatchTimeEc: string;
  dispatchTimeGc: string;
  smppStatus: "DELIVERED" | "QUEUED" | "FAILED" | "RETRYING";
  smppMessageId: string;
  telecomGateway: "Ethio Telecom Shortcode 8820" | "Safaricom Direct";
  retryCount: number;
  isRead: boolean;
}

const mockNotifications: NotificationLog[] = [
  {
    id: "NOTIF-99201",
    recipientName: "Ato Hailemariam Tadesse",
    recipientRole: "GUARDIAN",
    destinationPhone: "+251 91 142 8890",
    category: "ATTENDANCE",
    channel: "SMS_SMPP",
    summary: "Natnael Hailemariam (Sec 11-B) clocked in at Gate 01 at 07:54 AM EAT.",
    summaryAm: "ናትናኤል ኃይለማሪያም (ክፍል 11-ቢ) በ01:54 ጠዋት ት/ቤት ደርሷል።",
    dispatchTimeEc: "Hidar 14, 2017 07:55 E.C.",
    dispatchTimeGc: "Nov 23, 2024 07:55 AM",
    smppStatus: "DELIVERED",
    smppMessageId: "SMPP-ET-AA-99812401",
    telecomGateway: "Ethio Telecom Shortcode 8820",
    retryCount: 0,
    isRead: true
  },
  {
    id: "NOTIF-99202",
    recipientName: "W/ro Aster Kebede",
    recipientRole: "GUARDIAN",
    destinationPhone: "+251 92 344 7711",
    category: "ACADEMIC",
    channel: "SMS_SMPP",
    summary: "Official Report Card published for Bethlehem Alemayehu (Sec 11-B): Sem II Avg 93.4%.",
    summaryAm: "የቤተልሔም ዓለማየሁ የ2ኛው ሴሚስተር ውጤት ካርድ ወጥቷል፡ አማካይ 93.4%.",
    dispatchTimeEc: "Hidar 14, 2017 08:30 E.C.",
    dispatchTimeGc: "Nov 23, 2024 08:30 AM",
    smppStatus: "DELIVERED",
    smppMessageId: "SMPP-ET-AA-99812402",
    telecomGateway: "Ethio Telecom Shortcode 8820",
    retryCount: 0,
    isRead: true
  },
  {
    id: "NOTIF-99203",
    recipientName: "Ato Bekele Tolosa",
    recipientRole: "GUARDIAN",
    destinationPhone: "+251 91 550 1144",
    category: "FINANCE",
    channel: "SMS_SMPP",
    summary: "Tranche 2 Tuition payment received via Telebirr: 4,500 ETB. Receipt #TLB-89102.",
    summaryAm: "የ2ኛው ዙር የትምህርት ክፍያ በቴሌብር 4,500 ብር ተቀብለናል፡ ደረሰኝ ቁጥር #TLB-89102.",
    dispatchTimeEc: "Hidar 13, 2017 14:15 E.C.",
    dispatchTimeGc: "Nov 22, 2024 02:15 PM",
    smppStatus: "DELIVERED",
    smppMessageId: "SMPP-ET-AA-99812399",
    telecomGateway: "Ethio Telecom Shortcode 8820",
    retryCount: 0,
    isRead: false
  },
  {
    id: "NOTIF-99204",
    recipientName: "W/ro Fantaye Mengistu",
    recipientRole: "GUARDIAN",
    destinationPhone: "+251 93 881 2299",
    category: "ATTENDANCE",
    channel: "SMS_SMPP",
    summary: "Attendance alert: Dawit Girma unexcused absence recorded for Period 1 & 2.",
    summaryAm: "የመገኘት ማሳሰቢያ፡ ዳዊት ግርማ በመጀመሪያውና 2ኛው ክፍለ-ጊዜ አልተገኘም።",
    dispatchTimeEc: "Hidar 13, 2017 09:10 E.C.",
    dispatchTimeGc: "Nov 22, 2024 09:10 AM",
    smppStatus: "FAILED",
    smppMessageId: "SMPP-ET-AA-99812380",
    telecomGateway: "Ethio Telecom Shortcode 8820",
    retryCount: 3,
    isRead: false
  },
  {
    id: "NOTIF-99205",
    recipientName: "Ato Dawit Kassa",
    recipientRole: "TEACHER",
    destinationPhone: "+251 91 190 4421",
    category: "SYSTEM",
    channel: "IN_APP",
    summary: "Gradebook locked for Term I continuous assessment audit compliance.",
    summaryAm: "የ1ኛው ሩብ ዓመት ውጤቶች መዝገብ ለኦዲት ምርመራ ተቆልፏል።",
    dispatchTimeEc: "Hidar 12, 2017 17:00 E.C.",
    dispatchTimeGc: "Nov 21, 2024 05:00 PM",
    smppStatus: "DELIVERED",
    smppMessageId: "INAPP-AA-99812340",
    telecomGateway: "Ethio Telecom Shortcode 8820",
    retryCount: 0,
    isRead: true
  },
  {
    id: "NOTIF-99206",
    recipientName: "Ato Solomon Desta",
    recipientRole: "GUARDIAN",
    destinationPhone: "+251 92 110 9988",
    category: "DISCIPLINE",
    channel: "SMS_SMPP",
    summary: "Pastoral care notice: Please contact Homeroom Teacher regarding Section 10-A incident.",
    summaryAm: "የሥነ-ምግባር ማሳሰቢያ፡ የ10-ሀ የክፍል ኃላፊ መምህርን እንዲያነጋግሩ ተጠይቀዋል።",
    dispatchTimeEc: "Hidar 12, 2017 11:20 E.C.",
    dispatchTimeGc: "Nov 21, 2024 11:20 AM",
    smppStatus: "RETRYING",
    smppMessageId: "SMPP-ET-AA-99812322",
    telecomGateway: "Ethio Telecom Shortcode 8820",
    retryCount: 2,
    isRead: false
  }
];

export default function AdminNotificationsPage() {
  const [notifications, setNotifications] = useState<NotificationLog[]>(mockNotifications);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [readFilter, setReadFilter] = useState<"ALL" | "UNREAD" | "READ">("ALL");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4500);
  };

  const handleRetryFailed = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, smppStatus: "DELIVERED", retryCount: n.retryCount + 1 } : n
      )
    );
    showToast(`Dispatched manual retry to Ethio Telecom SMPP socket for message ${id}. Delivered!`);
  };

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    showToast("All telemetry notifications marked as read.");
  };

  const filteredNotifications = notifications.filter((n) => {
    const matchesSearch =
      n.recipientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.destinationPhone.includes(searchQuery) ||
      n.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.summaryAm.includes(searchQuery) ||
      n.id.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === "ALL" || n.category === selectedCategory;
    const matchesStatus = selectedStatus === "ALL" || n.smppStatus === selectedStatus;
    const matchesRead =
      readFilter === "ALL" ? true : readFilter === "UNREAD" ? !n.isRead : n.isRead;

    return matchesSearch && matchesCategory && matchesStatus && matchesRead;
  });

  const totalDelivered = notifications.filter((n) => n.smppStatus === "DELIVERED").length;
  const totalFailed = notifications.filter((n) => n.smppStatus === "FAILED" || n.smppStatus === "RETRYING").length;
  const totalUnread = notifications.filter((n) => !n.isRead).length;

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
            <Link href="/admin/announcements" className="hover:text-foreground transition-colors">
              Communications
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground font-medium">Notification Center &amp; SMPP Telemetry</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
              <Bell className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                Notification Center &amp; Gateway Telemetry
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-semibold font-mono">
                  Socket Bound (30 TPS)
                </span>
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                የማሳወቂያ ማዕከል እና የቴሌኮም ኤስኤምኤስ ኦዲት • Real-time SMPP receipts, delivery telemetry &amp; retry queues
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleMarkAllAsRead}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
          >
            <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
            Mark All as Read
          </button>

          <button
            onClick={() => showToast("Exporting SMPP audit delivery logs (.CSV) with Ethio Telecom packet IDs...")}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
          >
            <Download className="h-3.5 w-3.5 text-blue-500" />
            Export Audit Logs (.CSV)
          </button>
        </div>
      </div>

      {/* Toast */}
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

      {/* Telemetry KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Successful Dispatches</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-emerald-600">{totalDelivered}</div>
          <p className="text-[11px] text-muted-foreground mt-1">Confirmed SMPP DLR delivery receipt</p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Unread Alerts</span>
            <Bell className="h-4 w-4 text-primary" />
          </div>
          <div className="text-2xl font-black text-foreground">{totalUnread}</div>
          <p className="text-[11px] text-muted-foreground mt-1">Pending administrative clearance</p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Delivery Failures</span>
            <XCircle className="h-4 w-4 text-destructive" />
          </div>
          <div className="text-2xl font-black text-destructive">{totalFailed}</div>
          <p className="text-[11px] text-muted-foreground mt-1">Dead letter retry backlog</p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Gateway Latency</span>
            <Activity className="h-4 w-4 text-blue-500" />
          </div>
          <div className="text-2xl font-black text-foreground font-mono">142 ms</div>
          <p className="text-[11px] text-muted-foreground mt-1">Ethio Telecom direct SMPP roundtrip</p>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-card border border-border p-4 rounded-xl shadow-sm space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by recipient, phone, or log ID..."
              className="w-full h-9 pl-9 pr-3 rounded-lg bg-background border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="ALL">All Categories</option>
              <option value="ATTENDANCE">Attendance &amp; Turnstile</option>
              <option value="ACADEMIC">Academic &amp; Report Cards</option>
              <option value="FINANCE">Fee Receipts &amp; Invoices</option>
              <option value="DISCIPLINE">Pastoral &amp; Conduct</option>
              <option value="SYSTEM">System Security</option>
            </select>
          </div>

          <div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="ALL">All Delivery Statuses</option>
              <option value="DELIVERED">Delivered (ACK Received)</option>
              <option value="FAILED">Failed (Subscriber Unreachable)</option>
              <option value="RETRYING">Retrying (Queue #2)</option>
            </select>
          </div>

          <div>
            <select
              value={readFilter}
              onChange={(e) => setReadFilter(e.target.value as any)}
              className="w-full h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="ALL">All Read &amp; Unread</option>
              <option value="UNREAD">Unread Only</option>
              <option value="READ">Read Only</option>
            </select>
          </div>
        </div>
      </div>

      {/* Notifications Table */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-muted/80 border-b border-border text-muted-foreground font-semibold text-[11px]">
                <th className="py-3 px-4">Log ID &amp; Recipient</th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-4">Message Summary</th>
                <th className="py-3 px-3">Gateway &amp; Channel</th>
                <th className="py-3 px-3">Time (E.C. &amp; G.C.)</th>
                <th className="py-3 px-3 text-center">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredNotifications.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-muted-foreground">
                    <Bell className="h-8 w-8 mx-auto mb-2 opacity-30" />
                    <p className="font-semibold text-foreground">No telemetry logs found matching filter.</p>
                  </td>
                </tr>
              ) : (
                filteredNotifications.map((n) => (
                  <tr
                    key={n.id}
                    className={`hover:bg-muted/30 transition-colors ${
                      !n.isRead ? "bg-primary/[0.02] font-medium" : ""
                    }`}
                  >
                    {/* Log ID & Recipient */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        {!n.isRead && <span className="h-2 w-2 rounded-full bg-primary shrink-0" />}
                        <div>
                          <div className="font-bold text-foreground text-xs">{n.recipientName}</div>
                          <div className="text-[10px] text-muted-foreground font-mono">
                            {n.destinationPhone} • {n.recipientRole}
                          </div>
                          <div className="text-[9px] text-muted-foreground font-mono mt-0.5">{n.id}</div>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-3 px-3">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold font-mono ${
                          n.category === "ATTENDANCE"
                            ? "bg-blue-500/10 text-blue-500 border border-blue-500/20"
                            : n.category === "ACADEMIC"
                            ? "bg-purple-500/10 text-purple-500 border border-purple-500/20"
                            : n.category === "FINANCE"
                            ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"
                            : n.category === "DISCIPLINE"
                            ? "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {n.category}
                      </span>
                    </td>

                    {/* Summary */}
                    <td className="py-3 px-4 max-w-sm">
                      <div className="text-foreground text-xs leading-snug">{n.summary}</div>
                      <div className="text-[10px] text-muted-foreground font-ethiopic mt-0.5">{n.summaryAm}</div>
                    </td>

                    {/* Gateway */}
                    <td className="py-3 px-3">
                      <div className="font-medium text-foreground text-xs">{n.telecomGateway}</div>
                      <div className="text-[10px] text-muted-foreground font-mono">
                        {n.channel} • {n.smppMessageId}
                      </div>
                    </td>

                    {/* Time */}
                    <td className="py-3 px-3 font-mono text-[11px] text-muted-foreground">
                      <div>{n.dispatchTimeEc}</div>
                      <div className="text-[10px]">{n.dispatchTimeGc}</div>
                    </td>

                    {/* Status */}
                    <td className="py-3 px-3 text-center">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono ${
                          n.smppStatus === "DELIVERED"
                            ? "bg-emerald-500/10 text-emerald-600"
                            : n.smppStatus === "FAILED"
                            ? "bg-destructive/15 text-destructive"
                            : "bg-amber-500/15 text-amber-600 animate-pulse"
                        }`}
                      >
                        {n.smppStatus === "DELIVERED" ? (
                          <Check className="h-3 w-3" />
                        ) : n.smppStatus === "FAILED" ? (
                          <XCircle className="h-3 w-3" />
                        ) : (
                          <RotateCcw className="h-3 w-3 animate-spin" />
                        )}
                        {n.smppStatus}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right">
                      {n.smppStatus === "FAILED" ? (
                        <button
                          onClick={() => handleRetryFailed(n.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-destructive/10 text-destructive hover:bg-destructive/20 text-[10px] font-semibold transition-colors"
                        >
                          <RotateCcw className="h-3 w-3" /> Retry SMS
                        </button>
                      ) : (
                        <button
                          onClick={() => showToast(`Packet delivery receipt inspected for ${n.smppMessageId}`)}
                          className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-2"
                        >
                          View DLR
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
