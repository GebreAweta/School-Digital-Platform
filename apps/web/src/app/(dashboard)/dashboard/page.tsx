'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useRoleStore, ROLE_PORTAL_PATHS } from '@/lib/role-store';

export default function DashboardPage() {
  const router = useRouter();
  const { currentRole } = useRoleStore();

  useEffect(() => {
    const destination = ROLE_PORTAL_PATHS[currentRole] || '/portal/student';
    router.replace(destination);
  }, [currentRole, router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] text-center p-6 space-y-4">
      <div className="h-9 w-9 border-3 border-primary-600 border-t-transparent rounded-full animate-spin" />
      <div>
        <h2 className="text-sm font-bold text-slate-800">Directing to your role page...</h2>
        <p className="text-xs text-slate-500 mt-0.5">Please wait while EduNexus loads your workspace.</p>
      </div>
    </div>
  );
}
