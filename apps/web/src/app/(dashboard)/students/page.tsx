'use client';

import React, { useState, useMemo } from 'react';
import {
  Users,
  Search,
  UserPlus,
  ShieldAlert,
  Calendar,
  Phone,
  BookOpen,
  HeartPulse,
  ChevronRight,
  X,
  AlertCircle,
  CheckCircle2,
  Lock,
  ChevronLeft,
  Building2,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import {
  formatEthiopianDate,
  gregorianToEthiopian,
  type EthiopianDate,
  AcademicStream,
} from '@edunexus/shared';
import { EthiopianDatePicker } from '@/components/calendar/ethiopian-date-picker';
import { cn } from '@/lib/utils';

export interface StudentRecord {
  id: string;
  admissionNumber: string;
  nationalStudentId: string | null;
  firstName: string;
  fatherName: string;
  grandfatherName: string;
  firstNameAmharic: string;
  fatherNameAmharic: string;
  grandfatherNameAmharic: string;
  gender: 'MALE' | 'FEMALE';
  dateOfBirth: string; // ISO canonical Gregorian
  gradeLevel: string;  // e.g. "Grade 10", "Grade 11 Natural", "Grade 12 Social"
  section: string;     // e.g. "Section A", "Section B"
  stream: AcademicStream;
  emergencyContactName: string;
  emergencyContactPhone: string;
  medicalCondition: string | null;
  status: 'ENROLLED' | 'TRANSFERRED_OUT' | 'SUSPENDED';
  enrolledAt: string;
  parents: {
    fullName: string;
    relationship: string;
    phone: string;
    isPrimary: boolean;
  }[];
}

const INITIAL_STUDENTS: StudentRecord[] = [
  {
    id: 'stu-001',
    admissionNumber: 'ADM/2017/001',
    nationalStudentId: 'ET-MOE-2024-88491',
    firstName: 'Abebe',
    fatherName: 'Bikila',
    grandfatherName: 'Worku',
    firstNameAmharic: 'አበበ',
    fatherNameAmharic: 'ቢቂላ',
    grandfatherNameAmharic: 'ወርቁ',
    gender: 'MALE',
    dateOfBirth: '2008-04-12',
    gradeLevel: 'Grade 11 Natural',
    section: 'Section A',
    stream: AcademicStream.NATURAL_SCIENCE,
    emergencyContactName: 'Bikila Worku (Father)',
    emergencyContactPhone: '+251911445566',
    medicalCondition: 'Mild Asthma (Carries Ventolin inhaler)',
    status: 'ENROLLED',
    enrolledAt: '2024-09-11',
    parents: [
      {
        fullName: 'Bikila Worku Tessema',
        relationship: 'Father',
        phone: '+251911445566',
        isPrimary: true,
      },
    ],
  },
  {
    id: 'stu-002',
    admissionNumber: 'ADM/2017/002',
    nationalStudentId: 'ET-MOE-2024-88492',
    firstName: 'Sara',
    fatherName: 'Haile',
    grandfatherName: 'Gebreselassie',
    firstNameAmharic: 'ሳራ',
    fatherNameAmharic: 'ኃይሌ',
    grandfatherNameAmharic: 'ገብረስላሴ',
    gender: 'FEMALE',
    dateOfBirth: '2008-08-25',
    gradeLevel: 'Grade 11 Social',
    section: 'Section B',
    stream: AcademicStream.SOCIAL_SCIENCE,
    emergencyContactName: 'Tigist Assefa (Mother)',
    emergencyContactPhone: '+251922556677',
    medicalCondition: null,
    status: 'ENROLLED',
    enrolledAt: '2024-09-11',
    parents: [
      {
        fullName: 'Tigist Assefa Lemma',
        relationship: 'Mother',
        phone: '+251922556677',
        isPrimary: true,
      },
    ],
  },
  {
    id: 'stu-003',
    admissionNumber: 'ADM/2017/003',
    nationalStudentId: 'ET-MOE-2024-88493',
    firstName: 'Tadesse',
    fatherName: 'Mulugeta',
    grandfatherName: 'Kassa',
    firstNameAmharic: 'ታደሰ',
    fatherNameAmharic: 'ሙሉጌታ',
    grandfatherNameAmharic: 'ካሳ',
    gender: 'MALE',
    dateOfBirth: '2009-01-18',
    gradeLevel: 'Grade 10',
    section: 'Section A',
    stream: AcademicStream.GENERAL,
    emergencyContactName: 'Mulugeta Kassa (Father)',
    emergencyContactPhone: '+251933667788',
    medicalCondition: 'Severe Peanut Allergy (EpiPen in Clinic)',
    status: 'ENROLLED',
    enrolledAt: '2024-09-12',
    parents: [
      {
        fullName: 'Mulugeta Kassa Alemu',
        relationship: 'Father',
        phone: '+251933667788',
        isPrimary: true,
      },
    ],
  },
  {
    id: 'stu-004',
    admissionNumber: 'ADM/2017/004',
    nationalStudentId: 'ET-MOE-2024-88494',
    firstName: 'Helen',
    fatherName: 'Getachew',
    grandfatherName: 'Desta',
    firstNameAmharic: 'ሔለን',
    fatherNameAmharic: 'ጌታቸው',
    grandfatherNameAmharic: 'ደስታ',
    gender: 'FEMALE',
    dateOfBirth: '2007-06-30',
    gradeLevel: 'Grade 12 Natural',
    section: 'Section C',
    stream: AcademicStream.NATURAL_SCIENCE,
    emergencyContactName: 'Getachew Desta (Father)',
    emergencyContactPhone: '+251944778899',
    medicalCondition: null,
    status: 'ENROLLED',
    enrolledAt: '2024-09-11',
    parents: [
      {
        fullName: 'Getachew Desta Belay',
        relationship: 'Father',
        phone: '+251944778899',
        isPrimary: true,
      },
    ],
  },
  {
    id: 'stu-005',
    admissionNumber: 'ADM/2017/005',
    nationalStudentId: 'ET-MOE-2024-88495',
    firstName: 'Kalkidan',
    fatherName: 'Dawit',
    grandfatherName: 'Chala',
    firstNameAmharic: 'ቃልኪዳን',
    fatherNameAmharic: 'ዳዊት',
    grandfatherNameAmharic: 'ጫላ',
    gender: 'FEMALE',
    dateOfBirth: '2009-11-04',
    gradeLevel: 'Grade 9',
    section: 'Section B',
    stream: AcademicStream.GENERAL,
    emergencyContactName: 'Almaz Zewde (Mother)',
    emergencyContactPhone: '+251955889900',
    medicalCondition: null,
    status: 'ENROLLED',
    enrolledAt: '2024-09-14',
    parents: [
      {
        fullName: 'Almaz Zewde Feyissa',
        relationship: 'Mother',
        phone: '+251955889900',
        isPrimary: true,
      },
    ],
  },
  {
    id: 'stu-006',
    admissionNumber: 'ADM/2017/006',
    nationalStudentId: 'ET-MOE-2024-88496',
    firstName: 'Yared',
    fatherName: 'Solomon',
    grandfatherName: 'Teklu',
    firstNameAmharic: 'ያሬድ',
    fatherNameAmharic: 'ሰለሞን',
    grandfatherNameAmharic: 'ተክሉ',
    gender: 'MALE',
    dateOfBirth: '2007-03-15',
    gradeLevel: 'Grade 12 Social',
    section: 'Section A',
    stream: AcademicStream.SOCIAL_SCIENCE,
    emergencyContactName: 'Solomon Teklu (Father)',
    emergencyContactPhone: '+251966990011',
    medicalCondition: 'Type 1 Diabetes (Monitored Glucose)',
    status: 'ENROLLED',
    enrolledAt: '2024-09-11',
    parents: [
      {
        fullName: 'Solomon Teklu Wolde',
        relationship: 'Father',
        phone: '+251966990011',
        isPrimary: true,
      },
    ],
  },
];

const GRADE_LEVEL_OPTIONS = [
  'ALL',
  'Grade 9',
  'Grade 10',
  'Grade 11 Natural',
  'Grade 11 Social',
  'Grade 12 Natural',
  'Grade 12 Social',
];

const SECTION_OPTIONS = ['ALL', 'Section A', 'Section B', 'Section C'];

export default function StudentsDirectoryPage() {
  const { locale, t } = useI18n();

  // State
  const [students, setStudents] = useState<StudentRecord[]>(INITIAL_STUDENTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('ALL');
  const [selectedSection, setSelectedSection] = useState('ALL');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  // Selected student for detail dossier drawer
  const [activeDossier, setActiveDossier] = useState<StudentRecord | null>(null);
  const [dossierTab, setDossierTab] = useState<'overview' | 'academics' | 'guardians'>('overview');

  // "Admit Student" Modal state
  const [isAdmitOpen, setIsAdmitOpen] = useState(false);
  const [enFirstName, setEnFirstName] = useState('');
  const [enFatherName, setEnFatherName] = useState('');
  const [enGrandfatherName, setEnGrandfatherName] = useState('');
  const [amFirstName, setAmFirstName] = useState('');
  const [amFatherName, setAmFatherName] = useState('');
  const [amGrandfatherName, setAmGrandfatherName] = useState('');
  const [gender, setGender] = useState<'MALE' | 'FEMALE'>('MALE');
  const [selectedDobGregorian, setSelectedDobGregorian] = useState<Date>(new Date(2009, 0, 1));
  const [admitGrade, setAdmitGrade] = useState('Grade 10');
  const [admitSection, setAdmitSection] = useState('Section A');
  const [emergencyName, setEmergencyName] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('');
  const [medicalNotes, setMedicalNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Toast
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);
  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Convert Gregorian DOB string to Dual Date
  const formatDob = (isoString: string) => {
    try {
      const d = new Date(isoString);
      const eth = gregorianToEthiopian(d);
      return {
        ethiopian: formatEthiopianDate(eth, locale),
        gregorian: d.toLocaleDateString(locale === 'am' ? 'am-ET' : 'en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }),
      };
    } catch {
      return { ethiopian: isoString, gregorian: isoString };
    }
  };

  // Filtered Students
  const filteredStudents = useMemo(() => {
    return students.filter((stu) => {
      // Grade filter
      if (selectedGrade !== 'ALL' && stu.gradeLevel !== selectedGrade) {
        return false;
      }
      // Section filter
      if (selectedSection !== 'ALL' && stu.section !== selectedSection) {
        return false;
      }
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const fullEn = `${stu.firstName} ${stu.fatherName} ${stu.grandfatherName}`.toLowerCase();
        const fullAm = `${stu.firstNameAmharic} ${stu.fatherNameAmharic} ${stu.grandfatherNameAmharic}`.toLowerCase();
        const adm = stu.admissionNumber.toLowerCase();
        const natId = stu.nationalStudentId?.toLowerCase() || '';

        if (!fullEn.includes(q) && !fullAm.includes(q) && !adm.includes(q) && !natId.includes(q)) {
          return false;
        }
      }
      return true;
    });
  }, [students, selectedGrade, selectedSection, searchQuery]);

  // Pagination Slice
  const totalPages = Math.max(1, Math.ceil(filteredStudents.length / pageSize));
  const paginatedStudents = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredStudents.slice(start, start + pageSize);
  }, [filteredStudents, currentPage, pageSize]);

  // Handle Admission Submit
  const handleAdmitStudent = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!enFirstName.trim() || !enFatherName.trim() || !enGrandfatherName.trim()) {
      setFormError(locale === 'am' ? 'እባክዎ ሙሉ የእንግሊዝኛ ስም ያስገቡ' : 'Please provide full English name (First, Father, Grandfather)');
      return;
    }

    if (!amFirstName.trim() || !amFatherName.trim() || !amGrandfatherName.trim()) {
      setFormError(locale === 'am' ? 'እባክዎ ሙሉ የአማርኛ ስም ያስገቡ' : 'Please provide full Amharic name');
      return;
    }

    const phoneClean = emergencyPhone.replace(/[\s-]/g, '');
    const ethPhoneRegex = /^(\+251|0)[97]\d{8}$/;
    if (!ethPhoneRegex.test(phoneClean)) {
      setFormError(locale === 'am' ? 'ትክክለኛ የአደጋ ጊዜ ስልክ ቁጥር ያስገቡ (+2519...)' : 'Invalid Ethiopian emergency contact phone (+2519...)');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const nextAdmNum = `ADM/2017/${String(students.length + 1).padStart(3, '0')}`;
      const streamDetermined =
        admitGrade.includes('Natural')
          ? AcademicStream.NATURAL_SCIENCE
          : admitGrade.includes('Social')
          ? AcademicStream.SOCIAL_SCIENCE
          : AcademicStream.GENERAL;

      const newStudent: StudentRecord = {
        id: `stu-${Date.now()}`,
        admissionNumber: nextAdmNum,
        nationalStudentId: `ET-MOE-2024-${Math.floor(10000 + Math.random() * 90000)}`,
        firstName: enFirstName.trim(),
        fatherName: enFatherName.trim(),
        grandfatherName: enGrandfatherName.trim(),
        firstNameAmharic: amFirstName.trim(),
        fatherNameAmharic: amFatherName.trim(),
        grandfatherNameAmharic: amGrandfatherName.trim(),
        gender,
        dateOfBirth: selectedDobGregorian.toISOString().split('T')[0],
        gradeLevel: admitGrade,
        section: admitSection,
        stream: streamDetermined,
        emergencyContactName: emergencyName.trim(),
        emergencyContactPhone: phoneClean.startsWith('0') ? '+251' + phoneClean.substring(1) : phoneClean,
        medicalCondition: medicalNotes.trim() ? medicalNotes.trim() : null,
        status: 'ENROLLED',
        enrolledAt: new Date().toISOString().split('T')[0],
        parents: [
          {
            fullName: emergencyName.trim(),
            relationship: 'Primary Contact',
            phone: phoneClean,
            isPrimary: true,
          },
        ],
      };

      setStudents([newStudent, ...students]);
      setIsSubmitting(false);
      setIsAdmitOpen(false);

      // Reset form
      setEnFirstName('');
      setEnFatherName('');
      setEnGrandfatherName('');
      setAmFirstName('');
      setAmFatherName('');
      setAmGrandfatherName('');
      setEmergencyName('');
      setEmergencyPhone('');
      setMedicalNotes('');

      showToast(
        locale === 'am'
          ? `ተማሪ ${newStudent.firstNameAmharic} ${newStudent.fatherNameAmharic} በመለያ ${newStudent.admissionNumber} ተመዝግቧል`
          : `Student ${newStudent.firstName} ${newStudent.fatherName} enrolled with admission ${newStudent.admissionNumber}`
      );
    }, 450);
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
              {locale === 'am' ? 'የተማሪዎች ማውጫ' : 'Student Lifecycle & Admissions'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t('students.title', 'Student Directory & Admissions')}
          </h1>
          <p className="text-sm text-slate-500 mt-1 max-w-2xl">
            {t(
              'students.subtitle',
              'Manage enrolled learners, section allocations, and admission lifecycle'
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setFormError(null);
            setIsAdmitOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold shadow-md shadow-primary-900/20 transition-all focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 self-start md:self-auto"
        >
          <UserPlus className="h-4 w-4" />
          <span>{t('students.admitStudent', 'Admit Student')}</span>
        </button>
      </div>

      {/* Search and Filters Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search Box */}
          <div className="md:col-span-6 relative">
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
              placeholder={t('students.searchPlaceholder', 'Search by English name, Amharic name, or admission number...')}
              className="w-full rounded-xl border border-slate-300 bg-slate-50/50 pl-10 pr-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 transition-all"
            />
          </div>

          {/* Grade Level Dropdown Filter */}
          <div className="md:col-span-3">
            <select
              value={selectedGrade}
              onChange={(e) => {
                setSelectedGrade(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3 py-2.5 text-xs font-semibold text-slate-800 focus:bg-white focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 transition-all cursor-pointer"
            >
              {GRADE_LEVEL_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === 'ALL' ? t('students.allGrades', 'All Grade Levels') : opt}
                </option>
              ))}
            </select>
          </div>

          {/* Section Dropdown Filter */}
          <div className="md:col-span-3">
            <select
              value={selectedSection}
              onChange={(e) => {
                setSelectedSection(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3 py-2.5 text-xs font-semibold text-slate-800 focus:bg-white focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 transition-all cursor-pointer"
            >
              {SECTION_OPTIONS.map((sec) => (
                <option key={sec} value={sec}>
                  {sec === 'ALL' ? t('students.allSections', 'All Sections') : sec}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Filter Summary */}
        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
          <span>
            {t('common.filter', 'Filter')}: <strong className="text-slate-800">{filteredStudents.length}</strong>{' '}
            {t('students.totalEnrolled', 'enrolled students matching')}
          </span>
          {(searchQuery || selectedGrade !== 'ALL' || selectedSection !== 'ALL') && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedGrade('ALL');
                setSelectedSection('ALL');
                setCurrentPage(1);
              }}
              className="text-primary-700 hover:text-primary-800 font-bold underline cursor-pointer"
            >
              {locale === 'am' ? 'ማጣሪያዎችን አጽዳ' : 'Clear Filters'}
            </button>
          )}
        </div>
      </div>

      {/* Students Data Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {filteredStudents.length === 0 ? (
          <div className="py-16 px-4 text-center">
            <div className="h-14 w-14 rounded-2xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center mb-3">
              <Users className="h-7 w-7" />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              {t('students.noStudentsFound', 'No students found matching current filters')}
            </h3>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              {locale === 'am'
                ? 'ምንም የተመዘገበ ተማሪ አልተገኘም። እባክዎ ፍለጋዎን ወይም የክፍል ማጣሪያውን ያስተካክሉ።'
                : 'Try adjusting your search query or grade/section filters.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 font-mono">
                  <th scope="col" className="px-5 py-3.5">
                    {t('students.admissionNumber', 'Admission No.')}
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    {t('students.name', 'Student Name')}
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    {t('students.gradeFilter', 'Grade & Section')}
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    {t('students.dob', 'Date of Birth')}
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    {t('students.medicalCondition', 'Health & Special Needs')}
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-right">
                    {t('common.viewDetails', 'Action')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                {paginatedStudents.map((stu) => {
                  const dobInfo = formatDob(stu.dateOfBirth);

                  return (
                    <tr
                      key={stu.id}
                      className="hover:bg-slate-50/70 transition-colors group cursor-pointer"
                      onClick={() => {
                        setActiveDossier(stu);
                        setDossierTab('overview');
                      }}
                    >
                      {/* Admission No. */}
                      <td className="px-5 py-4 font-mono font-bold text-primary-800">
                        <span>{stu.admissionNumber}</span>
                        {stu.nationalStudentId && (
                          <span className="block text-[10px] text-slate-400 font-normal mt-0.5">
                            {stu.nationalStudentId}
                          </span>
                        )}
                      </td>

                      {/* Name Details */}
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-full bg-slate-100 text-slate-700 font-bold flex items-center justify-center text-xs shrink-0 border border-slate-200">
                            {stu.firstName.substring(0, 1)}
                            {stu.fatherName.substring(0, 1)}
                          </div>
                          <div>
                            <p className="font-bold text-slate-900">
                              {stu.firstName} {stu.fatherName} {stu.grandfatherName}
                            </p>
                            <p className="text-[11px] text-slate-500">
                              {stu.firstNameAmharic} {stu.fatherNameAmharic} {stu.grandfatherNameAmharic}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Grade & Section */}
                      <td className="px-4 py-4">
                        <div className="space-y-1">
                          <span className="inline-block text-xs font-bold text-slate-800">
                            {stu.gradeLevel}
                          </span>
                          <span className="block text-[11px] font-mono text-primary-700 font-semibold">
                            {stu.section}
                          </span>
                        </div>
                      </td>

                      {/* DOB Dual Representation */}
                      <td className="px-4 py-4">
                        <div className="font-mono text-[11px]">
                          <p className="font-bold text-slate-800">{dobInfo.ethiopian}</p>
                          <p className="text-[10px] text-slate-400">({dobInfo.gregorian})</p>
                        </div>
                      </td>

                      {/* Medical Condition with Confidential Tooltip */}
                      <td className="px-4 py-4">
                        {stu.medicalCondition ? (
                          <div
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-300 ring-1 ring-amber-400/20"
                            title={t(
                              'students.confidentialTooltip',
                              'Confidential health record — restricted to Counselor & Admin access'
                            )}
                          >
                            <Lock className="h-3 w-3 text-amber-600 shrink-0" />
                            <span className="truncate max-w-[150px]">{stu.medicalCondition}</span>
                          </div>
                        ) : (
                          <span className="text-[11px] text-slate-400 italic">None recorded</span>
                        )}
                      </td>

                      {/* View Dossier Action */}
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveDossier(stu);
                            setDossierTab('overview');
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-primary-700 hover:text-primary-800 hover:bg-primary-50 transition-colors"
                        >
                          <span>{t('students.viewProfile', 'View Dossier')}</span>
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Footer */}
        {filteredStudents.length > 0 && (
          <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
            <div>
              <span>
                {t('common.loading', 'Page')} <strong className="text-slate-900">{currentPage}</strong>{' '}
                / <strong className="text-slate-900">{totalPages}</strong>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 bg-white font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>{locale === 'am' ? 'ቀዳሚ' : 'Previous'}</span>
              </button>

              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 bg-white font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <span>{locale === 'am' ? 'ቀጣይ' : 'Next'}</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* STUDENT DETAIL DOSSIER DRAWER / MODAL */}
      {activeDossier && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
        >
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setActiveDossier(null)}
              className="absolute top-5 right-5 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Close dossier"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Dossier Header */}
            <div className="flex items-start gap-4 pb-5 border-b border-slate-100">
              <div className="h-14 w-14 rounded-2xl bg-primary-700 text-white flex items-center justify-center font-black text-xl shadow-md shrink-0">
                {activeDossier.firstName.substring(0, 1)}
                {activeDossier.fatherName.substring(0, 1)}
              </div>
              <div className="pr-10">
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-extrabold text-slate-900">
                    {activeDossier.firstName} {activeDossier.fatherName} {activeDossier.grandfatherName}
                  </h3>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200">
                    {activeDossier.status}
                  </span>
                </div>
                <p className="text-sm font-medium text-slate-500">
                  {activeDossier.firstNameAmharic} {activeDossier.fatherNameAmharic} {activeDossier.grandfatherNameAmharic}
                </p>
                <p className="text-xs font-mono text-primary-700 font-bold mt-1">
                  {activeDossier.admissionNumber} • {activeDossier.gradeLevel} ({activeDossier.section})
                </p>
              </div>
            </div>

            {/* Dossier Tabs */}
            <div className="flex items-center gap-2 border-b border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => setDossierTab('overview')}
                className={cn(
                  'px-3.5 py-2 text-xs font-bold border-b-2 transition-all',
                  dossierTab === 'overview'
                    ? 'border-primary-600 text-primary-800'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                )}
              >
                {t('students.tabOverview', 'Overview')}
              </button>
              <button
                type="button"
                onClick={() => setDossierTab('academics')}
                className={cn(
                  'px-3.5 py-2 text-xs font-bold border-b-2 transition-all',
                  dossierTab === 'academics'
                    ? 'border-primary-600 text-primary-800'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                )}
              >
                {t('students.tabAcademic', 'Enrollments & Roster')}
              </button>
              <button
                type="button"
                onClick={() => setDossierTab('guardians')}
                className={cn(
                  'px-3.5 py-2 text-xs font-bold border-b-2 transition-all',
                  dossierTab === 'guardians'
                    ? 'border-primary-600 text-primary-800'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                )}
              >
                {t('students.tabGuardians', 'Parents & Guardians')}
              </button>
            </div>

            {/* Tab Contents */}
            <div className="py-5">
              {dossierTab === 'overview' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 p-3 rounded-xl">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono block">
                        {t('students.gender', 'Gender')}
                      </span>
                      <span className="text-xs font-bold text-slate-800">
                        {activeDossier.gender === 'MALE' ? t('students.male', 'Male') : t('students.female', 'Female')}
                      </span>
                    </div>

                    <div className="bg-slate-50 p-3 rounded-xl">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono block">
                        {t('students.dob', 'Date of Birth')}
                      </span>
                      <span className="text-xs font-bold text-slate-800 font-mono">
                        {formatDob(activeDossier.dateOfBirth).ethiopian}
                      </span>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-3.5 rounded-xl space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono block">
                      {t('students.emergencyContact', 'Emergency Contact')}
                    </span>
                    <p className="text-xs font-bold text-slate-800">
                      {activeDossier.emergencyContactName}
                    </p>
                    <p className="text-xs font-mono text-primary-700">
                      {activeDossier.emergencyContactPhone}
                    </p>
                  </div>

                  {/* Confidential Medical Card */}
                  <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/70">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-extrabold text-amber-900 flex items-center gap-1.5">
                        <Lock className="h-3.5 w-3.5 text-amber-700" />
                        <span>{t('students.privacyBadge', 'Restricted to Counselor / Admin')}</span>
                      </span>
                      <span className="text-[9px] font-bold uppercase px-2 py-0.5 rounded bg-amber-200/60 text-amber-900 font-mono">
                        PII Audited
                      </span>
                    </div>
                    <p className="text-xs text-amber-950 font-medium">
                      {activeDossier.medicalCondition || 'No confidential health or allergy warnings on record.'}
                    </p>
                  </div>
                </div>
              )}

              {dossierTab === 'academics' && (
                <div className="space-y-3">
                  <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/60">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-800 mb-2">
                      <span>2017 E.C. (Current)</span>
                      <span className="text-primary-700 font-mono">Active</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400 font-mono uppercase block">Grade & Stream</span>
                        <span className="font-semibold text-slate-800">{activeDossier.gradeLevel}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 font-mono uppercase block">Homeroom Section</span>
                        <span className="font-semibold text-slate-800">{activeDossier.section}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {dossierTab === 'guardians' && (
                <div className="space-y-3">
                  {activeDossier.parents.map((p, idx) => (
                    <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-slate-900">{p.fullName}</p>
                        <p className="text-[11px] text-slate-500">{p.relationship}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-mono font-bold text-primary-700">{p.phone}</p>
                        {p.isPrimary && (
                          <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-primary-100 text-primary-800 font-mono">
                            Primary
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveDossier(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors"
              >
                {t('common.close', 'Close')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADMIT STUDENT MODAL */}
      {isAdmitOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
        >
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => {
                setIsAdmitOpen(false);
                setFormError(null);
              }}
              className="absolute top-5 right-5 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Close dialog"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-5">
              <div className="h-10 w-10 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center mb-3">
                <UserPlus className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                {t('students.modalAdmitTitle', 'Admit New Student')}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {t(
                  'students.modalAdmitSubtitle',
                  'Register student identity and provision academic enrollment record'
                )}
              </p>
            </div>

            {formError && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleAdmitStudent} className="space-y-4">
              {/* English Name */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700">
                  {t('students.englishFullName', 'Full Name (English)')} *
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="First Name"
                    value={enFirstName}
                    onChange={(e) => setEnFirstName(e.target.value)}
                    className="text-xs rounded-xl border border-slate-300 p-2.5 focus:border-primary-500 focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Father Name"
                    value={enFatherName}
                    onChange={(e) => setEnFatherName(e.target.value)}
                    className="text-xs rounded-xl border border-slate-300 p-2.5 focus:border-primary-500 focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Grandfather"
                    value={enGrandfatherName}
                    onChange={(e) => setEnGrandfatherName(e.target.value)}
                    className="text-xs rounded-xl border border-slate-300 p-2.5 focus:border-primary-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Amharic Name */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700">
                  {t('students.amharicFullName', 'Full Name (Amharic)')} *
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="ስም"
                    value={amFirstName}
                    onChange={(e) => setAmFirstName(e.target.value)}
                    className="text-xs rounded-xl border border-slate-300 p-2.5 focus:border-primary-500 focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    placeholder="የአባት ስም"
                    value={amFatherName}
                    onChange={(e) => setAmFatherName(e.target.value)}
                    className="text-xs rounded-xl border border-slate-300 p-2.5 focus:border-primary-500 focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    placeholder="የአያት ስም"
                    value={amGrandfatherName}
                    onChange={(e) => setAmGrandfatherName(e.target.value)}
                    className="text-xs rounded-xl border border-slate-300 p-2.5 focus:border-primary-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Gender & Grade */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t('students.gender', 'Gender')} *
                  </label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as 'MALE' | 'FEMALE')}
                    className="w-full text-xs rounded-xl border border-slate-300 p-2.5 focus:border-primary-500 focus:outline-none"
                  >
                    <option value="MALE">{t('students.male', 'Male')}</option>
                    <option value="FEMALE">{t('students.female', 'Female')}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t('students.gradeFilter', 'Grade Level')} *
                  </label>
                  <select
                    value={admitGrade}
                    onChange={(e) => setAdmitGrade(e.target.value)}
                    className="w-full text-xs rounded-xl border border-slate-300 p-2.5 focus:border-primary-500 focus:outline-none"
                  >
                    <option value="Grade 9">Grade 9 (General)</option>
                    <option value="Grade 10">Grade 10 (General)</option>
                    <option value="Grade 11 Natural">Grade 11 (Natural Science)</option>
                    <option value="Grade 11 Social">Grade 11 (Social Science)</option>
                    <option value="Grade 12 Natural">Grade 12 (Natural Science)</option>
                    <option value="Grade 12 Social">Grade 12 (Social Science)</option>
                  </select>
                </div>
              </div>

              {/* Section Assignment */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t('students.selectSection', 'Initial Section Assignment')} *
                </label>
                <select
                  value={admitSection}
                  onChange={(e) => setAdmitSection(e.target.value)}
                  className="w-full text-xs rounded-xl border border-slate-300 p-2.5 focus:border-primary-500 focus:outline-none"
                >
                  <option value="Section A">Section A</option>
                  <option value="Section B">Section B</option>
                  <option value="Section C">Section C</option>
                </select>
              </div>

              {/* Ethiopian Calendar Date of Birth */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t('students.dob', 'Date of Birth (Ethiopian Calendar)')} *
                </label>
                <EthiopianDatePicker
                  value={selectedDobGregorian}
                  onChange={({ gregorian }) => setSelectedDobGregorian(gregorian)}
                  minYear={1995}
                  maxYear={2018}
                />
              </div>

              {/* Emergency Contact */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t('students.emergencyName', 'Emergency Contact')} *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Worku Tadesse"
                    value={emergencyName}
                    onChange={(e) => setEmergencyName(e.target.value)}
                    className="w-full text-xs rounded-xl border border-slate-300 p-2.5 focus:border-primary-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t('students.emergencyPhone', 'Emergency Phone')} *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+251 9..."
                    value={emergencyPhone}
                    onChange={(e) => setEmergencyPhone(e.target.value)}
                    className="w-full text-xs font-mono rounded-xl border border-slate-300 p-2.5 focus:border-primary-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Confidential Medical Notes */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-slate-700">
                    {t('students.medicalNotes', 'Confidential Medical Notes')}
                  </label>
                  <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
                    {t('students.privacyBadge', 'Restricted to Counselor / Admin')}
                  </span>
                </div>
                <textarea
                  rows={2}
                  value={medicalNotes}
                  onChange={(e) => setMedicalNotes(e.target.value)}
                  placeholder={t('students.medicalPlaceholder', 'e.g., Asthmatic, carries inhaler. Penicillin allergy.')}
                  className="w-full text-xs rounded-xl border border-slate-300 p-2.5 focus:border-primary-500 focus:outline-none"
                />
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAdmitOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  {t('common.cancel', 'Cancel')}
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold shadow-md shadow-primary-900/20 disabled:opacity-50"
                >
                  {isSubmitting ? t('common.loading', 'Enrolling...') : t('students.admitStudent', 'Admit Student')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
