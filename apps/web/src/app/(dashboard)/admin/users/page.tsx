'use client';

import React, { useState, useMemo } from 'react';
import {
  Users as UsersIcon,
  Search,
  Filter,
  UserPlus,
  Shield,
  Phone,
  Mail,
  CheckCircle,
  XCircle,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  X,
  AlertCircle,
  KeyRound,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { RoleType } from '@edunexus/shared';

interface UserRecord {
  id: string;
  username: string;
  fullName: string;
  email: string | null;
  phoneNumber: string | null;
  role: RoleType;
  isActive: boolean;
  lastLoginAt: string | null;
  createdAt: string;
}

// Initial mock data showcasing various school staff and actors
const INITIAL_USERS: UserRecord[] = [
  {
    id: 'usr-001',
    username: 'admin.menelik',
    fullName: 'Abebe Bikila Worku',
    email: 'admin@menelik2.edu.et',
    phoneNumber: '+251911234567',
    role: RoleType.SCHOOL_ADMIN,
    isActive: true,
    lastLoginAt: '2026-10-22T19:30:00Z',
    createdAt: '2024-09-01T08:00:00Z',
  },
  {
    id: 'usr-002',
    username: 'dr.kassahun',
    fullName: 'Dr. Kassahun Tadesse',
    email: 'principal@menelik2.edu.et',
    phoneNumber: '+251911889900',
    role: RoleType.PRINCIPAL,
    isActive: true,
    lastLoginAt: '2026-10-22T14:15:00Z',
    createdAt: '2024-09-01T08:30:00Z',
  },
  {
    id: 'usr-003',
    username: 'almaz.coord',
    fullName: 'Almaz Wolde Aregay',
    email: 'academic@menelik2.edu.et',
    phoneNumber: '+251922334455',
    role: RoleType.ACADEMIC_COORDINATOR,
    isActive: true,
    lastLoginAt: '2026-10-21T11:00:00Z',
    createdAt: '2024-09-05T09:00:00Z',
  },
  {
    id: 'usr-004',
    username: 'taye.physics',
    fullName: 'Taye Kebede Tesema',
    email: 'taye.k@menelik2.edu.et',
    phoneNumber: '+251933445566',
    role: RoleType.TEACHER,
    isActive: true,
    lastLoginAt: '2026-10-22T16:00:00Z',
    createdAt: '2024-09-10T10:00:00Z',
  },
  {
    id: 'usr-005',
    username: 'tigist.math',
    fullName: 'Tigist Hailu Belay',
    email: 'tigist.h@menelik2.edu.et',
    phoneNumber: '+251944556677',
    role: RoleType.CLASS_TEACHER,
    isActive: true,
    lastLoginAt: '2026-10-22T12:45:00Z',
    createdAt: '2024-09-10T10:15:00Z',
  },
  {
    id: 'usr-006',
    username: 'selam.acc',
    fullName: 'Selamawit Desta Gebre',
    email: 'accounts@menelik2.edu.et',
    phoneNumber: '+251955667788',
    role: RoleType.ACCOUNTANT,
    isActive: true,
    lastLoginAt: '2026-10-20T17:20:00Z',
    createdAt: '2024-09-12T11:00:00Z',
  },
  {
    id: 'usr-007',
    username: 'mulugeta.lib',
    fullName: 'Mulugeta Assefa Tekle',
    email: 'library@menelik2.edu.et',
    phoneNumber: '+251966778899',
    role: RoleType.LIBRARIAN,
    isActive: true,
    lastLoginAt: '2026-10-19T09:10:00Z',
    createdAt: '2024-09-15T08:00:00Z',
  },
  {
    id: 'usr-008',
    username: 'helen.counsel',
    fullName: 'Helen Berhanu Kidane',
    email: 'counseling@menelik2.edu.et',
    phoneNumber: '+251977889911',
    role: RoleType.COUNSELOR,
    isActive: true,
    lastLoginAt: '2026-10-21T15:30:00Z',
    createdAt: '2024-09-15T09:00:00Z',
  },
  {
    id: 'usr-009',
    username: 'solomon.hr',
    fullName: 'Solomon Girma Lemma',
    email: 'hr@menelik2.edu.et',
    phoneNumber: '+251988990022',
    role: RoleType.HR_MANAGER,
    isActive: true,
    lastLoginAt: '2026-10-22T08:00:00Z',
    createdAt: '2024-09-15T09:30:00Z',
  },
  {
    id: 'usr-010',
    username: 'dawit.trans',
    fullName: 'Dawit Mengistu Alemu',
    email: 'transport@menelik2.edu.et',
    phoneNumber: '+251999001122',
    role: RoleType.TRANSPORT_MANAGER,
    isActive: false,
    lastLoginAt: '2026-10-10T10:00:00Z',
    createdAt: '2024-09-18T14:00:00Z',
  },
  {
    id: 'usr-011',
    username: 'yonas.stu',
    fullName: 'Yonas Taye Kebede',
    email: 'yonas.t@student.menelik2.edu.et',
    phoneNumber: '+251912000001',
    role: RoleType.STUDENT,
    isActive: true,
    lastLoginAt: '2026-10-22T18:00:00Z',
    createdAt: '2024-09-20T10:00:00Z',
  },
  {
    id: 'usr-012',
    username: 'parent.taye',
    fullName: 'Taye Kebede (Parent)',
    email: 'taye.parent@gmail.com',
    phoneNumber: '+251933445566',
    role: RoleType.PARENT,
    isActive: true,
    lastLoginAt: '2026-10-22T19:00:00Z',
    createdAt: '2024-09-20T11:00:00Z',
  },
];

const ROLE_BADGE_STYLES: Record<RoleType, { bg: string; text: string; border: string }> = {
  [RoleType.SUPER_ADMIN]: { bg: 'bg-purple-100', text: 'text-purple-800', border: 'border-purple-300' },
  [RoleType.SCHOOL_ADMIN]: { bg: 'bg-emerald-100', text: 'text-emerald-800', border: 'border-emerald-300' },
  [RoleType.PRINCIPAL]: { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-300' },
  [RoleType.VICE_PRINCIPAL]: { bg: 'bg-sky-100', text: 'text-sky-800', border: 'border-sky-300' },
  [RoleType.ACADEMIC_COORDINATOR]: { bg: 'bg-indigo-100', text: 'text-indigo-800', border: 'border-indigo-300' },
  [RoleType.TEACHER]: { bg: 'bg-cyan-100', text: 'text-cyan-800', border: 'border-cyan-300' },
  [RoleType.CLASS_TEACHER]: { bg: 'bg-teal-100', text: 'text-teal-800', border: 'border-teal-300' },
  [RoleType.STUDENT]: { bg: 'bg-amber-100', text: 'text-amber-800', border: 'border-amber-300' },
  [RoleType.PARENT]: { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-300' },
  [RoleType.ACCOUNTANT]: { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-300' },
  [RoleType.LIBRARIAN]: { bg: 'bg-violet-100', text: 'text-violet-800', border: 'border-violet-300' },
  [RoleType.COUNSELOR]: { bg: 'bg-pink-100', text: 'text-pink-800', border: 'border-pink-300' },
  [RoleType.HR_MANAGER]: { bg: 'bg-rose-100', text: 'text-rose-800', border: 'border-rose-300' },
  [RoleType.TRANSPORT_MANAGER]: { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-300' },
};

export default function AdminUsersPage() {
  const { t, locale } = useI18n();

  const [users, setUsers] = useState<UserRecord[]>(INITIAL_USERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'ACTIVE' | 'INACTIVE'>('ALL');

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  // New User Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    fullName: '',
    email: '',
    phoneNumber: '',
    password: '',
    role: RoleType.TEACHER,
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  // Filter logic
  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (user.email && user.email.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (user.phoneNumber && user.phoneNumber.includes(searchQuery));

      const matchesRole = selectedRole === 'ALL' || user.role === selectedRole;

      const matchesStatus =
        statusFilter === 'ALL' ||
        (statusFilter === 'ACTIVE' && user.isActive) ||
        (statusFilter === 'INACTIVE' && !user.isActive);

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, searchQuery, selectedRole, statusFilter]);

  const totalPages = Math.ceil(filteredUsers.length / pageSize) || 1;
  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredUsers.slice(start, start + pageSize);
  }, [filteredUsers, currentPage]);

  const toggleUserStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === id) {
          const updated = !u.isActive;
          setSuccessToast(
            `${u.fullName}: ${updated ? t('users.active') : t('users.inactive')}`
          );
          setTimeout(() => setSuccessToast(null), 3000);
          return { ...u, isActive: updated };
        }
        return u;
      })
    );
  };

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    // Validation
    if (!formData.username.trim() || formData.username.length < 3) {
      setFormError('Username must be at least 3 characters');
      return;
    }
    if (!formData.fullName.trim()) {
      setFormError('Full Name is required');
      return;
    }
    if (!formData.password || formData.password.length < 8) {
      setFormError('Password must be at least 8 characters');
      return;
    }

    // Ethiopian Phone validation (+2519..., +2517..., 09..., 07...)
    const phoneRegex = /^(\+251|0)[97]\d{8}$/;
    if (formData.phoneNumber && !phoneRegex.test(formData.phoneNumber.replace(/\s+/g, ''))) {
      setFormError(t('users.phoneHint'));
      return;
    }

    let normalizedPhone = formData.phoneNumber.replace(/\s+/g, '');
    if (normalizedPhone.startsWith('0')) {
      normalizedPhone = '+251' + normalizedPhone.substring(1);
    }

    const newUser: UserRecord = {
      id: `usr-${Date.now().toString(36)}`,
      username: formData.username.trim().toLowerCase(),
      fullName: formData.fullName.trim(),
      email: formData.email.trim() ? formData.email.trim().toLowerCase() : null,
      phoneNumber: normalizedPhone || null,
      role: formData.role,
      isActive: true,
      lastLoginAt: null,
      createdAt: new Date().toISOString(),
    };

    setUsers([newUser, ...users]);
    setIsModalOpen(false);
    setFormData({
      username: '',
      fullName: '',
      email: '',
      phoneNumber: '',
      password: '',
      role: RoleType.TEACHER,
    });
    setSuccessToast(t('users.userCreatedSuccess'));
    setTimeout(() => setSuccessToast(null), 3500);
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {successToast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-emerald-700 text-white px-4 py-3 rounded-lg shadow-lg text-sm font-medium animate-in slide-in-from-bottom duration-300">
          <CheckCircle className="w-5 h-5 text-emerald-200" />
          <span>{successToast}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-50 rounded-lg text-emerald-700 border border-emerald-100">
              <UsersIcon className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                {t('users.title')}
              </h1>
              <p className="text-sm text-slate-500 mt-0.5">
                {t('users.subtitle')}
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-700 text-white rounded-lg text-sm font-semibold hover:bg-emerald-800 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-1"
        >
          <UserPlus className="w-4 h-4" />
          <span>{t('users.newUser')}</span>
        </button>
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search Input */}
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder={t('users.searchPlaceholder')}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white transition-all"
            />
          </div>

          {/* Role Filter */}
          <div className="md:col-span-3">
            <div className="relative">
              <Shield className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={selectedRole}
                onChange={(e) => {
                  setSelectedRole(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-9 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white appearance-none cursor-pointer"
              >
                <option value="ALL">{t('users.allRoles')}</option>
                {Object.values(RoleType).map((role) => (
                  <option key={role} value={role}>
                    {t(`roles.${role}`)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Status Filter */}
          <div className="md:col-span-3">
            <div className="relative">
              <Filter className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value as any);
                  setCurrentPage(1);
                }}
                className="w-full pl-9 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white appearance-none cursor-pointer"
              >
                <option value="ALL">{t('users.allStatuses')}</option>
                <option value="ACTIVE">{t('users.activeOnly')}</option>
                <option value="INACTIVE">{t('users.inactiveOnly')}</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Users Data Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                <th className="py-3 px-4">{t('users.fullName')}</th>
                <th className="py-3 px-4">{t('users.username')}</th>
                <th className="py-3 px-4">{t('users.role')}</th>
                <th className="py-3 px-4">{t('users.phoneNumber')}</th>
                <th className="py-3 px-4">{t('users.status')}</th>
                <th className="py-3 px-4">{t('users.lastLogin')}</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              {paginatedUsers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    <AlertCircle className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                    <p className="font-medium">{t('users.noUsersFound')}</p>
                  </td>
                </tr>
              ) : (
                paginatedUsers.map((user) => {
                  const badge = ROLE_BADGE_STYLES[user.role] || {
                    bg: 'bg-slate-100',
                    text: 'text-slate-800',
                    border: 'border-slate-200',
                  };

                  return (
                    <tr
                      key={user.id}
                      className="hover:bg-slate-50/60 transition-colors"
                    >
                      {/* Name & Email */}
                      <td className="py-3.5 px-4 font-medium text-slate-900">
                        <div>{user.fullName}</div>
                        {user.email && (
                          <div className="text-xs text-slate-400 font-normal flex items-center gap-1 mt-0.5">
                            <Mail className="w-3 h-3" />
                            <span>{user.email}</span>
                          </div>
                        )}
                      </td>

                      {/* Username */}
                      <td className="py-3.5 px-4 font-mono text-xs text-slate-600">
                        @{user.username}
                      </td>

                      {/* Role Badge */}
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${badge.bg} ${badge.text} ${badge.border}`}
                        >
                          {t(`roles.${user.role}`)}
                        </span>
                      </td>

                      {/* Ethiopian Phone */}
                      <td className="py-3.5 px-4 text-xs font-mono text-slate-600">
                        {user.phoneNumber ? (
                          <span className="flex items-center gap-1">
                            <Phone className="w-3 h-3 text-slate-400" />
                            <span>{user.phoneNumber}</span>
                          </span>
                        ) : (
                          <span className="text-slate-300">—</span>
                        )}
                      </td>

                      {/* Active Status with Toggle */}
                      <td className="py-3.5 px-4">
                        <button
                          onClick={() => toggleUserStatus(user.id)}
                          className="inline-flex items-center gap-1.5 focus:outline-none group cursor-pointer"
                          title={t('users.toggleStatus')}
                        >
                          <span
                            className={`w-2.5 h-2.5 rounded-full ${
                              user.isActive
                                ? 'bg-emerald-500 animate-pulse'
                                : 'bg-slate-300'
                            }`}
                          />
                          <span
                            className={`text-xs font-medium ${
                              user.isActive
                                ? 'text-emerald-700'
                                : 'text-slate-400'
                            }`}
                          >
                            {user.isActive ? t('users.active') : t('users.inactive')}
                          </span>
                        </button>
                      </td>

                      {/* Last Login */}
                      <td className="py-3.5 px-4 text-xs text-slate-500">
                        {user.lastLoginAt ? (
                          new Date(user.lastLoginAt).toLocaleDateString(
                            locale === 'am' ? 'am-ET' : 'en-US',
                            {
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            }
                          )
                        ) : (
                          <span className="text-slate-400 italic">
                            {t('users.never')}
                          </span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => toggleUserStatus(user.id)}
                          className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                          title="Actions"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="bg-slate-50 border-t border-slate-200 px-4 py-3 flex items-center justify-between text-xs text-slate-500">
          <div>
            {t('users.showing')}{' '}
            <span className="font-semibold text-slate-700">
              {filteredUsers.length === 0 ? 0 : (currentPage - 1) * pageSize + 1}
            </span>{' '}
            -{' '}
            <span className="font-semibold text-slate-700">
              {Math.min(currentPage * pageSize, filteredUsers.length)}
            </span>{' '}
            {t('users.of')}{' '}
            <span className="font-semibold text-slate-700">
              {filteredUsers.length}
            </span>{' '}
            {t('users.usersCount')}
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage <= 1}
              className="p-1.5 rounded-md border border-slate-200 bg-white text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-2 font-medium text-slate-700">
              {currentPage} / {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage >= totalPages}
              className="p-1.5 rounded-md border border-slate-200 bg-white text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* New User Modal Dialog */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50/50">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-emerald-100 text-emerald-800 rounded-lg">
                  <UserPlus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">
                    {t('users.modalTitle')}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {t('users.modalSubtitle')}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleCreateUser} className="p-5 space-y-4">
              {formError && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-lg text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                {/* Full Name */}
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t('users.fullName')} *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    placeholder={t('users.fullNamePlaceholder')}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                  />
                </div>

                {/* Username */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t('users.username')} *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.username}
                    onChange={(e) =>
                      setFormData({ ...formData, username: e.target.value })
                    }
                    placeholder={t('users.usernamePlaceholder')}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 font-mono focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                  />
                </div>

                {/* Role */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t('users.role')} *
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) =>
                      setFormData({ ...formData, role: e.target.value as RoleType })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                  >
                    {Object.values(RoleType).map((role) => (
                      <option key={role} value={role}>
                        {t(`roles.${role}`)}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t('users.phoneNumber')}
                  </label>
                  <input
                    type="text"
                    value={formData.phoneNumber}
                    onChange={(e) =>
                      setFormData({ ...formData, phoneNumber: e.target.value })
                    }
                    placeholder={t('users.phonePlaceholder')}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 font-mono focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t('users.email')}
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder={t('users.emailPlaceholder')}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                  />
                </div>

                {/* Initial Password */}
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t('users.password')} *
                  </label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      required
                      value={formData.password}
                      onChange={(e) =>
                        setFormData({ ...formData, password: e.target.value })
                      }
                      placeholder={t('users.passwordPlaceholder')}
                      className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                    />
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    {t('users.phoneHint')}
                  </p>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50"
                >
                  {t('users.cancel')}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-700 text-white rounded-lg text-sm font-semibold hover:bg-emerald-800 transition-colors shadow-sm"
                >
                  {t('users.createUserSubmit')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
