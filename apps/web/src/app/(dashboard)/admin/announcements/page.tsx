"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Bell,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  Filter,
  Plus,
  Search,
  Send,
  Users,
  ChevronRight,
  Sparkles,
  AlertTriangle,
  Radio,
  MessageSquare,
  Smartphone,
  Layers,
  Archive,
  ExternalLink,
  ShieldAlert,
  Paperclip,
  X,
  Check,
  Eye,
  Megaphone
} from "lucide-react";

interface Announcement {
  id: string;
  titleEn: string;
  titleAm: string;
  bodyEn: string;
  bodyAm: string;
  targetAudience: "ALL_SCHOOL" | "PARENTS_ONLY" | "GRADE_11_12_PREP" | "TEACHING_FACULTY" | "PTA_BOARD";
  targetAudienceLabel: string;
  priority: "STANDARD" | "HIGH" | "CRITICAL_EMERGENCY";
  channels: ("SMS" | "PORTAL" | "TELEGRAM" | "PUSH")[];
  recipientCount: number;
  deliveryRatePercent: number;
  status: "PUBLISHED" | "SCHEDULED" | "DRAFT" | "ARCHIVED";
  scheduledForEc?: string;
  scheduledForGc?: string;
  publishedAtEc: string;
  publishedAtGc: string;
  authorName: string;
  attachmentName?: string;
}

