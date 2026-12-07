'use client';

import React, { useState } from 'react';
import { SchoolLogo } from '@/components/common/SchoolLogo';
import { SearchBar } from '@/components/common/SearchBar';
import { NotificationPanel } from '@/components/common/NotificationPanel';
import { ProfileDropdown } from '@/components/common/ProfileDropdown';
import { UserRole } from '@/types';
import { Calendar, Menu } from 'lucide-react';

interface SchoolHeaderProps {
  currentRole: UserRole;
  onToggleSidebar?: () => void;
}

const ROLE_SEARCH_PLACEHOLDER: Record<UserRole, string> = {
  admin: 'Search students, teachers, grades, fees...',
  accountant: 'Search students, receipts, dues, staff...',
  teacher: 'Search students, classes, homework, marks...',
  librarian: 'Search books, ISBN, barcode, members...',
  parent: 'Search child attendance, homework, fees...',
  student: 'Search subjects, homework, timetable, notices...',
};

export const SchoolHeader: React.FC<SchoolHeaderProps> = ({
  currentRole,
  onToggleSidebar,
}) => {
  const [session, setSession] = useState('2026–2027');

  return (
    <header className="w-full glass-panel sticky top-0 z-40 px-2.5 sm:px-5 lg:px-6 py-2 sm:py-3 border-b border-white/60">
      <div className="max-w-[1720px] mx-auto flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
        {/* Left Section: Mobile Menu Trigger + School Brand */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 md:flex-initial">
          <button
            onClick={onToggleSidebar}
            className="lg:hidden w-9 h-9 rounded-xl bg-white/55 hover:bg-white/80 border border-white/70 shadow-2xs flex items-center justify-center text-slate-700 transition-colors shrink-0"
            aria-label="Toggle Navigation"
            type="button"
          >
            <Menu className="w-4 h-4" />
          </button>

          <SchoolLogo size="md" showTagline={true} compactMobile={true} href={`/${currentRole}/dashboard`} className="min-w-0" />
        </div>

        {/* Center Section: Academic Session Badge & Search Bar */}
        <div className="hidden md:flex items-center gap-2 lg:gap-3 flex-1 max-w-md mx-2 lg:mx-4">
          <div className="relative flex-1 min-w-0">
            <SearchBar placeholder={ROLE_SEARCH_PLACEHOLDER[currentRole] || 'Search records...'} />
          </div>

          {/* Academic Session Selector */}
          <div className="relative flex items-center shrink-0">
            <div className="flex items-center gap-1.5 px-2.5 lg:px-3 py-1.5 rounded-xl bg-white/55 border border-white/70 text-xs font-semibold text-slate-700 shadow-2xs">
              <Calendar className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
              <span className="hidden xl:inline">Session:</span>
              <select
                value={session}
                onChange={(e) => setSession(e.target.value)}
                className="bg-transparent font-bold text-indigo-900 focus:outline-none cursor-pointer pr-1"
              >
                <option value="2026–2027">2026–2027</option>
                <option value="2025–2026">2025–2026</option>
                <option value="2027–2028 (Upcoming)">2027–2028 (Upcoming)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right Section: Notification Panel + Profile Dropdown */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <NotificationPanel />
          <ProfileDropdown currentRole={currentRole} />
        </div>
      </div>
    </header>
  );
};
