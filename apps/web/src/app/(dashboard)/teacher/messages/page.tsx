"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Search,
  Send,
  Paperclip,
  ShieldCheck,
  Phone,
  User,
  Clock,
  CheckCheck,
  Check,
  AlertCircle,
  FileText,
  ChevronRight,
  Filter,
  Sparkles,
  Download,
  Calendar,
  MessageSquare,
  Plus,
  Smile,
  X
} from "lucide-react";

interface MessageItem {
  id: string;
  sender: "TEACHER" | "PARENT";
  text: string;
  timestamp: string;
  attachment?: {
    name: string;
    sizeMb: number;
    type: string;
  };
}

interface ConversationThread {
  id: string;
  guardianNameEn: string;
  guardianNameAm: string;
  guardianFaydaId: string;
  guardianPhone: string;
  studentNameEn: string;
  studentNameAm: string;
  studentId: string;
  studentGrade: string;
  category: "ACADEMIC" | "DISCIPLINARY" | "FINANCE" | "PERMISSION";
  lastMessageSnippet: string;
  lastMessageTime: string;
  unreadCount: number;
  tag: string;
  tagColor: string;
  messages: MessageItem[];
}

const initialThreads: ConversationThread[] = [
  {
    id: "TH-001",
    guardianNameEn: "Ato Abera Tolossa",
    guardianNameAm: "አቶ አበራ ቶሎሳ",
    guardianFaydaId: "ETH-FAYDA-991204",
    guardianPhone: "+251 91 148 2091",
    studentNameEn: "Meron Abera Tolossa",
    studentNameAm: "ሜሮን አበራ ቶሎሳ",
    studentId: "FIN-1188-4390",
    studentGrade: "Grade 11-D Tech",
    category: "DISCIPLINARY",
    lastMessageSnippet:
      "ጤና ይስጥልኝ ዶ/ር ኤርሚያስ፤ ለልጄ ሜሮን የተደረገው አካዳሚክ ድጋፍ እና የትምህርት እቅድ ደርሶናል።",
    lastMessageTime: "12m ago",
    unreadCount: 1,
    tag: "Guidance Linked",
    tagColor: "bg-amber-100 text-amber-800",
    messages: [
      {
        id: "M-1",
        sender: "TEACHER",
        text: "ጤና ይስጥልኝ አቶ አበራ፤ ሜሮን በቅርቡ በፊዚክስ ትምህርት ውጤቷ ላይ የ22% ቅነሳ አሳይታለች። በሳምንቱ ረቡዕ ከሰዓት በኋላ በሚደረገው የማካካሻ ትምህርት (Remediation Desk) እንድትሳተፍ እቅድ አዘጋጅተናል።",
        timestamp: "Yesterday, 3:15 PM",
      },
      {
        id: "M-2",
        sender: "PARENT",
        text: "ጤና ይስጥልኝ ዶ/ር ኤርሚያስ፤ ለልጄ ሜሮን የተደረገው አካዳሚክ ድጋፍ እና የትምህርት እቅድ ደርሶናል። እሮብ ከትምህርት በኋላ በትራንስፖርት አውቶቡስ #04 በኩል እንድትመለስ እናመቻቻለን።",
        timestamp: "12m ago",
        attachment: {
          name: "Parent_Restorative_Agreement_MeronA.pdf",
          sizeMb: 1.2,
          type: "PDF",
        },
      },
    ],
  },
  {
    id: "TH-002",
    guardianNameEn: "W/ro Selamawit Tadesse",
    guardianNameAm: "ወ/ሮ ሰላማዊት ታደሰ",
    guardianFaydaId: "ETH-FAYDA-881240",
    guardianPhone: "+251 92 334 1198",
    studentNameEn: "Yonas Girma Belay",
    studentNameAm: "ዮናስ ግርማ በላይ",
    studentId: "FIN-6612-9904",
    studentGrade: "Grade 11-B Natural",
    category: "ACADEMIC",
    lastMessageSnippet:
      "Understood Dr. Ermias, he will review the stoichiometry and dynamics sheet before Thursday makeup...",
    lastMessageTime: "1h ago",
    unreadCount: 0,
    tag: "Clinic Resit Approved",
    tagColor: "bg-blue-100 text-blue-800",
    messages: [
      {
        id: "M-3",
        sender: "PARENT",
        text: "Good morning Dr. Ermias, Yonas had acute bronchitis and was admitted to Bethezatha Hospital. Here is the doctor's excusal certificate for the missed Mid Lab.",
        timestamp: "2 days ago, 9:20 AM",
        attachment: {
          name: "Bethezatha_Clinic_Cert_YonasGirma.pdf",
          sizeMb: 2.4,
          type: "PDF",
        },
      },
      {
        id: "M-4",
        sender: "TEACHER",
        text: "Thank you W/ro Selamawit. The excusal is verified under Docket #PET-8812. He is scheduled for the makeup lab session this Wednesday P2 in Lab 2.",
        timestamp: "Yesterday, 10:00 AM",
      },
      {
        id: "M-5",
        sender: "PARENT",
        text: "Understood Dr. Ermias, he will review the stoichiometry and dynamics sheet before Thursday makeup. Thank you for your consideration.",
        timestamp: "1h ago",
      },
    ],
  },
  {
    id: "TH-003",
    guardianNameEn: "W/ro Almaz Worku",
    guardianNameAm: "ወ/ሮ አልማዝ ወርቁ",
    guardianFaydaId: "ETH-FAYDA-114402",
    guardianPhone: "+251 91 190 4452",
    studentNameEn: "Dawit Kassa Hailu",
    studentNameAm: "ዳዊት ካሣ ኃይሉ",
    studentId: "AMS-2018-0442",
    studentGrade: "Grade 11-B Natural",
    category: "PERMISSION",
    lastMessageSnippet:
      "Digital parental consent signed for National Physics Championship round trip to Hawassa University.",
    lastMessageTime: "Yesterday",
    unreadCount: 0,
    tag: "Dean Endorsed Travel",
    tagColor: "bg-emerald-100 text-emerald-800",
    messages: [
      {
        id: "M-6",
        sender: "TEACHER",
        text: "Dear W/ro Almaz, Dawit has been selected to represent Addis Model School at the Ethiopian National High School Physics Olympiad in Hawassa. Please review the institutional consent form.",
        timestamp: "3 days ago, 11:00 AM",
      },
      {
        id: "M-7",
        sender: "PARENT",
        text: "Digital parental consent signed for National Physics Championship round trip to Hawassa University. We are very proud of Dawit's hard work!",
        timestamp: "Yesterday, 2:40 PM",
        attachment: {
          name: "Hawassa_Olympiad_Parental_Consent_Signed.pdf",
          sizeMb: 1.8,
          type: "PDF",
        },
      },
    ],
  },
];

