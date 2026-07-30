import React from 'react';
import { Users, BookOpen, CheckSquare, Layers, ClipboardList } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import PageHeader from '../../components/common/ui/PageHeader';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/common/ui/Card';
import EmptyState from '../../components/common/ui/EmptyState';

export default function TrainerDashboard() {
  const { userProfile, currentUser } = useAuth();

  const displayName = userProfile?.fullName || currentUser?.email?.split('@')[0] || 'Trainer';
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
        title={`${greeting}, ${displayName}! 👨‍🏫`}
        subtitle="Manage your assigned batches, track daily attendance, and grade student submissions."
        breadcrumbs={['Portal', 'Trainer Console']}
      />

      {/* Trainer Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover:shadow-md transition-shadow duration-200">
          <CardBody className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 shrink-0">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">Active Batches</p>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">3 Batches</h3>
            </div>
          </CardBody>
        </Card>

        <Card className="hover:shadow-md transition-shadow duration-200">
          <CardBody className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-smit-100 dark:bg-smit-900/40 text-smit-600 shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">Total Students</p>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">180</h3>
            </div>
          </CardBody>
        </Card>

        <Card className="hover:shadow-md transition-shadow duration-200">
          <CardBody className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-purple-100 dark:bg-purple-900/40 text-purple-600 shrink-0">
              <CheckSquare className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">Pending Reviews</p>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">24</h3>
            </div>
          </CardBody>
        </Card>

        <Card className="hover:shadow-md transition-shadow duration-200">
          <CardBody className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-amber-100 dark:bg-amber-900/40 text-amber-600 shrink-0">
              <ClipboardList className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">Classes Today</p>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">2 Sessions</h3>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Profile Summary Banner */}
      <Card className="bg-gradient-to-r from-blue-50 to-smit-50 dark:from-blue-900/20 dark:to-smit-900/20 border-blue-200 dark:border-blue-800">
        <CardBody className="flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-smit-600 flex items-center justify-center text-white text-2xl font-black shadow-md shrink-0">
            {displayName.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">Trainer Profile</p>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">{displayName}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{userProfile?.email}</p>
          </div>
          <div className="ml-auto hidden sm:flex flex-col items-end">
            <span className="text-[10px] uppercase font-bold tracking-widest text-blue-600 dark:text-blue-400">Account Status</span>
            <span className="mt-1 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-xs font-bold text-emerald-700 dark:text-emerald-400">
              ✓ Active
            </span>
          </div>
        </CardBody>
      </Card>

      {/* Main Workspace */}
      <Card>
        <CardHeader>
          <CardTitle>Trainer Management Workspace</CardTitle>
        </CardHeader>
        <CardBody>
          <EmptyState
            icon={BookOpen}
            title="Trainer Console Ready"
            description="Batch creation, attendance logging, and assignment review tools will plug into this layout in the next phase."
          />
        </CardBody>
      </Card>
    </div>
  );
}
