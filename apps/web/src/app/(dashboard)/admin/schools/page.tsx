'use client';

import React, { useState } from 'react';
import {
  School as SchoolIcon,
  MapPin,
  Calendar,
  Building,
  Plus,
  CheckCircle2,
  Clock,
  Layers,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { formatEthiopianDate, gregorianToEthiopian } from '@edunexus/shared';

interface CampusItem {
  id: string;
  name: string;
  address: string;
  isMain: boolean;
  sectionCount: number;
  capacity: number;
}

interface TermItem {
  name: string;
  termNumber: number;
  startDate: string;
  endDate: string;
  status: 'UPCOMING' | 'ACTIVE' | 'GRADING' | 'CLOSED';
}

export default function AdminSchoolsPage() {
  const { locale, t } = useI18n();
  const [activeTab, setActiveTab] = useState<'profile' | 'campuses' | 'calendar'>('profile');

  // Ethiopian school profile
  const schoolProfile = {
    code: 'ENS-AA-001',
    name: 'Menelik II Secondary School',
    nameAmharic: 'ዳግማዊ ምኒልክ 2ኛ ደረጃ ትምህርት ቤት',
    region: 'Addis Ababa',
    subCity: 'Arada Sub-City',
    woreda: 'Woreda 03',
    establishedYear: 1908,
    type: 'GOVERNMENT',
    email: 'info@menelik2.edu.et',
    phone: '+251-11-1234567',
  };

  const campuses: CampusItem[] = [
    {
      id: 'camp-1',
      name: 'Main Preparatory Campus (Grades 11–12)',
      address: 'Arada Sub-City, King George VI St.',
      isMain: true,
      sectionCount: 18,
      capacity: 950,
    },
    {
      id: 'camp-2',
      name: 'Jan Meda Secondary Campus (Grades 9–10)',
      address: 'Near Jan Meda Sports Ground',
      isMain: false,
      sectionCount: 12,
      capacity: 650,
    },
  ];

  const academicCycles = [
    {
      yearEth: '2017 ዓ.ም.',
      yearGreg: '2024–2025 G.C.',
      isCurrent: true,
      terms: [
        {
          name: 'Semester 1 (1ኛ ሴሚስተር)',
          termNumber: 1,
          startDate: '2024-09-16',
          endDate: '2025-01-24',
          status: 'ACTIVE' as const,
        },
        {
          name: 'Semester 2 (2ኛ ሴሚስተር)',
          termNumber: 2,
          startDate: '2025-02-10',
          endDate: '2025-06-27',
          status: 'UPCOMING' as const,
        },
      ],
    },
    {
      yearEth: '2016 ዓ.ም.',
      yearGreg: '2023–2024 G.C.',
      isCurrent: false,
      terms: [
        {
          name: 'Semester 1',
          termNumber: 1,
          startDate: '2023-09-18',
          endDate: '2024-01-26',
          status: 'CLOSED' as const,
        },
        {
          name: 'Semester 2',
          termNumber: 2,
          startDate: '2024-02-12',
          endDate: '2024-06-28',
          status: 'CLOSED' as const,
        },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {locale === 'am' ? 'የትምህርት ቤት ቅንብሮች እና ካምፓሶች' : 'School Settings & Campuses'}
          </h1>
          <p className="text-sm text-slate-500">
            {locale === 'am'
              ? 'የትምህርት ቤቱን ዝርዝር፣ ካምፓሶች እና የትምህርት ዘመን መቁጠሪያ ማስተዳደሪያ'
              : 'Institutional profile, campus locations, and academic calendar cycles'}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 shadow-sm">
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              activeTab === 'profile'
                ? 'bg-primary-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {locale === 'am' ? 'ዝርዝር መረጃ' : 'Profile'}
          </button>
          <button
            onClick={() => setActiveTab('campuses')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              activeTab === 'campuses'
                ? 'bg-primary-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {locale === 'am' ? 'ካምፓሶች' : 'Campuses'} ({campuses.length})
          </button>
          <button
            onClick={() => setActiveTab('calendar')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              activeTab === 'calendar'
                ? 'bg-primary-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {locale === 'am' ? 'የትምህርት ዘመን' : 'Academic Cycles'}
          </button>
        </div>
      </div>

      {/* Tab: School Profile */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-xl bg-primary-50 border border-primary-200 flex items-center justify-center text-primary-700 font-bold text-xl">
                <SchoolIcon className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold text-slate-900">{schoolProfile.name}</h2>
                  <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                    {schoolProfile.code}
                  </span>
                </div>
                <p className="text-sm font-medium text-slate-600 font-ethiopic mt-0.5">
                  {schoolProfile.nameAmharic}
                </p>
                <div className="flex items-center gap-3 text-xs text-slate-500 mt-2">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {schoolProfile.region}, {schoolProfile.subCity}
                  </span>
                  <span>•</span>
                  <span>Est. {schoolProfile.establishedYear} G.C.</span>
                </div>
              </div>
            </div>

            <hr className="border-slate-100" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                <p className="text-xs text-slate-500">Region & Jurisdiction</p>
                <p className="font-medium text-slate-800 mt-0.5">{schoolProfile.region} Education Bureau</p>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                <p className="text-xs text-slate-500">Sub-City & Woreda</p>
                <p className="font-medium text-slate-800 mt-0.5">{schoolProfile.subCity}, {schoolProfile.woreda}</p>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                <p className="text-xs text-slate-500">Official Email</p>
                <p className="font-medium text-slate-800 mt-0.5">{schoolProfile.email}</p>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                <p className="text-xs text-slate-500">Telephone</p>
                <p className="font-medium text-slate-800 mt-0.5">{schoolProfile.phone}</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-6 text-white shadow-sm flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-accent-400 text-slate-900 mb-3">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Active Multi-Tenant License
              </span>
              <h3 className="text-lg font-bold">EduNexus Ethiopia Cloud</h3>
              <p className="text-xs text-slate-300 mt-1">
                Menelik II Secondary School tenant is protected under multi-tenant row-level discriminator isolation.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-700/60 text-xs text-slate-400">
              Tenant ID: <code className="text-white font-mono">sch-e3b0c442-98fc</code>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Campuses */}
      {activeTab === 'campuses' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {campuses.map((campus) => (
              <div
                key={campus.id}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3 relative hover:border-slate-300 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
                      <Building className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">{campus.name}</h3>
                      <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3" />
                        {campus.address}
                      </p>
                    </div>
                  </div>
                  {campus.isMain && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-primary-100 text-primary-800 border border-primary-200">
                      Main Campus
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs">
                  <div>
                    <span className="text-slate-400">Active Sections:</span>
                    <span className="ml-1.5 font-bold text-slate-700">{campus.sectionCount}</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Student Capacity:</span>
                    <span className="ml-1.5 font-bold text-slate-700">{campus.capacity}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Academic Calendar */}
      {activeTab === 'calendar' && (
        <div className="space-y-4">
          {academicCycles.map((cycle, i) => (
            <div key={i} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Calendar className="w-6 h-6 text-primary-600" />
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">{cycle.yearEth} ({cycle.yearGreg})</h3>
                    <p className="text-xs text-slate-500">Ethiopian MoE Standard Secondary Curriculum Cycle</p>
                  </div>
                </div>
                {cycle.isCurrent ? (
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                    Current Active Year
                  </span>
                ) : (
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-600">
                    Archived
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                {cycle.terms.map((term, tIdx) => {
                  const startEth = gregorianToEthiopian(new Date(term.startDate));
                  const endEth = gregorianToEthiopian(new Date(term.endDate));
                  return (
                    <div
                      key={tIdx}
                      className="p-4 rounded-lg border border-slate-100 bg-slate-50 space-y-2 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-800">{term.name}</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          term.status === 'ACTIVE'
                            ? 'bg-primary-100 text-primary-800'
                            : term.status === 'UPCOMING'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-200 text-slate-700'
                        }`}>
                          {term.status}
                        </span>
                      </div>
                      <div className="text-slate-600">
                        <span className="font-ethiopic">{formatEthiopianDate(startEth, locale)}</span>
                        {' — '}
                        <span className="font-ethiopic">{formatEthiopianDate(endEth, locale)}</span>
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {term.startDate} to {term.endDate} (Gregorian)
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
