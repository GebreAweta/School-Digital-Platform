"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MessageSquare,
  Search,
  Send,
  Paperclip,
  ShieldCheck,
  ChevronRight,
  User,
  Clock,
  CheckCheck,
  Download,
  FileText
} from "lucide-react";

interface ParentThread {
  id: string;
  recipientName: string;
  recipientTitle: string;
  childContext: string;
  lastSnippet: string;
  lastTime: string;
  unread: boolean;
  messages: {
    id: string;
    sender: "PARENT" | "STAFF";
    text: string;
    timestamp: string;
    attachment?: {
      name: string;
      sizeMb: number;
    };
  }[];
}

const mockThreads: ParentThread[] = [
  {
    id: "TH-1",
    recipientName: "Tr. Meron Tesfaye",
    recipientTitle: "Homeroom Teacher • Grade 10-A",
    childContext: "Regarding: Abebe Bekele",
    lastSnippet: "Abebe has shown remarkable progress in quadratic equations problem rounds.",
    lastTime: "1h ago",
    unread: false,
    messages: [
      {
        id: "M-1",
        sender: "STAFF",
        text: "ጤና ይስጥልኝ አቶ በቀለ፤ አበበ በቅርቡ በሂሳብ ትምህርት የወሰደው የሁለተኛው ፈተና ውጤት 19/20 ሆኗል። በክፍሉ ውስጥ አንደኛ ደረጃን ይዟል።",
        timestamp: "Yesterday, 14:15",
      },
      {
        id: "M-2",
        sender: "PARENT",
        text: "ጤና ይስጥልኝ መምህርት ሜሮን፤ በጣም ደስ ብሎናል፣ ለምታደርጉለት ክትትል እና ድጋፍ እናመሰግናለን።",
        timestamp: "Yesterday, 16:30",
      },
      {
        id: "M-3",
        sender: "STAFF",
        text: "Abebe has shown remarkable progress in quadratic equations problem rounds. He is a strong candidate for the inter-school mathematics fair.",
        timestamp: "1h ago",
      },
    ],
  },
  {
    id: "TH-2",
    recipientName: "Finance & Accounts Office",
    recipientTitle: "Institutional Cashier",
    childContext: "Tuition Receipt Inquiry",
    lastSnippet: "Receipt #REC-TB-94812 has been officially generated and archived.",
    lastTime: "Yesterday",
    unread: false,
    messages: [
      {
        id: "M-4",
        sender: "STAFF",
        text: "Dear Ato Bekele, your payment of 4,200 ETB for Tranche 1 has been validated. Receipt is attached.",
        timestamp: "Yesterday, 10:15",
        attachment: {
          name: "Official_Tax_Receipt_TB94812.pdf",
          sizeMb: 1.1,
        },
      },
    ],
  },
];

export default function ParentMessagesPage() {
  const [threads, setThreads] = useState<ParentThread[]>(mockThreads);
  const [activeThreadId, setActiveThreadId] = useState(mockThreads[0].id);
  const [replyText, setReplyText] = useState("");

  const activeThread = threads.find((t) => t.id === activeThreadId) || threads[0];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    const newMsg = {
      id: `M-${Date.now()}`,
      sender: "PARENT" as const,
      text: replyText.trim(),
      timestamp: "Just now",
    };

    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThreadId
          ? {
              ...t,
              messages: [...t.messages, newMsg],
              lastSnippet: newMsg.text,
              lastTime: "Just now",
            }
          : t
      )
    );
    setReplyText("");
  };

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#0F172A] p-4 lg:p-8 space-y-6 font-sans">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EAEDFF] pb-4">
        <div>
          <nav className="text-xs text-slate-500 flex items-center gap-1.5 mb-1">
            <Link href="/parent" className="hover:text-[#1D4ED8]">
              Guardian Portal
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="font-semibold text-slate-800">
              Screen 73: Direct Teacher &amp; Admin Messaging Desk
            </span>
          </nav>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              School Communication Desk
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
              Verified Channel
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Direct communication between guardians, homeroom faculty, and school administration.
          </p>
        </div>
      </div>

      {/* Main Two-Panel Chat Canvas */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
        {/* Left Directory (4 Cols) */}
        <div className="lg:col-span-5 border-r border-[#EAEDFF] flex flex-col">
          <div className="p-4 border-b border-[#EAEDFF] bg-[#FAF8FF]/50">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search faculty or office..."
                className="w-full pl-8 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
              />
            </div>
          </div>

          <div className="divide-y divide-[#EAEDFF] overflow-y-auto flex-1">
            {threads.map((thread) => {
              const isActive = thread.id === activeThreadId;

              return (
                <button
                  key={thread.id}
                  onClick={() => setActiveThreadId(thread.id)}
                  className={`w-full text-left p-4 transition-colors flex flex-col gap-1 ${
                    isActive ? "bg-blue-50/70 border-l-4 border-l-[#1D4ED8]" : "hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-xs">
                      {thread.recipientName}
                    </span>
                    <span className="text-[10px] text-slate-400">{thread.lastTime}</span>
                  </div>
                  <span className="text-[11px] font-semibold text-[#1D4ED8]">
                    {thread.childContext}
                  </span>
                  <p className="text-xs text-slate-600 line-clamp-1">{thread.lastSnippet}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Active Conversation (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between bg-white">
          <div className="p-4 border-b border-[#EAEDFF] bg-[#FAF8FF] flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-bold text-slate-900 text-sm">
                  {activeThread.recipientName}
                </h3>
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
              </div>
              <p className="text-xs text-slate-500">{activeThread.recipientTitle}</p>
            </div>
            <span className="text-xs font-semibold text-slate-500 bg-white border border-slate-200 px-2.5 py-1 rounded-lg">
              {activeThread.childContext}
            </span>
          </div>

          {/* Messages */}
          <div className="p-6 space-y-4 overflow-y-auto flex-1 bg-white">
            {activeThread.messages.map((m) => {
              const isParent = m.sender === "PARENT";

              return (
                <div
                  key={m.id}
                  className={`flex flex-col ${isParent ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed shadow-sm ${
                      isParent
                        ? "bg-[#1D4ED8] text-white rounded-br-none"
                        : "bg-slate-100 text-slate-900 rounded-bl-none"
                    }`}
                  >
                    <p>{m.text}</p>
                    {m.attachment && (
                      <div className="mt-2.5 p-2 bg-white/10 rounded-lg flex items-center justify-between gap-3 text-white">
                        <div className="flex items-center gap-2 truncate text-[11px] font-semibold">
                          <FileText className="w-4 h-4 shrink-0" />
                          <span>{m.attachment.name}</span>
                        </div>
                        <button className="p-1 hover:opacity-80">
                          <Download className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1 px-1">{m.timestamp}</span>
                </div>
              );
            })}
          </div>

          {/* Compose Bar */}
          <form
            onSubmit={handleSendMessage}
            className="p-4 border-t border-[#EAEDFF] bg-[#FAF8FF] flex items-center gap-2"
          >
            <input
              type="text"
              placeholder={`Message ${activeThread.recipientName}...`}
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              className="flex-1 text-xs bg-white border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-sm"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
