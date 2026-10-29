'use client';

import { create } from 'zustand';

export type UserRole =
  | 'PRINCIPAL'
  | 'VICE_PRINCIPAL'
  | 'ACADEMIC_COORDINATOR'
  | 'TEACHER'
  | 'CLASS_TEACHER'
  | 'ACCOUNTANT'
  | 'SCHOOL_ADMIN'
  | 'SUPER_ADMIN'
  | 'STUDENT'
  | 'PARENT';

export interface RoleProfile {
  name: string;
  nameAm: string;
  title: string;
  titleAm: string;
  email: string;
  avatarInitials: string;
  schoolName: string;
  schoolNameAm: string;
  badge: string;
  badgeAm: string;
  department: string;
}

export const ROLE_PROFILES: Record<UserRole, RoleProfile> = {
  PRINCIPAL: {
    name: 'Ato Yohannes Haile',
    nameAm: 'አቶ ዮሐንስ ኃይሌ',
    title: 'Principal / Headmaster',
    titleAm: 'ርዕሰ-መምህር',
    email: 'principal@menelikschool.edu.et',
    avatarInitials: 'YH',
    schoolName: 'Menelik II Secondary & Preparatory School',
    schoolNameAm: 'ዳግማዊ ምኒልክ 2ኛ ደረጃና መሰናዶ ት/ቤት',
    badge: 'Executive Head',
    badgeAm: 'ዋና አመራር',
    department: 'School Leadership',
  },
  VICE_PRINCIPAL: {
    name: 'W/ro Aster Lemma',
    nameAm: 'ወ/ሮ አስቴር ለማ',
    title: 'Vice Principal (Academic & Discipline)',
    titleAm: 'ምክትል ርዕሰ-መምህር',
    email: 'vice.principal@menelikschool.edu.et',
    avatarInitials: 'AL',
    schoolName: 'Menelik II Secondary & Preparatory School',
    schoolNameAm: 'ዳግማዊ ምኒልክ 2ኛ ደረጃና መሰናዶ ት/ቤት',
    badge: 'Operations & Welfare',
    badgeAm: 'አካዳሚክና ዲሲፕሊን',
    department: 'Deputy Office',
  },
  ACADEMIC_COORDINATOR: {
    name: 'Ato Melaku Tadesse',
    nameAm: 'አቶ መላኩ ታደሰ',
    title: 'Academic & Curriculum Coordinator',
    titleAm: 'የትምህርት አስተባባሪ',
    email: 'academic.coord@menelikschool.edu.et',
    avatarInitials: 'MT',
    schoolName: 'Menelik II Secondary & Preparatory School',
    schoolNameAm: 'ዳግማዊ ምኒልክ 2ኛ ደረጃና መሰናዶ ት/ቤት',
    badge: 'Curriculum & Streams',
    badgeAm: 'ስርዓተ-ትምህርትና ክፍለ-ጊዜ',
    department: 'Curriculum & Instruction',
  },
  TEACHER: {
    name: 'Teacher Birhanu Kebede',
    nameAm: 'መምህር ብርሃኑ ከበደ',
    title: 'Senior Physics Instructor (Grades 11–12)',
    titleAm: 'የፊዚክስ መምህር',
    email: 'birhanu.k@menelikschool.edu.et',
    avatarInitials: 'BK',
    schoolName: 'Menelik II Secondary & Preparatory School',
    schoolNameAm: 'ዳግማዊ ምኒልክ 2ኛ ደረጃና መሰናዶ ት/ቤት',
    badge: 'Natural Science Faculty',
    badgeAm: 'የተፈጥሮ ሳይንስ መምህር',
    department: 'Department of Physics',
  },
  CLASS_TEACHER: {
    name: 'W/ro Tigist Alemu',
    nameAm: 'ወ/ሮ ትዕግስት አለሙ',
    title: 'Homeroom Lead (Section 10B)',
    titleAm: 'የክፍል ኃላፊ (10ኛ ለ)',
    email: 'tigist.a@menelikschool.edu.et',
    avatarInitials: 'TA',
    schoolName: 'Menelik II Secondary & Preparatory School',
    schoolNameAm: 'ዳግማዊ ምኒልክ 2ኛ ደረጃና መሰናዶ ት/ቤት',
    badge: 'Homeroom pastoral care',
    badgeAm: 'የክፍል ኃላፊ ሞግዚት',
    department: 'Section 10B Pastoral Team',
  },
  ACCOUNTANT: {
    name: 'Ato Dawit Bekele',
    nameAm: 'አቶ ዳዊት በቀለ',
    title: 'Chief Accountant & Bursar',
    titleAm: 'የሂሳብ ሹም እና ፋይናንስ',
    email: 'finance@menelikschool.edu.et',
    avatarInitials: 'DB',
    schoolName: 'Menelik II Secondary & Preparatory School',
    schoolNameAm: 'ዳግማዊ ምኒልክ 2ኛ ደረጃና መሰናዶ ት/ቤት',
    badge: 'Bursar & Revenue',
    badgeAm: 'የፋይናንስ አስተዳደር',
    department: 'Finance & Accounts Office',
  },
  SCHOOL_ADMIN: {
    name: 'Ato Solomon Desta',
    nameAm: 'አቶ ሰለሞን ደስታ',
    title: 'School Operations & Tenant Admin',
    titleAm: 'የትምህርት ቤት አስተዳዳሪ',
    email: 'admin@menelikschool.edu.et',
    avatarInitials: 'SD',
    schoolName: 'Menelik II Secondary & Preparatory School',
    schoolNameAm: 'ዳግማዊ ምኒልክ 2ኛ ደረጃና መሰናዶ ት/ቤት',
    badge: 'Tenant Admin',
    badgeAm: 'አስተዳዳሪ',
    department: 'School Operations & IT',
  },
  SUPER_ADMIN: {
    name: 'Dr. Rahel Gebreselassie',
    nameAm: 'ዶ/ር ራሔል ገብረስላሴ',
    title: 'National Platform Governance Director',
    titleAm: 'የበላይ አስተዳዳሪ',
    email: 'governance@edunexus.et',
    avatarInitials: 'RG',
    schoolName: 'Ministry of Education & Platform Bureau',
    schoolNameAm: 'የትምህርት ሚኒስቴር የዲጂታል አስተዳደር ቢሮ',
    badge: 'System Governance',
    badgeAm: 'የስርዓት የበላይ ተቆጣጣሪ',
    department: 'Multi-Tenant Governance',
  },
  STUDENT: {
    name: 'Abebe Bikila Worku',
    nameAm: 'አበበ ቢቂላ ወርቁ',
    title: 'Grade 11 Natural Science Student',
    titleAm: 'የ11ኛ ክፍል ተማሪ',
    email: 'abebe.b@student.menelikschool.edu.et',
    avatarInitials: 'AB',
    schoolName: 'Menelik II Secondary & Preparatory School',
    schoolNameAm: 'ዳግማዊ ምኒልክ 2ኛ ደረጃና መሰናዶ ት/ቤት',
    badge: 'Section 11-A',
    badgeAm: 'ክፍል 11-ሀ',
    department: 'Preparatory Student Body',
  },
  PARENT: {
    name: 'W/ro Almaz Tefera',
    nameAm: 'ወ/ሮ አልማዝ ተፈራ',
    title: 'Parent & Legal Guardian (2 Enrolled Children)',
    titleAm: 'ወላጅ / አሳዳጊ',
    email: 'almaz.tefera@gmail.com',
    avatarInitials: 'AT',
    schoolName: 'Menelik II Secondary & Preparatory School',
    schoolNameAm: 'ዳግማዊ ምኒልክ 2ኛ ደረጃና መሰናዶ ት/ቤት',
    badge: 'PTA Member',
    badgeAm: 'የወላጅ ኮሚቴ',
    department: 'Parent Association',
  },
};

