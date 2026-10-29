'use client';

import React, { useState } from 'react';
import {
  HeartHandshake,
  Users,
  Calendar,
  Lock,
  Plus,
  Search,
  CheckCircle2,
  AlertCircle,
  FileText,
  Clock,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';

interface CounselingCase {
  id: string;
  studentName: string;
  gradeSection: string;
  category: 'ACADEMIC_STRESS' | 'STREAM_GUIDANCE' | 'PASTORAL_CARE' | 'BEHAVIORAL';
  counselor: string;
  status: 'ACTIVE' | 'RESOLVED' | 'FOLLOW_UP';
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  lastSessionDate: string;
  summary: string;
}

const INITIAL_CASES: CounselingCase[] = [
  {
    id: 'CS-01',
    studentName: 'Yonas Getachew',
    gradeSection: 'Grade 11 Natural A',
    category: 'PASTORAL_CARE',
    counselor: 'W/ro Aster Lemma (Welfare)',
    status: 'ACTIVE',
    priority: 'HIGH',
    lastSessionDate: 'Tikimt 18, 2017 E.C.',
    summary: 'Family bereavement support following sudden loss. Attendance has fluctuated.',
  },
  {
    id: 'CS-02',
    studentName: 'Blen Tesfaye',
    gradeSection: 'Grade 10 Section B',
    category: 'STREAM_GUIDANCE',
    counselor: 'Ato Solomon Desta (Guidance)',
    status: 'FOLLOW_UP',
    priority: 'MEDIUM',
    lastSessionDate: 'Tikimt 16, 2017 E.C.',
    summary: 'Career pathway consultation: Natural Science vs Social Science for Grade 11 entry.',
  },
  {
    id: 'CS-03',
    studentName: 'Abel Tadesse',
    gradeSection: 'Grade 12 Natural C',
    category: 'ACADEMIC_STRESS',
    counselor: 'Ato Melaku Tadesse',
    status: 'ACTIVE',
    priority: 'HIGH',
    lastSessionDate: 'Tikimt 19, 2017 E.C.',
    summary: 'Grade 12 ESSLCE mock exam anxiety management. Study plan customized with Physics tutor.',
  },
  {
    id: 'CS-04',
    studentName: 'Sara Mohammed',
    gradeSection: 'Grade 9 Section D',
    category: 'BEHAVIORAL',
    counselor: 'W/ro Tigist Alemu',
    status: 'RESOLVED',
    priority: 'LOW',
    lastSessionDate: 'Tikimt 12, 2017 E.C.',
    summary: 'Peer mediation and classroom integration resolved successfully.',
  },
];

export default function CounselingPage() {
  const { locale, t } = useI18n();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [showAddModal, setShowAddModal] = useState(false);
  const [cases, setCases] = useState<CounselingCase[]>(INITIAL_CASES);

  const [newCase, setNewCase] = useState({
    studentName: '',
    gradeSection: 'Grade 10 Section A',
    category: 'STREAM_GUIDANCE' as CounselingCase['category'],
    priority: 'MEDIUM' as CounselingCase['priority'],
    summary: '',
  });

  const filteredCases = cases.filter((c) => {
    const matchesSearch =
      c.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.summary.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'ALL' || c.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleCreateCase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCase.studentName) return;

    const created: CounselingCase = {
      id: `CS-0${cases.length + 1}`,
      studentName: newCase.studentName,
      gradeSection: newCase.gradeSection,
      category: newCase.category,
      counselor: 'Staff Counselor',
      status: 'ACTIVE',
      priority: newCase.priority,
      lastSessionDate: 'Today',
      summary: newCase.summary,
    };

    setCases([created, ...cases]);
    setShowAddModal(false);
    setNewCase({
      studentName: '',
      gradeSection: 'Grade 10 Section A',
      category: 'STREAM_GUIDANCE',
      priority: 'MEDIUM',
      summary: '',
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="h-12 w-12 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center shadow-xs">
            <HeartHandshake className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-slate-900">
                {locale === 'am' ? 'የተማሪዎች ደህንነትና የማማከር አገልግሎት' : 'Student Welfare & Counseling Guidance'}
              </h1>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                <Lock className="h-3 w-3 text-purple-600" />
                Confidential
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {locale === 'am'
                ? 'የተማሪዎች ስነ-ልቦና፣ የትምህርት ዘርፍ ምርጫ (11ኛ ክፍል) እና የተማሪዎች ደህንነት ክትትል'
                : 'Manage pastoral welfare, Grade 10 preparatory stream advisement, and psychological guidance'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 active:bg-primary-800 text-white font-bold text-xs shadow-md shadow-primary-900/20 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>{locale === 'am' ? 'አዲስ የማማከር መዝገብ ክፈት' : 'Open Case File'}</span>
        </button>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 uppercase">Active Cases</span>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">
            {cases.filter((c) => c.status === 'ACTIVE').length} Cases
          </p>
          <span className="text-xs text-rose-600 font-semibold mt-1 block">Under Ongoing Guidance</span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 uppercase">Stream Advisement</span>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">148 Sessions</p>
          <span className="text-xs text-purple-600 font-semibold mt-1 block">Grade 10 Entrants Guided</span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 uppercase">ESSLCE Stress Support</span>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">32 Students</p>
          <span className="text-xs text-amber-600 font-semibold mt-1 block">Grade 12 Candidates</span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 uppercase">Resolved Cases</span>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">86% Success</p>
          <span className="text-xs text-emerald-600 font-semibold mt-1 block">Positive Academic Outcome</span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="h-4 w-4 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="search"
            placeholder="Search students, case notes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-primary-500"
          />
        </div>

        <div className="flex gap-2 w-full sm:w-auto overflow-x-auto text-xs font-semibold">
          {['ALL', 'ACADEMIC_STRESS', 'STREAM_GUIDANCE', 'PASTORAL_CARE', 'BEHAVIORAL'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer text-nowrap ${
                categoryFilter === cat
                  ? 'bg-primary-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Case Files Table / Cards */}
      <div className="space-y-3">
        {filteredCases.map((cs) => (
          <div
            key={cs.id}
            className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:border-slate-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="text-sm font-extrabold text-slate-900">{cs.studentName}</span>
                <span className="text-xs font-semibold text-primary-700 bg-primary-50 px-2 py-0.5 rounded border border-primary-200">
                  {cs.gradeSection}
                </span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    cs.priority === 'HIGH'
                      ? 'bg-rose-100 text-rose-800'
                      : cs.priority === 'MEDIUM'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {cs.priority} PRIORITY
                </span>
              </div>
              <p className="text-xs text-slate-600">{cs.summary}</p>
              <div className="flex items-center gap-3 text-[11px] text-slate-400 pt-1">
                <span>Assigned: <strong className="text-slate-600">{cs.counselor}</strong></span>
                <span>•</span>
                <span>Last Session: {cs.lastSessionDate}</span>
                <span>•</span>
                <span className="font-mono">{cs.id}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              <span
                className={`text-xs font-bold px-2.5 py-1 rounded-md ${
                  cs.status === 'ACTIVE'
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : cs.status === 'FOLLOW_UP'
                    ? 'bg-amber-50 text-amber-800 border border-amber-200'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {cs.status}
              </span>
              <button
                type="button"
                className="text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 px-3 py-1.5 rounded-lg cursor-pointer"
              >
                View File
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Case Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <h2 className="text-base font-bold text-slate-900">
              Open Confidential Guidance Case
            </h2>
            <form onSubmit={handleCreateCase} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Student Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Almaz Bekele"
                  value={newCase.studentName}
                  onChange={(e) => setNewCase({ ...newCase, studentName: e.target.value })}
                  className="w-full text-xs border border-slate-300 rounded-lg p-2.5 focus:outline-none focus:border-primary-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Class Section</label>
                  <select
                    value={newCase.gradeSection}
                    onChange={(e) => setNewCase({ ...newCase, gradeSection: e.target.value })}
                    className="w-full text-xs border border-slate-300 rounded-lg p-2.5 focus:outline-none focus:border-primary-500 cursor-pointer"
                  >
                    <option value="Grade 10 Section A">Grade 10 Section A</option>
                    <option value="Grade 10 Section B">Grade 10 Section B</option>
                    <option value="Grade 11 Natural A">Grade 11 Natural A</option>
                    <option value="Grade 11 Social B">Grade 11 Social B</option>
                    <option value="Grade 12 Natural C">Grade 12 Natural C</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
                  <select
                    value={newCase.category}
                    onChange={(e) => setNewCase({ ...newCase, category: e.target.value as any })}
                    className="w-full text-xs border border-slate-300 rounded-lg p-2.5 focus:outline-none focus:border-primary-500 cursor-pointer"
                  >
                    <option value="STREAM_GUIDANCE">Stream Guidance (Gr 10)</option>
                    <option value="ACADEMIC_STRESS">Academic Stress / ESSLCE</option>
                    <option value="PASTORAL_CARE">Pastoral Care / Welfare</option>
                    <option value="BEHAVIORAL">Behavioral</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Confidential Session Notes</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Observation notes, student feedback, or parent communication details..."
                  value={newCase.summary}
                  onChange={(e) => setNewCase({ ...newCase, summary: e.target.value })}
                  className="w-full text-xs border border-slate-300 rounded-lg p-2.5 focus:outline-none focus:border-primary-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-primary-600 hover:bg-primary-700 text-white rounded-lg shadow-xs"
                >
                  Create Case File
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
