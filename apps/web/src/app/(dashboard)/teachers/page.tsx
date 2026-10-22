'use client';

import React, { useState, useMemo } from 'react';
import {
  UserCheck,
  Search,
  Plus,
  Mail,
  Phone,
  GraduationCap,
  BookOpen,
  Calendar,
  Layers,
  Award,
  CheckCircle2,
  X,
  AlertCircle,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Shield,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { cn } from '@/lib/utils';

export interface TeacherRecord {
  id: string;
  employeeNumber: string;
  fullName: string;
  fullNameAmharic: string;
  qualification: 'BACHELOR' | 'MASTER' | 'DOCTORATE';
  specialization: string; // e.g. "Physics", "Mathematics", "English Literature"
  email: string;
  phoneNumber: string;
  joiningDate: string; // YYYY-MM-DD
  assignedSubjects: { code: string; name: string; periodsPerWeek: number }[];
  assignedSections: string[];
  homeroomSection: string | null; // e.g. "Grade 10-A"
  isActive: boolean;
}

const INITIAL_TEACHERS: TeacherRecord[] = [
  {
    id: 'tch-001',
    employeeNumber: 'EMP-M2-042',
    fullName: 'Ato Mulugeta Zewde',
    fullNameAmharic: 'አቶ ሙሉጌታ ዘውዴ',
    qualification: 'MASTER',
    specialization: 'Physics & Natural Sciences',
    email: 'mulugeta.z@menelikschool.edu.et',
    phoneNumber: '+251911334455',
    joiningDate: '2019-09-01',
    assignedSubjects: [
      { code: 'PHY-11-NAT', name: 'Physics (Grade 11)', periodsPerWeek: 4 },
      { code: 'PHY-12-NAT', name: 'Physics (Grade 12)', periodsPerWeek: 5 },
    ],
    assignedSections: ['Grade 11-A', 'Grade 11-B', 'Grade 12-A'],
    homeroomSection: 'Grade 11-A',
    isActive: true,
  },
  {
    id: 'tch-002',
    employeeNumber: 'EMP-M2-058',
    fullName: 'W/ro Almaz Bekele',
    fullNameAmharic: 'ወ/ሮ አልማዝ በቀለ',
    qualification: 'BACHELOR',
    specialization: 'Mathematics',
    email: 'almaz.b@menelikschool.edu.et',
    phoneNumber: '+251922445566',
    joiningDate: '2021-02-15',
    assignedSubjects: [
      { code: 'MTH-10-GEN', name: 'Mathematics (Grade 10)', periodsPerWeek: 5 },
      { code: 'MTH-09-GEN', name: 'Mathematics (Grade 9)', periodsPerWeek: 5 },
    ],
    assignedSections: ['Grade 10-A', 'Grade 10-B', 'Grade 9-A'],
    homeroomSection: 'Grade 10-A',
    isActive: true,
  },
  {
    id: 'tch-003',
    employeeNumber: 'EMP-M2-061',
    fullName: 'Dr. Tariku Desta',
    fullNameAmharic: 'ዶ/ር ታሪኩ ደስታ',
    qualification: 'DOCTORATE',
    specialization: 'Chemistry & Biochemistry',
    email: 'tariku.d@menelikschool.edu.et',
    phoneNumber: '+251933556677',
    joiningDate: '2018-09-01',
    assignedSubjects: [
      { code: 'CHM-11-NAT', name: 'Chemistry (Grade 11)', periodsPerWeek: 4 },
      { code: 'CHM-12-NAT', name: 'Chemistry (Grade 12)', periodsPerWeek: 4 },
    ],
    assignedSections: ['Grade 11-A', 'Grade 12-B'],
    homeroomSection: null,
    isActive: true,
  },
  {
    id: 'tch-004',
    employeeNumber: 'EMP-M2-073',
    fullName: 'W/t Selamawit Tadesse',
    fullNameAmharic: 'ወ/ት ሰላማዊት ታደሰ',
    qualification: 'MASTER',
    specialization: 'History & Social Sciences',
    email: 'selamawit.t@menelikschool.edu.et',
    phoneNumber: '+251944667788',
    joiningDate: '2022-09-05',
    assignedSubjects: [
      { code: 'HST-11-SOC', name: 'History of Ethiopia & The Horn', periodsPerWeek: 3 },
      { code: 'HST-12-SOC', name: 'World History', periodsPerWeek: 4 },
    ],
    assignedSections: ['Grade 11-Social-A', 'Grade 12-Social-A'],
    homeroomSection: 'Grade 11-Social-A',
    isActive: true,
  },
  {
    id: 'tch-005',
    employeeNumber: 'EMP-M2-085',
    fullName: 'Ato Kassa Mengesha',
    fullNameAmharic: 'አቶ ካሳ መንገሻ',
    qualification: 'BACHELOR',
    specialization: 'English & Communications',
    email: 'kassa.m@menelikschool.edu.et',
    phoneNumber: '+251955778899',
    joiningDate: '2023-01-10',
    assignedSubjects: [
      { code: 'ENG-10-GEN', name: 'English (Grade 10)', periodsPerWeek: 4 },
      { code: 'ENG-11-GEN', name: 'English (Grade 11)', periodsPerWeek: 4 },
    ],
    assignedSections: ['Grade 10-C', 'Grade 11-B'],
    homeroomSection: null,
    isActive: true,
  },
];

export default function TeachersDirectoryPage() {
  const { locale, t } = useI18n();

  // State
  const [teachers, setTeachers] = useState<TeacherRecord[]>(INITIAL_TEACHERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('ALL');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 4;

  // Add Teacher Modal
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [fullName, setFullName] = useState('');
  const [fullNameAmharic, setFullNameAmharic] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [qualification, setQualification] = useState<'BACHELOR' | 'MASTER' | 'DOCTORATE'>('BACHELOR');
  const [specialization, setSpecialization] = useState('Physics');
  const [joiningDate, setJoiningDate] = useState('2024-09-01');
  const [homeroomSection, setHomeroomSection] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Toast
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);
  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Specialization filter options
  const specializations = useMemo(() => {
    const set = new Set<string>();
    teachers.forEach((t) => set.add(t.specialization.split('&')[0].trim()));
    return ['ALL', ...Array.from(set)];
  }, [teachers]);

  // Filtered Teachers
  const filteredTeachers = useMemo(() => {
    return teachers.filter((tch) => {
      if (selectedSpecialization !== 'ALL' && !tch.specialization.includes(selectedSpecialization)) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = tch.fullName.toLowerCase().includes(q) || tch.fullNameAmharic.includes(q);
        const matchesCode = tch.employeeNumber.toLowerCase().includes(q);
        const matchesSpec = tch.specialization.toLowerCase().includes(q);
        if (!matchesName && !matchesCode && !matchesSpec) return false;
      }
      return true;
    });
  }, [teachers, selectedSpecialization, searchQuery]);

  // Paginated Teachers
  const totalPages = Math.max(1, Math.ceil(filteredTeachers.length / pageSize));
  const paginatedTeachers = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredTeachers.slice(start, start + pageSize);
  }, [filteredTeachers, currentPage, pageSize]);

  // Handle Add Teacher Submit
  const handleAddTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!fullName.trim() || fullName.trim().split(' ').length < 2) {
      setFormError(locale === 'am' ? 'እባክዎ ሙሉ ስም ያስገቡ' : 'Please provide full teacher name');
      return;
    }

    const cleanPhone = phone.replace(/[\s-]/g, '');
    const ethPhoneRegex = /^(\+251|0)[97]\d{8}$/;
    if (!ethPhoneRegex.test(cleanPhone)) {
      setFormError(locale === 'am' ? 'ትክክለኛ የኢትዮጵያ ስልክ ቁጥር ያስገቡ (+2519...)' : 'Invalid Ethiopian mobile number (+2519...)');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newTeacher: TeacherRecord = {
        id: `tch-${Date.now()}`,
        employeeNumber: `EMP-M2-${String(teachers.length + 90).padStart(3, '0')}`,
        fullName: fullName.trim(),
        fullNameAmharic: fullNameAmharic.trim() || fullName.trim(),
        qualification,
        specialization: specialization.trim(),
        email: email.trim() || `${fullName.toLowerCase().replace(/\s+/g, '.')}@menelikschool.edu.et`,
        phoneNumber: cleanPhone.startsWith('0') ? '+251' + cleanPhone.substring(1) : cleanPhone,
        joiningDate: joiningDate || '2024-09-01',
        assignedSubjects: [{ code: `${specialization.substring(0, 3).toUpperCase()}-10`, name: specialization, periodsPerWeek: 4 }],
        assignedSections: homeroomSection ? [homeroomSection] : ['Grade 10-A'],
        homeroomSection: homeroomSection.trim() ? homeroomSection.trim() : null,
        isActive: true,
      };

      setTeachers([newTeacher, ...teachers]);
      setIsSubmitting(false);
      setIsAddOpen(false);

      // Reset
      setFullName('');
      setFullNameAmharic('');
      setEmail('');
      setPhone('');
      setHomeroomSection('');

      showToast(
        locale === 'am'
          ? `መምህር ${newTeacher.fullName} በመለያ ${newTeacher.employeeNumber} ተመዝግቧል`
          : `Faculty member ${newTeacher.fullName} registered with ID ${newTeacher.employeeNumber}`
      );
    }, 400);
  };

  const getQualificationBadge = (q: TeacherRecord['qualification']) => {
    switch (q) {
      case 'DOCTORATE':
        return <span className="px-2 py-0.5 rounded-md bg-purple-100 text-purple-800 text-[10px] font-bold font-mono">Ph.D. / Doctorate</span>;
      case 'MASTER':
        return <span className="px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-800 text-[10px] font-bold font-mono">M.Sc. / M.Ed.</span>;
      default:
        return <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-800 text-[10px] font-bold font-mono">B.Sc. / B.Ed.</span>;
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-900 text-white shadow-2xl border border-slate-700 animate-fade-in"
        >
          <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
          <p className="text-xs font-semibold">{toast.message}</p>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="h-2 w-2 rounded-full bg-primary-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-primary-700 font-mono">
              {locale === 'am' ? 'የመምህራን አስተዳደር' : 'Faculty & Teaching Staff'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t('teachers.title', 'Faculty & Teachers Management')}
          </h1>
          <p className="text-sm text-slate-500 mt-1 max-w-2xl">
            {t(
              'teachers.subtitle',
              'Manage certified instructors, teaching workloads, and homeroom responsibilities'
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setFormError(null);
            setIsAddOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold shadow-md shadow-primary-900/20 transition-all self-start md:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>{t('teachers.addTeacher', 'Add Faculty Member')}</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-8 relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
              <Search className="h-4 w-4" />
            </div>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder={t('teachers.searchPlaceholder', 'Search faculty by name, employee code, or subject specialization...')}
              className="w-full rounded-xl border border-slate-300 bg-slate-50/50 pl-10 pr-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 transition-all"
            />
          </div>

          <div className="md:col-span-4">
            <select
              value={selectedSpecialization}
              onChange={(e) => {
                setSelectedSpecialization(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3 py-2.5 text-xs font-semibold text-slate-800 focus:bg-white focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 transition-all cursor-pointer"
            >
              {specializations.map((spec) => (
                <option key={spec} value={spec}>
                  {spec === 'ALL' ? 'All Specializations' : spec}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
          <span>
            {t('teachers.totalFaculty', 'Total Faculty')}: <strong className="text-slate-800">{filteredTeachers.length}</strong> active instructors
          </span>
          {(searchQuery || selectedSpecialization !== 'ALL') && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedSpecialization('ALL');
                setCurrentPage(1);
              }}
              className="text-primary-700 hover:text-primary-800 font-bold underline cursor-pointer"
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Teachers Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {paginatedTeachers.map((tch) => {
          const totalPeriods = tch.assignedSubjects.reduce((acc, curr) => acc + curr.periodsPerWeek, 0);

          return (
            <div
              key={tch.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-start gap-3">
                    <div className="h-11 w-11 rounded-xl bg-primary-100 text-primary-800 font-bold flex items-center justify-center text-sm shrink-0 border border-primary-200">
                      <UserCheck className="h-5 w-5 text-primary-700" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-slate-900">
                          {tch.fullName}
                        </h3>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                          {tch.employeeNumber}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 font-medium">
                        {tch.fullNameAmharic}
                      </p>
                    </div>
                  </div>

                  {getQualificationBadge(tch.qualification)}
                </div>

                {/* Specialization & Homeroom Indicator */}
                <div className="space-y-1.5 py-2">
                  <div className="flex items-center gap-2 text-xs">
                    <Award className="h-4 w-4 text-primary-600 shrink-0" />
                    <span className="font-semibold text-slate-800">{tch.specialization}</span>
                  </div>

                  {tch.homeroomSection ? (
                    <div className="flex items-center gap-2 text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
                      <GraduationCap className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span className="font-bold">
                        {t('teachers.homeroomTeacher', 'Homeroom Advisor')}: {tch.homeroomSection}
                      </span>
                    </div>
                  ) : (
                    <div className="text-[11px] text-slate-400 italic pl-6">
                      No homeroom class assigned
                    </div>
                  )}
                </div>

                {/* Assigned Subjects & Weekly Workload */}
                <div className="mt-3 pt-3 border-t border-slate-100 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-500 text-[11px] uppercase tracking-wider font-mono">
                      {t('teachers.assignedSubjects', 'Assigned Subjects')}
                    </span>
                    <span className="text-xs font-mono font-bold text-primary-700">
                      {totalPeriods} {t('teachers.periodsPerWeek', 'Periods / Week')}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {tch.assignedSubjects.map((sub, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-100 text-slate-800 border border-slate-200"
                      >
                        <BookOpen className="h-3 w-3 text-slate-500" />
                        <span>{sub.name}</span>
                        <span className="text-slate-400 text-[10px] font-mono">({sub.periodsPerWeek}p)</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Assigned Sections */}
                <div className="mt-2.5 flex items-center gap-1.5 text-xs">
                  <span className="text-[11px] text-slate-400 font-mono">Sections:</span>
                  <div className="flex flex-wrap gap-1">
                    {tch.assignedSections.map((sec, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-primary-50 text-primary-800 font-mono"
                      >
                        {sec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Contacts */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <div className="flex items-center gap-3 font-mono text-[11px]">
                  <span className="flex items-center gap-1">
                    <Phone className="h-3 w-3 text-slate-400" />
                    <span>{tch.phoneNumber}</span>
                  </span>
                  <span className="hidden sm:flex items-center gap-1">
                    <Mail className="h-3 w-3 text-slate-400" />
                    <span className="truncate max-w-[140px]">{tch.email}</span>
                  </span>
                </div>

                <span className="text-[10px] text-slate-400 font-mono">
                  Joined: {tch.joiningDate}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      {filteredTeachers.length > 0 && (
        <div className="px-5 py-3.5 bg-white rounded-xl border border-slate-200 flex items-center justify-between text-xs text-slate-600">
          <div>
            <span>
              Page <strong className="text-slate-900">{currentPage}</strong> of <strong className="text-slate-900">{totalPages}</strong>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 font-semibold hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 font-semibold hover:bg-slate-50 disabled:opacity-40"
            >
              <span>Next</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* ADD TEACHER MODAL */}
      {isAddOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
        >
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => {
                setIsAddOpen(false);
                setFormError(null);
              }}
              className="absolute top-5 right-5 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-5">
              <div className="h-10 w-10 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center mb-3">
                <Plus className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                {t('teachers.modalAddTitle', 'Register Faculty Member')}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {t('teachers.modalAddSubtitle', 'Assign instructional specialization and qualifications')}
              </p>
            </div>

            {formError && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleAddTeacher} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t('teachers.fullName', 'Faculty Full Name')} (English) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ato Mulugeta Zewde"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full text-xs rounded-xl border border-slate-300 p-2.5 focus:border-primary-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t('teachers.fullName', 'Faculty Full Name')} (Amharic)
                </label>
                <input
                  type="text"
                  placeholder="ምሳሌ፡ አቶ ሙሉጌታ ዘውዴ"
                  value={fullNameAmharic}
                  onChange={(e) => setFullNameAmharic(e.target.value)}
                  className="w-full text-xs rounded-xl border border-slate-300 p-2.5 focus:border-primary-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t('teachers.qualification', 'Academic Qualification')} *
                  </label>
                  <select
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value as any)}
                    className="w-full text-xs rounded-xl border border-slate-300 p-2.5 focus:border-primary-500 focus:outline-none"
                  >
                    <option value="BACHELOR">B.Sc. / B.Ed. (Degree)</option>
                    <option value="MASTER">M.Sc. / M.Ed. (Masters)</option>
                    <option value="DOCTORATE">Ph.D. (Doctorate)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t('teachers.specialization', 'Specialization')} *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Physics, Biology"
                    value={specialization}
                    onChange={(e) => setSpecialization(e.target.value)}
                    className="w-full text-xs rounded-xl border border-slate-300 p-2.5 focus:border-primary-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t('teachers.phone', 'Phone Number')} *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+251 9..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full text-xs font-mono rounded-xl border border-slate-300 p-2.5 focus:border-primary-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t('teachers.email', 'Email Address')}
                  </label>
                  <input
                    type="email"
                    placeholder="faculty@menelikschool.edu.et"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-xs rounded-xl border border-slate-300 p-2.5 focus:border-primary-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t('teachers.homeroomSection', 'Homeroom Class (Optional)')}
                </label>
                <input
                  type="text"
                  placeholder="e.g. Grade 11-A"
                  value={homeroomSection}
                  onChange={(e) => setHomeroomSection(e.target.value)}
                  className="w-full text-xs rounded-xl border border-slate-300 p-2.5 focus:border-primary-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  {t('common.cancel', 'Cancel')}
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold shadow-md shadow-primary-900/20 disabled:opacity-50"
                >
                  {isSubmitting ? t('common.loading', 'Registering...') : t('teachers.addTeacher', 'Add Faculty Member')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
