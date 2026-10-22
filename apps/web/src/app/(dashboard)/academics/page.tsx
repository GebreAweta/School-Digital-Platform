'use client';

import React, { useState } from 'react';
import {
  GraduationCap,
  Layers,
  BookOpen,
  Building2,
  Users,
  Clock,
  Sparkles,
  ChevronRight,
  Plus,
  CheckCircle2,
  AlertCircle,
  FileText,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { AcademicStream } from '@edunexus/shared';
import { cn } from '@/lib/utils';

export interface GradeLevelInfo {
  levelNumber: number;
  nameEn: string;
  nameAm: string;
  stream: AcademicStream;
  streamLabelEn: string;
  streamLabelAm: string;
  totalSections: number;
  totalStudents: number;
}

export interface SectionInfo {
  id: string;
  name: string;
  gradeLevelName: string;
  stream: AcademicStream;
  campusName: string;
  currentEnrollment: number;
  capacity: number;
  homeroomTeacherName: string;
  homeroomTeacherAmharic: string;
  roomNumber: string;
}

export interface SubjectInfo {
  id: string;
  code: string;
  nameEn: string;
  nameAm: string;
  gradeLevel: string;
  stream: AcademicStream;
  periodsPerWeek: number;
  isElective: boolean;
}

const INITIAL_GRADES: GradeLevelInfo[] = [
  {
    levelNumber: 9,
    nameEn: 'Grade 9',
    nameAm: '9ኛ ክፍል',
    stream: AcademicStream.GENERAL,
    streamLabelEn: 'General Secondary Stream',
    streamLabelAm: 'አጠቃላይ የሁለተኛ ደረጃ ዘርፍ',
    totalSections: 8,
    totalStudents: 385,
  },
  {
    levelNumber: 10,
    nameEn: 'Grade 10',
    nameAm: '10ኛ ክፍል',
    stream: AcademicStream.GENERAL,
    streamLabelEn: 'General Secondary Stream',
    streamLabelAm: 'አጠቃላይ የሁለተኛ ደረጃ ዘርፍ',
    totalSections: 8,
    totalStudents: 392,
  },
  {
    levelNumber: 11,
    nameEn: 'Grade 11 Natural',
    nameAm: '11ኛ ክፍል (ተፈጥሮ ሳይንስ)',
    stream: AcademicStream.NATURAL_SCIENCE,
    streamLabelEn: 'Natural Science Preparatory Stream',
    streamLabelAm: 'የተፈጥሮ ሳይንስ መሰናዶ ዘርፍ',
    totalSections: 5,
    totalStudents: 245,
  },
  {
    levelNumber: 11,
    nameEn: 'Grade 11 Social',
    nameAm: '11ኛ ክፍል (ማህበራዊ ሳይንስ)',
    stream: AcademicStream.SOCIAL_SCIENCE,
    streamLabelEn: 'Social Science Preparatory Stream',
    streamLabelAm: 'የማህበራዊ ሳይንስ መሰናዶ ዘርፍ',
    totalSections: 3,
    totalStudents: 142,
  },
  {
    levelNumber: 12,
    nameEn: 'Grade 12 Natural',
    nameAm: '12ኛ ክፍል (ተፈጥሮ ሳይንስ)',
    stream: AcademicStream.NATURAL_SCIENCE,
    streamLabelEn: 'Natural Science Preparatory Stream',
    streamLabelAm: 'የተፈጥሮ ሳይንስ መሰናዶ ዘርፍ',
    totalSections: 4,
    totalStudents: 198,
  },
  {
    levelNumber: 12,
    nameEn: 'Grade 12 Social',
    nameAm: '12ኛ ክፍል (ማህበራዊ ሳይንስ)',
    stream: AcademicStream.SOCIAL_SCIENCE,
    streamLabelEn: 'Social Science Preparatory Stream',
    streamLabelAm: 'የማህበራዊ ሳይንስ መሰናዶ ዘርፍ',
    totalSections: 2,
    totalStudents: 98,
  },
];

const INITIAL_SECTIONS: SectionInfo[] = [
  {
    id: 'sec-10a',
    name: 'Section 10-A',
    gradeLevelName: 'Grade 10',
    stream: AcademicStream.GENERAL,
    campusName: 'Main Preparatory Campus',
    currentEnrollment: 48,
    capacity: 50,
    homeroomTeacherName: 'W/ro Almaz Bekele',
    homeroomTeacherAmharic: 'ወ/ሮ አልማዝ በቀለ',
    roomNumber: 'Room 204',
  },
  {
    id: 'sec-10b',
    name: 'Section 10-B',
    gradeLevelName: 'Grade 10',
    stream: AcademicStream.GENERAL,
    campusName: 'Main Preparatory Campus',
    currentEnrollment: 50,
    capacity: 50,
    homeroomTeacherName: 'Ato Kassa Mengesha',
    homeroomTeacherAmharic: 'አቶ ካሳ መንገሻ',
    roomNumber: 'Room 205',
  },
  {
    id: 'sec-11nat-a',
    name: 'Section 11-Natural-A',
    gradeLevelName: 'Grade 11 Natural',
    stream: AcademicStream.NATURAL_SCIENCE,
    campusName: 'Main Preparatory Campus',
    currentEnrollment: 47,
    capacity: 50,
    homeroomTeacherName: 'Ato Mulugeta Zewde',
    homeroomTeacherAmharic: 'አቶ ሙሉጌታ ዘውዴ',
    roomNumber: 'Room 301',
  },
  {
    id: 'sec-11soc-a',
    name: 'Section 11-Social-A',
    gradeLevelName: 'Grade 11 Social',
    stream: AcademicStream.SOCIAL_SCIENCE,
    campusName: 'Jan Meda Secondary Campus',
    currentEnrollment: 46,
    capacity: 50,
    homeroomTeacherName: 'W/t Selamawit Tadesse',
    homeroomTeacherAmharic: 'ወ/ት ሰላማዊት ታደሰ',
    roomNumber: 'Room 102',
  },
  {
    id: 'sec-12nat-a',
    name: 'Section 12-Natural-A',
    gradeLevelName: 'Grade 12 Natural',
    stream: AcademicStream.NATURAL_SCIENCE,
    campusName: 'Main Preparatory Campus',
    currentEnrollment: 49,
    capacity: 50,
    homeroomTeacherName: 'Dr. Tariku Desta',
    homeroomTeacherAmharic: 'ዶ/ር ታሪኩ ደስታ',
    roomNumber: 'Room 305',
  },
  {
    id: 'sec-12soc-a',
    name: 'Section 12-Social-A',
    gradeLevelName: 'Grade 12 Social',
    stream: AcademicStream.SOCIAL_SCIENCE,
    campusName: 'Jan Meda Secondary Campus',
    currentEnrollment: 44,
    capacity: 50,
    homeroomTeacherName: 'Ato Chala Beyene',
    homeroomTeacherAmharic: 'አቶ ጫላ በየነ',
    roomNumber: 'Room 108',
  },
];

const INITIAL_SUBJECTS: SubjectInfo[] = [
  {
    id: 'sub-001',
    code: 'MTH-10',
    nameEn: 'Mathematics',
    nameAm: 'ሒሳብ',
    gradeLevel: 'Grade 10',
    stream: AcademicStream.GENERAL,
    periodsPerWeek: 5,
    isElective: false,
  },
  {
    id: 'sub-002',
    code: 'PHY-11-NAT',
    nameEn: 'Physics',
    nameAm: 'ፊዚክስ',
    gradeLevel: 'Grade 11 Natural',
    stream: AcademicStream.NATURAL_SCIENCE,
    periodsPerWeek: 4,
    isElective: false,
  },
  {
    id: 'sub-003',
    code: 'CHM-11-NAT',
    nameEn: 'Chemistry',
    nameAm: 'ኬሚስትሪ',
    gradeLevel: 'Grade 11 Natural',
    stream: AcademicStream.NATURAL_SCIENCE,
    periodsPerWeek: 4,
    isElective: false,
  },
  {
    id: 'sub-004',
    code: 'BIO-11-NAT',
    nameEn: 'Biology',
    nameAm: 'ስነ-ህይወት',
    gradeLevel: 'Grade 11 Natural',
    stream: AcademicStream.NATURAL_SCIENCE,
    periodsPerWeek: 4,
    isElective: false,
  },
  {
    id: 'sub-005',
    code: 'HST-11-SOC',
    nameEn: 'History of Ethiopia & The Horn',
    nameAm: 'የኢትዮጵያ እና የቀንድ ታሪክ',
    gradeLevel: 'Grade 11 Social',
    stream: AcademicStream.SOCIAL_SCIENCE,
    periodsPerWeek: 4,
    isElective: false,
  },
  {
    id: 'sub-006',
    code: 'GEO-11-SOC',
    nameEn: 'Geography & Environmental Studies',
    nameAm: 'ጂኦግራፊ እና አካባቢ ጥናት',
    gradeLevel: 'Grade 11 Social',
    stream: AcademicStream.SOCIAL_SCIENCE,
    periodsPerWeek: 4,
    isElective: false,
  },
  {
    id: 'sub-007',
    code: 'ENG-10',
    nameEn: 'English Language & Literature',
    nameAm: 'እንግሊዝኛ ቋንቋ',
    gradeLevel: 'Grade 10',
    stream: AcademicStream.GENERAL,
    periodsPerWeek: 4,
    isElective: false,
  },
  {
    id: 'sub-008',
    code: 'AMH-10',
    nameEn: 'Amharic Language & Literature',
    nameAm: 'አማርኛ ቋንቋ እና ስነ-ጽሑፍ',
    gradeLevel: 'Grade 10',
    stream: AcademicStream.GENERAL,
    periodsPerWeek: 3,
    isElective: false,
  },
  {
    id: 'sub-009',
    code: 'ICT-11',
    nameEn: 'Information Technology & Computing',
    nameAm: 'ኢንፎርሜሽን ቴክኖሎጂ (ICT)',
    gradeLevel: 'Grade 11 Natural',
    stream: AcademicStream.NATURAL_SCIENCE,
    periodsPerWeek: 3,
    isElective: false,
  },
  {
    id: 'sub-010',
    code: 'ECN-12-SOC',
    nameEn: 'Economics',
    nameAm: 'ኢኮኖሚክስ',
    gradeLevel: 'Grade 12 Social',
    stream: AcademicStream.SOCIAL_SCIENCE,
    periodsPerWeek: 4,
    isElective: false,
  },
];

export default function AcademicStructurePage() {
  const { locale, t } = useI18n();
  const [activeTab, setActiveTab] = useState<'grades' | 'sections' | 'subjects'>('grades');

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="h-2 w-2 rounded-full bg-primary-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-primary-700 font-mono">
              {locale === 'am' ? 'የትምህርት መዋቅር' : 'Academic Structure & Curriculum'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t('academics.title', 'Academic Structure & Curriculum')}
          </h1>
          <p className="text-sm text-slate-500 mt-1 max-w-2xl">
            {t(
              'academics.subtitle',
              'Manage grades, streams, section capacities, and national curriculum subjects'
            )}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-lg bg-primary-50 text-primary-800 border border-primary-200 text-xs font-bold font-mono">
            Grades 9–12 • MoE Curriculum
          </span>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-2 border-b border-slate-200">
        <button
          type="button"
          onClick={() => setActiveTab('grades')}
          className={cn(
            'flex items-center gap-2 px-4 py-2.5 text-xs font-bold border-b-2 transition-all',
            activeTab === 'grades'
              ? 'border-primary-600 text-primary-800 bg-primary-50/50 rounded-t-xl'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          )}
        >
          <GraduationCap className="h-4 w-4" />
          <span>{t('academics.tabGrades', 'Grades & Streams')}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('sections')}
          className={cn(
            'flex items-center gap-2 px-4 py-2.5 text-xs font-bold border-b-2 transition-all',
            activeTab === 'sections'
              ? 'border-primary-600 text-primary-800 bg-primary-50/50 rounded-t-xl'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          )}
        >
          <Layers className="h-4 w-4" />
          <span>{t('academics.tabSections', 'Sections & Homerooms')}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('subjects')}
          className={cn(
            'flex items-center gap-2 px-4 py-2.5 text-xs font-bold border-b-2 transition-all',
            activeTab === 'subjects'
              ? 'border-primary-600 text-primary-800 bg-primary-50/50 rounded-t-xl'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          )}
        >
          <BookOpen className="h-4 w-4" />
          <span>{t('academics.tabSubjects', 'Subjects & Weekly Periods')}</span>
        </button>
      </div>

      {/* TAB 1: GRADES & STREAMS */}
      {activeTab === 'grades' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-gradient-to-r from-primary-900 via-primary-800 to-slate-900 text-white shadow-md">
            <h3 className="text-base font-extrabold flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-accent-300" />
              <span>National Secondary & Preparatory Curriculum Structure</span>
            </h3>
            <p className="text-xs text-primary-100 mt-1 max-w-2xl">
              Grades 9 and 10 provide General Secondary Education. At Grade 11, learners stream into either Natural Science or Social Science disciplines aligned with national entrance examination frameworks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {INITIAL_GRADES.map((grade, idx) => {
              const isNatural = grade.stream === AcademicStream.NATURAL_SCIENCE;
              const isSocial = grade.stream === AcademicStream.SOCIAL_SCIENCE;

              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="h-7 w-7 rounded-lg bg-primary-100 text-primary-800 font-black text-xs flex items-center justify-center font-mono">
                        {grade.levelNumber}
                      </span>

                      <span
                        className={cn(
                          'text-[10px] font-bold px-2 py-0.5 rounded-full font-mono',
                          isNatural
                            ? 'bg-blue-100 text-blue-800'
                            : isSocial
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-emerald-100 text-emerald-800'
                        )}
                      >
                        {grade.stream}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-slate-900">
                      {grade.nameEn}
                    </h4>
                    <p className="text-xs text-slate-500 font-medium">
                      {grade.nameAm}
                    </p>

                    <p className="text-[11px] text-slate-400 mt-2">
                      {locale === 'am' ? grade.streamLabelAm : grade.streamLabelEn}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs font-mono">
                    <div className="bg-slate-50 p-2 rounded-lg">
                      <span className="text-[10px] text-slate-400 block uppercase">Sections</span>
                      <span className="font-extrabold text-slate-800">{grade.totalSections} Classrooms</span>
                    </div>
                    <div className="bg-slate-50 p-2 rounded-lg">
                      <span className="text-[10px] text-slate-400 block uppercase">Enrolled</span>
                      <span className="font-extrabold text-primary-700">{grade.totalStudents} Learners</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: SECTIONS MANAGEMENT */}
      {activeTab === 'sections' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {INITIAL_SECTIONS.map((sec) => {
              const occupancyRate = Math.round((sec.currentEnrollment / sec.capacity) * 100);
              const isFull = sec.currentEnrollment >= sec.capacity;

              return (
                <div
                  key={sec.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <h4 className="text-base font-bold text-slate-900">{sec.name}</h4>
                        <p className="text-xs text-slate-500">{sec.gradeLevelName}</p>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                        {sec.roomNumber}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-400 flex items-center gap-1 mb-3">
                      <Building2 className="h-3.5 w-3.5 text-slate-400" />
                      <span>{sec.campusName}</span>
                    </p>

                    {/* Capacity Progress Meter */}
                    <div className="space-y-1.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="flex items-center justify-between text-xs font-mono font-bold">
                        <span className="text-slate-600">Capacity Meter</span>
                        <span className={cn(isFull ? 'text-rose-600' : 'text-primary-700')}>
                          {sec.currentEnrollment} / {sec.capacity} ({occupancyRate}%)
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className={cn(
                            'h-full rounded-full transition-all',
                            isFull ? 'bg-rose-500' : occupancyRate > 90 ? 'bg-amber-500' : 'bg-primary-600'
                          )}
                          style={{ width: `${Math.min(100, occupancyRate)}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Homeroom Teacher */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-mono block">
                        Homeroom Advisor
                      </span>
                      <span className="font-bold text-slate-800">
                        {locale === 'am' ? sec.homeroomTeacherAmharic : sec.homeroomTeacherName}
                      </span>
                    </div>
                    <span className="text-primary-700 font-bold hover:underline cursor-pointer">
                      Roster &rarr;
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: SUBJECTS ROSTER & PERIODS */}
      {activeTab === 'subjects' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 font-mono">
                  <th scope="col" className="px-5 py-3.5">
                    {t('academics.subjectCode', 'Code')}
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    {t('academics.subjectName', 'Subject Name')}
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    {t('academics.subjectNameAm', 'Amharic Name')}
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Grade & Stream
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-right">
                    {t('academics.weeklyPeriods', 'Periods / Week')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                {INITIAL_SUBJECTS.map((sub) => (
                  <tr key={sub.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="px-5 py-3.5 font-mono font-bold text-primary-800">
                      {sub.code}
                    </td>
                    <td className="px-4 py-3.5 font-bold text-slate-900">
                      {sub.nameEn}
                    </td>
                    <td className="px-4 py-3.5 text-slate-600 font-medium">
                      {sub.nameAm}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono">
                        {sub.gradeLevel}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono font-extrabold text-primary-700">
                      {sub.periodsPerWeek} periods
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
