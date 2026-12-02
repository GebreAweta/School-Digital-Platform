'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  Globe,
  Bell,
  Search,
  School,
  LogOut,
  PanelLeftClose,
  PanelLeft,
  Calendar,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { formatEthiopianDate, gregorianToEthiopian } from '@edunexus/shared';
import { useRoleStore, ROLE_PORTAL_PATHS } from '@/lib/role-store';
import { useCalendarStore } from '@/lib/calendar-store';
import { clearAuthTokens } from '@/lib/api/client';
import { DashboardSidebar } from '@/components/navigation/DashboardSidebar';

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
  const {
    academicYears,
    selectedYearId,
    setSelectedYearId,
    fetchCalendarContext,
  } = useCalendarStore();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    setMounted(true);
    initRole();
    fetchCalendarContext();
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('edunexus_sidebar_collapsed');
      if (saved === 'true') {
        setSidebarCollapsed(true);
      }
    }
  }, [initRole, fetchCalendarContext]);

  const toggleSidebarCollapsed = () => {
    const next = !sidebarCollapsed;
    setSidebarCollapsed(next);
    if (typeof window !== 'undefined') {
      localStorage.setItem('edunexus_sidebar_collapsed', String(next));
    }
  };

  const targetPortal = mounted ? (ROLE_PORTAL_PATHS[currentRole] || '/dashboard') : '/dashboard';

  const handleSignOut = async () => {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch {
      // Proceed with local cleanup even if request fails
    } finally {
      clearAuthTokens();
      if (typeof window !== 'undefined') {
        localStorage.removeItem('edunexus_current_role');
        document.cookie =
          'edunexus_session=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax';
        window.location.replace('/login');
      }
    }
  };

  // Compute today's Ethiopian date dynamically from real date
  const todayEth = gregorianToEthiopian(new Date());
  const todayEthString = formatEthiopianDate(todayEth, locale);

  return (
    <div className="min-h-screen bg-slate-100/70 flex flex-col antialiased">
      {/* Top Banner Ribbon (Ethiopian National Colors) */}
      <div className="h-1 flex w-full z-40 sticky top-0">
        <div className="h-full w-1/3 bg-[#007A3D]" />
        <div className="h-full w-1/3 bg-[#FDB913]" />
        <div className="h-full w-1/3 bg-[#DA121A]" />
      </div>

      {/* Top Navigation Bar */}
      <header className="h-14 bg-white border-b border-slate-200/80 sticky top-1 z-30 flex items-center justify-between px-3 sm:px-6 shadow-sm">
        {/* Left: Mobile hamburger & Institutional Identity */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
            aria-label="Toggle mobile menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Desktop Sidebar Collapse Toggle */}
          <button
            type="button"
            onClick={toggleSidebarCollapsed}
            className="hidden md:flex p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            title={sidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            aria-label={sidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {sidebarCollapsed ? (
              <PanelLeft className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>

          {/* School Badge & Portal Identity */}
          <Link href={targetPortal} className="flex items-center gap-2.5 group">
            <div className="h-8 w-8 rounded-lg bg-primary-600 text-white flex items-center justify-center font-bold text-sm shadow-sm">
              <School className="h-4 w-4" />
            </div>
            <div className="hidden sm:block leading-tight">
              <div className="font-bold text-slate-900 text-xs sm:text-sm tracking-tight flex items-center gap-1.5">
                <span>EduNexusET</span>
                <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Sec &amp; Prep
                </span>
              </div>
              <p className="text-[11px] text-slate-500 truncate max-w-[200px] lg:max-w-[280px]">
                {mounted ? currentProfile.schoolName : 'Menelik II Secondary School'}
              </p>
            </div>
          </Link>
        </div>

        {/* Center: Global Search Bar */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder={t('common.searchPlaceholder') || "Search anything (students, classes, records)..."}
              className="w-full bg-slate-50 hover:bg-slate-100/80 focus:bg-white text-xs rounded-xl pl-9 pr-4 py-2 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Right: Academic Year, Date, Language, Authenticated User Pill */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Dynamic Academic Year Selector */}
          <div className="hidden sm:flex items-center bg-slate-100 border border-slate-200 rounded-lg px-2.5 py-1 text-xs">
            <span className="text-slate-500 mr-1.5 font-medium hidden lg:inline">
              {t('common.academicYear')}:
            </span>
            <select
              value={selectedYearId}
              onChange={(e) => setSelectedYearId(e.target.value)}
              className="bg-transparent font-bold text-primary-700 cursor-pointer focus:outline-none text-xs"
              aria-label={t('common.academicYear')}
            >
              {academicYears.length > 0 ? (
                academicYears.map((ay) => (
                  <option key={ay.id} value={ay.id}>
                    {ay.ethiopianYear} {locale === 'am' ? 'ዓ.ም.' : 'E.C.'} {ay.isCurrent ? `(${locale === 'am' ? 'አሁን' : 'Active'})` : ''}
                  </option>
                ))
              ) : (
                <option value="">{todayEth.year} {locale === 'am' ? 'ዓ.ም.' : 'E.C.'}</option>
              )}
            </select>
          </div>

          {/* Dynamic Ethiopian Date Pill */}
          <div
            className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-primary-50 text-primary-800 border border-primary-200 text-xs font-semibold"
            suppressHydrationWarning
          >
            <Calendar className="h-3.5 w-3.5 text-primary-600" />
            <span suppressHydrationWarning>{mounted ? todayEthString : `${todayEth.year} ${locale === 'am' ? 'ዓ.ም.' : 'E.C.'}`}</span>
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

          {/* Notifications Link */}
          <Link
            href="/notifications"
            className="p-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 relative transition-colors"
            aria-label="View Notifications"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
          </Link>

          {/* User Account / Profile Badge */}
          <div className="flex items-center gap-2 pl-1 sm:pl-2 border-l border-slate-200">
            <Link
              href="/profile"
              className="flex items-center gap-2 hover:opacity-85 transition-opacity"
              title="View Profile & Settings"
            >
              <div className="h-8 w-8 rounded-full bg-primary-700 text-white font-bold text-xs flex items-center justify-center ring-2 ring-primary-100">
                {mounted ? currentProfile.avatarInitials : 'ET'}
              </div>
              <div className="hidden xl:block text-left leading-tight">
                <div className="text-xs font-semibold text-slate-800 truncate max-w-[120px]">
                  {mounted ? currentProfile.name : 'Academic Staff'}
                </div>
                <div className="text-[10px] text-slate-500 font-mono">
                  {mounted ? currentProfile.title : 'USER'}
                </div>
              </div>
            </Link>

            {/* Logout Shortcut */}
            <button
              type="button"
              onClick={handleSignOut}
              disabled={signingOut}
              className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors ml-0.5 disabled:opacity-50"
              title="Sign Out"
              aria-label="Sign Out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace with Role-Specific Navigation Sidebar */}
      <div className="flex flex-1 overflow-hidden">
        {/* Unified Dashboard Navigation Sidebar */}
        <DashboardSidebar
          collapsed={sidebarCollapsed}
          onToggleCollapse={toggleSidebarCollapsed}
          mobileOpen={mobileSidebarOpen}
          onMobileClose={() => setMobileSidebarOpen(false)}
        />

        {/* Content Viewport */}
        <main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      {/* Low-Bandwidth / Footer Security Notice */}
      <footer className="h-8 bg-white border-t border-slate-200/80 px-4 flex items-center justify-between text-[11px] text-slate-500">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
          <span>INSA-Encrypted MoE Gateway</span>
          <span className="hidden sm:inline text-slate-300">•</span>
          <span className="hidden sm:inline font-mono">v1.0.4-prod</span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/offline" className="hover:text-primary-700 transition-colors">
            Offline Cache Ready
          </Link>
          <span className="text-slate-300">•</span>
          <Link href="/privacy" className="hover:text-primary-700 transition-colors">
            MoE Data Sovereignty
          </Link>
        </div>
      </footer>
    </div>
  );
}