export default function TeacherMessagesPage() {
  const [threads, setThreads] = useState<ConversationThread[]>(initialThreads);
  const [activeThreadId, setActiveThreadId] = useState(initialThreads[0].id);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("ALL");
  const [replyText, setReplyText] = useState("");

  const activeThread =
    threads.find((t) => t.id === activeThreadId) || threads[0];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    const newMsg: MessageItem = {
      id: `M-${Date.now()}`,
      sender: "TEACHER",
      text: replyText.trim(),
      timestamp: "Just now",
    };

    setThreads((prev) =>
      prev.map((t) => {
        if (t.id === activeThreadId) {
          return {
            ...t,
            messages: [...t.messages, newMsg],
            lastMessageSnippet: newMsg.text,
            lastMessageTime: "Just now",
          };
        }
        return t;
      })
    );
    setReplyText("");
  };

  const filteredThreads = threads.filter((t) => {
    const matchesSearch =
      t.guardianNameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.guardianNameAm.includes(searchQuery) ||
      t.studentNameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.studentNameAm.includes(searchQuery);
    const matchesCat =
      filterCategory === "ALL" || t.category === filterCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#0F172A] p-4 lg:p-8 space-y-6 font-sans">
      {/* Top Header & Telemetry */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EAEDFF] pb-4">
        <div>
          <nav className="text-xs text-slate-500 flex items-center gap-1.5 mb-1">
            <Link href="/teacher" className="hover:text-[#1D4ED8]">
              Faculty Hub
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span>Communication &amp; SMS</span>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="font-semibold text-slate-800">
              Screen 49: Direct Guardian Messaging &amp; Verified Thread Hub
            </span>
          </nav>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Direct Guardian Messaging Hub
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
              Ethio Telecom SMPP 99.9% Uptime
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Verified two-way messaging between Lead Instructors and Parents, authenticated by
            National Fayda ID.
          </p>
        </div>

        {/* Office Hours Badge */}
        <div className="flex items-center gap-2 text-xs text-slate-600 bg-white border border-slate-200 px-3 py-2 rounded-xl shadow-sm">
          <Clock className="w-4 h-4 text-[#1D4ED8]" />
          <span>Faculty Office Hours: 08:30 – 17:00 EAT</span>
        </div>
      </div>

      {/* Main Messaging Canvas: Two-Column Layout */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[640px]">
        {/* Left Side: Thread Directory (4 Cols) */}
        <div className="lg:col-span-5 border-r border-[#EAEDFF] flex flex-col">
          {/* Search & Category Filter */}
          <div className="p-4 border-b border-[#EAEDFF] space-y-3 bg-[#FAF8FF]/50">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search guardian, student, or Fayda ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
              {["ALL", "ACADEMIC", "DISCIPLINARY", "PERMISSION"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={`px-2.5 py-1 rounded-lg font-semibold whitespace-nowrap transition-all ${
                    filterCategory === cat
                      ? "bg-[#1D4ED8] text-white shadow-sm"
                      : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {cat === "ALL" ? "All Threads" : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Conversation Thread List */}
          <div className="divide-y divide-[#EAEDFF] overflow-y-auto flex-1">
            {filteredThreads.map((thread) => {
              const isActive = thread.id === activeThreadId;

              return (
                <button
                  key={thread.id}
                  onClick={() => {
                    setActiveThreadId(thread.id);
                    // Mark as read
                    setThreads((prev) =>
                      prev.map((t) => (t.id === thread.id ? { ...t, unreadCount: 0 } : t))
                    );
                  }}
                  className={`w-full text-left p-4 transition-colors flex flex-col gap-1.5 ${
                    isActive ? "bg-blue-50/60 border-l-4 border-l-[#1D4ED8]" : "hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-slate-900 text-xs">
                          {thread.guardianNameEn}
                        </span>
                        <ShieldCheck className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      </div>
                      <span className="text-[11px] text-slate-500 font-medium">
                        Ward: {thread.studentNameEn} ({thread.studentGrade})
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {thread.lastMessageTime}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {thread.lastMessageSnippet}
                  </p>

                  <div className="flex items-center justify-between pt-1">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${thread.tagColor}`}
                    >
                      {thread.tag}
                    </span>
                    {thread.unreadCount > 0 && (
                      <span className="w-5 h-5 rounded-full bg-[#1D4ED8] text-white text-[10px] font-bold flex items-center justify-center">
                        {thread.unreadCount}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Active Thread Workspace (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between bg-white">
          {/* Thread Guardian Header */}
          <div className="p-4 border-b border-[#EAEDFF] bg-[#FAF8FF] flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 text-[#1D4ED8] flex items-center justify-center font-bold text-sm">
                {activeThread.guardianNameEn.charAt(0)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-slate-900 text-sm">
                    {activeThread.guardianNameEn}
                  </h3>
                  <span className="text-xs text-slate-500 font-medium">
                    ({activeThread.guardianNameAm})
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full border border-blue-200">
                    <ShieldCheck className="w-3 h-3" />
                    Fayda Verified
                  </span>
                </div>
                <div className="text-xs text-slate-500 flex items-center gap-3 mt-0.5">
                  <span>
                    Fayda: <span className="font-mono text-slate-700">{activeThread.guardianFaydaId}</span>
                  </span>
                  <span>•</span>
                  <span>
                    Tel: <span className="font-mono text-slate-700">{activeThread.guardianPhone}</span>
                  </span>
                  <span>•</span>
                  <span>
                    Ward: <strong className="text-slate-800">{activeThread.studentNameEn}</strong>
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href={`/teacher/classes`}
                className="text-xs font-semibold text-[#1D4ED8] hover:underline"
              >
                View Dossier
              </Link>
            </div>
          </div>

          {/* Messages Scroll Area */}
          <div className="p-4 lg:p-6 space-y-4 overflow-y-auto flex-1 bg-white">
            {activeThread.messages.map((msg) => {
              const isTeacher = msg.sender === "TEACHER";

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isTeacher ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed shadow-sm ${
                      isTeacher
                        ? "bg-[#1D4ED8] text-white rounded-br-none"
                        : "bg-slate-100 text-slate-900 rounded-bl-none"
                    }`}
                  >
                    <p>{msg.text}</p>

                    {/* Attachment preview if present */}
                    {msg.attachment && (
                      <div
                        className={`mt-2.5 p-2.5 rounded-xl border flex items-center justify-between gap-3 ${
                          isTeacher
                            ? "bg-blue-800/60 border-blue-600 text-blue-100"
                            : "bg-white border-slate-200 text-slate-800"
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <FileText className="w-4 h-4 shrink-0" />
                          <span className="font-semibold text-[11px] truncate">
                            {msg.attachment.name}
                          </span>
                        </div>
                        <button
                          className="p-1 hover:opacity-80 transition-opacity"
                          title="Download attachment"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mt-1 px-1">
                    <span>{msg.timestamp}</span>
                    {isTeacher && <CheckCheck className="w-3 h-3 text-blue-600" />}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Reply & Compose Bar */}
          <form
            onSubmit={handleSendMessage}
            className="p-4 border-t border-[#EAEDFF] bg-[#FAF8FF] space-y-3"
          >
            {/* Quick snippet chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto text-[11px]">
              <span className="font-semibold text-slate-400 uppercase text-[10px] shrink-0">
                Quick Insert:
              </span>
              {[
                "Thank you for notifying us.",
                "The makeup assessment is confirmed.",
                "ስለ ትብብርዎ እናመሰግናለን።",
                "Please review the attached academic report.",
              ].map((chip, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setReplyText((prev) => (prev ? `${prev} ${chip}` : chip))}
                  className="bg-white hover:bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full border border-slate-200 whitespace-nowrap font-medium transition-colors"
                >
                  + {chip}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                className="p-2.5 rounded-xl border border-slate-200 bg-white text-slate-500 hover:text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
                title="Attach Document (PDF, Image)"
              >
                <Paperclip className="w-4 h-4" />
              </button>

              <input
                type="text"
                placeholder={`Type message to ${activeThread.guardianNameEn} (SMS + Push auto-dispatch)...`}
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="flex-1 text-xs bg-white border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] text-slate-900 shadow-sm"
              />

              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-sm transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
