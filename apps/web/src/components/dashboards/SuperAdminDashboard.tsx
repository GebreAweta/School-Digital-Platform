'use client';

import React from 'react';
import Link from 'next/link';
import {
  Globe2,
  Building,
  Users,
  Activity,
  ShieldCheck,
  Server,
  Database,
  ArrowUpRight,
  Plus,
  RefreshCw,
  Cpu,
  Radio,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { ROLE_PROFILES } from '@/lib/role-store';

export function SuperAdminDashboard() {
  const { locale, t } = useI18n();
  const profile = ROLE_PROFILES.SUPER_ADMIN;

  const kpis = [
    {
      title: locale === 'am' ? 'የሚተዳደሩ ትምህርት ቤቶች' : 'Managed School Tenants',
      value: '14 Schools',
      change: '+2 This Term',
      subtext: 'Addis Ababa, Oromia, Amhara, Sidama',
      icon: Building,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      title: locale === 'am' ? 'ጠቅላላ የተመዘገቡ ተማሪዎች' : 'Total Platform Learners',
      value: '18,450',
      change: '+1,240',
      subtext: 'Grades 9–12 across all tenants',
      icon: Users,
      color: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      title: locale === 'am' ? 'የስርዓት ዝግጁነት ምጣኔ' : 'System Availability Uptime',
      value: '99.98%',
      change: 'P95: 42ms',
      subtext: 'PostgreSQL Pool & Redis Cluster',
      icon: Activity,
      color: 'bg-purple-50 text-purple-700 border-purple-200',
    },
    {
      title: locale === 'am' ? 'የቀን ኤፒአይ ጥያቄዎች ብዛት' : 'Daily API Traffic',
      value: '428,500',
      change: 'Normal',
      subtext: 'Peak: 8:30 AM roll calls',
      icon: Radio,
      color: 'bg-amber-50 text-amber-700 border-amber-200',
    },
  ];

  const tenantSchools = [
    { name: 'Menelik II Secondary School', region: 'Addis Ababa (Arada)', students: 1420, staff: 68, health: 'OPTIMAL', code: 'ENS-AA-001' },
    { name: 'Bole Secondary & Preparatory School', region: 'Addis Ababa (Bole)', students: 1650, staff: 76, health: 'OPTIMAL', code: 'ENS-AA-002' },
    { name: 'Shimeles Habte Secondary School', region: 'Addis Ababa (Kirkos)', students: 1280, staff: 58, health: 'OPTIMAL', code: 'ENS-AA-003' },
    { name: 'Hawassa Comprehensive Preparatory', region: 'Sidama (Hawassa)', students: 1890, staff: 82, health: 'OPTIMAL', code: 'ENS-SD-001' },
    { name: 'Adama General Secondary School', region: 'Oromia (Adama)', students: 1740, staff: 74, health: 'OPTIMAL', code: 'ENS-OR-001' },
    { name: 'Bahir Dar Preparatory School', region: 'Amhara (Bahir Dar)', students: 1520, staff: 70, health: 'OPTIMAL', code: 'ENS-AM-001' },
  ];

  const syncPipelines = [
    { agency: 'Addis Ababa Education Bureau (AAEB)', status: 'Active Sync', latency: '4s ago' },
    { agency: 'Oromia Regional Education Bureau', status: 'Active Sync', latency: '12m ago' },
    { agency: 'Amhara Regional Education Bureau', status: 'Active Sync', latency: '28m ago' },
    { agency: 'Ministry of Education National EMIS', status: 'Connected', latency: '1h ago' },
  ];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-950 via-purple-950 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-accent-300 text-xs font-semibold mb-3 border border-white/10">
            <Globe2 className="h-3.5 w-3.5" />
            <span>{locale === 'am' ? 'የበላይ አስተዳዳሪ ብሄራዊ ኮክፒት' : 'Super Admin National Governance'} • Ministry Level</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {t('dashboard.welcome')}, {locale === 'am' ? profile.nameAm : profile.name}
          </h1>
          <p className="mt-2 text-sm text-slate-200 leading-relaxed">
            {locale === 'am'
              ? 'መላው የኢትዮጵያ ሁለተኛ ደረጃ ትምህርት ቤቶችን የዳታ ቋት፣ የክልል ትምህርት ቢሮዎች ቅንጅት፣ የደህንነት ኦዲት እና አዳዲስ ት/ቤቶችን ምዝገባ ያስተዳድሩ።'
              : 'Govern multi-school tenancy segregation, oversee regional education bureau synchronization pipelines, and inspect platform resilience.'}
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className="px-2.5 py-1 bg-white/10 rounded-md border border-white/10 text-slate-200">
              {profile.schoolName}
            </span>
            <span className="px-2.5 py-1 bg-purple-500 text-white font-bold rounded-md">
              {profile.badge}
            </span>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div
              key={idx}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  {kpi.title}
                </span>
                <div className={`p-2 rounded-lg border ${kpi.color}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-slate-900">{kpi.value}</span>
                <span className="inline-flex items-center text-xs font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                  {kpi.change}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-400">{kpi.subtext}</p>
            </div>
          );
        })}
      </div>

      {/* Middle Grid: Multi-School Tenant Table & Bureau Sync */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Tenant Health */}
        <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {locale === 'am' ? 'የተመዘገቡ የሁለተኛ ደረጃ ት/ቤቶች ዝርዝር' : 'Registered School Tenants & Health'}
              </h2>
              <p className="text-xs text-slate-500">Row-level security tenant isolation verified</p>
            </div>
            <Link
              href="/admin/schools"
              className="text-xs font-bold text-primary-600 hover:text-primary-800 flex items-center gap-1"
            >
              All Schools →
            </Link>
          </div>

          <div className="mt-4 divide-y divide-slate-100">
            {tenantSchools.map((school) => (
              <div key={school.code} className="py-3 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900">{school.name}</span>
                    <span className="text-[10px] font-mono text-slate-400">{school.code}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">{school.region}</p>
                </div>
                <div className="flex items-center gap-4 text-right">
                  <div>
                    <span className="text-xs font-bold font-mono text-slate-900">{school.students.toLocaleString()} Learners</span>
                    <span className="block text-[10px] text-slate-400">{school.staff} Faculty</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-mono">
                    {school.health}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bureau Sync Pipelines */}
        <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900">
                {locale === 'am' ? 'የክልል ትምህርት ቢሮዎች ቅንጅት' : 'Regional Bureau Pipelines'}
              </h2>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                MoE Online
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {syncPipelines.map((pipe, i) => (
                <div key={i} className="p-3 rounded-lg border border-slate-200 bg-slate-50/70">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">{pipe.agency}</span>
                  </div>
                  <div className="flex items-center justify-between mt-1 text-[11px]">
                    <span className="text-emerald-700 font-semibold">{pipe.status}</span>
                    <span className="text-slate-400 font-mono">{pipe.latency}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex gap-2">
            <Link
              href="/admin/schools"
              className="flex-1 text-xs font-bold bg-primary-600 hover:bg-primary-700 text-white py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 shadow-xs"
            >
              <Plus className="h-3.5 w-3.5" />
              Provision New Tenant
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
