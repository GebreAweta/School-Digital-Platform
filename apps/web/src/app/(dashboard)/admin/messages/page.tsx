"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MessageSquare,
  Search,
  Send,
  Paperclip,
  Check,
  CheckCheck,
  Clock,
  ShieldCheck,
  User,
  Phone,
  Calendar,
  AlertTriangle,
  Archive,
  Flag,
  MoreVertical,
  Plus,
  ChevronRight,
  Filter,
  Sparkles,
  Download,
  Users,
  Lock,
  X
} from "lucide-react";

interface MessageItem {
  id: string;
  senderName: string;
  senderRole: "ADMIN" | "GUARDIAN" | "TEACHER";
  contentEn: string;
  contentAm: string;
  timestampEc: string;
  timestampGc: string;
  status: "SENT" | "DELIVERED" | "READ";
  attachmentName?: string;
}

interface ConversationThread {
  id: string;
  contactName: string;
  contactNameAm: string;
  contactRole: "GUARDIAN" | "TEACHER" | "STUDENT";
  studentWardName: string;
  studentWardRoll: string;
  section: string;
  phone: string;
  faydaVerified: boolean;
  unreadCount: number;
  lastMessageTimeEc: string;
  lastMessagePreview: string;
  isFlaggedForModeration?: boolean;
  messages: MessageItem[];
}

const mockThreads: ConversationThread[] = [
  {
    id: "THR-101",
    contactName: "Ato Hailemariam Tadesse",
    contactNameAm: "አቶ ኃይለማሪያም ታደሰ",
    contactRole: "GUARDIAN",
    studentWardName: "Natnael Hailemariam",
    studentWardRoll: "11B-042",
    section: "Section 11-B",
    phone: "+251 91 142 8890",
    faydaVerified: true,
    unreadCount: 1,
    lastMessageTimeEc: "Hidar 14, 09:30 AM",
    lastMessagePreview: "Thank you for sending Natnael's Semester II report card. We noticed his outstanding math distinction.",
    messages: [
      {
        id: "MSG-01",
        senderName: "Office of the Principal",
        senderRole: "ADMIN",
        contentEn: "Dear Ato Hailemariam, Natnael's official sealed report card has been published to your guardian portal. Rank: 1/42.",
        contentAm: "የተከበሩ አቶ ኃይለማሪያም፡ የናትናኤል የ2ኛው ሴሚስተር ውጤት ካርድ በወላጅ ፖርታልዎ ተለቋል። ደረጃ፡ 1/42።",
        timestampEc: "Hidar 14, 08:30 AM E.C.",
        timestampGc: "Nov 23, 08:30 AM",
        status: "READ"
      },
      {
        id: "MSG-02",
        senderName: "Ato Hailemariam Tadesse",
        senderRole: "GUARDIAN",
        contentEn: "Thank you for sending Natnael's Semester II report card. We noticed his outstanding math distinction. When is the preparatory awards day?",
        contentAm: "ውጤቱን ስላደረሳችሁን እናመሰግናለን። በሒሳብ ያገኘውን ውጤት ተመልክተናል። የላቀ ተማሪዎች ሽልማት መቼ ነው የሚካሄደው?",
        timestampEc: "Hidar 14, 09:30 AM E.C.",
        timestampGc: "Nov 23, 09:30 AM",
        status: "DELIVERED"
      }
    ]
  },
  {
    id: "THR-102",
    contactName: "W/ro Aster Kebede",
    contactNameAm: "ወ/ሮ አስቴር ከበደ",
    contactRole: "GUARDIAN",
    studentWardName: "Bethlehem Alemayehu",
    studentWardRoll: "11B-018",
    section: "Section 11-B",
    phone: "+251 92 344 7711",
    faydaVerified: true,
    unreadCount: 0,
    lastMessageTimeEc: "Hidar 13, 04:15 PM",
    lastMessagePreview: "I have uploaded the medical excusal note for Bethlehem's absence on Wednesday.",
    messages: [
      {
        id: "MSG-03",
        senderName: "W/ro Aster Kebede",
        senderRole: "GUARDIAN",
        contentEn: "I have uploaded the medical excusal note for Bethlehem's absence on Wednesday. Kindly verify with clinic.",
        contentAm: "የቤተልሔም የረቡዕ ዕለት መቅረት ምክንያት የሕክምና ማስረጃ አያይዣለሁ። እባክዎ ያረጋግጡልኝ።",
        timestampEc: "Hidar 13, 04:15 PM E.C.",
        timestampGc: "Nov 22, 04:15 PM",
        status: "READ",
        attachmentName: "St_Paul_Hospital_Excusal.pdf"
      },
      {
        id: "MSG-04",
        senderName: "Attendance Desk",
        senderRole: "ADMIN",
        contentEn: "Received and validated against campus clinic ledger. The 2-period absence is now marked as Excused.",
        contentAm: "የቀረበው ማስረጃ ተቀባይነት አግኝቶ መቅረቷ በህመም ምክንያት እንደሆነ በሲስተሙ ተመዝግቧል።",
        timestampEc: "Hidar 13, 05:00 PM E.C.",
        timestampGc: "Nov 22, 05:00 PM",
        status: "READ"
      }
    ]
  },
  {
    id: "THR-103",
    contactName: "Ato Dawit Kassa",
    contactNameAm: "አቶ ዳዊት ካሳ",
    contactRole: "TEACHER",
    studentWardName: "Faculty Department",
    studentWardRoll: "FAC-PHY-04",
    section: "Physics Dept",
    phone: "+251 91 190 4421",
    faydaVerified: true,
    unreadCount: 0,
    lastMessageTimeEc: "Hidar 12, 11:45 AM",
    lastMessagePreview: "Grade 11B Physics CA laboratory evaluations have been finalized.",
    messages: [
      {
        id: "MSG-05",
        senderName: "Ato Dawit Kassa",
        senderRole: "TEACHER",
        contentEn: "Grade 11B Physics CA laboratory evaluations have been finalized and synced to the central database.",
        contentAm: "የ11-ቢ የፊዚክስ ቤተ-ሙከራ ምዘና ውጤቶች ተጠናቀው ወደ ማዕከላዊ ዳታቤዝ ገብተዋል።",
        timestampEc: "Hidar 12, 11:45 AM E.C.",
        timestampGc: "Nov 21, 11:45 AM",
        status: "READ"
      }
    ]
  }
];

