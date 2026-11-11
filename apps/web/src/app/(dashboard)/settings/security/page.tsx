"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Lock,
  ShieldCheck,
  Smartphone,
  Laptop,
  Globe,
  KeyRound,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  LogOut,
  Save,
  Trash2
} from "lucide-react";

interface ActiveSession {
  id: string;
  device: string;
  browser: string;
  ipAddress: string;
  location: string;
  lastActive: string;
  isCurrent: boolean;
}

const mockSessions: ActiveSession[] = [
  {
    id: "SES-01",
    device: "Windows 11 Workstation",
    browser: "Chrome 131.0",
    ipAddress: "197.156.104.22",
    location: "Addis Ababa, Ethiopia (Ethio Telecom Fiber)",
    lastActive: "Active Now",
    isCurrent: true,
  },
  {
    id: "SES-02",
    device: "Samsung Galaxy S24 Ultra",
    browser: "EduNexus Mobile App (v2.4)",
    ipAddress: "196.188.24.110",
    location: "Bole Sub-City, Addis Ababa (Ethio Telecom 5G)",
    lastActive: "15m ago",
    isCurrent: false,
  },
  {
    id: "SES-03",
    device: "Apple iPad Air (Classroom Terminal)",
    browser: "Safari 17.2",
    ipAddress: "10.0.11.45 (Local Edge Mesh Node)",
    location: "Academic Block Room 204",
    lastActive: "Yesterday, 16:45",
    isCurrent: false,
  },
];

export default function SecuritySettingsPage() {
  const [sessions, setSessions] = useState<ActiveSession[]>(mockSessions);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [notification, setNotification] = useState<string | null>(null);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setNotification("New password and confirmation do not match.");
      return;
    }
    setNotification("Password successfully updated. Security credentials refreshed.");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setTimeout(() => setNotification(null), 3500);
  };

  const revokeSession = (id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    setNotification("Selected active session has been immediately invalidated.");
    setTimeout(() => setNotification(null), 3000);
  };

  const revokeAllOtherSessions = () => {
    setSessions((prev) => prev.filter((s) => s.isCurrent));
    setNotification("All other active device sessions have been revoked.");
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#0F172A] p-4 lg:p-8 space-y-6 font-sans">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EAEDFF] pb-4">
        <div>
          <nav className="text-xs text-slate-500 flex items-center gap-1.5 mb-1">
            <Link href="/admin/settings" className="hover:text-[#1D4ED8]">
              Settings
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="font-semibold text-slate-800">
              Screen 82: Security &amp; Active Sessions
            </span>
          </nav>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Security Credentials &amp; Sessions
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
              MFA Active
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Manage your password, two-factor authentication, and active device sessions across the sovereign mesh.
          </p>
        </div>
      </div>

      {notification && (
        <div className="bg-emerald-600 text-white text-xs font-medium py-2.5 px-4 rounded-xl flex items-center gap-2 shadow-sm animate-in fade-in">
          <CheckCircle2 className="w-4 h-4" />
          {notification}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Password Change & 2FA (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Password Change Card */}
          <form
            onSubmit={handlePasswordChange}
            className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4"
          >
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <KeyRound className="w-5 h-5 text-[#1D4ED8]" />
              <h2 className="text-base font-extrabold text-slate-900">Change Password</h2>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Current Password *</label>
                <input
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-white"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">New Secure Password *</label>
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="At least 8 characters with numbers & symbols"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-white"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Confirm New Password *</label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-white"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs shadow-sm transition-colors flex items-center justify-center gap-1.5"
              >
                <Save className="w-4 h-4" />
                Update Password
              </button>
            </div>
          </form>

          {/* Two-Factor Authentication Status Card */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <h2 className="text-base font-extrabold text-slate-900">
                  Two-Factor Authentication
                </h2>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                ACTIVE
              </span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Two-factor authentication adds an extra layer of sovereign security by requiring a
              Fayda-linked SMS OTP code or authenticator app token upon login.
            </p>

            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs">
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-[#1D4ED8]" />
                <span className="font-semibold text-slate-800">Fayda SMS Verification (+251 91***4567)</span>
              </div>
              <span className="text-[11px] font-bold text-emerald-700">Configured</span>
            </div>
          </div>
        </div>

        {/* Right Side: Active Device Sessions (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  Active Connected Sessions
                </h2>
                <p className="text-xs text-slate-500">
                  Devices currently authorized to access this institutional account.
                </p>
              </div>

              {sessions.length > 1 && (
                <button
                  onClick={revokeAllOtherSessions}
                  className="px-3 py-1.5 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs transition-colors flex items-center gap-1.5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Revoke All Others
                </button>
              )}
            </div>

            <div className="space-y-3">
              {sessions.map((sess) => (
                <div
                  key={sess.id}
                  className={`p-4 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    sess.isCurrent
                      ? "bg-blue-50/50 border-[#1D4ED8]/60 ring-1 ring-[#1D4ED8]/20"
                      : "bg-slate-50/50 border-slate-200"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-700 mt-0.5 shadow-sm">
                      {sess.device.includes("Galaxy") ? (
                        <Smartphone className="w-4 h-4 text-purple-600" />
                      ) : sess.device.includes("iPad") ? (
                        <Smartphone className="w-4 h-4 text-indigo-600" />
                      ) : (
                        <Laptop className="w-4 h-4 text-[#1D4ED8]" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-xs">{sess.device}</span>
                        {sess.isCurrent && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#1D4ED8] text-white">
                            Current Device
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {sess.browser} • IP: <span className="font-mono">{sess.ipAddress}</span>
                      </div>
                      <div className="text-[11px] text-slate-600 mt-0.5">📍 {sess.location}</div>
                      <div className="text-[10px] text-slate-400 mt-1">
                        Last Active: {sess.lastActive}
                      </div>
                    </div>
                  </div>

                  {!sess.isCurrent && (
                    <button
                      onClick={() => revokeSession(sess.id)}
                      className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-red-50 text-slate-600 hover:text-red-700 font-semibold text-xs transition-colors self-end sm:self-center"
                    >
                      Revoke
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