export const ROLES_LIST: { key: UserRole; nameEn: string; nameAm: string; shortDesc: string }[] = [
  { key: 'PRINCIPAL', nameEn: 'Principal', nameAm: 'ርዕሰ-መምህር', shortDesc: 'Executive academic & operational leader' },
  { key: 'VICE_PRINCIPAL', nameEn: 'Vice Principal', nameAm: 'ምክትል ርዕሰ-መምህር', shortDesc: 'Academic standards & daily discipline' },
  { key: 'ACADEMIC_COORDINATOR', nameEn: 'Academic Coord.', nameAm: 'የትምህርት አስተባባሪ', shortDesc: 'Curriculum, stream balance & timetables' },
  { key: 'TEACHER', nameEn: 'Subject Teacher', nameAm: 'መምህር', shortDesc: 'Teaching timetable, continuous assessment & lessons' },
  { key: 'CLASS_TEACHER', nameEn: 'Homeroom Teacher', nameAm: 'የክፍል ኃላፊ', shortDesc: 'Section roll call, pastoral welfare & report cards' },
  { key: 'ACCOUNTANT', nameEn: 'Finance / Accountant', nameAm: 'የሂሳብ ሹም', shortDesc: 'Tuition fees, Telebirr/CBE reconciliation & invoices' },
  { key: 'SCHOOL_ADMIN', nameEn: 'School Admin', nameAm: 'አስተዳዳሪ', shortDesc: 'School users, terms, rooms, facilities & security' },
  { key: 'SUPER_ADMIN', nameEn: 'Super Admin', nameAm: 'የበላይ አስተዳዳሪ', shortDesc: 'Multi-school platform oversight, health & REB sync' },
  { key: 'STUDENT', nameEn: 'Student Learner', nameAm: 'ተማሪ', shortDesc: 'My classes, assignments, continuous assessment marks' },
  { key: 'PARENT', nameEn: 'Parent / Guardian', nameAm: 'ወላጅ / አሳዳጊ', shortDesc: 'Child attendance alerts, report cards & Telebirr pay' },
];

export const ROLE_PORTAL_PATHS: Record<UserRole, string> = {
  STUDENT: '/portal/student',
  PARENT: '/portal/parent',
  TEACHER: '/portal/teacher',
  CLASS_TEACHER: '/portal/teacher',
  ACCOUNTANT: '/portal/finance',
  SCHOOL_ADMIN: '/portal/admin',
  SUPER_ADMIN: '/portal/admin',
  PRINCIPAL: '/portal/leadership',
  VICE_PRINCIPAL: '/portal/leadership',
  ACADEMIC_COORDINATOR: '/portal/academics',
};

interface RoleStoreState {
  currentRole: UserRole;
  setRole: (role: UserRole) => void;
  initRole: () => void;
  getProfile: () => RoleProfile;
}

export const useRoleStore = create<RoleStoreState>((set, get) => ({
  currentRole: 'PRINCIPAL',
  setRole: (role: UserRole) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('edunexus_current_role', role);
    }
    set({ currentRole: role });
  },
  initRole: () => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('edunexus_current_role') as UserRole;
      if (saved && ROLE_PROFILES[saved] && saved !== get().currentRole) {
        set({ currentRole: saved });
      }
    }
  },
  getProfile: () => {
    const role = get().currentRole;
    return ROLE_PROFILES[role] || ROLE_PROFILES.PRINCIPAL;
  },
}));
