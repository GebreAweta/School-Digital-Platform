'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import {
  DashboardSidebarConfig,
  ADMIN_SIDEBAR_CONFIG,
  TEACHER_SIDEBAR_CONFIG,
  STUDENT_SIDEBAR_CONFIG,
  PARENT_SIDEBAR_CONFIG,
  PORTAL_SIDEBAR_CONFIG,
  SETTINGS_SIDEBAR_CONFIG,
} from './sidebar-config';

interface DashboardSidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export function DashboardSidebar({
  mobileOpen,
  onMobileClose,
  collapsed,
  onToggleCollapse,
}: DashboardSidebarProps) {
  const pathname = usePathname();
  const { locale } = useI18n();
  const isAm = locale === 'am';
  const [currentTabParam, setCurrentTabParam] = useState<string>('dashboard');

  // Sync tab with URL search parameter
  useEffect(() => {
    const syncTab = () => {
      if (typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        setCurrentTabParam(params.get('tab')?.toLowerCase() || 'dashboard');
      }
    };
    syncTab();
    window.addEventListener('popstate', syncTab);
    window.addEventListener('edunexus_tab_change', syncTab);
    return () => {
      window.removeEventListener('popstate', syncTab);
      window.removeEventListener('edunexus_tab_change', syncTab);
    };
  }, [pathname]);

  // Determine which sidebar config to render based on current route
  const getSidebarConfig = (): DashboardSidebarConfig => {
    // 1. Role-specific portal routes & direct routes take absolute precedence
    if (pathname.startsWith('/portal/student') || pathname.startsWith('/student')) {
      return STUDENT_SIDEBAR_CONFIG;
    }
    if (pathname.startsWith('/portal/teacher') || pathname.startsWith('/teacher')) {
      return TEACHER_SIDEBAR_CONFIG;
    }
    if (pathname.startsWith('/portal/parent') || pathname.startsWith('/parent')) {
      return PARENT_SIDEBAR_CONFIG;
    }
    if (
      pathname.startsWith('/admin') ||
      pathname.startsWith('/portal/admin') ||
      pathname.startsWith('/portal/leadership') ||
      pathname.startsWith('/portal/academics') ||
      pathname.startsWith('/portal/finance')
    ) {
      return ADMIN_SIDEBAR_CONFIG;
    }
    if (pathname.startsWith('/portal')) {
      return PORTAL_SIDEBAR_CONFIG;
    }
    if (pathname.startsWith('/settings') || pathname === '/profile') {
      return SETTINGS_SIDEBAR_CONFIG;
    }
    // Fallback mapping for top-level shortcuts
    if (
      pathname.startsWith('/students') ||
      pathname.startsWith('/teachers') ||
      pathname.startsWith('/attendance') ||
      pathname.startsWith('/assignments') ||
      pathname.startsWith('/library') ||
      pathname.startsWith('/timetable') ||
      pathname.startsWith('/finance') ||
      pathname.startsWith('/counseling') ||
      pathname.startsWith('/transport')
    ) {
      return ADMIN_SIDEBAR_CONFIG;
    }
    return ADMIN_SIDEBAR_CONFIG;
  };

  const config = getSidebarConfig();
  const HeaderIcon = config.icon;

  // Auto-close mobile drawer on route navigation
  useEffect(() => {
    if (mobileOpen) {
      onMobileClose();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const isLinkActive = (href: string, exact?: boolean) => {
    const [targetPath, targetQuery] = href.split('?');
    if (targetQuery && targetQuery.includes('tab=')) {
      const targetTab = new URLSearchParams(targetQuery).get('tab');
      if (
        pathname === targetPath ||
        (pathname.startsWith('/portal/student') && targetPath.startsWith('/portal/student')) ||
        (pathname.startsWith('/student') && targetPath.startsWith('/portal/student')) ||
        (pathname.startsWith('/portal/teacher') && targetPath.startsWith('/portal/teacher')) ||
        (pathname.startsWith('/teacher') && targetPath.startsWith('/portal/teacher'))
      ) {
        return currentTabParam === targetTab?.toLowerCase();
      }
    }
    if (exact || href === '/admin' || href === '/teacher' || href === '/student' || href === '/parent' || href === '/portal') {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white text-slate-800 border-r border-slate-200 select-none">
      {/* 1. Brand & Dashboard Identity Header */}
      <div className={`p-4 border-b border-slate-100 flex items-center ${collapsed ? 'justify-center' : 'justify-between'} gap-2`}>
        {!collapsed ? (
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="h-10 w-10 shrink-0 rounded-xl bg-gradient-to-tr from-primary-700 to-primary-500 text-white flex items-center justify-center shadow-md shadow-primary-900/20">
              <HeaderIcon className="h-5 w-5 text-amber-300" />
            </div>
            <div className="overflow-hidden">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-sm tracking-tight text-slate-900 truncate">
                  {isAm ? config.nameAm : config.nameEn}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 truncate font-medium">
                {isAm ? config.subtitleAm : config.subtitleEn}
              </p>
            </div>
          </div>
        ) : (
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-primary-700 to-primary-500 text-white flex items-center justify-center shadow-md shadow-primary-900/20" title={isAm ? config.nameAm : config.nameEn}>
            <HeaderIcon className="h-5 w-5 text-amber-300" />
          </div>
        )}

        {/* Mobile Close Button */}
        <button
          type="button"
          onClick={onMobileClose}
          className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
          aria-label="Close Sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* 2. Scrollable Navigation List */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-4 text-xs font-medium scrollbar-thin scrollbar-thumb-slate-200">
        {config.sections.map((section, sIdx) => (
          <div key={sIdx} className="space-y-1">
            {!collapsed && section.sectionTitle && (
              <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {isAm ? section.sectionTitleAm : section.sectionTitle}
              </div>
            )}
            {section.items.map((item, iIdx) => {
              const active = isLinkActive(item.href, item.exact);
              const ItemIcon = item.icon;

              return (
                <Link
                  key={iIdx}
                  href={item.href}
                  onClick={() => {
                    if (item.href.includes('?tab=')) {
                      const tab = item.href.split('?tab=')[1]?.split('&')[0];
                      if (tab && typeof window !== 'undefined') {
                        setCurrentTabParam(tab.toLowerCase());
                        window.dispatchEvent(new CustomEvent('edunexus_tab_change', { detail: tab }));
                      }
                    }
                  }}
                  title={collapsed ? (isAm ? item.titleAm : item.title) : undefined}
                  className={`group flex items-center ${
                    collapsed ? 'justify-center px-2 py-2.5' : 'justify-between px-2.5 py-2'
                  } rounded-xl text-xs font-semibold transition-all ${
                    active
                      ? 'bg-primary-600 text-white shadow-sm shadow-primary-900/20'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100/80'
                  }`}
                >
                  <div className={`flex items-center gap-2.5 ${collapsed ? 'justify-center' : ''}`}>
                    <ItemIcon
                      className={`h-4 w-4 shrink-0 transition-transform group-hover:scale-110 ${
                        active ? 'text-white' : 'text-slate-400 group-hover:text-primary-600'
                      }`}
                    />
                    {!collapsed && (
                      <span className="truncate">{isAm ? item.titleAm : item.title}</span>
                    )}
                  </div>

                  {!collapsed && item.badge && (
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full shrink-0 ${
                        active
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-100 text-slate-600 group-hover:bg-primary-50 group-hover:text-primary-700'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </div>

      {/* 4. Desktop Bottom Collapsible Toggle */}
      <div className="hidden lg:flex items-center justify-between p-3 border-t border-slate-100 bg-slate-50/50">
        {!collapsed && (
          <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-500">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>2017 {isAm ? 'ዓ.ም.' : 'E.C.'}</span>
          </div>
        )}
        <button
          type="button"
          onClick={onToggleCollapse}
          className={`p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors ${
            collapsed ? 'mx-auto' : ''
          }`}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (Fixed Left) */}
      <aside
        className={`hidden lg:block fixed inset-y-0 left-0 z-30 pt-17 transition-all duration-200 ease-in-out ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Off-Canvas Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop Blur Overlay */}
          <div
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs transition-opacity"
            onClick={onMobileClose}
            aria-hidden="true"
          />

          {/* Sliding Drawer Container */}
          <div className="relative w-72 max-w-[85vw] h-full shadow-2xl z-10 animate-in slide-in-from-left duration-200">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
