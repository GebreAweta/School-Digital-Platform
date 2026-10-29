'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  GraduationCap,
  Layers,
  Bell,
  Search,
  Globe,
  LogOut,
  Shield,
  Calendar,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { formatEthiopianDate, gregorianToEthiopian } from '@edunexus/shared';
import { useRoleStore, ROLE_PORTAL_PATHS } from '@/lib/role-store';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { locale, toggleLocale, t } = useI18n();
  const [mounted, setMounted] = useState(false);
  const { currentRole, getProfile, initRole } = useRoleStore();
  const currentProfile = getProfile();
  const [academicYear, setAcademicYear] = useState<string>('2017');

  useEffect(() => {
    setMounted(true);
    initRole();
  }, [initRole]);

  const targetPortal = mounted ? (ROLE_PORTAL_PATHS[currentRole] || '/portal') : '/portal';

  // Compute today's Ethiopian date
  const todayEth = gregorianToEthiopian(new Date());
  const todayEthString = formatEthiopianDate(todayEth, locale);

  return (
    <div className="min-h-screen bg-slate-100/70 flex flex-col antialiased">
      {/* Top Banner Ribbon (Ethiopian National Colors) */}
      <div className="h-1 flex w-full z-40">
        <div className="h-full w-1/3 bg-[#007A3D]" />
        <div className="h-full w-1/3 bg-[#FDB913]" />
        <div className="h-full w-1/3 bg-[#DA121A]" />
      </div>

      {/* Top Main Navigation Bar (Full Width, No Sidebar) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left: Institution Branding & Portal Links */}
          <div className="flex items-center gap-4 sm:gap-6">
            <Link href={targetPortal} className="flex items-center gap-3 group">
              <div className="h-10 w-10 rounded-xl bg-primary-600 flex items-center justify-center text-white shadow-md shadow-primary-900/30 group-hover:bg-primary-700 transition-colors">
                <GraduationCap className="h-6 w-6 text-accent-300" />
              </div>
              <div className="overflow-hidden">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-base tracking-tight text-slate-900">EduNexus</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-accent-500 text-slate-950 px-1 py-0.2 rounded font-mono">
                    ET
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 truncate font-medium">
                  {locale === 'am' ? 'ዳግማዊ ምኒልክ 2ኛ ደረጃና መሰናዶ ት/ቤት' : 'Menelik II Secondary School'}
                </p>
              </div>
            </Link>

            {/* Quick Portals Hub Link */}
            <Link
              href="/portal"
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                pathname === '/portal'
                  ? 'bg-primary-50 text-primary-700 border-primary-200'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              <Layers className="h-3.5 w-3.5 text-primary-600" />
              <span>{locale === 'am' ? 'ሁሉም ፖርታሎች' : 'All Portals'}</span>
            </Link>
          </div>

          {/* Center: Search */}
          <div className="relative flex-1 max-w-xs hidden md:block">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <Search className="h-3.5 w-3.5" />
            </div>
            <input
              type="search"
              placeholder={t('common.search')}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-8 pr-3 py-1.5 text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 transition-all"
            />
          </div>

          {/* Right: Academic Year, Date, Language, Authenticated User Pill */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Academic Year Selector */}
            <div className="hidden sm:flex items-center bg-slate-100 border border-slate-200 rounded-lg px-2.5 py-1 text-xs">
              <span className="text-slate-500 mr-1.5 font-medium hidden lg:inline">
                {t('common.academicYear')}:
              </span>
              <select
                value={academicYear}
                onChange={(e) => setAcademicYear(e.target.value)}
                className="bg-transparent font-bold text-primary-700 cursor-pointer focus:outline-none text-xs"
                aria-label={t('common.academicYear')}
              >
                <option value="2017">2017 {locale === 'am' ? 'ዓ.ም.' : 'E.C.'}</option>
                <option value="2016">2016 {locale === 'am' ? 'ዓ.ም.' : 'E.C.'}</option>
                <option value="2015">2015 {locale === 'am' ? 'ዓ.ም.' : 'E.C.'}</option>
              </select>
            </div>

            {/* Ethiopian Date Pill */}
            <div
              className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-primary-50 text-primary-800 border border-primary-200 text-xs font-semibold"
              suppressHydrationWarning
            >
              <Calendar className="h-3.5 w-3.5 text-primary-600" />
              <span suppressHydrationWarning>{mounted ? todayEthString : '2017 E.C.'}</span>
            </div>

            {/* Language Switcher Button */}
            <button
              type="button"
              onClick={toggleLocale}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 text-xs font-semibold transition-colors"
              aria-label="Toggle Language"
            >
              <Globe className="h-3.5 w-3.5 text-primary-600" />
              <span>{locale === 'en' ? 'አማርኛ' : 'English'}</span>
            </button>

            {/* Notification Bell */}
            <button
              type="button"
              className="relative p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
              aria-label={t('common.notifications')}
            >
              <Bell className="h-4 w-4" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
            </button>

            {/* Authenticated User & Role Profile Card */}
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
              {mounted ? (
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-full bg-primary-700 text-white font-bold flex items-center justify-center text-xs border border-primary-500 shadow-xs">
                    {currentProfile.avatarInitials}
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className="text-xs font-bold text-slate-900 leading-tight">
                      {locale === 'am' ? currentProfile.nameAm : currentProfile.name}
                    </p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <span className="text-[9px] font-mono font-bold uppercase bg-primary-50 text-primary-700 px-1.5 py-0.2 rounded border border-primary-200">
                        {currentRole.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-slate-200 animate-pulse" />
                  <div className="hidden sm:block">
                    <div className="h-3 w-20 bg-slate-200 rounded animate-pulse" />
                    <div className="h-2 w-14 bg-slate-200 rounded animate-pulse mt-1" />
                  </div>
                </div>
              )}

              {/* Log Out Button */}
              <Link
                href="/login"
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors ml-1"
                title={t('common.logout')}
                aria-label={t('common.logout')}
              >
                <LogOut className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area (Full Screen Width) */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
}
