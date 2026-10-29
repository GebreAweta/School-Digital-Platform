'use client';

import React from 'react';
import {
  ShieldCheck,
  Crown,
  UserCheck,
  BookOpen,
  Award,
  CreditCard,
  Building2,
  Globe2,
  GraduationCap,
  Heart,
} from 'lucide-react';
import { ROLES_LIST, useRoleStore, UserRole } from '@/lib/role-store';
import { useI18n } from '@/lib/i18n';
import { cn } from '@/lib/utils';

const ROLE_ICONS: Record<UserRole, React.ElementType> = {
  PRINCIPAL: Crown,
  VICE_PRINCIPAL: ShieldCheck,
  ACADEMIC_COORDINATOR: BookOpen,
  TEACHER: Award,
  CLASS_TEACHER: UserCheck,
  ACCOUNTANT: CreditCard,
  SCHOOL_ADMIN: Building2,
  SUPER_ADMIN: Globe2,
  STUDENT: GraduationCap,
  PARENT: Heart,
};

export function RoleQuickSwitcher() {
  const { currentRole, setRole } = useRoleStore();
  const { locale } = useI18n();

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-3 sm:p-4 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 pb-2.5 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg bg-primary-100 text-primary-800 flex items-center justify-center font-bold text-xs">
            RBAC
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
              {locale === 'am' ? 'የሚና ዳሽቦርድ መምረጫ (10 ሚናዎች)' : 'Active Role Dashboard Switcher (10 Role Cockpits)'}
            </h3>
            <p className="text-[11px] text-slate-500">
              {locale === 'am'
                ? 'ለእያንዳንዱ ሚና የተዘጋጀውን ልዩ የስራ መቆጣጠሪያ ዳሽቦርድ ለመመልከት አንዱን ይምረጡ'
                : 'Switch between customized operational cockpits built specifically for each educational role'}
            </p>
          </div>
        </div>
        <div className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 self-start sm:self-auto flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Active: {currentRole}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2">
        {ROLES_LIST.map((roleItem) => {
          const Icon = ROLE_ICONS[roleItem.key];
          const isSelected = currentRole === roleItem.key;

          return (
            <button
              key={roleItem.key}
              type="button"
              onClick={() => setRole(roleItem.key)}
              className={cn(
                'flex flex-col items-center text-center p-2 rounded-xl border transition-all cursor-pointer group text-xs',
                isSelected
                  ? 'bg-primary-900 text-white border-primary-950 shadow-md ring-2 ring-primary-500/30'
                  : 'bg-slate-50/70 hover:bg-slate-100/80 text-slate-700 border-slate-200 hover:border-slate-300'
              )}
            >
              <div
                className={cn(
                  'h-7 w-7 rounded-lg flex items-center justify-center mb-1 transition-colors',
                  isSelected
                    ? 'bg-white/15 text-accent-300'
                    : 'bg-white text-slate-600 border border-slate-200 group-hover:text-primary-700'
                )}
              >
                <Icon className="h-3.5 w-3.5" />
              </div>
              <span className="font-bold text-[10px] leading-tight line-clamp-1">
                {locale === 'am' ? roleItem.nameAm : roleItem.nameEn}
              </span>
              <span
                className={cn(
                  'text-[8px] font-mono mt-0.5 uppercase tracking-wider',
                  isSelected ? 'text-accent-300' : 'text-slate-400'
                )}
              >
                {roleItem.key.replace('_', ' ')}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
