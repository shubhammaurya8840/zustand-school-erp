'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Calendar,
  Award,
  FileText,
  CheckCircle2,
  Key,
  RefreshCw,
  Bell,
  Clock,
} from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { StatCard } from '@/components/common/StatCard';
import { GlassCard } from '@/components/common/GlassCard';
import { AttendanceGauge } from '@/components/widgets/AttendanceGauge';
import { MiniCalendar } from '@/components/widgets/MiniCalendar';
import { AnnouncementsWidget } from '@/components/widgets/AnnouncementsWidget';
import { studentService } from '@/services/student.service';
import { attendanceService } from '@/services/attendance.service';
import { homeworkService } from '@/services/homework.service';
import { examService } from '@/services/exam.service';
import { authService, UserSession } from '@/services/auth.service';

export default function StudentDashboardPage() {
  const [student, setStudent] = useState<any>(null);
  const [attendance, setAttendance] = useState<any>(null);
  const [homework, setHomework] = useState<any[]>([]);
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [storedUser, setStoredUser] = useState<UserSession | null>(null);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const [st, att, hw, res] = await Promise.all([
        studentService.getMe().catch(() => null),
        attendanceService.getMyAttendance().catch(() => null),
        homeworkService.getAll().catch(() => []),
        examService.getMyResults().catch(() => []),
      ]);
      setStudent(st);
      setAttendance(att);
      setHomework(Array.isArray(hw) ? hw : []);
      setResults(Array.isArray(res) ? res : []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setStoredUser(authService.getStoredUser());
    loadData();
  }, [loadData]);

  const attendancePercent =
    attendance?.summary?.percentage !== undefined
      ? Math.round(Number(attendance.summary.percentage))
      : 0;
  const latestCard = results.length > 0 ? results[0] : null;
  const avgGrade = latestCard?.grade || (latestCard?.percentage ? `${latestCard.percentage}%` : 'Pending');
  const pendingHwList = homework.filter((h) => !h.submissions || h.submissions.length === 0);
  const cohortLabel = student?.class?.name
    ? `${student.class.name}${student.section?.name ? `-${student.section.name}` : ''}`
    : 'Enrolled';

  return (
    <DashboardLayout currentRole="student">
      <PageHeader
        title="Student Academic Dashboard"
        subtitle={
          student
            ? `Welcome back, ${student.firstName} ${student.lastName} • Roll #${student.rollNo} (${student.admissionNo})`
            : `Welcome back, ${storedUser?.name || 'Scholar'} • Session 2026–2027`
        }
        badge="Student Console"
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => loadData()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/55 hover:bg-white/80 text-slate-700 text-xs font-semibold border border-white/70 shadow-2xs transition-all"
              type="button"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <Link
              href="/student/timetable"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/55 hover:bg-white/80 text-slate-700 text-xs font-semibold border border-white/70 shadow-2xs transition-all"
            >
              <Clock className="w-3.5 h-3.5 text-indigo-600" />
              <span>Timetable</span>
            </Link>
            <Link
              href="/student/homework"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-xs transition-all"
            >
              <FileText className="w-3.5 h-3.5 text-amber-400" />
              <span>Homework ({pendingHwList.length})</span>
            </Link>
          </div>
        }
      />

      {storedUser?.mustChangePassword && (
        <div className="mb-6 px-4 py-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs font-semibold flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-2xs">
          <div className="flex items-center gap-2">
            <Key className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              You are currently using an initial temporary password. Please update it in Academic Profile to secure your account.
            </span>
          </div>
          <Link href="/student/profile" className="text-amber-900 font-bold underline hover:text-amber-700 shrink-0">
            Change Password &rarr;
          </Link>
        </div>
      )}

      {/* Primary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Assigned Cohort"
          value={cohortLabel}
          subValue={student?.admissionNo ? `Admission # ${student.admissionNo}` : 'Active Session 2026–27'}
          change="Enrolled"
          isPositive={true}
          iconName="GraduationCap"
          iconColor="text-indigo-600"
          bgTint="bg-indigo-50/80"
        />
        <StatCard
          label="Attendance Rate"
          value={`${attendancePercent}%`}
          subValue={`${attendance?.summary?.present || 0} of ${attendance?.summary?.totalDays || 0} days present`}
          change={attendancePercent >= 75 ? 'Eligible' : 'Review'}
          isPositive={attendancePercent >= 75}
          iconName="CalendarCheck2"
          iconColor="text-teal-600"
          bgTint="bg-teal-50/80"
        />
        <StatCard
          label="Pending Homework"
          value={pendingHwList.length}
          subValue={`${homework.length} total assigned tasks`}
          change={pendingHwList.length === 0 ? 'All Clear' : 'Action Due'}
          isPositive={pendingHwList.length === 0}
          iconName="BookOpen"
          iconColor="text-sky-600"
          bgTint="bg-sky-50/80"
        />
        <StatCard
          label="Latest Grade"
          value={avgGrade}
          subValue={latestCard?.exam?.name || 'Awaiting published results'}
          change={latestCard ? 'Published' : 'Term Active'}
          isPositive={true}
          iconName="Award"
          iconColor="text-amber-600"
          bgTint="bg-amber-50/80"
        />
      </div>

      {/* Row 2: Enrolled Cohort, Attendance Quick Card, Pending Homework */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <GlassCard padding="md" className="flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/70">
              <h3 className="text-sm font-bold text-slate-800 tracking-tight">Enrolled Academic Cohort</h3>
              <BookOpen className="w-4 h-4 text-indigo-600" />
            </div>
            <div className="space-y-1.5 py-2">
              <div className="text-base font-extrabold text-indigo-950">
                {student?.class?.name || 'Class Enrolled'}
                {student?.section?.name ? ` — Section ${student.section.name}` : ''}
              </div>
              <div className="text-xs text-slate-600 font-mono">
                Admission No: <span className="font-bold text-slate-800">{student?.admissionNo || 'N/A'}</span>
              </div>
              <div className="text-xs text-slate-600 font-mono">
                Roll Number: <span className="font-bold text-slate-800">#{student?.rollNo || 1}</span>
              </div>
            </div>
          </div>
          <Link
            href="/student/timetable"
            className="mt-3 pt-2 border-t border-white/60 text-xs font-bold text-indigo-600 hover:underline inline-flex items-center gap-1"
          >
            <span>View Full Timetable</span> &rarr;
          </Link>
        </GlassCard>

        <GlassCard padding="md" className="flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/70">
              <h3 className="text-sm font-bold text-slate-800 tracking-tight">Attendance Compliance</h3>
              <CheckCircle2 className="w-4 h-4 text-teal-600" />
            </div>
            <div className="py-2">
              <div className="text-2xl font-black text-teal-600">{attendancePercent}%</div>
              <p className="text-xs text-slate-500 mt-1">Official term roll call register compliance</p>
            </div>
          </div>
          <Link
            href="/student/attendance"
            className="mt-3 pt-2 border-t border-white/60 text-xs font-bold text-teal-700 hover:underline inline-flex items-center gap-1"
          >
            <span>Roll Call Details</span> &rarr;
          </Link>
        </GlassCard>

        <GlassCard padding="md" className="flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/70">
              <h3 className="text-sm font-bold text-slate-800 tracking-tight">Pending Homework</h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/60">
                {pendingHwList.length} Pending
              </span>
            </div>
            {homework.length > 0 ? (
              <div className="space-y-2 py-1">
                {homework.slice(0, 3).map((hw: any) => (
                  <div key={hw.id} className="p-2 rounded-xl bg-white/60 border border-white/80 text-xs">
                    <div className="font-semibold text-slate-800 truncate">{hw.title}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5 flex justify-between">
                      <span>{hw.subject?.name || 'Curriculum'}</span>
                      <span>Due: {new Date(hw.dueDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-4 text-center text-slate-400">
                <p className="text-xs font-semibold text-slate-600">No Pending Homework</p>
                <p className="text-[10px] text-slate-400 mt-0.5">All academic tasks are completed.</p>
              </div>
            )}
          </div>
          <Link
            href="/student/homework"
            className="mt-3 pt-2 border-t border-white/60 text-xs font-bold text-indigo-600 hover:underline inline-flex items-center gap-1"
          >
            <span>Open Tasks Board</span> &rarr;
          </Link>
        </GlassCard>
      </div>

      {/* Row 3: Attendance Gauge, Published Results, Calendar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <AttendanceGauge
          percentage={attendancePercent}
          label="Term Presence Rate"
          subtext="Verified class roll call percentage"
        />

        <GlassCard padding="md" className="flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/70">
              <h3 className="text-sm font-bold text-slate-800 tracking-tight">Published Examination Grades</h3>
              <Award className="w-4 h-4 text-amber-600" />
            </div>
            {latestCard?.subjects?.length > 0 ? (
              <div className="space-y-2 py-1">
                {latestCard.subjects.slice(0, 4).map((sub: any, idx: number) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2 rounded-xl bg-white/60 border border-white/80 text-xs"
                  >
                    <span className="font-medium text-slate-700 truncate">{sub.subject || 'Subject'}</span>
                    <span className="font-bold text-slate-900">
                      {sub.marksObtained} Marks ({sub.grade || 'A'})
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-6 text-center text-slate-400">
                <p className="text-xs font-semibold text-slate-600">No Exam Results Yet</p>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  Term assessments will appear here once officially published.
                </p>
              </div>
            )}
          </div>
          <Link
            href="/student/results"
            className="mt-3 pt-2 border-t border-white/60 text-xs font-bold text-indigo-600 hover:underline inline-flex items-center gap-1"
          >
            <span>View Full Report Card</span> &rarr;
          </Link>
        </GlassCard>

        <MiniCalendar />
      </div>

      {/* Row 4: Announcements Feed */}
      <div className="mb-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-800 tracking-tight flex items-center gap-2">
            <Bell className="w-4 h-4 text-indigo-600" />
            <span>School Circulars & Notice Board</span>
          </h2>
          <Link href="/student/notices" className="text-xs font-bold text-indigo-600 hover:underline">
            View All Notices &rarr;
          </Link>
        </div>
        <AnnouncementsWidget limit={2} />
      </div>
    </DashboardLayout>
  );
}
