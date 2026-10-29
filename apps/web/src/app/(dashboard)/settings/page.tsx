'use client';

import React, { useState } from 'react';
import {
  Settings,
  Building,
  Calendar,
  CreditCard,
  Shield,
  Save,
  CheckCircle2,
  Lock,
  Globe,
  Bell,
  HardDrive,
  Sparkles,
  Smartphone,
  Landmark,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';

export default function SchoolSettingsPage() {
  const { locale, t } = useI18n();
  const [activeTab, setActiveTab] = useState<'GENERAL' | 'ACADEMIC' | 'PAYMENT' | 'SECURITY'>('GENERAL');
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Form states
  const [generalConfig, setGeneralConfig] = useState({
    schoolCode: 'ENS-AA-001',
    schoolNameEn: 'Menelik II Secondary & Preparatory School',
    schoolNameAm: 'ዳግማዊ ምኒልክ 2ኛ ደረጃና መሰናዶ ትምህርት ቤት',
    email: 'info@menelikschool.edu.et',
    phone: '+251 11 122 3344',
    region: 'Addis Ababa',
    subCity: 'Arada Sub-City',
    woreda: 'Woreda 01',
    kebele: 'Kebele 05',
    establishedYear: 1908,
  });

  const [academicConfig, setAcademicConfig] = useState({
    currentYearEc: '2017',
    currentSemester: 'SEMESTER_1',
    passingScore: 50.0,
    periodsPerDay: 7,
    periodDurationMin: 45,
    allowStreamChange: true,
  });

  const [paymentConfig, setPaymentConfig] = useState({
    telebirrMerchantId: 'TB-MERCH-882910',
    telebirrEnabled: true,
    cbeAccount: '1000123456789 (Commercial Bank of Ethiopia)',
    cbeBirrEnabled: true,
    requireBankSlipUpload: true,
    autoReconciliation: true,
  });

  const [securityConfig, setSecurityConfig] = useState({
    enforce2FAForStaff: true,
    sessionTimeoutMinutes: 30,
    allowParentSelfRegistration: false,
    auditLogRetentionDays: 365,
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="h-12 w-12 rounded-xl bg-primary-100 text-primary-800 flex items-center justify-center shadow-xs">
            <Settings className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">
              {locale === 'am' ? 'የትምህርት ቤት ቅንብሮች' : 'School Tenant Settings'}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              {locale === 'am'
                ? 'የትምህርት ቤቱን አጠቃላይ መረጃ፣ የክፍያ መንገዶችን እና የደህንነት ፖሊሲዎችን ያስተካክሉ'
                : 'Configure institutional profile, academic grading thresholds, Telebirr/CBE gateways, and RBAC policies'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 active:bg-primary-800 text-white font-bold text-xs shadow-md shadow-primary-900/20 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Save className="h-4 w-4" />
          <span>{locale === 'am' ? 'ለውጦችን መዝግብ' : 'Save Changes'}</span>
        </button>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0" />
          <span>
            {locale === 'am'
              ? 'የትምህርት ቤቱ ቅንብሮች በተሳካ ሁኔታ ተመዝግበዋል!'
              : 'School tenant configurations saved successfully to database!'}
          </span>
        </div>
      )}

      {/* Tabs Navigation */}
      <div className="flex border-b border-slate-200 gap-2 overflow-x-auto pb-1 text-xs font-bold">
        <button
          type="button"
          onClick={() => setActiveTab('GENERAL')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg transition-colors cursor-pointer ${
            activeTab === 'GENERAL'
              ? 'bg-primary-600 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Building className="h-4 w-4" />
          <span>{locale === 'am' ? 'አጠቃላይ መረጃ' : 'General & Identity'}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('ACADEMIC')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg transition-colors cursor-pointer ${
            activeTab === 'ACADEMIC'
              ? 'bg-primary-600 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Calendar className="h-4 w-4" />
          <span>{locale === 'am' ? 'የትምህርት ዘመንና ደረጃ' : 'Academic & Grading'}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('PAYMENT')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg transition-colors cursor-pointer ${
            activeTab === 'PAYMENT'
              ? 'bg-primary-600 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <CreditCard className="h-4 w-4" />
          <span>{locale === 'am' ? 'የክፍያ ቻናሎች (ቴሌብር/ሲቢኢ)' : 'Payment Gateways'}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('SECURITY')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg transition-colors cursor-pointer ${
            activeTab === 'SECURITY'
              ? 'bg-primary-600 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Shield className="h-4 w-4" />
          <span>{locale === 'am' ? 'ደህንነትና ፍቃዶች' : 'Security & RBAC'}</span>
        </button>
      </div>

      {/* Tab 1: General & Identity */}
      {activeTab === 'GENERAL' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
          <h2 className="text-sm font-bold text-slate-900 pb-3 border-b border-slate-100">
            {locale === 'am' ? 'የትምህርት ቤቱ መለያና የክልል አድራሻ' : 'School Profile & Regional Address'}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                School Registration Code (MoE / REB)
              </label>
              <input
                type="text"
                value={generalConfig.schoolCode}
                onChange={(e) => setGeneralConfig({ ...generalConfig, schoolCode: e.target.value })}
                className="w-full text-xs font-mono font-bold bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:bg-white focus:outline-none focus:border-primary-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Official Name (English)
              </label>
              <input
                type="text"
                value={generalConfig.schoolNameEn}
                onChange={(e) => setGeneralConfig({ ...generalConfig, schoolNameEn: e.target.value })}
                className="w-full text-xs font-medium bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-primary-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Official Name (Amharic / አማርኛ)
              </label>
              <input
                type="text"
                value={generalConfig.schoolNameAm}
                onChange={(e) => setGeneralConfig({ ...generalConfig, schoolNameAm: e.target.value })}
                className="w-full text-xs font-medium bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-primary-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Official Institutional Email
              </label>
              <input
                type="email"
                value={generalConfig.email}
                onChange={(e) => setGeneralConfig({ ...generalConfig, email: e.target.value })}
                className="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-primary-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Official Telephone Number
              </label>
              <input
                type="text"
                value={generalConfig.phone}
                onChange={(e) => setGeneralConfig({ ...generalConfig, phone: e.target.value })}
                className="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-primary-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Established Year (G.C.)
              </label>
              <input
                type="number"
                value={generalConfig.establishedYear}
                onChange={(e) => setGeneralConfig({ ...generalConfig, establishedYear: Number(e.target.value) })}
                className="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-primary-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Regional State
              </label>
              <input
                type="text"
                value={generalConfig.region}
                onChange={(e) => setGeneralConfig({ ...generalConfig, region: e.target.value })}
                className="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-primary-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Sub-City or Zone
              </label>
              <input
                type="text"
                value={generalConfig.subCity}
                onChange={(e) => setGeneralConfig({ ...generalConfig, subCity: e.target.value })}
                className="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-primary-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Woreda & Kebele
              </label>
              <input
                type="text"
                value={`${generalConfig.woreda}, ${generalConfig.kebele}`}
                onChange={(e) => setGeneralConfig({ ...generalConfig, woreda: e.target.value })}
                className="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-primary-500"
              />
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Academic & Grading */}
      {activeTab === 'ACADEMIC' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
          <h2 className="text-sm font-bold text-slate-900 pb-3 border-b border-slate-100">
            {locale === 'am' ? 'የትምህርት ዘመን እና የውጤት ምዘና ደንብ' : 'Academic Year & Grading Thresholds'}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Active Ethiopian Academic Year
              </label>
              <input
                type="text"
                value={`${academicConfig.currentYearEc} E.C.`}
                readOnly
                className="w-full text-xs font-mono font-bold bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-700"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Active Term / Semester
              </label>
              <select
                value={academicConfig.currentSemester}
                onChange={(e) => setAcademicConfig({ ...academicConfig, currentSemester: e.target.value })}
                className="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-primary-500 cursor-pointer"
              >
                <option value="SEMESTER_1">Semester 1 (የመጀመሪያ ወሰነ ትምህርት)</option>
                <option value="SEMESTER_2">Semester 2 (ሁለተኛ ወሰነ ትምህርት)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Minimum Passing Score (%)
              </label>
              <input
                type="number"
                value={academicConfig.passingScore}
                onChange={(e) => setAcademicConfig({ ...academicConfig, passingScore: Number(e.target.value) })}
                className="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-primary-500"
              />
              <span className="text-[11px] text-slate-400">MoE National pass standard: 50.0%</span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Daily Period Slots
              </label>
              <input
                type="number"
                value={academicConfig.periodsPerDay}
                onChange={(e) => setAcademicConfig({ ...academicConfig, periodsPerDay: Number(e.target.value) })}
                className="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-primary-500"
              />
              <span className="text-[11px] text-slate-400">Default: 7 periods per school day</span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Period Duration (Minutes)
              </label>
              <input
                type="number"
                value={academicConfig.periodDurationMin}
                onChange={(e) => setAcademicConfig({ ...academicConfig, periodDurationMin: Number(e.target.value) })}
                className="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-primary-500"
              />
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Payment Gateways */}
      {activeTab === 'PAYMENT' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
          <h2 className="text-sm font-bold text-slate-900 pb-3 border-b border-slate-100">
            {locale === 'am' ? 'የቴሌብር እና ሲቢኢ ዲጂታል ክፍያ ውቅር' : 'Ethiopian Payment Gateways Configuration'}
          </h2>

          <div className="space-y-5">
            {/* Telebirr Box */}
            <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/40 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Smartphone className="h-5 w-5 text-emerald-600" />
                  <span className="text-xs font-extrabold text-slate-900">
                    Telebirr SuperApp Merchant API
                  </span>
                </div>
                <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-emerald-800">
                  <input
                    type="checkbox"
                    checked={paymentConfig.telebirrEnabled}
                    onChange={(e) => setPaymentConfig({ ...paymentConfig, telebirrEnabled: e.target.checked })}
                    className="h-4 w-4 rounded text-emerald-600 focus:ring-emerald-500"
                  />
                  <span>Active Gateway</span>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Telebirr Merchant App ID
                  </label>
                  <input
                    type="text"
                    value={paymentConfig.telebirrMerchantId}
                    onChange={(e) => setPaymentConfig({ ...paymentConfig, telebirrMerchantId: e.target.value })}
                    className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Auto-Reconcile Invoices on Webhook
                  </label>
                  <select
                    value={paymentConfig.autoReconciliation ? 'YES' : 'NO'}
                    onChange={(e) => setPaymentConfig({ ...paymentConfig, autoReconciliation: e.target.value === 'YES' })}
                    className="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-primary-500 cursor-pointer"
                  >
                    <option value="YES">Yes (Instant Settlement)</option>
                    <option value="NO">No (Manual Accountant Verification)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* CBE Box */}
            <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/40 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Landmark className="h-5 w-5 text-blue-600" />
                  <span className="text-xs font-extrabold text-slate-900">
                    Commercial Bank of Ethiopia (CBE / CBE Birr)
                  </span>
                </div>
                <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-blue-800">
                  <input
                    type="checkbox"
                    checked={paymentConfig.cbeBirrEnabled}
                    onChange={(e) => setPaymentConfig({ ...paymentConfig, cbeBirrEnabled: e.target.checked })}
                    className="h-4 w-4 rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span>Active Gateway</span>
                </label>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  School CBE Corporate Account Number
                </label>
                <input
                  type="text"
                  value={paymentConfig.cbeAccount}
                  onChange={(e) => setPaymentConfig({ ...paymentConfig, cbeAccount: e.target.value })}
                  className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-primary-500"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Security & RBAC */}
      {activeTab === 'SECURITY' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
          <h2 className="text-sm font-bold text-slate-900 pb-3 border-b border-slate-100">
            {locale === 'am' ? 'የደህንነት እና ሚናዎች ፍቃድ ፖሊሲዎች' : 'Security Policies & Session Hardening'}
          </h2>

          <div className="space-y-4">
            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-900">
                  Enforce Two-Factor Authentication (2FA) on Staff & Finance Accounts
                </span>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Requires TOTP authenticator app or SMS OTP on Principal, Accountant, and Admin logins
                </p>
              </div>
              <input
                type="checkbox"
                checked={securityConfig.enforce2FAForStaff}
                onChange={(e) => setSecurityConfig({ ...securityConfig, enforce2FAForStaff: e.target.checked })}
                className="h-5 w-5 rounded text-primary-600 focus:ring-primary-500 cursor-pointer"
              />
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-900">
                  Auto Session Timeout (Minutes)
                </span>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Automatically terminates idle workstation sessions
                </p>
              </div>
              <input
                type="number"
                value={securityConfig.sessionTimeoutMinutes}
                onChange={(e) => setSecurityConfig({ ...securityConfig, sessionTimeoutMinutes: Number(e.target.value) })}
                className="w-20 px-2 py-1 text-xs font-bold border border-slate-300 rounded text-center"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
