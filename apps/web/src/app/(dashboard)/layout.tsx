'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  UserCheck,
  CalendarDays,
  CreditCard,
  Award,
  Clock,
  BookOpen,
  Bus,
  Settings,
  Bell,
  Menu,
  X,
  Search,
  ChevronDown,
  Globe,
  LogOut,
  Shield,
  Calendar,
  School as SchoolIcon,
  HeartHandshake,
  Layers,
  FileText,
  Megaphone,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useI18n } from '@/lib/i18n';
import { formatEthiopianDate, gregorianToEthiopian } from '@edunexus/shared';

interface NavItem {
  nameKey: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
}

const navItems: NavItem[] = [
  { nameKey: 'nav.dashboard', href: '/dashboard', icon: LayoutDashboard },
  { nameKey: 'nav.schools', href: '/admin/schools', icon: SchoolIcon },
  { nameKey: 'nav.users', href: '/admin/users', icon: Shield },
  { nameKey: 'nav.academics', href: '/academics', icon: Layers },
  { nameKey: 'nav.students', href: '/students', icon: Users, badge: '1,420' },
  { nameKey: 'nav.parents', href: '/parents', icon: HeartHandshake },
  { nameKey: 'nav.teachers', href: '/teachers', icon: UserCheck, badge: '68' },
  { nameKey: 'nav.timetable', href: '/timetable', icon: Clock },
  { nameKey: 'nav.assignments', href: '/assignments', icon: FileText },
  { nameKey: 'nav.fees', href: '/fees', icon: CreditCard },
  { nameKey: 'nav.grades', href: '/grades', icon: Award },
  { nameKey: 'nav.attendance', href: '/attendance', icon: CalendarDays },
  { nameKey: 'nav.library', href: '/library', icon: BookOpen },
  { nameKey: 'nav.transport', href: '/transport', icon: Bus },
  { nameKey: 'nav.announcements', href: '/announcements', icon: Megaphone },
  { nameKey: 'nav.ai', href: '/ai-assistant', icon: Sparkles, badge: 'AI' },
  { nameKey: 'nav.settings', href: '/settings', icon: Settings },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { locale, toggleLocale, t } = useI18n();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentRole, setCurrentRole] = useState<string>('PRINCIPAL');
  const [academicYear, setAcademicYear] = useState<string>('2017');

  // Compute today's Ethiopian date
  const todayEth = gregorianToEthiopian(new Date());
  const todayEthString = formatEthiopianDate(todayEth, locale);

  const rolesList = [
    { key: 'PRINCIPAL', nameEn: 'Principal', nameAm: 'ርዕሰ-መምህር' },
    { key: 'VICE_PRINCIPAL', nameEn: 'Vice Principal', nameAm: 'ምክትል ርዕሰ-መምህር' },
    { key: 'ACADEMIC_COORDINATOR', nameEn: 'Academic Coord.', nameAm: 'የትምህርት አስተባባሪ' },
    { key: 'TEACHER', nameEn: 'Subject Teacher', nameAm: 'መምህር' },
    { key: 'CLASS_TEACHER', nameEn: 'Homeroom Teacher', nameAm: 'የክፍል ኃላፊ' },
    { key: 'ACCOUNTANT', nameEn: 'Finance / Accountant', nameAm: 'የሂሳብ ሹም' },
    { key: 'SCHOOL_ADMIN', nameEn: 'School Admin', nameAm: 'አስተዳዳሪ' },
    { key: 'SUPER_ADMIN', nameEn: 'Super Admin', nameAm: 'የበላይ አስተዳዳሪ' },
  ];

  return (
    <div className="min-h-screen bg-slate-100/70 flex flex-col antialiased">
      {/* Top Banner Ribbon */}
      <div className="h-1 flex w-full z-40">
        <div className="h-full w-1/3 bg-[#007A3D]" />
        <div className="h-full w-1/3 bg-[#FDB913]" />
        <div className="h-full w-1/3 bg-[#DA121A]" />
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm lg:hidden transition-opacity"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* Sidebar */}
        <aside
          className={cn(
            'fixed inset-y-0 left-0 z-50 w-72 bg-slate-900 text-slate-100 flex flex-col transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 shadow-xl lg:shadow-none',
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          )}
        >
          {/* Logo & Institution Header */}
          <div className="p-4 border-b border-slate-800 flex items-center justify-between">
            <Link href="/dashboard" className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-primary-600 flex items-center justify-center text-white shadow-md shadow-primary-900/40">
                <GraduationCap className="h-6 w-6 text-accent-300" />
              </div>
              <div className="overflow-hidden">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-base tracking-tight text-white">EduNexus</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-accent-500 text-slate-950 px-1 py-0.2 rounded font-mono">
                    ET
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 truncate font-medium">Addis Ababa Secondary</p>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              aria-label="Close Sidebar"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Active Role Selector Badge */}
          <div className="px-4 py-3 bg-slate-950/60 border-b border-slate-800/80">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span className="font-medium flex items-center gap-1 text-[11px]">
                <Shield className="h-3 w-3 text-accent-400" /> Active Role
              </span>
              <span className="text-[10px] text-accent-400 uppercase font-mono font-semibold">RBAC Verified</span>
            </div>
            <select
              value={currentRole}
              onChange={(e) => setCurrentRole(e.target.value)}
              className="w-full text-xs font-semibold bg-slate-800/90 text-slate-200 border border-slate-700 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-primary-500 cursor-pointer"
            >
              {rolesList.map((r) => (
                <option key={r.key} value={r.key}>
                  {r.key}: {locale === 'am' ? r.nameAm : r.nameEn}
                </option>
              ))}
            </select>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={cn(
                    'flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all group',
                    isActive
                      ? 'bg-primary-600 text-white shadow-md shadow-primary-900/30 font-semibold'
                      : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={cn('h-4 w-4 transition-colors', isActive ? 'text-accent-300' : 'text-slate-400 group-hover:text-white')} />
                    <span>{t(item.nameKey)}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={cn(
                        'text-[10px] font-bold px-2 py-0.5 rounded-full font-mono',
                        isActive ? 'bg-primary-800 text-accent-200' : 'bg-slate-800 text-slate-400 group-hover:bg-slate-700 text-slate-300'
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Sidebar Footer User Info */}
          <div className="p-3 border-t border-slate-800 bg-slate-950/40">
            <div className="flex items-center gap-3 px-2 py-1.5">
              <div className="h-9 w-9 rounded-full bg-slate-700 text-white font-bold flex items-center justify-center text-xs border border-slate-600">
                YH
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-white truncate">Ato Yohannes Haile</p>
                <p className="text-[11px] text-slate-400 truncate">{t(`roles.${currentRole}`)}</p>
              </div>
              <Link
                href="/login"
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                title={t('common.logout')}
                aria-label={t('common.logout')}
              >
                <LogOut className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
          {/* Top Navbar */}
          <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
            <div className="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
              {/* Left: Mobile hamburger & Search */}
              <div className="flex items-center gap-3 flex-1 max-w-lg">
                <button
                  type="button"
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
                  aria-label="Open Sidebar"
                >
                  <Menu className="h-5 w-5" />
                </button>

                {/* Global Search Input */}
                <div className="relative w-full hidden sm:block">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                    <Search className="h-4 w-4" />
                  </div>
                  <input
                    type="search"
                    placeholder={t('common.search')}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-4 py-1.5 text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 transition-all"
                  />
                </div>
              </div>

              {/* Right: Academic Year Selector, Ethiopian Calendar peek, Language Switcher, Notifications */}
              <div className="flex items-center gap-2 sm:gap-3">
                {/* Academic Year Selector */}
                <div className="flex items-center bg-slate-100 border border-slate-200 rounded-lg px-2.5 py-1 text-xs">
                  <span className="text-slate-500 mr-1.5 font-medium hidden md:inline">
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

                {/* Ethiopian Date Quick Peek Pill */}
                <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-primary-50 text-primary-800 border border-primary-200 text-xs font-semibold">
                  <Calendar className="h-3.5 w-3.5 text-primary-600" />
                  <span>{todayEthString}</span>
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
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
                </button>
              </div>
            </div>
          </header>

          {/* Page Content Body */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
