'use client';

import React, { useState, useEffect, useLayoutEffect, useCallback } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Loader2, ShieldCheck } from 'lucide-react';
import { SchoolHeader } from './SchoolHeader';
import { Sidebar } from './Sidebar';
import { UserRole } from '@/types';
import {
  getExpectedPanelFromPathname,
  getVerifiedAuthSession,
} from '@/lib/role-auth';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface DashboardLayoutProps {
  children: React.ReactNode;
  currentRole?: UserRole;
  role?: UserRole;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  currentRole,
  role,
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const routePanelRole = getExpectedPanelFromPathname(pathname);
  const expectedPanelRole: UserRole | null = routePanelRole || role || currentRole || null;

  const [authState, setAuthState] = useState<{
    status: 'checking' | 'authorized' | 'redirecting';
    verifiedRole: UserRole | null;
  }>({
    status: 'checking',
    verifiedRole: null,
  });

  const verifyAccess = useCallback(() => {
    const session = getVerifiedAuthSession();

    if (!session) {
      setAuthState({ status: 'redirecting', verifiedRole: null });
      router.replace('/login');
      return;
    }

    // Strict isolation: A user may ONLY render their own role's panel & features
    if (
      (expectedPanelRole && session.panelRole !== expectedPanelRole) ||
      (routePanelRole && session.panelRole !== routePanelRole) ||
      (role && session.panelRole !== role) ||
      (currentRole && session.panelRole !== currentRole)
    ) {
      setAuthState({ status: 'redirecting', verifiedRole: null });
      router.replace(session.targetDashboard);
      return;
    }

    setAuthState({ status: 'authorized', verifiedRole: session.panelRole });
  }, [expectedPanelRole, routePanelRole, role, currentRole, router]);

  useIsomorphicLayoutEffect(() => {
    verifyAccess();
  }, [verifyAccess, pathname]);

  // Guard against role/account changes, tab focus, or browser back/forward cache (bfcache)
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'zustand_erp_token' || e.key === 'zustand_erp_user' || e.key === null) {
        verifyAccess();
      }
    };
    const handleFocusOrShow = () => {
      verifyAccess();
    };
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('focus', handleFocusOrShow);
    window.addEventListener('pageshow', handleFocusOrShow);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('focus', handleFocusOrShow);
      window.removeEventListener('pageshow', handleFocusOrShow);
    };
  }, [verifyAccess]);

  if (authState.status !== 'authorized' || !authState.verifiedRole) {
    return (
      <div className="min-h-screen liquid-canvas flex flex-col items-center justify-center p-6 text-slate-800">
        <div className="glass-card rounded-2xl px-6 py-5 flex items-center gap-3 shadow-md">
          <Loader2 className="w-5 h-5 animate-spin text-indigo-600" />
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>
              {authState.status === 'redirecting'
                ? 'Redirecting to your authorized portal...'
                : 'Verifying portal session...'}
            </span>
          </div>
        </div>
      </div>
    );
  }

  const activeRole: UserRole = authState.verifiedRole;

  return (
    <div className="min-h-screen liquid-canvas flex flex-col text-slate-800 overflow-x-clip">
      {/* Top Header */}
      <SchoolHeader
        currentRole={activeRole}
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
      />

      {/* Main Body with Sidebar + Content */}
      <div className="flex-1 flex max-w-[1720px] w-full mx-auto relative">
        <Sidebar
          currentRole={activeRole}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="flex-1 min-w-0 w-full p-3 sm:p-5 lg:p-7 xl:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};