const mockAnnouncements: Announcement[] = [
  {
    id: "ANN-2017-089",
    titleEn: "Semester II Midterm Examination Timetable & Revision Period",
    titleAm: "የ2ኛው ሴሚስተር አጋማሽ ፈተናዎች የጊዜ ሠሌዳ እና የክለሳ ሳምንት ማስታወቂያ",
    bodyEn: "All Grade 9–12 preparatory students and parents are hereby notified that the Semester II Midterm examination window begins Hidar 18, 2017 E.C. Regular review tutorials will run each afternoon.",
    bodyAm: "ለመላው ከ9-12ኛ ክፍል ተማሪዎች እና ወላጆች፡ የ2ኛው ሴሚስተር አጋማሽ ፈተና ከኅዳር 18 ቀን 2017 ዓ.ም ጀምሮ የሚሰጥ መሆኑን አውቃችሁ ዝግጅት እንድታደርጉ እናሳስባለን።",
    targetAudience: "ALL_SCHOOL",
    targetAudienceLabel: "All Students, Parents & Faculty (1,480 Recipients)",
    priority: "HIGH",
    channels: ["SMS", "PORTAL", "TELEGRAM"],
    recipientCount: 1480,
    deliveryRatePercent: 99.4,
    status: "PUBLISHED",
    publishedAtEc: "Hidar 04, 2017 E.C.",
    publishedAtGc: "Nov 13, 2024",
    authorName: "Office of the Academic Coordinator",
    attachmentName: "Semester_II_Midterm_Master_Timetable.pdf"
  },
  {
    id: "ANN-2017-088",
    titleEn: "MoE Statutory EMIS Biometric National ID (Fayda) Verification Deadline",
    titleAm: "የትምህርት ሚኒስቴር የፋይዳ ብሔራዊ መታወቂያ ምዝገባ ማጠናቀቂያ ቀን",
    bodyEn: "Per the Ministry of Education circular, all candidates preparing for the Ethiopian University Entrance Examination (EUEE) must finalize Fayda biometric matching at the campus registrar desk before Tahsas 01, 2017 E.C.",
    bodyAm: "በትምህርት ሚኒስቴር መመሪያ መሠረት ለመሰናዶ እና ብሔራዊ ፈተና የሚቀመጡ ተማሪዎች በሙሉ የፋይዳ (Fayda NID) ምዝገባቸውን እስከ ታኅሣሥ 01/2017 ዓ.ም እንዲያጠናቅቁ ይፈለጋል።",
    targetAudience: "GRADE_11_12_PREP",
    targetAudienceLabel: "Grades 11 & 12 Preparatory Scholars (520 Recipients)",
    priority: "CRITICAL_EMERGENCY",
    channels: ["SMS", "PORTAL", "PUSH"],
    recipientCount: 520,
    deliveryRatePercent: 98.8,
    status: "PUBLISHED",
    publishedAtEc: "Tikimt 28, 2017 E.C.",
    publishedAtGc: "Nov 07, 2024",
    authorName: "Sovereign Registrar Desk",
    attachmentName: "MoE_Fayda_Mandate_Notice.pdf"
  },
  {
    id: "ANN-2017-087",
    titleEn: "General Parent-Teacher Association (PTA) Strategic Assembly",
    titleAm: "ጠቅላላ የወላጅ-መምህራን ማኅበር (PTA) ዓመታዊ ጉባኤ ጥሪ",
    bodyEn: "The Executive Council cordially invites all parents and legal guardians to the annual general assembly in the School Grand Hall to review the digital transformation progress and curriculum enhancements.",
    bodyAm: "የአዲስ ሞዴል ት/ቤት ወላጅ-መምህራን ማኅበር ጠቅላላ ጉባኤ ቅዳሜ ኅዳር 21 ቀን 2017 ዓ.ም በዋናው አዳራሽ ስለሚካሄድ ወላጆች በሙሉ በሰዓቱ እንድትገኙ ተጠርታችኋል።",
    targetAudience: "PARENTS_ONLY",
    targetAudienceLabel: "Registered Parent Guardians (880 Recipients)",
    priority: "STANDARD",
    channels: ["SMS", "TELEGRAM"],
    recipientCount: 880,
    deliveryRatePercent: 96.2,
    status: "SCHEDULED",
    scheduledForEc: "Hidar 16, 2017 E.C.",
    scheduledForGc: "Nov 25, 2024",
    publishedAtEc: "Tikimt 20, 2017 E.C.",
    publishedAtGc: "Oct 30, 2024",
    authorName: "PTA Secretariat & Principal Office"
  },
  {
    id: "ANN-2017-086",
    titleEn: "Faculty Pedagogical Development & Continuous Assessment Training",
    titleAm: "የመምህራን የክህሎት ማዳበሪያ እና የፈተና አዘገጃጀት ስልጠና",
    bodyEn: "Instructional staff in all departments are scheduled for specialized workshop on digital rubric grading and item analysis on Friday afternoon.",
    bodyAm: "ለሁሉም የትምህርት ክፍሎች መምህራን፡ በዲጂታል ምዘና እና ፈተና አዘገጃጀት ዙሪያ የተዘጋጀው ስልጠና አርብ ከሰዓት በኢንፎርሜቲክስ ላብ ይካሄዳል።",
    targetAudience: "TEACHING_FACULTY",
    targetAudienceLabel: "Academic & Instructional Faculty (68 Recipients)",
    priority: "STANDARD",
    channels: ["PORTAL", "TELEGRAM"],
    recipientCount: 68,
    deliveryRatePercent: 100,
    status: "ARCHIVED",
    publishedAtEc: "Tikimt 10, 2017 E.C.",
    publishedAtGc: "Oct 20, 2024",
    authorName: "Vice Principal (Academic)"
  }
];

