'use client';

import React, { useState } from 'react';
import {
  Users,
  Search,
  UserPlus,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  Award,
  FileText,
  Mail,
  Phone,
  Filter,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';

interface StaffMember {
  id: string;
  employeeCode: string;
  name: string;
  nameAmharic: string;
  role: string;
  department: string;
  moeLicense: string;
  qualification: string;
  phone: string;
  email: string;
  teachingLoad: number; // periods per week
  status: 'ACTIVE' | 'ON_LEAVE' | 'PROBATION';
  joinedYear: string;
}

const INITIAL_STAFF: StaffMember[] = [
  {
    id: 'emp-01',
    employeeCode: 'MNL-T-042',
    name: 'Birhanu Kebede',
    nameAmharic: 'ብርሃኑ ከበደ',
    role: 'Senior Physics Teacher',
    department: 'Natural Science',
    moeLicense: 'MOE-LIC-2019-8812',
    qualification: 'M.Sc. Applied Physics (AAU)',
    phone: '+251 91 122 3344',
    email: 'birhanu.k@menelikschool.edu.et',
    teachingLoad: 18,
    status: 'ACTIVE',
    joinedYear: '2016 E.C.',
  },
  {
    id: 'emp-02',
    employeeCode: 'MNL-T-015',
    name: 'Marta Solomon',
    nameAmharic: 'ማርታ ሰለሞን',
    role: 'English Department Head',
    department: 'Languages',
    moeLicense: 'MOE-LIC-2015-4421',
    qualification: 'B.Ed. English Literature (Kotebe)',
    phone: '+251 92 334 5566',
    email: 'marta.s@menelikschool.edu.et',
    teachingLoad: 16,
    status: 'ON_LEAVE',
    joinedYear: '2012 E.C.',
  },
  {
    id: 'emp-03',
    employeeCode: 'MNL-T-028',
    name: 'Girma Wolde',
    nameAmharic: 'ግርማ ወልዴ',
    role: 'Senior Mathematics Instructor',
    department: 'Mathematics',
    moeLicense: 'MOE-LIC-2018-9904',
    qualification: 'B.Sc. Mathematics & Statistics (AAU)',
    phone: '+251 91 445 6677',
    email: 'girma.w@menelikschool.edu.et',
    teachingLoad: 20,
    status: 'ACTIVE',
    joinedYear: '2015 E.C.',
  },
  {
    id: 'emp-04',
    employeeCode: 'MNL-A-003',
    name: 'Dawit Bekele',
    nameAmharic: 'ዳዊት በቀለ',
    role: 'Chief Bursar & Accountant',
    department: 'Finance & Accounts',
    moeLicense: 'ACCA Part II',
    qualification: 'B.A. Accounting & Finance',
    phone: '+251 91 556 7788',
    email: 'finance@menelikschool.edu.et',
    teachingLoad: 0,
    status: 'ACTIVE',
    joinedYear: '2014 E.C.',
  },
  {
    id: 'emp-05',
    employeeCode: 'MNL-T-033',
    name: 'Tigist Alemu',
    nameAmharic: 'ትዕግስት አለሙ',
    role: 'Civics Teacher & 10B Homeroom',
    department: 'Social Science',
    moeLicense: 'MOE-LIC-2020-1123',
    qualification: 'B.A. Civics & Ethical Studies',
    phone: '+251 93 667 8899',
    email: 'tigist.a@menelikschool.edu.et',
    teachingLoad: 16,
    status: 'ACTIVE',
    joinedYear: '2017 E.C.',
  },
];

export default function StaffManagementPage() {
  const { locale, t } = useI18n();
  const [searchTerm, setSearchTerm] = useState('');
  const [deptFilter, setDeptFilter] = useState('ALL');
  const [staffList, setStaffList] = useState<StaffMember[]>(INITIAL_STAFF);

  const filteredStaff = staffList.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.nameAmharic.includes(searchTerm) ||
      s.employeeCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = deptFilter === 'ALL' || s.department === deptFilter;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="h-12 w-12 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center shadow-xs">
            <Briefcase className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">
              {locale === 'am' ? 'የመምህራንና የሰራተኞች አስተዳደር' : 'Staff & Human Resources Management'}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              {locale === 'am'
                ? 'የማስተማር ፈቃድ፣ የስራ ድርሻ (18-20 ክፍለ-ጊዜ በሳምንት)፣ እና የሰራተኞች ዝርዝር'
                : 'Faculty licenses, assigned weekly periods, leave requests, and employee roster'}
            </p>
          </div>
        </div>

        <button
          type="button"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 active:bg-primary-800 text-white font-bold text-xs shadow-md shadow-primary-900/20 transition-all cursor-pointer self-start sm:self-auto"
        >
          <UserPlus className="h-4 w-4" />
          <span>{locale === 'am' ? 'አዲስ ሰራተኛ መዝግብ' : 'Add Employee'}</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 uppercase">Teaching Faculty</span>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">68 Teachers</p>
          <span className="text-xs text-emerald-600 font-semibold mt-1 block">100% MoE Certified</span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 uppercase">Administrative Staff</span>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">24 Staff</p>
          <span className="text-xs text-blue-600 font-semibold mt-1 block">Finance, IT, Lab Techs</span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 uppercase">Average Teaching Load</span>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">18.2 Periods</p>
          <span className="text-xs text-slate-500 font-semibold mt-1 block">Within 18–24 Standard</span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 uppercase">Today’s Staff Attendance</span>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">97.8%</p>
          <span className="text-xs text-emerald-600 font-semibold mt-1 block">2 on Approved Medical Leave</span>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="h-4 w-4 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="search"
            placeholder="Search by name, ID, license..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-primary-500"
          />
        </div>

        <div className="flex gap-2 w-full sm:w-auto overflow-x-auto text-xs font-semibold">
          {['ALL', 'Natural Science', 'Social Science', 'Mathematics', 'Languages', 'Finance & Accounts'].map((dept) => (
            <button
              key={dept}
              type="button"
              onClick={() => setDeptFilter(dept)}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer text-nowrap ${
                deptFilter === dept
                  ? 'bg-primary-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      {/* Staff Roster Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredStaff.map((staff) => (
          <div
            key={staff.id}
            className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:border-slate-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary-100 text-primary-800 font-bold flex items-center justify-center text-xs">
                    {staff.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-900 leading-tight">
                      {locale === 'am' ? staff.nameAmharic : staff.name}
                    </h3>
                    <span className="text-[10px] text-slate-400 font-mono">{staff.employeeCode}</span>
                  </div>
                </div>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    staff.status === 'ACTIVE'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {staff.status}
                </span>
              </div>

              <div className="mt-3 space-y-2 text-xs">
                <div>
                  <span className="text-slate-400 text-[11px]">Role & Department:</span>
                  <p className="font-semibold text-slate-800">{staff.role} • {staff.department}</p>
                </div>
                <div>
                  <span className="text-slate-400 text-[11px]">Qualification:</span>
                  <p className="font-medium text-slate-700">{staff.qualification}</p>
                </div>
                <div>
                  <span className="text-slate-400 text-[11px]">MoE Teacher License:</span>
                  <p className="font-mono text-primary-700 font-bold">{staff.moeLicense}</p>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="font-bold text-slate-700">
                Load: <strong className="text-slate-900 font-mono">{staff.teachingLoad}</strong> Periods/Wk
              </span>
              <button
                type="button"
                className="text-primary-600 hover:text-primary-800 font-bold cursor-pointer"
              >
                Profile →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
