'use client';

import React, { useState, useMemo } from 'react';
import {
  Users,
  Search,
  Link as LinkIcon,
  Phone,
  Mail,
  GraduationCap,
  ShieldCheck,
  CreditCard,
  CheckCircle2,
  X,
  AlertCircle,
  Plus,
  UserCheck,
  Building2,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { cn } from '@/lib/utils';

export interface LinkedChild {
  studentId: string;
  fullName: string;
  fullNameAmharic: string;
  admissionNumber: string;
  gradeLevel: string;
  section: string;
  relationship: 'FATHER' | 'MOTHER' | 'LEGAL_GUARDIAN';
  hasFinancialCustody: boolean;
  isPrimaryContact: boolean;
}

export interface ParentRecord {
  id: string;
  fullName: string;
  fullNameAmharic: string;
  phoneNumber: string;
  email: string | null;
  occupation: string | null;
  address: string;
  children: LinkedChild[];
}

const INITIAL_PARENTS: ParentRecord[] = [
  {
    id: 'prt-001',
    fullName: 'Ato Bikila Worku Tessema',
    fullNameAmharic: 'አቶ ቢቂላ ወርቁ ተሰማ',
    phoneNumber: '+251911445566',
    email: 'bikila.w@gmail.com',
    occupation: 'Civil Engineer',
    address: 'Arada Sub-City, Woreda 03, Addis Ababa',
    children: [
      {
        studentId: 'stu-001',
        fullName: 'Abebe Bikila Worku',
        fullNameAmharic: 'አበበ ቢቂላ ወርቁ',
        admissionNumber: 'ADM/2017/001',
        gradeLevel: 'Grade 11 Natural',
        section: 'Section A',
        relationship: 'FATHER',
        hasFinancialCustody: true,
        isPrimaryContact: true,
      },
    ],
  },
  {
    id: 'prt-002',
    fullName: 'W/ro Tigist Assefa Lemma',
    fullNameAmharic: 'ወ/ሮ ትዕግስት አሰፋ ለማ',
    phoneNumber: '+251922556677',
    email: 'tigist.assefa@gmail.com',
    occupation: 'Senior Accountant',
    address: 'Gulele Sub-City, Woreda 05, Addis Ababa',
    children: [
      {
        studentId: 'stu-002',
        fullName: 'Sara Haile Gebreselassie',
        fullNameAmharic: 'ሳራ ኃይሌ ገብረስላሴ',
        admissionNumber: 'ADM/2017/002',
        gradeLevel: 'Grade 11 Social',
        section: 'Section B',
        relationship: 'MOTHER',
        hasFinancialCustody: true,
        isPrimaryContact: true,
      },
    ],
  },
  {
    id: 'prt-003',
    fullName: 'Ato Mulugeta Kassa Alemu',
    fullNameAmharic: 'አቶ ሙሉጌታ ካሳ አለሙ',
    phoneNumber: '+251933667788',
    email: null,
    occupation: 'Merchant',
    address: 'Piazza, Arada, Addis Ababa',
    children: [
      {
        studentId: 'stu-003',
        fullName: 'Tadesse Mulugeta Kassa',
        fullNameAmharic: 'ታደሰ ሙሉጌታ ካሳ',
        admissionNumber: 'ADM/2017/003',
        gradeLevel: 'Grade 10',
        section: 'Section A',
        relationship: 'FATHER',
        hasFinancialCustody: true,
        isPrimaryContact: true,
      },
    ],
  },
  {
    id: 'prt-004',
    fullName: 'Dr. Getachew Desta Belay',
    fullNameAmharic: 'ዶ/ር ጌታቸው ደስታ በላይ',
    phoneNumber: '+251944778899',
    email: 'dr.getachew.desta@gmail.com',
    occupation: 'Physician',
    address: 'Jan Meda, Arada, Addis Ababa',
    children: [
      {
        studentId: 'stu-004',
        fullName: 'Helen Getachew Desta',
        fullNameAmharic: 'ሔለን ጌታቸው ደስታ',
        admissionNumber: 'ADM/2017/004',
        gradeLevel: 'Grade 12 Natural',
        section: 'Section C',
        relationship: 'LEGAL_GUARDIAN',
        hasFinancialCustody: true,
        isPrimaryContact: true,
      },
    ],
  },
];

export default function ParentsDirectoryPage() {
  const { locale, t } = useI18n();

  // State
  const [parents, setParents] = useState<ParentRecord[]>(INITIAL_PARENTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 4;

  // "Link Child" Modal State
  const [isLinkOpen, setIsLinkOpen] = useState(false);
  const [targetParentId, setTargetParentId] = useState<string>('');
  const [studentName, setStudentName] = useState('');
  const [admissionNumber, setAdmissionNumber] = useState('');
  const [gradeLevel, setGradeLevel] = useState('Grade 10');
  const [section, setSection] = useState('Section A');
  const [relationship, setRelationship] = useState<'FATHER' | 'MOTHER' | 'LEGAL_GUARDIAN'>('FATHER');
  const [hasFinancialCustody, setHasFinancialCustody] = useState(true);
  const [isPrimaryContact, setIsPrimaryContact] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Toast
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);
  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Filtered Parents
  const filteredParents = useMemo(() => {
    return parents.filter((p) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = p.fullName.toLowerCase().includes(q) || p.fullNameAmharic.includes(q);
        const matchesPhone = p.phoneNumber.includes(q);
        const matchesChild = p.children.some(
          (c) =>
            c.fullName.toLowerCase().includes(q) ||
            c.fullNameAmharic.includes(q) ||
            c.admissionNumber.toLowerCase().includes(q)
        );
        if (!matchesName && !matchesPhone && !matchesChild) return false;
      }
      return true;
    });
  }, [parents, searchQuery]);

  // Paginated Parents
  const totalPages = Math.max(1, Math.ceil(filteredParents.length / pageSize));
  const paginatedParents = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredParents.slice(start, start + pageSize);
  }, [filteredParents, currentPage, pageSize]);

  // Handle Link Child Submit
  const handleLinkChild = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!targetParentId) {
      setFormError(locale === 'am' ? 'እባክዎ ወላጅ ይምረጡ' : 'Please select a parent profile');
      return;
    }
    if (!studentName.trim()) {
      setFormError(locale === 'am' ? 'እባክዎ የተማሪውን ሙሉ ስም ያስገቡ' : 'Please enter student full name');
      return;
    }
    if (!admissionNumber.trim() || !admissionNumber.includes('ADM/')) {
      setFormError(locale === 'am' ? 'ትክክለኛ የመግቢያ ቁጥር (ADM/2017/...) ያስገቡ' : 'Please enter valid admission number (ADM/2017/...)');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newChild: LinkedChild = {
        studentId: `stu-${Date.now()}`,
        fullName: studentName.trim(),
        fullNameAmharic: studentName.trim(),
        admissionNumber: admissionNumber.trim().toUpperCase(),
        gradeLevel,
        section,
        relationship,
        hasFinancialCustody,
        isPrimaryContact,
      };

      setParents((prev) =>
        prev.map((p) => {
          if (p.id === targetParentId) {
            return {
              ...p,
              children: [...p.children, newChild],
            };
          }
          return p;
        })
      );

      setIsSubmitting(false);
      setIsLinkOpen(false);

      // Reset
      setStudentName('');
      setAdmissionNumber('');

      showToast(
        locale === 'am'
          ? `ተማሪ ${newChild.fullName} ከወላጅ መገለጫ ጋር ተያይዟል`
          : `Student ${newChild.fullName} successfully linked to parent profile`
      );
    }, 400);
  };

  const getRelationshipBadge = (rel: LinkedChild['relationship']) => {
    switch (rel) {
      case 'FATHER':
        return <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 text-[10px] font-bold font-mono">Father / አባት</span>;
      case 'MOTHER':
        return <span className="px-2 py-0.5 rounded bg-pink-100 text-pink-800 text-[10px] font-bold font-mono">Mother / እናት</span>;
      default:
        return <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-800 text-[10px] font-bold font-mono">Guardian / አሳዳጊ</span>;
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Toast Alert */}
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

      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="h-2 w-2 rounded-full bg-primary-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-primary-700 font-mono">
              {locale === 'am' ? 'የወላጆች ማውጫ' : 'Parent & Guardian Registry'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t('parents.title', 'Parent & Guardian Registry')}
          </h1>
          <p className="text-sm text-slate-500 mt-1 max-w-2xl">
            {t(
              'parents.subtitle',
              'Manage family profiles, guardianship relationships, and fee custody authorizations'
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setTargetParentId(parents[0]?.id || '');
            setFormError(null);
            setIsLinkOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold shadow-md shadow-primary-900/20 transition-all self-start md:self-auto"
        >
          <LinkIcon className="h-4 w-4" />
          <span>{t('parents.linkChild', 'Link Student')}</span>
        </button>
      </div>

      {/* Search Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
        <div className="relative">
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
            placeholder={t('parents.searchPlaceholder', 'Search parents by name, phone (+251...), or linked child...')}
            className="w-full rounded-xl border border-slate-300 bg-slate-50/50 pl-10 pr-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 transition-all"
          />
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2">
          <span>
            {t('parents.totalParents', 'Registered Parents & Guardians')}: <strong className="text-slate-800">{filteredParents.length}</strong> families
          </span>
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-primary-700 hover:text-primary-800 font-bold underline"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Parent Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {paginatedParents.map((parent) => (
          <div
            key={parent.id}
            className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              {/* Parent Info Header */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-start gap-3">
                  <div className="h-11 w-11 rounded-xl bg-primary-100 text-primary-800 font-bold flex items-center justify-center text-sm shrink-0 border border-primary-200">
                    <HeartHandshake className="h-5 w-5 text-primary-700" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {parent.fullName}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      {parent.fullNameAmharic}
                    </p>
                    {parent.occupation && (
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {parent.occupation}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setTargetParentId(parent.id);
                    setFormError(null);
                    setIsLinkOpen(true);
                  }}
                  className="text-xs font-bold text-primary-700 hover:text-primary-800 hover:bg-primary-50 p-1.5 rounded-lg transition-colors flex items-center gap-1"
                  title="Link child to this parent"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Link</span>
                </button>
              </div>

              {/* Contacts */}
              <div className="py-2.5 px-3 rounded-xl bg-slate-50 border border-slate-100 font-mono text-[11px] space-y-1">
                <p className="flex items-center gap-2 text-slate-800 font-semibold">
                  <Phone className="h-3 w-3 text-slate-400" />
                  <span>{parent.phoneNumber}</span>
                </p>
                {parent.email && (
                  <p className="flex items-center gap-2 text-slate-500">
                    <Mail className="h-3 w-3 text-slate-400" />
                    <span>{parent.email}</span>
                  </p>
                )}
              </div>

              {/* Linked Children Cards */}
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">
                  <span>{t('parents.linkedChildren', 'Linked Students')}</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-200 text-slate-700">
                    {parent.children.length}
                  </span>
                </div>

                <div className="space-y-2">
                  {parent.children.map((child, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50/60 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs font-bold text-slate-900">
                            {child.fullName}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            {child.fullNameAmharic}
                          </p>
                        </div>
                        {getRelationshipBadge(child.relationship)}
                      </div>

                      <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                        <span className="font-mono text-primary-700 font-bold">
                          {child.admissionNumber} • {child.gradeLevel} ({child.section})
                        </span>

                        <div className="flex items-center gap-1.5">
                          {child.hasFinancialCustody && (
                            <span
                              className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-mono"
                              title="Authorized for tuition billing & fee receipts"
                            >
                              <CreditCard className="h-3 w-3 text-emerald-600" />
                              <span>Fee Custody</span>
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-400 font-mono">
              Address: {parent.address}
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {filteredParents.length > 0 && (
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

      {/* LINK CHILD MODAL */}
      {isLinkOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
        >
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => {
                setIsLinkOpen(false);
                setFormError(null);
              }}
              className="absolute top-5 right-5 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-5">
              <div className="h-10 w-10 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center mb-3">
                <LinkIcon className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                {t('parents.modalLinkTitle', 'Link Student to Parent Profile')}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {t('parents.modalLinkSubtitle', 'Establish authorized family relationship and financial rights')}
              </p>
            </div>

            {formError && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleLinkChild} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t('parents.selectParent', 'Select Parent')} *
                </label>
                <select
                  value={targetParentId}
                  onChange={(e) => setTargetParentId(e.target.value)}
                  className="w-full text-xs font-semibold rounded-xl border border-slate-300 p-2.5 focus:border-primary-500 focus:outline-none"
                >
                  {parents.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.fullName} ({p.phoneNumber})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Student Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Abebe Bikila Worku"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full text-xs rounded-xl border border-slate-300 p-2.5 focus:border-primary-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Admission Number (ADM/2017/...) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="ADM/2017/045"
                  value={admissionNumber}
                  onChange={(e) => setAdmissionNumber(e.target.value)}
                  className="w-full text-xs font-mono rounded-xl border border-slate-300 p-2.5 focus:border-primary-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Grade Level
                  </label>
                  <select
                    value={gradeLevel}
                    onChange={(e) => setGradeLevel(e.target.value)}
                    className="w-full text-xs rounded-xl border border-slate-300 p-2.5 focus:border-primary-500 focus:outline-none"
                  >
                    <option value="Grade 9">Grade 9</option>
                    <option value="Grade 10">Grade 10</option>
                    <option value="Grade 11 Natural">Grade 11 Natural</option>
                    <option value="Grade 11 Social">Grade 11 Social</option>
                    <option value="Grade 12 Natural">Grade 12 Natural</option>
                    <option value="Grade 12 Social">Grade 12 Social</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Section
                  </label>
                  <select
                    value={section}
                    onChange={(e) => setSection(e.target.value)}
                    className="w-full text-xs rounded-xl border border-slate-300 p-2.5 focus:border-primary-500 focus:outline-none"
                  >
                    <option value="Section A">Section A</option>
                    <option value="Section B">Section B</option>
                    <option value="Section C">Section C</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t('parents.relationship', 'Relationship Type')} *
                </label>
                <select
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value as any)}
                  className="w-full text-xs rounded-xl border border-slate-300 p-2.5 focus:border-primary-500 focus:outline-none"
                >
                  <option value="FATHER">Father / አባት</option>
                  <option value="MOTHER">Mother / እናት</option>
                  <option value="LEGAL_GUARDIAN">Legal Guardian / ህጋዊ አሳዳጊ</option>
                </select>
              </div>

              <div className="space-y-2 pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasFinancialCustody}
                    onChange={(e) => setHasFinancialCustody(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="text-xs font-semibold text-slate-700">
                    Grant Financial & Fee Custody (Billing authority)
                  </span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPrimaryContact}
                    onChange={(e) => setIsPrimaryContact(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="text-xs font-semibold text-slate-700">
                    Primary Emergency Contact
                  </span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsLinkOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  {t('common.cancel', 'Cancel')}
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold shadow-md shadow-primary-900/20 disabled:opacity-50"
                >
                  {isSubmitting ? t('common.loading', 'Linking...') : t('parents.linkChild', 'Link Student')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
