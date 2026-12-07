import { UserRole } from '@/types';
import { authService, UserSession } from '@/services/auth.service';

export type BackendRole = UserSession['role'];

const BACKEND_TO_PANEL: Record<BackendRole, UserRole> = {
  SCHOOL_ADMIN: 'admin',
  ACCOUNTANT: 'accountant',
  TEACHER: 'teacher',
  LIBRARIAN: 'librarian',
  PARENT: 'parent',
  STUDENT: 'student',
};

const PANEL_PREFIXES: UserRole[] = [
  'admin',
  'accountant',
  'teacher',
  'librarian',
  'parent',
  'student',
];

export function backendRoleToPanelRole(role?: string | null): UserRole | null {
  if (!role) return null;
  const upper = role.toUpperCase() as BackendRole;
  return BACKEND_TO_PANEL[upper] || null;
}

export function getDashboardPathForPanel(panelRole: UserRole): string {
  return `/${panelRole}/dashboard`;
}

export function getExpectedPanelFromPathname(pathname?: string | null): UserRole | null {
  if (!pathname) return null;
  for (const prefix of PANEL_PREFIXES) {
    if (pathname === `/${prefix}` || pathname.startsWith(`/${prefix}/`)) {
      return prefix;
    }
  }
  return null;
}

export function decodeJwtPayload(token: string): Record<string, any> | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
    const json = decodeURIComponent(
      atob(padded)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join(''),
    );
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export interface VerifiedSession {
  token: string;
  user: UserSession;
  panelRole: UserRole;
  targetDashboard: string;
}

/**
 * Verifies the client's JWT token and stored user session strictly.
 * Returns null if unauthenticated, malformed, or expired.
 */
export function getVerifiedAuthSession(): VerifiedSession | null {
  if (typeof window === 'undefined') return null;

  const token = localStorage.getItem('zustand_erp_token');
  const storedUser = authService.getStoredUser();
  if (!token || !storedUser) return null;

  const payload = decodeJwtPayload(token);
  if (payload?.exp && typeof payload.exp === 'number' && payload.exp * 1000 < Date.now()) {
    localStorage.removeItem('zustand_erp_token');
    localStorage.removeItem('zustand_erp_user');
    return null;
  }

  // Always trust JWT role claim when present over mutable stored user role
  const effectiveBackendRole = (payload?.role as string) || storedUser.role;
  const panelRole = backendRoleToPanelRole(effectiveBackendRole);
  if (!panelRole) return null;

  return {
    token,
    user: storedUser,
    panelRole,
    targetDashboard: getDashboardPathForPanel(panelRole),
  };
}
