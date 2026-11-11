"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  FileText,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  MessageSquare,
  Filter
} from "lucide-react";

export default function ParentChildAssignmentsPage() {
  const params = useParams();
  const childId = (params?.childId as string) || "child-1";

  const assignments = [
    {
      title: "Task 04: Rotational Mechanics & Moment of Inertia",
      subject: "Advanced Physics (PHYS-112)",
      teacher: "Dr. Ermias Kebede",
      dueDate: "Megabit 27, 23:59 E.C. (Tonight)",
      status: "PENDING",
      isUrgent: true,
      maxPoints: 25,
    },
    {
      title: "Acid-Base Titration & pH Curve Analysis",
      subject: "Preparatory Chemistry (CHEM-112)",
      teacher: "W/ro Rahel Solomon",
      dueDate: "Megabit 29, 17:00 E.C.",
      status: "PENDING",
      maxPoints: 20,
    },
    {
      title: "Vector Spaces & Orthogonality Proof Set",
      subject: "Advanced Mathematics (MATH-111)",
      teacher: "Ato Biruk Tadesse",
      dueDate: "Megabit 24, 2018 E.C.",
      status: "GRADED",
      score: "29 / 30 (A+)",
      feedback: "Exceptional algebraic proof handling.",
    },
  ];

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
            <Link href={`/parent/children/${childId}`} className="hover:text-[#1D4ED8]">
              Child Dossier
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="font-semibold text-slate-800">
              Screen 69: Child Assignment Monitor
            </span>
          </nav>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Homework &amp; Coursework Tracker
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 border border-rose-200">
              1 Task Due Tonight
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Monitor submission status, deadlines, and instructor feedback for your child.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {assignments.map((item, idx) => (
          <div
            key={idx}
            className={`bg-white rounded-2xl border p-5 shadow-sm ${
              item.isUrgent ? "border-rose-300 ring-1 ring-rose-300/40" : "border-slate-200/90"
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#1D4ED8] bg-blue-50 px-2 py-0.5 rounded">
                    {item.subject}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    Instructor: {item.teacher}
                  </span>
                  {item.status === "PENDING" && item.isUrgent && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-800 animate-pulse">
                      Due Tonight
                    </span>
                  )}
                  {item.status === "GRADED" && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      Graded: {item.score}
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                <div className="text-xs text-slate-500 flex items-center gap-2 pt-0.5">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>Deadline: <strong>{item.dueDate}</strong></span>
                </div>

                {item.feedback && (
                  <div className="mt-2 p-2.5 bg-emerald-50 rounded-xl text-xs text-emerald-900">
                    <strong>Teacher Feedback:</strong> &quot;{item.feedback}&quot;
                  </div>
                )}
              </div>

              <Link
                href="/parent/messages"
                className="px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs shadow-sm transition-colors flex items-center gap-1.5 shrink-0"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                Inquire with Teacher
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