export default function AdminAnnouncementsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAudience, setSelectedAudience] = useState("ALL");
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [selectedPriority, setSelectedPriority] = useState("ALL");
  const [isComposeModalOpen, setIsComposeModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Compose State
  const [composeTitleEn, setComposeTitleEn] = useState("");
  const [composeTitleAm, setComposeTitleAm] = useState("");
  const [composeBodyEn, setComposeBodyEn] = useState("");
  const [composeAudience, setComposeAudience] = useState<Announcement["targetAudience"]>("ALL_SCHOOL");
  const [composePriority, setComposePriority] = useState<Announcement["priority"]>("STANDARD");
  const [sendSms, setSendSms] = useState(true);
  const [sendTelegram, setSendTelegram] = useState(true);
  const [sendPortal, setSendPortal] = useState(true);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4500);
  };

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!composeTitleEn) return;
    setIsComposeModalOpen(false);
    showToast(
      `Broadcast successfully initiated! Dispatched via Ethio Telecom SMPP (${sendSms ? "SMS" : ""}) & Telegram Channel.`
    );
    setComposeTitleEn("");
    setComposeTitleAm("");
    setComposeBodyEn("");
  };

  const filteredAnnouncements = mockAnnouncements.filter((a) => {
    const matchesSearch =
      a.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.titleAm.includes(searchQuery) ||
      a.bodyEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.id.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesAudience = selectedAudience === "ALL" || a.targetAudience === selectedAudience;
    const matchesStatus = selectedStatus === "ALL" || a.status === selectedStatus;
    const matchesPriority = selectedPriority === "ALL" || a.priority === selectedPriority;

    return matchesSearch && matchesAudience && matchesStatus && matchesPriority;
  });

  const totalDelivered = mockAnnouncements.reduce((acc, curr) => acc + curr.recipientCount, 0);

  return (
    <div className="space-y-6 pb-20">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <Link href="/admin" className="hover:text-foreground transition-colors">
              Admin Console
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground font-medium">Omnichannel Announcements &amp; Broadcast</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
              <Megaphone className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                Campus Broadcast &amp; Announcements
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-semibold font-mono">
                  Ethio Telecom SMPP Live
                </span>
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                ኦፊሴላዊ የትምህርት ቤት ማስታወቂያዎች • Direct SMS, verified Telegram, and in-app bulletin distribution
              </p>
            </div>
          </div>
        </div>

        {/* Action Header Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/admin/notifications"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
          >
            <Bell className="h-3.5 w-3.5 text-blue-500" />
            Telemetry &amp; SMPP Logs
          </Link>

          <Link
            href="/admin/messages"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
          >
            <MessageSquare className="h-3.5 w-3.5 text-emerald-500" />
            Guardian Messaging
          </Link>

          <button
            onClick={() => setIsComposeModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-md"
          >
            <Plus className="h-4 w-4" />
            + Compose Broadcast
          </button>
        </div>
      </div>

      {/* Toast Notification */}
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

      {/* KPI Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Active Bulletins</span>
            <Megaphone className="h-4 w-4 text-primary" />
          </div>
          <div className="text-2xl font-black text-foreground">
            {mockAnnouncements.filter((a) => a.status === "PUBLISHED").length}
          </div>
          <p className="text-[11px] text-muted-foreground mt-1">Live on portals &amp; Telegram channels</p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Total Dispatched</span>
            <Send className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-emerald-600">{totalDelivered.toLocaleString()}</div>
          <p className="text-[11px] text-muted-foreground mt-1">98.9% aggregate delivery rate</p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">SMS Credits Left</span>
            <Smartphone className="h-4 w-4 text-blue-500" />
          </div>
          <div className="text-2xl font-black text-foreground font-mono">14,250</div>
          <p className="text-[11px] text-muted-foreground mt-1">Ethio Telecom Shortcode: 8820</p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Scheduled Queue</span>
            <Clock className="h-4 w-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-amber-500">
            {mockAnnouncements.filter((a) => a.status === "SCHEDULED").length}
          </div>
          <p className="text-[11px] text-muted-foreground mt-1">Awaiting calendar trigger</p>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="bg-card border border-border p-4 rounded-xl shadow-sm space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search announcements by title, content, or ID..."
              className="w-full h-9 pl-9 pr-3 rounded-lg bg-background border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <select
              value={selectedAudience}
              onChange={(e) => setSelectedAudience(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="ALL">All Target Audiences</option>
              <option value="ALL_SCHOOL">All School Body</option>
              <option value="PARENTS_ONLY">Parents &amp; Guardians</option>
              <option value="GRADE_11_12_PREP">Preparatory (Grades 11-12)</option>
              <option value="TEACHING_FACULTY">Teaching Staff</option>
              <option value="PTA_BOARD">PTA &amp; Board</option>
            </select>
          </div>

          <div>
            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="ALL">All Priorities</option>
              <option value="CRITICAL_EMERGENCY">Emergency Broadcast</option>
              <option value="HIGH">High Priority</option>
              <option value="STANDARD">Standard Informational</option>
            </select>
          </div>

          <div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="ALL">All Lifecycles</option>
              <option value="PUBLISHED">Published &amp; Active</option>
              <option value="SCHEDULED">Scheduled Queue</option>
              <option value="ARCHIVED">Archived Bulletins</option>
            </select>
          </div>
        </div>
      </div>

      {/* Announcements List */}
      <div className="space-y-4">
        {filteredAnnouncements.length === 0 ? (
          <div className="bg-card border border-border rounded-xl p-12 text-center text-muted-foreground">
            <Megaphone className="h-8 w-8 mx-auto mb-2 opacity-30" />
            <p className="font-semibold text-foreground">No announcements found matching criteria.</p>
          </div>
        ) : (
          filteredAnnouncements.map((a) => (
            <div
              key={a.id}
              className={`p-5 rounded-xl border bg-card transition-all hover:shadow-md ${
                a.priority === "CRITICAL_EMERGENCY"
                  ? "border-destructive/40 bg-destructive/[0.02]"
                  : "border-border"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="space-y-1 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] text-muted-foreground">{a.id}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase font-mono ${
                        a.priority === "CRITICAL_EMERGENCY"
                          ? "bg-destructive/15 text-destructive border border-destructive/20"
                          : a.priority === "HIGH"
                          ? "bg-amber-500/15 text-amber-600 border border-amber-500/20"
                          : "bg-blue-500/15 text-blue-600 border border-blue-500/20"
                      }`}
                    >
                      {a.priority === "CRITICAL_EMERGENCY" ? "EMERGENCY BROADCAST" : a.priority}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-muted text-muted-foreground text-[10px] font-medium">
                      {a.targetAudienceLabel}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                        a.status === "PUBLISHED"
                          ? "bg-emerald-500/10 text-emerald-600"
                          : a.status === "SCHEDULED"
                          ? "bg-amber-500/10 text-amber-600"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {a.status}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-foreground">{a.titleEn}</h3>
                  <h4 className="text-xs font-semibold text-muted-foreground font-ethiopic">{a.titleAm}</h4>
                  <p className="text-xs text-foreground/80 pt-1 leading-relaxed">{a.bodyEn}</p>
                  <p className="text-xs text-muted-foreground font-ethiopic leading-relaxed">{a.bodyAm}</p>

                  {a.attachmentName && (
                    <div className="pt-2 flex items-center gap-2 text-xs text-primary font-medium">
                      <Paperclip className="h-3.5 w-3.5" />
                      <span>Attachment: {a.attachmentName}</span>
                    </div>
                  )}
                </div>

                {/* Right Metadata & Telemetry */}
                <div className="sm:text-right shrink-0 space-y-2 pt-2 sm:pt-0">
                  <div className="text-xs text-muted-foreground">
                    <div className="font-semibold text-foreground">{a.authorName}</div>
                    <div className="font-mono text-[10px]">
                      {a.publishedAtEc} ({a.publishedAtGc})
                    </div>
                  </div>

                  <div className="text-xs font-mono">
                    <span className="font-bold text-foreground">{a.recipientCount}</span> recipients •{" "}
                    <span className="text-emerald-600 font-bold">{a.deliveryRatePercent}%</span> delivered
                  </div>

                  <div className="flex items-center sm:justify-end gap-1.5 pt-1">
                    {a.channels.map((ch) => (
                      <span
                        key={ch}
                        className="px-1.5 py-0.5 rounded bg-muted text-[9px] font-mono font-semibold text-muted-foreground"
                      >
                        {ch}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 flex items-center sm:justify-end gap-2">
                    <button
                      onClick={() =>
                        showToast(`Broadcast resend triggered for ${a.id}: Re-dispatching to undelivered SMS numbers...`)
                      }
                      className="px-2.5 py-1 rounded bg-muted hover:bg-muted/80 text-[11px] font-medium text-foreground transition-colors"
                    >
                      Resend Undelivered
                    </button>
                    <button
                      onClick={() => showToast(`Announcement ${a.id} archived from public student view.`)}
                      className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground"
                      title="Archive"
                    >
                      <Archive className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal: Compose Broadcast */}
      {isComposeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-card border border-border rounded-2xl shadow-2xl max-w-xl w-full overflow-hidden animate-in zoom-in-95">
            <div className="p-5 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                  <Megaphone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground">Compose Omnichannel Broadcast</h3>
                  <p className="text-xs text-muted-foreground">Dispatched simultaneously to SMS, Telegram, and Portal</p>
                </div>
              </div>
              <button
                onClick={() => setIsComposeModalOpen(false)}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleComposeSubmit} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-foreground mb-1">
                  Title (English)
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Schedule for Academic Year 2017 E.C. Closing Ceremony"
                  value={composeTitleEn}
                  onChange={(e) => setComposeTitleEn(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-foreground mb-1">
                  ርእስ (በአማርኛ)
                </label>
                <input
                  type="text"
                  placeholder="ለምሳሌ፡ የ2017 ዓ.ም የትምህርት ዘመን ማጠቃለያ በዓል መርሐ-ግብር"
                  value={composeTitleAm}
                  onChange={(e) => setComposeTitleAm(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs font-ethiopic"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-foreground mb-1">Target Audience</label>
                  <select
                    value={composeAudience}
                    onChange={(e) => setComposeAudience(e.target.value as any)}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  >
                    <option value="ALL_SCHOOL">All School Body (1,480)</option>
                    <option value="PARENTS_ONLY">Parents &amp; Guardians (880)</option>
                    <option value="GRADE_11_12_PREP">Preparatory Grades 11-12 (520)</option>
                    <option value="TEACHING_FACULTY">Teaching Faculty (68)</option>
                    <option value="PTA_BOARD">PTA Executive Board (24)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-foreground mb-1">Priority</label>
                  <select
                    value={composePriority}
                    onChange={(e) => setComposePriority(e.target.value as any)}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  >
                    <option value="STANDARD">Standard Informational</option>
                    <option value="HIGH">High Priority</option>
                    <option value="CRITICAL_EMERGENCY">Critical Emergency Alert</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-foreground mb-1">
                  Message Content (Dispatched via SMS &amp; Portal)
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Enter broadcast message body..."
                  value={composeBodyEn}
                  onChange={(e) => setComposeBodyEn(e.target.value)}
                  className="w-full p-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>

              {/* Delivery Channels */}
              <div className="p-3 bg-muted/40 rounded-xl border border-border space-y-2">
                <span className="font-semibold text-foreground block">Select Delivery Channels:</span>
                <div className="grid grid-cols-3 gap-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={sendSms}
                      onChange={(e) => setSendSms(e.target.checked)}
                      className="rounded border-border text-primary"
                    />
                    <span>Ethio Telecom SMS</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={sendTelegram}
                      onChange={(e) => setSendTelegram(e.target.checked)}
                      className="rounded border-border text-primary"
                    />
                    <span>Telegram Channel</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={sendPortal}
                      onChange={(e) => setSendPortal(e.target.checked)}
                      className="rounded border-border text-primary"
                    />
                    <span>Guardian Portal</span>
                  </label>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsComposeModalOpen(false)}
                  className="px-3.5 py-2 rounded-lg border border-border text-muted-foreground hover:bg-muted font-medium text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 text-xs shadow-md flex items-center gap-2"
                >
                  <Send className="h-4 w-4" />
                  Dispatch Broadcast
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
