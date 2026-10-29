'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Layers,
  BookOpen,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  Users,
  Download,
  Filter,
  Check,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';

interface SubjectSyllabus {
  id: string;
  grade: string;
  subject: string;
  leadTeacher: string;
  completedUnits: number;
  totalUnits: number;
  progressPercent: number;
  status: 'ON_TRACK' | 'BEHIND' | 'AHEAD';
}

interface StreamingCandidate {
  id: string;
  name: string;
  admissionNo: string;
  gpa: number;
  scienceAvg: number;
  socialAvg: number;
  preference: 'NATURAL' | 'SOCIAL';
  allocatedStream: 'NATURAL' | 'SOCIAL' | 'PENDING';
}

export default function AcademicsPortalPage() {
  const { locale, t } = useI18n();
  const [activeTab, setActiveTab] = useState<'SYLLABUS' | 'STREAMING' | 'TIMETABLE' | 'EXAMS' | 'WORKLOAD'>('SYLLABUS');
  const [selectedTimetableGrade, setSelectedTimetableGrade] = useState<'11-A' | '10-C' | '9-B'>('11-A');

  // Syllabus progress state
  const syllabusData: SubjectSyllabus[] = [
    { id: 's-1', grade: 'Grade 11', subject: 'Physics (Mechanics & Vectors)', leadTeacher: 'Teacher Birhanu Kebede', completedUnits: 4, totalUnits: 6, progressPercent: 67, status: 'ON_TRACK' },
    { id: 's-2', grade: 'Grade 11', subject: 'Advanced Mathematics (Calculus)', leadTeacher: 'Ato Girma Wolde', completedUnits: 3, totalUnits: 6, progressPercent: 50, status: 'BEHIND' },
    { id: 's-3', grade: 'Grade 11', subject: 'Chemistry (Organic Reaction)', leadTeacher: 'W/ro Tigist Mengistu', completedUnits: 4, totalUnits: 6, progressPercent: 67, status: 'ON_TRACK' },
    { id: 's-4', grade: 'Grade 12', subject: 'Biology (Genetics & Evolution)', leadTeacher: 'Ato Tesfaye Tadesse', completedUnits: 5, totalUnits: 7, progressPercent: 71, status: 'AHEAD' },
    { id: 's-5', grade: 'Grade 10', subject: 'English Communication', leadTeacher: 'W/ro Marta Solomon', completedUnits: 4, totalUnits: 6, progressPercent: 67, status: 'ON_TRACK' },
    { id: 's-6', grade: 'Grade 10', subject: 'Civics & Ethical Education', leadTeacher: 'W/ro Tigist Alemu', completedUnits: 4, totalUnits: 5, progressPercent: 80, status: 'AHEAD' },
  ];

  // Grade 10 to 11 streaming candidates
  const [streamingCandidates, setStreamingCandidates] = useState<StreamingCandidate[]>([
    { id: 'sc-1', name: 'Abebe Bikila Worku', admissionNo: 'ADM/2017/001', gpa: 3.85, scienceAvg: 92, socialAvg: 84, preference: 'NATURAL', allocatedStream: 'NATURAL' },
    { id: 'sc-2', name: 'Blen Bikila Worku', admissionNo: 'ADM/2017/142', gpa: 3.92, scienceAvg: 94, socialAvg: 90, preference: 'NATURAL', allocatedStream: 'NATURAL' },
    { id: 'sc-3', name: 'Chala Dejene Tolessa', admissionNo: 'ADM/2017/034', gpa: 3.10, scienceAvg: 74, socialAvg: 88, preference: 'SOCIAL', allocatedStream: 'SOCIAL' },
    { id: 'sc-4', name: 'Desta Woldegebriel', admissionNo: 'ADM/2017/058', gpa: 2.85, scienceAvg: 68, socialAvg: 82, preference: 'NATURAL', allocatedStream: 'PENDING' },
    { id: 'sc-5', name: 'Eden Tesfaye Lemma', admissionNo: 'ADM/2017/072', gpa: 3.70, scienceAvg: 89, socialAvg: 85, preference: 'NATURAL', allocatedStream: 'NATURAL' },
  ]);

  const [streamingSuccess, setStreamingSuccess] = useState<string | null>(null);

  const handleAutoAllocateStreams = () => {
    setStreamingCandidates((prev) =>
      prev.map((c) => {
        if (c.allocatedStream === 'PENDING') {
          // If GPA >= 3.0 and scienceAvg >= 75 and preference NATURAL, allocate NATURAL; else SOCIAL
          const stream = c.gpa >= 3.0 && c.scienceAvg >= 75 && c.preference === 'NATURAL' ? 'NATURAL' : 'SOCIAL';
          return { ...c, allocatedStream: stream };
        }
        return c;
      })
    );
    setStreamingSuccess('Batch stream allocation engine completed! All 5 candidates successfully allocated based on MoE merit rules.');
    setTimeout(() => setStreamingSuccess(null), 4000);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-violet-900 via-violet-950 to-slate-900 text-white p-6 shadow-lg border border-violet-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 border border-violet-400/30 text-xs font-semibold mb-2">
              <Layers className="h-3.5 w-3.5" />
              <span>{locale === 'am' ? 'የትምህርትና ስርዓተ-ትምህርት አስተባባሪ ፖርታል' : 'Academic & Curriculum Coordinator Portal'}</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">
              Ato Melaku Tadesse • Academic Head
            </h1>
            <p className="text-xs text-violet-200/90 mt-1">
              Curriculum Milestones • Grade 10 Streaming • Master 7-Period Timetables • Faculty Workload Optimization
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleAutoAllocateStreams}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs shadow-md transition-colors"
            >
              <Sparkles className="h-4 w-4" />
              <span>Auto-Allocate Streams</span>
            </button>
          </div>
        </div>
      </div>

      {streamingSuccess && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>{streamingSuccess}</span>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
          <p className="text-xs font-semibold text-slate-500 uppercase">Syllabus Completion</p>
          <p className="text-2xl font-black text-slate-900 mt-1">68.4%</p>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1">Target: 65% for Midterm</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
          <p className="text-xs font-semibold text-slate-500 uppercase">Grade 11 Stream Ratio</p>
          <p className="text-2xl font-black text-violet-700 mt-1">60 : 40</p>
          <p className="text-[11px] text-slate-500 mt-1">Natural vs Social Science</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
          <p className="text-xs font-semibold text-slate-500 uppercase">Master Sections</p>
          <p className="text-2xl font-black text-slate-900 mt-1">28</p>
          <p className="text-[11px] text-slate-500 mt-1">0 Timetable Conflicts</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
          <p className="text-xs font-semibold text-slate-500 uppercase">Avg Faculty Load</p>
          <p className="text-2xl font-black text-slate-900 mt-1">20.2 P/wk</p>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1">Within MoE standard (&le;24)</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 space-x-1 sm:space-x-4 overflow-x-auto">
        <button
          onClick={() => setActiveTab('SYLLABUS')}
          className={`pb-3 px-3 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-1.5 ${
            activeTab === 'SYLLABUS'
              ? 'border-violet-600 text-violet-700'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <BookOpen className="h-4 w-4" />
          <span>Curriculum & Syllabus Tracker</span>
        </button>

        <button
          onClick={() => setActiveTab('STREAMING')}
          className={`pb-3 px-3 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-1.5 ${
            activeTab === 'STREAMING'
              ? 'border-violet-600 text-violet-700'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <TrendingUp className="h-4 w-4" />
          <span>Grade 10 Stream Allocation</span>
          {streamingCandidates.filter((c) => c.allocatedStream === 'PENDING').length > 0 && (
            <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-amber-500 text-slate-950 font-mono">
              {streamingCandidates.filter((c) => c.allocatedStream === 'PENDING').length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('TIMETABLE')}
          className={`pb-3 px-3 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-1.5 ${
            activeTab === 'TIMETABLE'
              ? 'border-violet-600 text-violet-700'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <Clock className="h-4 w-4" />
          <span>Master Timetable Matrix</span>
        </button>

        <button
          onClick={() => setActiveTab('WORKLOAD')}
          className={`pb-3 px-3 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-1.5 ${
            activeTab === 'WORKLOAD'
              ? 'border-violet-600 text-violet-700'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <Users className="h-4 w-4" />
          <span>Teacher Workload Analysis</span>
        </button>
      </div>

      {/* TAB: SYLLABUS */}
      {activeTab === 'SYLLABUS' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Ethiopian National Curriculum Coverage (Grades 9–12)</h3>
              <p className="text-xs text-slate-500">Unit milestones tracked against Term 1 academic schedule</p>
            </div>
            <button
              onClick={() => alert('Curriculum coverage report downloaded')}
              className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200"
            >
              Export Report
            </button>
          </div>

          <div className="space-y-3">
            {syllabusData.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col md:flex-row md:items-center justify-between gap-3"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-slate-900">{item.subject}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-200 text-slate-800">{item.grade}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        item.status === 'ON_TRACK'
                          ? 'bg-emerald-100 text-emerald-800'
                          : item.status === 'AHEAD'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">Lead: {item.leadTeacher}</p>
                </div>

                <div className="flex items-center gap-4 min-w-[200px]">
                  <div className="flex-1">
                    <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                      <span>{item.completedUnits} / {item.totalUnits} Units</span>
                      <span>{item.progressPercent}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          item.status === 'BEHIND' ? 'bg-rose-500' : 'bg-violet-600'
                        }`}
                        style={{ width: `${item.progressPercent}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: STREAMING */}
      {activeTab === 'STREAMING' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Grade 10 Streaming Engine (Natural vs Social Science)</h3>
              <p className="text-xs text-slate-500">
                Merit criteria: Natural Science requires &ge; 3.00 GPA with strong Physics, Chemistry & Math scores
              </p>
            </div>
            <button
              onClick={handleAutoAllocateStreams}
              className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-bold text-xs transition-colors shadow-xs"
            >
              Run Allocation Algorithm
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-700 border-y border-slate-200 font-semibold">
                <tr>
                  <th className="py-2.5 px-3">Student Name</th>
                  <th className="py-2.5 px-3">Admission No</th>
                  <th className="py-2.5 px-3 text-center">G10 GPA</th>
                  <th className="py-2.5 px-3 text-center">Science Avg</th>
                  <th className="py-2.5 px-3 text-center">Social Avg</th>
                  <th className="py-2.5 px-3 text-center">Preference</th>
                  <th className="py-2.5 px-3 text-right">Allocated Stream</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {streamingCandidates.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-3 font-semibold text-slate-900">{c.name}</td>
                    <td className="py-3 px-3 font-mono text-slate-500">{c.admissionNo}</td>
                    <td className="py-3 px-3 text-center font-bold text-slate-900">{c.gpa.toFixed(2)}</td>
                    <td className="py-3 px-3 text-center font-bold text-emerald-600">{c.scienceAvg}%</td>
                    <td className="py-3 px-3 text-center font-bold text-violet-600">{c.socialAvg}%</td>
                    <td className="py-3 px-3 text-center">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700">
                        {c.preference}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <span
                        className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${
                          c.allocatedStream === 'NATURAL'
                            ? 'bg-emerald-100 text-emerald-800'
                            : c.allocatedStream === 'SOCIAL'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {c.allocatedStream === 'PENDING' ? 'Awaiting Allocation' : `${c.allocatedStream} SCIENCE`}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB: TIMETABLE */}
      {activeTab === 'TIMETABLE' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Section Timetable Grid & Period Allocation</h3>
              <p className="text-xs text-slate-500">7 Periods Daily (8:30 AM to 3:55 PM) • Zero Room Conflicts</p>
            </div>
            <select
              value={selectedTimetableGrade}
              onChange={(e) => setSelectedTimetableGrade(e.target.value as any)}
              className="text-xs font-bold bg-slate-50 border border-slate-300 rounded-lg px-3 py-1.5"
            >
              <option value="11-A">Section 11-A (Natural Science)</option>
              <option value="10-C">Section 10-C (General Secondary)</option>
              <option value="9-B">Section 9-B (General Secondary)</option>
            </select>
          </div>

          <div className="space-y-2">
            {[
              { period: 'Period 1 (8:30 - 9:15 AM)', subject: 'Advanced Mathematics', teacher: 'Ato Girma Wolde', room: 'Room 204' },
              { period: 'Period 2 (9:20 - 10:05 AM)', subject: 'Physics (Mechanics)', teacher: 'Teacher Birhanu Kebede', room: 'Science Lab 2' },
              { period: 'Period 3 (10:20 - 11:05 AM)', subject: 'Chemistry (Organic)', teacher: 'W/ro Tigist Mengistu', room: 'Room 204' },
              { period: 'Period 4 (11:10 - 11:55 AM)', subject: 'English Communication', teacher: 'W/ro Marta Solomon', room: 'Room 204' },
              { period: 'Period 5 (1:30 - 2:15 PM)', subject: 'Biology (Cell Theory)', teacher: 'Ato Tesfaye Tadesse', room: 'Biology Lab 1' },
              { period: 'Period 6 (2:20 - 3:05 PM)', subject: 'Technical Drawing / ICT', teacher: 'Ato Daniel Assefa', room: 'ICT Suite A' },
              { period: 'Period 7 (3:10 - 3:55 PM)', subject: 'Civics & Ethics', teacher: 'W/ro Tigist Alemu', room: 'Room 204' },
            ].map((p, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/60 flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="font-bold text-slate-700 w-44">{p.period}</span>
                  <span className="font-bold text-slate-900">{p.subject}</span>
                </div>
                <div className="flex items-center gap-4 text-slate-500">
                  <span>{p.teacher}</span>
                  <span className="px-2 py-0.5 rounded bg-slate-200 text-slate-800 font-semibold text-[11px]">{p.room}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: WORKLOAD */}
      {activeTab === 'WORKLOAD' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="mb-4">
            <h3 className="font-bold text-slate-900 text-base">Teacher Weekly Period Distribution</h3>
            <p className="text-xs text-slate-500">
              Ministry of Education Secondary Teacher Ceiling: 24 teaching periods per week
            </p>
          </div>

          <div className="space-y-3">
            {[
              { teacher: 'Teacher Birhanu Kebede', subject: 'Physics', periods: 20, max: 24, status: 'NORMAL' },
              { teacher: 'Ato Girma Wolde', subject: 'Mathematics', periods: 22, max: 24, status: 'NORMAL' },
              { teacher: 'W/ro Tigist Mengistu', subject: 'Chemistry', periods: 18, max: 24, status: 'NORMAL' },
              { teacher: 'Ato Tesfaye Tadesse', subject: 'Biology', periods: 19, max: 24, status: 'NORMAL' },
              { teacher: 'W/ro Marta Solomon', subject: 'English', periods: 23, max: 24, status: 'NEAR_LIMIT' },
            ].map((w, i) => (
              <div
                key={i}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between text-xs"
              >
                <div>
                  <p className="font-bold text-slate-900">{w.teacher}</p>
                  <p className="text-[11px] text-slate-500">Subject: {w.subject}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-extrabold text-sm text-slate-900">{w.periods} / {w.max} Periods</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      w.status === 'NORMAL' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {w.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
