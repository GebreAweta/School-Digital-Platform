'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Shield,
  Users,
  Key,
  Lock,
  Unlock,
  Building,
  Server,
  Activity,
  CheckCircle2,
  AlertCircle,
  FileText,
  Search,
  Filter,
  RefreshCw,
  Plus,
  Download,
  Calendar,
  Sparkles,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';

interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'ACTIVE' | 'LOCKED';
  twoFactorEnabled: boolean;
  lastLogin: string;
}

export default function AdminPortalPage() {
  const { locale, t } = useI18n();
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'USERS' | 'TERMS' | 'FACILITIES' | 'AUDIT'>('OVERVIEW');

  // Term grade entry lock state
  const [gradesLocked, setGradesLocked] = useState(false);
  const [lockToast, setLockToast] = useState<string | null>(null);

  // User management state
  const [searchTerm, setSearchTerm] = useState('');
  const [users, setUsers] = useState<UserRecord[]>([
    { id: 'usr-1', name: 'Ato Yohannes Haile', email: 'principal@menelikschool.edu.et', role: 'PRINCIPAL', status: 'ACTIVE', twoFactorEnabled: true, lastLogin: '10 mins ago' },
    { id: 'usr-2', name: 'Teacher Birhanu Kebede', email: 'birhanu.k@menelikschool.edu.et', role: 'TEACHER', status: 'ACTIVE', twoFactorEnabled: true, lastLogin: '25 mins ago' },
    { id: 'usr-3', name: 'W/ro Tigist Alemu', email: 'tigist.a@menelikschool.edu.et', role: 'CLASS_TEACHER', status: 'ACTIVE', twoFactorEnabled: false, lastLogin: '1 hour ago' },
    { id: 'usr-4', name: 'Ato Dawit Bekele', email: 'finance@menelikschool.edu.et', role: 'ACCOUNTANT', status: 'ACTIVE', twoFactorEnabled: true, lastLogin: '2 hours ago' },
    { id: 'usr-5', name: 'Abebe Bikila Worku', email: 'abebe.b@student.menelikschool.edu.et', role: 'STUDENT', status: 'ACTIVE', twoFactorEnabled: false, lastLogin: 'Today 7:48 AM' },
    { id: 'usr-6', name: 'W/ro Almaz Tefera', email: 'almaz.tefera@gmail.com', role: 'PARENT', status: 'ACTIVE', twoFactorEnabled: false, lastLogin: 'Yesterday' },
  ]);

  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const handleToggleGradeLock = () => {
    const newState = !gradesLocked;
    setGradesLocked(newState);
    const msg = newState
      ? 'Grade modification locked. Teachers cannot edit submitted marks.'
      : 'Grade modification unlocked. Teachers may edit continuous assessment marks.';
    setLockToast(msg);
    setTimeout(() => setLockToast(null), 3500);
  };

  const handleToggleUserStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === id) {
          const newStatus = u.status === 'ACTIVE' ? 'LOCKED' : 'ACTIVE';
          setFeedbackMessage(`Account for ${u.name} set to ${newStatus}.`);
          setTimeout(() => setFeedbackMessage(null), 3000);
          return { ...u, status: newStatus };
        }
        return u;
      })
    );
  };

  const handleResetPassword = (name: string) => {
    setFeedbackMessage(`Temporary password generated and SMS sent to ${name}.`);
    setTimeout(() => setFeedbackMessage(null), 3000);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-950 text-white p-6 shadow-lg border border-slate-700">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-700 text-slate-200 border border-slate-600 text-xs font-semibold mb-2">
              <Shield className="h-3.5 w-3.5 text-accent-400" />
              <span>{locale === 'am' ? 'የትምህርት ቤት አስተዳዳሪ ፖርታል' : 'School Tenant Administration & Operations'}</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">
              Menelik II Secondary School Operations
            </h1>
            <p className="text-xs text-slate-300 mt-1">
              Multi-tenant School ID: <span className="font-mono text-accent-300">sch-menelik-ii-2024</span> • Database: PostgreSQL 18 Multi-Tenant Schema
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleToggleGradeLock}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-xs shadow-md transition-colors ${
                gradesLocked
                  ? 'bg-rose-600 hover:bg-rose-700 text-white'
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white'
              }`}
            >
              {gradesLocked ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
              <span>{gradesLocked ? 'Unlock Term Marks' : 'Lock Term Marks'}</span>
            </button>
          </div>
        </div>
      </div>

      {lockToast && (
        <div className="p-3.5 rounded-xl bg-slate-900 text-white text-xs font-semibold flex items-center gap-2 shadow-lg border border-slate-700">
          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>{lockToast}</span>
        </div>
      )}

      {feedbackMessage && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>{feedbackMessage}</span>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
          <p className="text-xs font-semibold text-slate-500 uppercase">Active Students</p>
          <p className="text-2xl font-black text-slate-900 mt-1">1,420</p>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1">100% Enrolled</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
          <p className="text-xs font-semibold text-slate-500 uppercase">Certified Faculty</p>
          <p className="text-2xl font-black text-slate-900 mt-1">68</p>
          <p className="text-[11px] text-slate-500 mt-1">Full-time Staff</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
          <p className="text-xs font-semibold text-slate-500 uppercase">Active Classrooms</p>
          <p className="text-2xl font-black text-slate-900 mt-1">28</p>
          <p className="text-[11px] text-slate-500 mt-1">Across 4 Blocks</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
          <p className="text-xs font-semibold text-slate-500 uppercase">System Uptime</p>
          <p className="text-2xl font-black text-emerald-600 mt-1">99.9%</p>
          <p className="text-[11px] text-emerald-700 font-semibold mt-1">Cluster Healthy</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 space-x-1 sm:space-x-4 overflow-x-auto">
        <button
          onClick={() => setActiveTab('OVERVIEW')}
          className={`pb-3 px-3 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-1.5 ${
            activeTab === 'OVERVIEW'
              ? 'border-slate-800 text-slate-900'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <Server className="h-4 w-4" />
          <span>Tenant Health & Infrastructure</span>
        </button>

        <button
          onClick={() => setActiveTab('USERS')}
          className={`pb-3 px-3 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-1.5 ${
            activeTab === 'USERS'
              ? 'border-slate-800 text-slate-900'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <Users className="h-4 w-4" />
          <span>User Accounts & Security</span>
        </button>

        <button
          onClick={() => setActiveTab('TERMS')}
          className={`pb-3 px-3 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-1.5 ${
            activeTab === 'TERMS'
              ? 'border-slate-800 text-slate-900'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <Calendar className="h-4 w-4" />
          <span>Academic Terms & Locks</span>
        </button>

        <button
          onClick={() => setActiveTab('AUDIT')}
          className={`pb-3 px-3 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-1.5 ${
            activeTab === 'AUDIT'
              ? 'border-slate-800 text-slate-900'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <Activity className="h-4 w-4" />
          <span>Security Audit Trail</span>
        </button>
      </div>

      {/* TAB: OVERVIEW */}
      {activeTab === 'OVERVIEW' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-900 text-base">Multi-Tenant Database & Service Health</h3>
            
            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-900">PostgreSQL 18 Connection Pool</p>
                  <p className="text-[11px] text-slate-500">Database: school_digital_platform (Port 5432)</p>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                  CONNECTED (14 Active)
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-900">NestJS Modular Core API</p>
                  <p className="text-[11px] text-slate-500">Service: http://localhost:4000/api/v1</p>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                  HEALTHY (200 OK)
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-900">Ethiopian Ge'ez Calendar Converter Engine</p>
                  <p className="text-[11px] text-slate-500">@edunexus/shared Temporal Transformer</p>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                  ACTIVE
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
            <h3 className="font-bold text-slate-900 text-base">Quick Operations</h3>
            <button
              onClick={() => alert('School database snapshot created successfully.')}
              className="w-full py-2.5 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold border border-slate-300 flex items-center justify-center gap-2 transition-colors"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Backup Database Snapshot</span>
            </button>
            <button
              onClick={handleToggleGradeLock}
              className={`w-full py-2.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                gradesLocked
                  ? 'bg-rose-50 text-rose-800 border border-rose-200 hover:bg-rose-100'
                  : 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              {gradesLocked ? <Unlock className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
              <span>{gradesLocked ? 'Unlock Continuous Marks' : 'Lock Continuous Marks'}</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB: USERS */}
      {activeTab === 'USERS' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-base">School User Account Directory</h3>
              <p className="text-xs text-slate-500">Enforce RBAC role policies and credential resets</p>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="search"
                placeholder="Search user..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="text-xs rounded-lg border border-slate-300 px-3 py-1.5 focus:border-slate-800 focus:outline-none"
              />
              <button
                onClick={() => alert('New user registration form opened')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add User</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-700 border-y border-slate-200 font-semibold">
                <tr>
                  <th className="py-2.5 px-3">Name & Email</th>
                  <th className="py-2.5 px-3">Role</th>
                  <th className="py-2.5 px-3 text-center">2FA</th>
                  <th className="py-2.5 px-3">Last Login</th>
                  <th className="py-2.5 px-3 text-center">Status</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users
                  .filter((u) => u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase()))
                  .map((usr) => (
                    <tr key={usr.id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-3">
                        <p className="font-bold text-slate-900">{usr.name}</p>
                        <p className="text-[11px] text-slate-500">{usr.email}</p>
                      </td>
                      <td className="py-3 px-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-slate-100 text-slate-800 border border-slate-200">
                          {usr.role}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-center">
                        <span className={`text-[10px] font-bold ${usr.twoFactorEnabled ? 'text-emerald-700' : 'text-slate-400'}`}>
                          {usr.twoFactorEnabled ? 'ENABLED' : 'OFF'}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-slate-500">{usr.lastLogin}</td>
                      <td className="py-3 px-3 text-center">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            usr.status === 'ACTIVE'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {usr.status}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right space-x-1">
                        <button
                          onClick={() => handleResetPassword(usr.name)}
                          className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-[11px]"
                        >
                          Reset Pass
                        </button>
                        <button
                          onClick={() => handleToggleUserStatus(usr.id)}
                          className={`px-2 py-1 rounded font-semibold text-[11px] ${
                            usr.status === 'ACTIVE'
                              ? 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                              : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                          }`}
                        >
                          {usr.status === 'ACTIVE' ? 'Lock' : 'Unlock'}
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB: AUDIT */}
      {activeTab === 'AUDIT' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Tenant Security & Audit Trail</h3>
              <p className="text-xs text-slate-500">Immutable ledger of administrative and academic modifications</p>
            </div>
            <button
              onClick={() => alert('Audit logs downloaded as JSON')}
              className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
            >
              Export JSON
            </button>
          </div>

          <div className="space-y-3 font-mono text-xs">
            {[
              { time: '14:02:11', event: 'AUTH_SUCCESS', actor: 'principal@menelikschool.edu.et', ip: '197.156.103.45', detail: 'JWT access token issued' },
              { time: '13:45:00', event: 'GRADE_ENTRY_SAVED', actor: 'birhanu.k@menelikschool.edu.et', ip: '197.156.103.88', detail: 'Section 11-A Physics midterm scores submitted' },
              { time: '12:30:19', event: 'FEE_PAYMENT_RECONCILED', actor: 'finance@menelikschool.edu.et', ip: '197.156.103.12', detail: 'CBE Slip #44910 reconciled (3,200 ETB)' },
              { time: '11:15:42', event: 'ROLL_CALL_SUBMITTED', actor: 'tigist.a@menelikschool.edu.et', ip: '197.156.103.92', detail: 'Section 10-C attendance marked' },
            ].map((log, i) => (
              <div key={i} className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-slate-400">{log.time}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-200 text-slate-800">{log.event}</span>
                  <span className="text-slate-700">{log.actor}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-500 text-[11px]">
                  <span>{log.detail}</span>
                  <span className="font-semibold text-slate-600">{log.ip}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
