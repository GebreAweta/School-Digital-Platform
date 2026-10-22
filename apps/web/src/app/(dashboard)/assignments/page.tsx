'use client';

import React, { useState } from 'react';
import {
  FileText,
  Plus,
  Calendar,
  CheckCircle2,
  Clock,
  AlertCircle,
  Users,
  Search,
  Filter,
  Eye,
  Edit3,
  X,
  Send,
  Download,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { formatEthiopianDate, gregorianToEthiopian } from '@edunexus/shared';

interface AssignmentItem {
  id: string;
  title: string;
  subjectCode: string;
  subjectName: string;
  sectionName: string;
  maxScore: number;
  weightPct: number;
  dueDate: string;
  submittedCount: number;
  totalStudents: number;
  status: 'ACTIVE' | 'PAST_DUE' | 'GRADED';
  description: string;
}

interface SubmissionItem {
  studentId: string;
  studentName: string;
  admissionNumber: string;
  submittedAt: string | null;
  status: 'ON_TIME' | 'LATE' | 'PENDING';
  scoreObtained: number | null;
  feedback: string;
}

const INITIAL_ASSIGNMENTS: AssignmentItem[] = [
  {
    id: 'asm-01',
    title: 'Homework #3: Kinematics & Projectile Motion',
    subjectCode: 'PHY-11-NAT',
    subjectName: 'Physics (ፊዚክስ)',
    sectionName: 'Grade 11-Nat-A',
    maxScore: 20,
    weightPct: 10,
    dueDate: '2026-10-28T23:59:59Z',
    submittedCount: 44,
    totalStudents: 48,
    status: 'ACTIVE',
    description: 'Solve problems 14 through 28 on Page 112. Show all vector component breakdowns and quadratic solutions.',
  },
  {
    id: 'asm-02',
    title: 'Quiz #2: Calculus Limits and Derivatives',
    subjectCode: 'MTH-11',
    subjectName: 'Mathematics (ሒሳብ)',
    sectionName: 'Grade 11-Nat-A',
    maxScore: 15,
    weightPct: 10,
    dueDate: '2026-10-24T18:00:00Z',
    submittedCount: 48,
    totalStudents: 48,
    status: 'GRADED',
    description: 'Calculus derivatives applying the chain rule and product rule on rational functions.',
  },
  {
    id: 'asm-03',
    title: 'Practical Project: Organic Chemistry Functional Groups',
    subjectCode: 'CHM-11-NAT',
    subjectName: 'Chemistry (ኬሚስትሪ)',
    sectionName: 'Grade 11-Nat-A',
    maxScore: 25,
    weightPct: 15,
    dueDate: '2026-11-05T23:59:59Z',
    submittedCount: 31,
    totalStudents: 48,
    status: 'ACTIVE',
    description: 'Laboratory experiment summary detailing structural isomerism, esterification reactions, and boiling point trends.',
  },
  {
    id: 'asm-04',
    title: 'Essay: The Battle of Adwa & Diplomatic Significance',
    subjectCode: 'HST-11-SOC',
    subjectName: 'History (ታሪክ)',
    sectionName: 'Grade 11-Soc-A',
    maxScore: 20,
    weightPct: 10,
    dueDate: '2026-10-20T23:59:59Z',
    submittedCount: 46,
    totalStudents: 46,
    status: 'PAST_DUE',
    description: 'Analytical essay on the military strategy at Adwa and its subsequent impact on international diplomacy in 1896.',
  },
];

const MOCK_SUBMISSIONS: SubmissionItem[] = [
  { studentId: 'stu-1', studentName: 'Yonas Taye Kebede', admissionNumber: 'ADM/2017/001', submittedAt: '2026-10-22T14:30:00Z', status: 'ON_TIME', scoreObtained: 19.0, feedback: 'Well structured solutions. Clear vector diagrams.' },
  { studentId: 'stu-2', studentName: 'Bethlehem Haile Wolde', admissionNumber: 'ADM/2017/002', submittedAt: '2026-10-22T16:15:00Z', status: 'ON_TIME', scoreObtained: 20.0, feedback: 'Flawless execution of projectile equations.' },
  { studentId: 'stu-3', studentName: 'Kassahun Desta Mengistu', admissionNumber: 'ADM/2017/003', submittedAt: '2026-10-23T09:00:00Z', status: 'LATE', scoreObtained: 15.5, feedback: 'Slight delay in submission. Good effort on Problem 22.' },
  { studentId: 'stu-4', studentName: 'Meron Alemayehu Tadesse', admissionNumber: 'ADM/2017/004', submittedAt: '2026-10-22T18:45:00Z', status: 'ON_TIME', scoreObtained: 18.0, feedback: 'Good conceptual clarity.' },
  { studentId: 'stu-5', studentName: 'Dawit Solomon Berhanu', admissionNumber: 'ADM/2017/005', submittedAt: null, status: 'PENDING', scoreObtained: null, feedback: '' },
];

export default function AssignmentsPage() {
  const { t, locale } = useI18n();

  const [assignments, setAssignments] = useState<AssignmentItem[]>(INITIAL_ASSIGNMENTS);
  const [selectedAssignment, setSelectedAssignment] = useState<AssignmentItem | null>(null);
  const [submissions, setSubmissions] = useState<SubmissionItem[]>(MOCK_SUBMISSIONS);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    subjectCode: 'PHY-11-NAT',
    subjectName: 'Physics (ፊዚክስ)',
    sectionName: 'Grade 11-Nat-A',
    maxScore: 20,
    weightPct: 10,
    dueDate: '2026-11-01',
    description: '',
  });

  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    const newAsm: AssignmentItem = {
      id: `asm-${Date.now().toString(36)}`,
      title: formData.title,
      subjectCode: formData.subjectCode,
      subjectName: formData.subjectName,
      sectionName: formData.sectionName,
      maxScore: formData.maxScore,
      weightPct: formData.weightPct,
      dueDate: new Date(formData.dueDate).toISOString(),
      submittedCount: 0,
      totalStudents: 48,
      status: 'ACTIVE',
      description: formData.description,
    };

    setAssignments([newAsm, ...assignments]);
    setIsCreateModalOpen(false);
    setToastMessage('Assignment posted successfully to section');
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleSaveMarks = (studentId: string, score: number, feedback: string) => {
    setSubmissions((prev) =>
      prev.map((sub) =>
        sub.studentId === studentId
          ? { ...sub, scoreObtained: score, feedback }
          : sub,
      ),
    );
    setToastMessage(t('assignments.gradeSaved'));
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Toast Feedback */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-emerald-700 text-white px-4 py-3 rounded-lg shadow-xl text-sm font-medium animate-in slide-in-from-bottom duration-300">
          <CheckCircle2 className="w-5 h-5 text-emerald-200" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="p-3 bg-amber-50 rounded-xl text-amber-700 border border-amber-100">
            <FileText className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              {t('assignments.title')}
            </h1>
            <p className="text-sm text-slate-500 mt-0.5">
              {t('assignments.subtitle')}
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-700 text-white rounded-lg text-sm font-semibold hover:bg-emerald-800 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>{t('assignments.createAssignment')}</span>
        </button>
      </div>

      {/* Assignments List Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {assignments.map((asm) => {
          const dueEth = gregorianToEthiopian(new Date(asm.dueDate));
          const dueEthFormatted = formatEthiopianDate(dueEth, locale);
          const pct = Math.round((asm.submittedCount / asm.totalStudents) * 100);

          return (
            <div
              key={asm.id}
              className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col justify-between hover:border-emerald-300 transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 font-mono">
                    {asm.subjectCode}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                      asm.status === 'ACTIVE'
                        ? 'bg-blue-50 text-blue-700'
                        : asm.status === 'GRADED'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {asm.status}
                  </span>
                </div>

                <h3 className="font-bold text-slate-900 text-base mb-1">{asm.title}</h3>
                <p className="text-xs text-slate-500 line-clamp-2 mb-3">{asm.description}</p>

                <div className="flex items-center gap-4 text-xs text-slate-600 mb-3">
                  <div className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    <span>{asm.sectionName}</span>
                  </div>
                  <div>
                    Max Score: <span className="font-bold font-mono text-slate-800">{asm.maxScore} pts</span> ({asm.weightPct}%)
                  </div>
                </div>

                {/* Progress bar */}
                <div className="space-y-1 mb-3">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Submissions</span>
                    <span className="font-semibold text-slate-700">
                      {asm.submittedCount} / {asm.totalStudents} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Bottom Card Actions */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="text-slate-400 flex items-center gap-1 text-[11px]">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Due: {dueEthFormatted}</span>
                </div>

                <button
                  onClick={() => setSelectedAssignment(asm)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg text-xs font-semibold text-slate-700 transition-colors flex items-center gap-1"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Review Submissions</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Review Submissions Modal / Drawer */}
      {selectedAssignment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono font-bold text-emerald-700">
                  {selectedAssignment.subjectCode} • {selectedAssignment.sectionName}
                </span>
                <h3 className="text-lg font-bold text-slate-900">{selectedAssignment.title}</h3>
              </div>
              <button
                onClick={() => setSelectedAssignment(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Submissions Roster */}
            <div className="p-5 overflow-y-auto space-y-3">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Student Submissions ({submissions.length} Enrolled)
              </div>

              {submissions.map((sub) => (
                <div
                  key={sub.studentId}
                  className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-bold text-slate-900 text-sm">{sub.studentName}</div>
                      <div className="text-xs text-slate-400 font-mono">{sub.admissionNumber}</div>
                    </div>

                    <span
                      className={`px-2 py-0.5 rounded text-xs font-bold ${
                        sub.status === 'ON_TIME'
                          ? 'bg-emerald-100 text-emerald-800'
                          : sub.status === 'LATE'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {sub.status}
                    </span>
                  </div>

                  {/* Grading Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2 border-t border-slate-200">
                    <div className="sm:col-span-3">
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Score (Max {selectedAssignment.maxScore})
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={selectedAssignment.maxScore}
                        step={0.5}
                        defaultValue={sub.scoreObtained ?? ''}
                        id={`score-${sub.studentId}`}
                        className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                        placeholder="Points"
                      />
                    </div>

                    <div className="sm:col-span-7">
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Qualitative Teacher Feedback
                      </label>
                      <input
                        type="text"
                        defaultValue={sub.feedback}
                        id={`feedback-${sub.studentId}`}
                        className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                        placeholder="Leave feedback on student performance..."
                      />
                    </div>

                    <div className="sm:col-span-2 flex items-end">
                      <button
                        onClick={() => {
                          const scoreInput = document.getElementById(`score-${sub.studentId}`) as HTMLInputElement;
                          const feedbackInput = document.getElementById(`feedback-${sub.studentId}`) as HTMLInputElement;
                          const score = parseFloat(scoreInput.value) || 0;
                          handleSaveMarks(sub.studentId, score, feedbackInput.value);
                        }}
                        className="w-full py-1.5 px-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-semibold shadow-xs"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Create Assignment Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50/50">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-amber-100 text-amber-800 rounded-lg">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{t('assignments.modalCreateTitle')}</h3>
                  <p className="text-xs text-slate-500">Post new coursework or homework to section</p>
                </div>
              </div>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateAssignment} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Assignment Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Homework #4: Newton's Laws of Motion"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Subject</label>
                  <select
                    value={formData.subjectCode}
                    onChange={(e) => setFormData({ ...formData, subjectCode: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
                  >
                    <option value="PHY-11-NAT">Physics (ፊዚክስ)</option>
                    <option value="MTH-11">Mathematics (ሒሳብ)</option>
                    <option value="CHM-11-NAT">Chemistry (ኬሚስትሪ)</option>
                    <option value="BIO-11-NAT">Biology (ባዮሎጂ)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Target Section</label>
                  <select
                    value={formData.sectionName}
                    onChange={(e) => setFormData({ ...formData, sectionName: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
                  >
                    <option value="Grade 11-Nat-A">Grade 11-Nat-A</option>
                    <option value="Grade 11-Nat-B">Grade 11-Nat-B</option>
                    <option value="Grade 10-A">Grade 10-A</option>
                    <option value="Grade 12-Nat-A">Grade 12-Nat-A</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Total Marks</label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={formData.maxScore}
                    onChange={(e) => setFormData({ ...formData, maxScore: parseInt(e.target.value, 10) })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono font-bold text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Due Date</label>
                  <input
                    type="date"
                    required
                    value={formData.dueDate}
                    onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Instructions & Rubric
                </label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Detail the problems, chapters, or essay format..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-700 rounded-lg text-xs font-medium hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-700 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 transition-colors shadow-sm"
                >
                  Post Assignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
