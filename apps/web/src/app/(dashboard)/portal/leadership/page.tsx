'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Award,
  Users,
  TrendingUp,
  AlertTriangle,
  UserCheck,
  Calendar,
  CheckCircle2,
  Clock,
  ShieldAlert,
  FileCheck2,
  Check,
  X,
  Sparkles,
  ChevronRight,
  Send,
  Building,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';

interface IncidentCase {
  id: string;
  studentName: string;
  grade: string;
  incidentType: string;
  date: string;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  reportedBy: string;
  status: 'INVESTIGATING' | 'HEARING_SCHEDULED' | 'RESOLVED';
}

interface SubstituteNeed {
  id: string;
  absentTeacher: string;
  subject: string;
  period: string;
  section: string;
  recommendedSub: string;
  status: 'PENDING' | 'DEPLOYED';
}

export default function LeadershipPortalPage() {
  const { locale, t } = useI18n();
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'ESSLCE' | 'DISCIPLINE' | 'SUBSTITUTES' | 'APPROVALS'>('OVERVIEW');

  // Disciplinary incidents state
  const [incidents, setIncidents] = useState<IncidentCase[]>([
    {
      id: 'inc-1',
      studentName: 'Yared Tadesse',
      grade: 'Grade 11-B',
      incidentType: 'Repeated Unexcused Absences & Tardiness',
      date: 'Tikimt 18, 2017 E.C.',
      severity: 'MEDIUM',
      reportedBy: 'W/ro Tigist Alemu (Homeroom Lead)',
      status: 'HEARING_SCHEDULED',
    },
    {
      id: 'inc-2',
      studentName: 'Binyam Girma',
      grade: 'Grade 10-A',
      incidentType: 'Laboratory Safety Protocol Violation',
      date: 'Tikimt 19, 2017 E.C.',
      severity: 'HIGH',
      reportedBy: 'Teacher Birhanu Kebede (Physics)',
      status: 'INVESTIGATING',
    },
    {
      id: 'inc-3',
      studentName: 'Marta Hailu',
      grade: 'Grade 12-C',
      incidentType: 'Classroom Disturbance during Exam',
      date: 'Tikimt 15, 2017 E.C.',
      severity: 'LOW',
      reportedBy: 'Ato Girma Wolde',
      status: 'RESOLVED',
    },
  ]);

  // Substitutes state
  const [substitutes, setSubstitutes] = useState<SubstituteNeed[]>([
    {
      id: 'sub-1',
      absentTeacher: 'W/ro Marta Solomon (Sick Leave)',
      subject: 'English Communication',
      period: 'Period 4 (11:10 AM)',
      section: 'Section 10-B',
      recommendedSub: 'Ato Daniel Assefa (Available P4)',
      status: 'PENDING',
    },
    {
      id: 'sub-2',
      absentTeacher: 'Ato Tesfaye Tadesse (MoE Workshop)',
      subject: 'Biology (Cell Theory)',
      period: 'Period 5 (1:30 PM)',
      section: 'Section 11-A',
      recommendedSub: 'Teacher Birhanu Kebede (Available P5)',
      status: 'PENDING',
    },
  ]);

  // Approvals state
  const [approvals, setApprovals] = useState([
    { id: 'app-1', title: 'Biology Lab Microscope Reagents & Stains Requisition', cost: '14,500 ETB', submittedBy: 'Department of Natural Science', status: 'PENDING' },
    { id: 'app-2', title: 'Grade 12 Natural Science Field Trip to Entoto Observatory', cost: '8,200 ETB', submittedBy: 'Physics Faculty', status: 'PENDING' },
    { id: 'app-3', title: 'Library New Curriculum Reference Books Acquisition', cost: '32,000 ETB', submittedBy: 'Head Librarian', status: 'APPROVED' },
  ]);

  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  const handleDeploySub = (id: string, name: string) => {
    setSubstitutes((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: 'DEPLOYED' } : s))
    );
    setActionSuccess(`Substitute teacher ${name} deployed. Notification sent to classroom.`);
    setTimeout(() => setActionSuccess(null), 3500);
  };

  const handleResolveIncident = (id: string, student: string) => {
    setIncidents((prev) =>
      prev.map((inc) => (inc.id === id ? { ...inc, status: 'RESOLVED' } : inc))
    );
    setActionSuccess(`Disciplinary case for ${student} closed and recorded in welfare archive.`);
    setTimeout(() => setActionSuccess(null), 3500);
  };

  const handleApproveRequisition = (id: string, title: string) => {
    setApprovals((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: 'APPROVED' } : a))
    );
    setActionSuccess(`Executive approval granted for "${title}". Forwarded to Bursar.`);
    setTimeout(() => setActionSuccess(null), 3500);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-rose-900 via-rose-950 to-slate-900 text-white p-6 shadow-lg border border-rose-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-400/30 text-xs font-semibold mb-2">
              <Award className="h-3.5 w-3.5" />
              <span>{locale === 'am' ? 'የርዕሰ-መምህርና አመራር ፖርታል' : 'Executive Leadership & Principal Cockpit'}</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">
              Ato Yohannes Haile • Principal
            </h1>
            <p className="text-xs text-rose-200/90 mt-1">
              Menelik II Secondary & Preparatory School • 1,420 Enrolled Learners • 68 Faculty • Academic Year 2017 E.C.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-xs font-mono font-bold text-rose-200">
              Term 1 Midterm Evaluation Active
            </span>
          </div>
        </div>
      </div>

      {actionSuccess && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>{actionSuccess}</span>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
          <p className="text-xs font-semibold text-slate-500 uppercase">School Average</p>
          <p className="text-2xl font-black text-slate-900 mt-1">81.2%</p>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1">+2.4% vs 2016 E.C.</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
          <p className="text-xs font-semibold text-slate-500 uppercase">ESSLCE Mock Pass</p>
          <p className="text-2xl font-black text-rose-600 mt-1">88.4%</p>
          <p className="text-[11px] text-slate-500 mt-1">350 Prep Candidates</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
          <p className="text-xs font-semibold text-slate-500 uppercase">Teacher Attendance</p>
          <p className="text-2xl font-black text-emerald-600 mt-1">97.5%</p>
          <p className="text-[11px] text-slate-500 mt-1">66 of 68 Present Today</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
          <p className="text-xs font-semibold text-slate-500 uppercase">Welfare Incidents</p>
          <p className="text-2xl font-black text-amber-600 mt-1">{incidents.filter((i) => i.status !== 'RESOLVED').length}</p>
          <p className="text-[11px] text-amber-700 font-semibold mt-1">Active Cases Pending</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 space-x-1 sm:space-x-4 overflow-x-auto">
        <button
          onClick={() => setActiveTab('OVERVIEW')}
          className={`pb-3 px-3 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-1.5 ${
            activeTab === 'OVERVIEW'
              ? 'border-rose-600 text-rose-700'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <TrendingUp className="h-4 w-4" />
          <span>School Academic Cockpit</span>
        </button>

        <button
          onClick={() => setActiveTab('ESSLCE')}
          className={`pb-3 px-3 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-1.5 ${
            activeTab === 'ESSLCE'
              ? 'border-rose-600 text-rose-700'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <Award className="h-4 w-4" />
          <span>Grade 12 ESSLCE Predictor</span>
        </button>

        <button
          onClick={() => setActiveTab('DISCIPLINE')}
          className={`pb-3 px-3 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-1.5 ${
            activeTab === 'DISCIPLINE'
              ? 'border-rose-600 text-rose-700'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <ShieldAlert className="h-4 w-4" />
          <span>Discipline & Welfare Queue</span>
          {incidents.filter((i) => i.status !== 'RESOLVED').length > 0 && (
            <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-rose-500 text-white font-mono">
              {incidents.filter((i) => i.status !== 'RESOLVED').length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('SUBSTITUTES')}
          className={`pb-3 px-3 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-1.5 ${
            activeTab === 'SUBSTITUTES'
              ? 'border-rose-600 text-rose-700'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <UserCheck className="h-4 w-4" />
          <span>Faculty Substitute Board</span>
          {substitutes.filter((s) => s.status === 'PENDING').length > 0 && (
            <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-amber-500 text-slate-950 font-mono">
              {substitutes.filter((s) => s.status === 'PENDING').length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('APPROVALS')}
          className={`pb-3 px-3 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-1.5 ${
            activeTab === 'APPROVALS'
              ? 'border-rose-600 text-rose-700'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <FileCheck2 className="h-4 w-4" />
          <span>Requisitions & Approvals</span>
        </button>
      </div>

      {/* TAB: OVERVIEW */}
      {activeTab === 'OVERVIEW' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <h3 className="font-bold text-slate-900 text-base mb-1">
              Grade-Level Academic Performance Breakdown
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Continuous assessment term averages across all four cohorts (Grades 9–12)
            </p>

            <div className="space-y-4">
              {[
                { grade: 'Grade 9 (General Secondary)', average: 78.4, students: 420, sections: 8, color: 'bg-blue-600' },
                { grade: 'Grade 10 (National Exam Stream Selection)', average: 81.6, students: 390, sections: 8, color: 'bg-emerald-600' },
                { grade: 'Grade 11 (Natural & Social Science Streams)', average: 83.1, students: 310, sections: 6, color: 'bg-purple-600' },
                { grade: 'Grade 12 (ESSLCE National Exam Prep)', average: 84.5, students: 300, sections: 6, color: 'bg-rose-600' },
              ].map((g, i) => (
                <div key={i} className="p-3.5 rounded-xl border border-slate-100 bg-slate-50">
                  <div className="flex justify-between items-center text-xs font-bold mb-1">
                    <span className="text-slate-900">{g.grade}</span>
                    <span className="text-sm font-black text-slate-900">{g.average}% Average</span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden mb-1.5">
                    <div className={`h-full ${g.color} rounded-full`} style={{ width: `${g.average}%` }} />
                  </div>
                  <p className="text-[11px] text-slate-500">
                    {g.students} students enrolled across {g.sections} sections
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Leadership Actions */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
            <h3 className="font-bold text-slate-900 text-base mb-1">Executive Commands</h3>
            
            <button
              onClick={() => setActiveTab('ESSLCE')}
              className="w-full py-2.5 px-3 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-900 font-semibold text-xs border border-rose-200 flex items-center justify-between transition-colors"
            >
              <span>View ESSLCE Mock Forecast</span>
              <ChevronRight className="h-4 w-4" />
            </button>

            <button
              onClick={() => setActiveTab('DISCIPLINE')}
              className="w-full py-2.5 px-3 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 font-semibold text-xs border border-amber-200 flex items-center justify-between transition-colors"
            >
              <span>Active Disciplinary Hearings ({incidents.filter((i) => i.status !== 'RESOLVED').length})</span>
              <ChevronRight className="h-4 w-4" />
            </button>

            <button
              onClick={() => setActiveTab('SUBSTITUTES')}
              className="w-full py-2.5 px-3 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-900 font-semibold text-xs border border-sky-200 flex items-center justify-between transition-colors"
            >
              <span>Faculty Cover Roster ({substitutes.filter((s) => s.status === 'PENDING').length} unassigned)</span>
              <ChevronRight className="h-4 w-4" />
            </button>

            <button
              onClick={() => alert('Official School Board Report compiled as PDF.')}
              className="w-full py-2.5 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors mt-2"
            >
              <span>Export Board Meeting Briefing</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB: ESSLCE */}
      {activeTab === 'ESSLCE' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-base">
                Grade 12 ESSLCE National Examination Forecast & Mock Analytics
              </h3>
              <p className="text-xs text-slate-500">
                Predictive university placement models based on Term 1 cumulative scores
              </p>
            </div>
            <span className="px-3 py-1 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 font-bold text-xs">
              Projected Qualification Rate: 88.4%
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
              <h4 className="font-bold text-xs text-slate-900 uppercase tracking-wide">
                Natural Science Stream (210 Candidates)
              </h4>
              <p className="text-2xl font-black text-emerald-600 mt-1">91.4% Pass Forecast</p>
              <p className="text-xs text-slate-600 mt-1">
                Strong subjects: Physics (85.2%), Biology (87.1%), Chemistry (81.4%)
              </p>
              <div className="mt-3 p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-[11px] flex items-center gap-1.5">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span>Intervention recommended for Advanced Calculus integration questions.</span>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
              <h4 className="font-bold text-xs text-slate-900 uppercase tracking-wide">
                Social Science Stream (140 Candidates)
              </h4>
              <p className="text-2xl font-black text-primary-700 mt-1">84.0% Pass Forecast</p>
              <p className="text-xs text-slate-600 mt-1">
                Strong subjects: Geography (88.3%), History (84.6%), Economics (82.1%)
              </p>
              <div className="mt-3 p-2.5 rounded-lg bg-blue-50 border border-blue-200 text-blue-800 text-[11px] flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>English Communication clinics scheduled on Tuesdays and Thursdays.</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB: DISCIPLINE */}
      {activeTab === 'DISCIPLINE' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="mb-4">
            <h3 className="font-bold text-slate-900 text-base">Student Disciplinary & Welfare Escalation Queue</h3>
            <p className="text-xs text-slate-500">Vice Principal and Principal administrative hearings</p>
          </div>

          <div className="space-y-3">
            {incidents.map((inc) => (
              <div
                key={inc.id}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-slate-900">{inc.studentName}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-200 text-slate-800">{inc.grade}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        inc.severity === 'HIGH' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {inc.severity}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-700 mt-1">{inc.incidentType}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">Reported by: {inc.reportedBy} • {inc.date}</p>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`px-2.5 py-1 rounded text-xs font-bold ${
                      inc.status === 'RESOLVED' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {inc.status}
                  </span>
                  {inc.status !== 'RESOLVED' && (
                    <button
                      onClick={() => handleResolveIncident(inc.id, inc.studentName)}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
                    >
                      Resolve Case
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: SUBSTITUTES */}
      {activeTab === 'SUBSTITUTES' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="mb-4">
            <h3 className="font-bold text-slate-900 text-base">Faculty Substitute Deployment Board</h3>
            <p className="text-xs text-slate-500">Live roster matching vacant periods with unassigned qualified teachers</p>
          </div>

          <div className="space-y-3">
            {substitutes.map((sub) => (
              <div
                key={sub.id}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-rose-700">{sub.absentTeacher}</span>
                    <span className="text-xs font-semibold text-slate-700">• {sub.subject}</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    {sub.period} • {sub.section}
                  </p>
                  <p className="text-xs font-semibold text-sky-800 mt-0.5">
                    Recommended: {sub.recommendedSub}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {sub.status === 'DEPLOYED' ? (
                    <span className="px-3 py-1 rounded-lg bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center gap-1">
                      <Check className="h-3.5 w-3.5" /> Deployed
                    </span>
                  ) : (
                    <button
                      onClick={() => handleDeploySub(sub.id, sub.recommendedSub)}
                      className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs"
                    >
                      Deploy Substitute
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: APPROVALS */}
      {activeTab === 'APPROVALS' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="mb-4">
            <h3 className="font-bold text-slate-900 text-base">Administrative Requisitions & Board Approvals</h3>
            <p className="text-xs text-slate-500">Executive authorization for campus expenditures and academic trips</p>
          </div>

          <div className="space-y-3">
            {approvals.map((app) => (
              <div
                key={app.id}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-3"
              >
                <div>
                  <p className="font-bold text-xs text-slate-900">{app.title}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">Submitted by: {app.submittedBy}</p>
                </div>

                <div className="flex items-center gap-4">
                  <span className="font-black text-sm text-slate-900">{app.cost}</span>
                  {app.status === 'APPROVED' ? (
                    <span className="px-3 py-1 rounded-lg bg-emerald-100 text-emerald-800 font-bold text-xs">
                      Approved
                    </span>
                  ) : (
                    <button
                      onClick={() => handleApproveRequisition(app.id, app.title)}
                      className="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-xs"
                    >
                      Approve Requisition
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
