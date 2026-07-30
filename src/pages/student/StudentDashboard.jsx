import React from 'react';
import { BookOpen, UserCheck, FileText, Bell, TrendingUp } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import PageHeader from '../../components/common/ui/PageHeader';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/common/ui/Card';
import EmptyState from '../../components/common/ui/EmptyState';

export default function StudentDashboard() {
  const { userProfile, currentUser } = useAuth();

  const displayName = userProfile?.fullName || currentUser?.email?.split('@')[0] || 'Student';
  const greeting = getGreeting();

  function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title={`${greeting}, ${displayName}! 👋`}
        subtitle="Welcome to your SMIT Student Learning Portal. Track your progress, attendance, and upcoming classes."
        breadcrumbs={['Portal', 'Student Overview']}
      />

      {/* Stats Quick Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover:shadow-md transition-shadow duration-200">
          <CardBody className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-smit-100 dark:bg-smit-900/40 text-smit-600 shrink-0">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">Enrolled Course</p>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 leading-snug">Web App Dev</h3>
            </div>
          </CardBody>
        </Card>

        <Card className="hover:shadow-md transition-shadow duration-200">
          <CardBody className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 shrink-0">
              <UserCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">Attendance Rate</p>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">94.5%</h3>
            </div>
          </CardBody>
        </Card>

        <Card className="hover:shadow-md transition-shadow duration-200">
          <CardBody className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-amber-100 dark:bg-amber-900/40 text-amber-600 shrink-0">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">Pending Tasks</p>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">2 Modules</h3>
            </div>
          </CardBody>
        </Card>

        <Card className="hover:shadow-md transition-shadow duration-200">
          <CardBody className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-purple-100 dark:bg-purple-900/40 text-purple-600 shrink-0">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">Overall Grade</p>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">A+</h3>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Profile Summary Banner */}
      <Card className="bg-gradient-to-r from-smit-50 to-primary-50 dark:from-smit-900/20 dark:to-primary-900/20 border-smit-200 dark:border-smit-800">
        <CardBody className="flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-smit-500 to-primary-600 flex items-center justify-center text-white text-2xl font-black shadow-md shrink-0">
            {displayName.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-smit-600 dark:text-smit-400">Signed in as</p>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">{displayName}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{userProfile?.email}</p>
          </div>
          <div className="ml-auto hidden sm:flex flex-col items-end">
            <span className="text-[10px] uppercase font-bold tracking-widest text-smit-600 dark:text-smit-400">Account Status</span>
            <span className="mt-1 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-xs font-bold text-emerald-700 dark:text-emerald-400">
              ✓ Active
            </span>
          </div>
        </CardBody>
      </Card>

      {/* Main Content Placeholder */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Class Notices & Announcements</CardTitle>
        </CardHeader>
        <CardBody>
          <EmptyState
            icon={Bell}
            title="Student Dashboard Ready"
            description="Attendance tracking, assignment submission, lecture schedules, and grades will appear here in the next phase."
          />
        </CardBody>
      </Card>
    </div>
  );
}
