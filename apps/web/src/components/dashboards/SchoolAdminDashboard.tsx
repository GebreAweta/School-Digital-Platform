'use client';

import React from 'react';
import Link from 'next/link';
import {
  Users,
  Shield,
  Building2,
  Bus,
  KeyRound,
  Server,
  Settings,
  UserPlus,
  RefreshCw,
  HardDrive,
  Database,
  CheckCircle2,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { ROLE_PROFILES } from '@/lib/role-store';

export function SchoolAdminDashboard() {
  const { locale, t } = useI18n();
  const profile = ROLE_PROFILES.SCHOOL_ADMIN;

  const kpis = [
    {
      title: locale === 'am' ? 'ንቁ የስርዓት ተጠቃሚዎች' : 'Active System Users',
      value: '1,512',
      change: '100% Verified',
      subtext: '1,420 Students • 92 Staff',
      icon: Users,
      color: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      title: locale === 'am' ? 'የደህንነትና የመግቢያ ክፍለ-ጊዜያት' : 'Active Security Sessions',
      value: '148',
      change: '0 Flags',
      subtext: '2FA enforced on staff roles',
      icon: Shield,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      title: locale === 'am' ? 'የክፍሎችና ላቦራቶሪዎች አጠቃቀም' : 'Room & Lab Utilization',
      value: '32 / 34',
      change: '94.1%',
      subtext: '2 Science labs under maintenance',
      icon: Building2,
      color: 'bg-purple-50 text-purple-700 border-purple-200',
    },
    {
      title: locale === 'am' ? 'የትምህርት ቤት አውቶቡሶች ሁኔታ' : 'School Transport Fleet',
      value: '8 / 8 Active',
      change: '520 Riders',
      subtext: 'All morning routes cleared',
      icon: Bus,
      color: 'bg-amber-50 text-amber-700 border-amber-200',
    },
  ];

  const pendingUserTasks = [
    { id: 'usr-01', user: 'Dawit Solomon (Student)', req: 'Password Reset Request via SMS Token', role: 'STUDENT', time: '10 mins ago' },
    { id: 'usr-02', user: 'W/ro Marta Solomon', req: 'Staff 2FA Authenticator Re-link', role: 'TEACHER', time: '42 mins ago' },
    { id: 'usr-03', user: 'Solomon Tesfaye (Parent)', req: 'New Student Link Verification (Child: 10B)', role: 'PARENT', time: '1 hr ago' },
  ];

  const facilityStatus = [
    { name: 'ICT Laboratory (50 Desktops & Starlink WAN)', status: 'Operational', ping: '12ms' },
    { name: 'Main Campus Diesel Generator & Solar Grid', status: 'Online (Full)', ping: 'Standby' },
    { name: 'Physics & Chemistry Laboratories', status: 'Operational', ping: 'Checked' },
    { name: 'Local Backup Storage Appliance (PostgreSQL)', status: 'Syncing', ping: '99.9%' },
  ];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-primary-950 rounded-2xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-accent-300 text-xs font-semibold mb-3 border border-white/10">
            <Building2 className="h-3.5 w-3.5" />
            <span>{locale === 'am' ? 'የትምህርት ቤት አስተዳዳሪ ኮክፒት' : 'School Tenant Operations Cockpit'} • Operations & IT</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {t('dashboard.welcome')}, {locale === 'am' ? profile.nameAm : profile.name}
          </h1>
          <p className="mt-2 text-sm text-slate-200 leading-relaxed">
            {locale === 'am'
              ? 'የትምህርት ቤቱን የተጠቃሚዎች መለያ፣ የክፍሎችና የህንፃዎች አጠቃቀም፣ የደህንነት ኦዲት እና የትራንስፖርት መርሃ-ግብር ከዚህ ገጽ ያስተዳድሩ።'
              : 'Provision user accounts, configure academic term boundaries, monitor campus infrastructure, and oversee tenant-level security.'}
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className="px-2.5 py-1 bg-white/10 rounded-md border border-white/10 text-slate-200">
              {profile.schoolName}
            </span>
            <span className="px-2.5 py-1 bg-primary-500 text-white font-bold rounded-md">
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
                <span className="inline-flex items-center text-xs font-semibold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">
                  {kpi.change}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-400">{kpi.subtext}</p>
            </div>
          );
        })}
      </div>

      {/* Middle Grid: User Queue & Facilities */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* User Account Operations */}
        <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {locale === 'am' ? 'የተጠቃሚዎች መለያና ይለፍ ቃል ጥያቄዎች' : 'User Provisioning & Credential Queue'}
              </h2>
              <p className="text-xs text-slate-500">Security tokens and 2FA recovery requests</p>
            </div>
            <Link href="/admin/users" className="text-xs font-bold text-primary-600 hover:underline">
              User Directory →
            </Link>
          </div>

          <div className="mt-4 divide-y divide-slate-100">
            {pendingUserTasks.map((task) => (
              <div key={task.id} className="py-3 flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900">{task.user}</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-100 text-slate-700">
                      {task.role}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-0.5">{task.req}</p>
                  <span className="text-[10px] text-slate-400">{task.time}</span>
                </div>
                <button
                  type="button"
                  className="text-xs font-semibold bg-primary-50 text-primary-700 hover:bg-primary-100 border border-primary-200 px-2.5 py-1 rounded"
                >
                  Authorize
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Facilities & Systems */}
        <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900">
                {locale === 'am' ? 'የትምህርት ቤት መሰረተ-ልማትና ሰርቨሮች' : 'Campus Infrastructure & Utilities'}
              </h2>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                All Healthy
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {facilityStatus.map((item, idx) => (
                <div key={idx} className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-800">{item.name}</span>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      <span className="text-[11px] text-emerald-700 font-semibold">{item.status}</span>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-600">{item.ping}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex gap-2">
            <Link
              href="/admin/users"
              className="flex-1 text-xs font-bold bg-primary-600 hover:bg-primary-700 text-white py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 shadow-xs"
            >
              <UserPlus className="h-3.5 w-3.5" />
              Add User
            </Link>
            <Link
              href="/transport"
              className="text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 px-3 rounded-lg flex items-center justify-center gap-1"
            >
              <Bus className="h-3.5 w-3.5" />
              Fleet
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