export default function AdminMessagesPage() {
  const [threads, setThreads] = useState<ConversationThread[]>(mockThreads);
  const [selectedThreadId, setSelectedThreadId] = useState<string>("THR-101");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"ALL" | "GUARDIANS" | "FACULTY" | "FLAGGED">("ALL");
  const [replyText, setReplyText] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const activeThread = threads.find((t) => t.id === selectedThreadId) || threads[0];

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    const newMessage: MessageItem = {
      id: `MSG-${Date.now().toString().slice(-4)}`,
      senderName: "School Administration",
      senderRole: "ADMIN",
      contentEn: replyText,
      contentAm: "",
      timestampEc: "Just now (Hidar 14)",
      timestampGc: "Just now",
      status: "SENT"
    };

    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              messages: [...t.messages, newMessage],
              lastMessagePreview: replyText,
              lastMessageTimeEc: "Just now"
            }
          : t
      )
    );

    setReplyText("");
    showToast(`Encrypted message dispatched to ${activeThread.contactName} via verified SMS/Portal thread!`);
  };

  const handleToggleFlag = () => {
    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? { ...t, isFlaggedForModeration: !t.isFlaggedForModeration }
          : t
      )
    );
    showToast(
      !activeThread.isFlaggedForModeration
        ? "Thread flagged for administrative review & policy moderation."
        : "Thread flag cleared."
    );
  };

  const filteredThreads = threads.filter((t) => {
    const matchesSearch =
      t.contactName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.contactNameAm.includes(searchQuery) ||
      t.studentWardName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.phone.includes(searchQuery);

    const matchesTab =
      activeTab === "ALL"
        ? true
        : activeTab === "GUARDIANS"
        ? t.contactRole === "GUARDIAN"
        : activeTab === "FACULTY"
        ? t.contactRole === "TEACHER"
        : t.isFlaggedForModeration;

    return matchesSearch && matchesTab;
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
            <Link href="/admin/announcements" className="hover:text-foreground transition-colors">
              Communications
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground font-medium">Direct Guardian &amp; Faculty Messaging Hub</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
              <MessageSquare className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                Verified Messaging &amp; Guardian Threads
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-semibold font-mono">
                  Fayda Identity Verified
                </span>
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                ከወላጆች እና ከመምህራን ጋር ቀጥተኛ የጽሑፍ መልእክት መለዋወጫ • Two-way authenticated pastoral &amp; academic communication
              </p>
            </div>
          </div>
        </div>

        {/* Action Header Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/admin/announcements"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
          >
            <Users className="h-3.5 w-3.5 text-primary" />
            Campus Broadcasts
          </Link>

          <button
            onClick={() => showToast("Exporting conversation audit transcript (.PDF) with SHA-256 integrity seal...")}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
          >
            <Download className="h-3.5 w-3.5 text-blue-500" />
            Export Thread Audit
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

      {/* Two-Pane Messaging Layout */}
      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[620px]">
        {/* Left Pane: Thread List (4 Columns) */}
        <div className="md:col-span-4 border-r border-border flex flex-col bg-muted/10">
          {/* Search & Tabs */}
          <div className="p-3.5 border-b border-border space-y-2.5">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search conversations by parent, ward..."
                className="w-full h-8 pl-8 pr-3 rounded-lg bg-background border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="flex items-center gap-1 text-[11px]">
              <button
                onClick={() => setActiveTab("ALL")}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                  activeTab === "ALL" ? "bg-primary text-primary-foreground font-semibold" : "text-muted-foreground hover:bg-muted"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setActiveTab("GUARDIANS")}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                  activeTab === "GUARDIANS" ? "bg-primary text-primary-foreground font-semibold" : "text-muted-foreground hover:bg-muted"
                }`}
              >
                Guardians
              </button>
              <button
                onClick={() => setActiveTab("FACULTY")}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                  activeTab === "FACULTY" ? "bg-primary text-primary-foreground font-semibold" : "text-muted-foreground hover:bg-muted"
                }`}
              >
                Faculty
              </button>
              <button
                onClick={() => setActiveTab("FLAGGED")}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                  activeTab === "FLAGGED" ? "bg-primary text-primary-foreground font-semibold" : "text-muted-foreground hover:bg-muted"
                }`}
              >
                Flagged
              </button>
            </div>
          </div>

          {/* Conversations Scroll Area */}
          <div className="flex-1 overflow-y-auto divide-y divide-border">
            {filteredThreads.map((t) => {
              const isSelected = t.id === selectedThreadId;
              return (
                <button
                  key={t.id}
                  onClick={() => setSelectedThreadId(t.id)}
                  className={`w-full p-3.5 text-left transition-colors flex items-start gap-3 ${
                    isSelected ? "bg-accent/60" : "hover:bg-muted/40"
                  }`}
                >
                  <div className="h-10 w-10 rounded-full bg-primary/10 text-primary border border-primary/20 flex items-center justify-center font-bold text-xs shrink-0">
                    {t.contactName.substring(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between text-xs mb-0.5">
                      <span className="font-bold text-foreground truncate">{t.contactName}</span>
                      <span className="text-[10px] text-muted-foreground font-mono shrink-0">
                        {t.lastMessageTimeEc}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground mb-1">
                      <span className="text-primary font-medium">{t.studentWardName}</span>
                      <span>•</span>
                      <span>{t.section}</span>
                    </div>

                    <p className="text-[11px] text-muted-foreground truncate">{t.lastMessagePreview}</p>
                  </div>

                  {t.unreadCount > 0 && (
                    <span className="h-4 min-w-[16px] px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center shrink-0">
                      {t.unreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Pane: Active Thread (8 Columns) */}
        <div className="md:col-span-8 flex flex-col h-full bg-background">
          {/* Thread Header */}
          <div className="p-4 border-b border-border flex items-center justify-between bg-card">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 text-primary border border-primary/20 flex items-center justify-center font-bold text-xs shrink-0">
                {activeThread.contactName.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-bold text-foreground">{activeThread.contactName}</h2>
                  <span className="text-xs text-muted-foreground font-ethiopic">({activeThread.contactNameAm})</span>
                  {activeThread.faydaVerified && (
                    <span className="inline-flex items-center gap-0.5 text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-600 font-semibold">
                      <ShieldCheck className="h-3 w-3" /> Fayda Verified
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-muted-foreground flex items-center gap-2 mt-0.5">
                  <span>Student: <strong>{activeThread.studentWardName}</strong> ({activeThread.studentWardRoll})</span>
                  <span>•</span>
                  <span>{activeThread.section}</span>
                  <span>•</span>
                  <span className="font-mono">{activeThread.phone}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={handleToggleFlag}
                className={`p-2 rounded-lg border transition-colors ${
                  activeThread.isFlaggedForModeration
                    ? "bg-amber-500/10 text-amber-500 border-amber-500/30"
                    : "border-border text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
                title="Flag thread for administrative review"
              >
                <Flag className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {activeThread.messages.map((msg) => {
              const isAdmin = msg.senderRole === "ADMIN";
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isAdmin ? "items-end" : "items-start"}`}
                >
                  <div className="text-[10px] text-muted-foreground mb-1 flex items-center gap-1.5">
                    <span className="font-semibold text-foreground">{msg.senderName}</span>
                    <span>•</span>
                    <span className="font-mono">{msg.timestampEc}</span>
                  </div>

                  <div
                    className={`max-w-md p-3.5 rounded-2xl text-xs space-y-1.5 shadow-sm ${
                      isAdmin
                        ? "bg-primary text-primary-foreground rounded-tr-none"
                        : "bg-muted text-foreground border border-border rounded-tl-none"
                    }`}
                  >
                    <p className="leading-relaxed">{msg.contentEn}</p>
                    {msg.contentAm && (
                      <p className="font-ethiopic text-[11px] opacity-90 leading-relaxed">{msg.contentAm}</p>
                    )}

                    {msg.attachmentName && (
                      <div className="p-2 rounded-lg bg-black/10 flex items-center gap-2 text-[11px]">
                        <Paperclip className="h-3.5 w-3.5" />
                        <span className="truncate">{msg.attachmentName}</span>
                      </div>
                    )}
                  </div>

                  <div className="text-[9px] text-muted-foreground mt-1 flex items-center gap-1">
                    {isAdmin && (
                      <>
                        <CheckCheck className="h-3 w-3 text-emerald-500" />
                        <span>{msg.status}</span>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Reply Box */}
          <div className="p-3.5 border-t border-border bg-card">
            <form onSubmit={handleSendMessage} className="space-y-2">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder={`Reply to ${activeThread.contactName}...`}
                  className="flex-1 h-10 px-3.5 rounded-xl bg-background border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />

                <button
                  type="button"
                  onClick={() => showToast("Attachment upload dialog ready (.pdf, .jpg up to 10MB).")}
                  className="p-2.5 rounded-xl border border-border text-muted-foreground hover:bg-muted hover:text-foreground"
                  title="Attach Document"
                >
                  <Paperclip className="h-4 w-4" />
                </button>

                <button
                  type="submit"
                  className="px-4 h-10 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 text-xs shadow-md flex items-center gap-1.5"
                >
                  <Send className="h-3.5 w-3.5" />
                  Send
                </button>
              </div>

              {/* Quick Template Chips */}
              <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-muted-foreground">
                <span className="font-semibold uppercase tracking-wider">Quick Snippets:</span>
                {[
                  "Report card verified and uploaded.",
                  "Parent-teacher conference scheduled.",
                  "Payment receipt acknowledged.",
                  "Clinic excusal recorded."
                ].map((snippet) => (
                  <button
                    key={snippet}
                    type="button"
                    onClick={() => setReplyText(snippet)}
                    className="px-2 py-0.5 rounded bg-muted hover:bg-muted/80 text-muted-foreground transition-colors"
                  >
                    {snippet}
                  </button>
                ))}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
