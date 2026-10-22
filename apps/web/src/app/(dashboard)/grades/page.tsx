'use client';

import React, { useState } from 'react';
import {
  Award,
  Layers,
  FileCheck,
  CheckCircle2,
  Lock,
  Unlock,
  Printer,
  Share2,
  TrendingUp,
  Download,
  AlertCircle,
  Search,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';

interface StudentGradeRecord {
  id: string;
  admissionNumber: string;
  fullName: string;
  fullNameAmharic: string;
  quiz: number;
  homework: number;
  midExam: number;
  project: number;
  finalExam: number;
  conduct: string;
}

const INITIAL_GRADES: StudentGradeRecord[] = [
  {
    id: 'stu-01',
    admissionNumber: 'ADM/2017/001',
    fullName: 'Yonas Taye Kebede',
    fullNameAmharic: 'ዮናስ ታየ ከበደ',
    quiz: 9.5,
    homework: 9.5,
    midExam: 28.5,
    project: 9.5,
    finalExam: 37.0,
    conduct: 'A',
  },
  {
    id: 'stu-02',
    admissionNumber: 'ADM/2017/002',
    fullName: 'Bethlehem Haile Wolde',
    fullNameAmharic: 'ቤተልሔም ኃይሌ ወልዴ',
    quiz: 10.0,
    homework: 10.0,
    midExam: 29.0,
    project: 10.0,
    finalExam: 39.0,
    conduct: 'A',
  },
  {
    id: 'stu-03',
    admissionNumber: 'ADM/2017/003',
    fullName: 'Kassahun Desta Mengistu',
    fullNameAmharic: 'ካሳሁን ደስታ መንግስቱ',
    quiz: 7.5,
    homework: 8.0,
    midExam: 22.0,
    project: 8.5,
    finalExam: 29.5,
    conduct: 'B',
  },
  {
    id: 'stu-04',
    admissionNumber: 'ADM/2017/004',
    fullName: 'Meron Alemayehu Tadesse',
    fullNameAmharic: 'ሜሮን አለማየሁ ታደሰ',
    quiz: 9.0,
    homework: 9.0,
    midExam: 27.0,
    project: 9.0,
    finalExam: 36.5,
    conduct: 'A',
  },
  {
    id: 'stu-05',
    admissionNumber: 'ADM/2017/005',
    fullName: 'Dawit Solomon Berhanu',
    fullNameAmharic: 'ዳዊት ሰለሞን በርሀኑ',
    quiz: 6.5,
    homework: 7.0,
    midExam: 19.0,
    project: 7.5,
    finalExam: 25.0,
    conduct: 'B',
  },
];

function calculateGrade(total: number): string {
  if (total >= 90) return 'A+';
  if (total >= 85) return 'A';
  if (total >= 80) return 'A-';
  if (total >= 75) return 'B+';
  if (total >= 70) return 'B';
  if (total >= 65) return 'C+';
  if (total >= 60) return 'C';
  if (total >= 50) return 'D';
  return 'F';
}

export default function GradesPage() {
  const { t } = useI18n();

  const [selectedSection, setSelectedSection] = useState('11-NAT-A');
  const [selectedSubject, setSelectedSubject] = useState('PHY-11-NAT');
  const [selectedTerm, setSelectedTerm] = useState('SEM-1');
  const [isLocked, setIsLocked] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Compute totals, letter grades, and ranks
  const computedStudents = React.useMemo(() => {
    const scored = INITIAL_GRADES.map((stu) => {
      const total = stu.quiz + stu.homework + stu.midExam + stu.project + stu.finalExam;
      return {
        ...stu,
        totalScore: total,
        gradeLetter: calculateGrade(total),
      };
    });

    // Sort descending by totalScore to compute ranks
    scored.sort((a, b) => b.totalScore - a.totalScore);

    return scored.map((stu, index) => ({
      ...stu,
      rank: index + 1,
    }));
  }, []);

  const filteredStudents = React.useMemo(() => {
    const q = searchQuery.toLowerCase();
    return computedStudents.filter(
      (s) =>
        s.fullName.toLowerCase().includes(q) ||
        s.fullNameAmharic.includes(q) ||
        s.admissionNumber.toLowerCase().includes(q),
    );
  }, [computedStudents, searchQuery]);

  const handleToggleLock = () => {
    const next = !isLocked;
    setIsLocked(next);
    setToastMessage(next ? 'Assessment marks successfully locked against edits' : 'Assessment marks unlocked for grading');
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleGenerateReportCards = () => {
    setToastMessage(t('grades.reportsGenerated'));
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handlePublish = () => {
    setToastMessage('Report cards published to Parent and Student portals');
    setTimeout(() => setToastMessage(null), 3500);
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
          <div className="p-3 bg-purple-50 rounded-xl text-purple-700 border border-purple-100">
            <Award className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              {t('grades.title')}
            </h1>
            <p className="text-sm text-slate-500 mt-0.5">
              {t('grades.subtitle')}
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={handleToggleLock}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition-all ${
              isLocked
                ? 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            {isLocked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
            <span>{isLocked ? t('grades.locked') : t('grades.unlocked')}</span>
          </button>

          <button
            onClick={handleGenerateReportCards}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-700 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 transition-colors shadow-sm"
          >
            <FileCheck className="w-3.5 h-3.5" />
            <span>{t('grades.generateReportCards')}</span>
          </button>

          <button
            onClick={handlePublish}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-700 text-white rounded-lg text-xs font-semibold hover:bg-blue-800 transition-colors shadow-sm"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{t('grades.publishReportCards')}</span>
          </button>
        </div>
      </div>

      {/* Selectors Bar */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            {t('grades.selectSection')}
          </label>
          <select
            value={selectedSection}
            onChange={(e) => setSelectedSection(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            <option value="11-NAT-A">Grade 11 - Natural Science A</option>
            <option value="11-SOC-A">Grade 11 - Social Science A</option>
            <option value="10-A">Grade 10 - Section A</option>
            <option value="12-NAT-A">Grade 12 - Natural Science A</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            {t('grades.selectSubject')}
          </label>
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            <option value="PHY-11-NAT">PHY-11-NAT: Physics (ፊዚክስ)</option>
            <option value="MTH-11">MTH-11: Mathematics (ሒሳብ)</option>
            <option value="CHM-11-NAT">CHM-11-NAT: Chemistry (ኬሚስትሪ)</option>
            <option value="BIO-11-NAT">BIO-11-NAT: Biology (ባዮሎጂ)</option>
            <option value="ENG-11">ENG-11: English (እንግሊዝኛ)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            {t('grades.selectTerm')}
          </label>
          <select
            value={selectedTerm}
            onChange={(e) => setSelectedTerm(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            <option value="SEM-1">Semester 1 / 1ኛ ሴሚስተር (Active)</option>
            <option value="SEM-2">Semester 2 / 2ኛ ሴሚስተር (Upcoming)</option>
          </select>
        </div>
      </div>

      {/* Assessment Weights Breakdown Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs text-center">
          <div className="text-[11px] text-slate-500 font-medium">Quizzes</div>
          <div className="text-base font-bold text-slate-900 font-mono mt-0.5">10%</div>
          <div className="text-[10px] text-slate-400">Max 10 pts</div>
        </div>
        <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs text-center">
          <div className="text-[11px] text-slate-500 font-medium">Homework</div>
          <div className="text-base font-bold text-slate-900 font-mono mt-0.5">10%</div>
          <div className="text-[10px] text-slate-400">Max 10 pts</div>
        </div>
        <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs text-center">
          <div className="text-[11px] text-slate-500 font-medium">Mid-Exam</div>
          <div className="text-base font-bold text-blue-700 font-mono mt-0.5">30%</div>
          <div className="text-[10px] text-blue-500">Max 30 pts</div>
        </div>
        <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs text-center">
          <div className="text-[11px] text-slate-500 font-medium">Lab Project</div>
          <div className="text-base font-bold text-slate-900 font-mono mt-0.5">10%</div>
          <div className="text-[10px] text-slate-400">Max 10 pts</div>
        </div>
        <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs text-center">
          <div className="text-[11px] text-slate-500 font-medium">Final Exam</div>
          <div className="text-base font-bold text-emerald-700 font-mono mt-0.5">40%</div>
          <div className="text-[10px] text-emerald-600">Max 40 pts</div>
        </div>
      </div>

      {/* Grades Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex items-center justify-between">
          <div className="relative w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search student..."
              className="w-full pl-9 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>

          <div className="text-xs text-slate-500">
            Section Average: <span className="font-bold text-emerald-700 font-mono">81.6%</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                <th className="py-3 px-3 text-center w-12">{t('grades.rank')}</th>
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-3 text-center">Quiz (10)</th>
                <th className="py-3 px-3 text-center">HW (10)</th>
                <th className="py-3 px-3 text-center">Mid (30)</th>
                <th className="py-3 px-3 text-center">Proj (10)</th>
                <th className="py-3 px-3 text-center">Final (40)</th>
                <th className="py-3 px-3 text-center font-bold text-slate-900">{t('grades.totalScore')}</th>
                <th className="py-3 px-3 text-center">{t('grades.gradeLetter')}</th>
                <th className="py-3 px-3 text-center">{t('grades.conduct')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              {filteredStudents.map((stu) => (
                <tr key={stu.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3 px-3 text-center font-mono font-bold text-xs text-slate-700">
                    {stu.rank === 1 ? (
                      <span className="p-1 bg-amber-100 text-amber-800 rounded font-bold">🥇 1</span>
                    ) : stu.rank === 2 ? (
                      <span className="p-1 bg-slate-100 text-slate-700 rounded font-bold">🥈 2</span>
                    ) : stu.rank === 3 ? (
                      <span className="p-1 bg-amber-50 text-amber-900 rounded font-bold">🥉 3</span>
                    ) : (
                      `#${stu.rank}`
                    )}
                  </td>

                  <td className="py-3 px-4">
                    <div className="font-semibold text-slate-900">{stu.fullName}</div>
                    <div className="text-xs text-emerald-800 font-medium">{stu.fullNameAmharic}</div>
                    <div className="text-[11px] text-slate-400 font-mono">{stu.admissionNumber}</div>
                  </td>

                  <td className="py-3 px-3 text-center font-mono text-xs text-slate-700">
                    {stu.quiz.toFixed(1)}
                  </td>

                  <td className="py-3 px-3 text-center font-mono text-xs text-slate-700">
                    {stu.homework.toFixed(1)}
                  </td>

                  <td className="py-3 px-3 text-center font-mono text-xs font-semibold text-blue-700">
                    {stu.midExam.toFixed(1)}
                  </td>

                  <td className="py-3 px-3 text-center font-mono text-xs text-slate-700">
                    {stu.project.toFixed(1)}
                  </td>

                  <td className="py-3 px-3 text-center font-mono text-xs font-semibold text-emerald-700">
                    {stu.finalExam.toFixed(1)}
                  </td>

                  <td className="py-3 px-3 text-center font-mono font-bold text-slate-900">
                    {stu.totalScore.toFixed(1)}%
                  </td>

                  <td className="py-3 px-3 text-center">
                    <span
                      className={`inline-flex px-2 py-0.5 rounded text-xs font-bold ${
                        stu.gradeLetter.startsWith('A')
                          ? 'bg-emerald-100 text-emerald-800'
                          : stu.gradeLetter.startsWith('B')
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {stu.gradeLetter}
                    </span>
                  </td>

                  <td className="py-3 px-3 text-center font-bold text-xs text-slate-600">
                    {stu.conduct}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
