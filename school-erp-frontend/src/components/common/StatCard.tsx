'use client';

import React from 'react';
import { GlassCard } from './GlassCard';
import {
  Users,
  GraduationCap,
  CalendarCheck2,
  Wallet,
  TrendingUp,
  TrendingDown,
  BookOpen,
  CheckCircle2,
  Clock,
  Sparkles,
  Award,
  Library,
  BookmarkCheck,
  CreditCard,
  FileCheck,
  Layers,
} from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  subValue?: string;
  change?: string;
  isPositive?: boolean;
  iconName?: string;
  iconColor?: string;
  bgTint?: string;
  className?: string;
}

const iconRegistry: Record<string, React.ElementType> = {
  Users,
  GraduationCap,
  CalendarCheck2,
  Wallet,
  BookOpen,
  CheckCircle2,
  Clock,
  Sparkles,
  Award,
  Library,
  BookmarkCheck,
  CreditCard,
  FileCheck,
  Layers,
};

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  subValue,
  change,
  isPositive = true,
  iconName = 'Users',
  iconColor = 'text-indigo-600',
  bgTint = 'bg-indigo-50/70',
  className = '',
}) => {
  const IconComponent = iconRegistry[iconName] || Users;

  return (
    <GlassCard hoverEffect padding="md" className={`relative overflow-hidden ${className}`}>
      {/* Subtle Top-Right Ambient Glow */}
      <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full bg-white/40 blur-xl pointer-events-none" />

      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 ${bgTint} ${iconColor} border border-white/60 shadow-xs`}
          >
            <IconComponent className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.2]" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-xl sm:text-2xl font-bold tracking-tight text-slate-800 truncate">
              {value}
            </div>
            <div className="text-xs font-medium text-slate-500 mt-0.5 truncate">
              {label}
            </div>
          </div>
        </div>

        {change && (
          <div
            className={`inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 rounded-full border shadow-2xs shrink-0 ${
              isPositive
                ? 'bg-emerald-50/80 text-emerald-700 border-emerald-200/60'
                : 'bg-rose-50/80 text-rose-700 border-rose-200/60'
            }`}
          >
            {isPositive ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            <span>{change}</span>
          </div>
        )}
      </div>

      {subValue && (
        <div className="mt-3 pt-2 border-t border-slate-100/70 text-[11px] text-slate-500 flex flex-wrap items-center justify-between gap-1">
          <span className="truncate">{subValue}</span>
          <span className="text-[10px] text-amber-600/90 font-medium shrink-0">Live DB</span>
        </div>
      )}
    </GlassCard>
  );
};
