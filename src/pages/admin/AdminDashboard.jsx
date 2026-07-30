import React from 'react';
import { ShieldCheck, Users, GraduationCap, Building2, Activity } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import PageHeader from '../../components/common/ui/PageHeader';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/common/ui/Card';
import EmptyState from '../../components/common/ui/EmptyState';
import { formatRoleLabel } from '../../utils/formatters';

export default function AdminDashboard() {
  const { userProfile, currentUser, role } = useAuth();

  const displayName = userProfile?.fullName || currentUser?.email?.split('@')[0] || 'Admin';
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
        title={`${greeting}, ${displayName}! 🛡️`}
        subtitle="Full system governance, campus management, and global SMIT academy metrics at your fingertips."
        breadcrumbs={['Portal', formatRoleLabel(role)]}
      />

      {/* Admin Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover:shadow-md transition-shadow duration-200">
          <CardBody className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-smit-100 dark:bg-smit-900/40 text-smit-600 shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">Total Students</p>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">45,000+</h3>
            </div>
          </CardBody>
        </Card>

        <Card className="hover:shadow-md transition-shadow duration-200">
          <CardBody className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">Active Trainers</p>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">120</h3>
            </div>
          </CardBody>
        </Card>

        <Card className="hover:shadow-md transition-shadow duration-200">
          <CardBody className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 shrink-0">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">SMIT Campuses</p>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">18</h3>
            </div>
          </CardBody>
        </Card>

        <Card className="hover:shadow-md transition-shadow duration-200">
          <CardBody className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-amber-100 dark:bg-amber-900/40 text-amber-600 shrink-0">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">System Status</p>
              <h3 className="text-lg font-bold text-emerald-600">Optimal</h3>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Admin Profile Summary Banner */}
      <Card className="bg-gradient-to-r from-slate-800 to-slate-900 dark:from-slate-800 dark:to-slate-950 border-slate-700">
        <CardBody className="flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-red-600 flex items-center justify-center text-white text-2xl font-black shadow-md shrink-0">
            {displayName.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-amber-400">Super Admin</p>
            <h3 className="text-lg font-extrabold text-white">{displayName}</h3>
            <p className="text-xs text-slate-400 mt-0.5">{userProfile?.email}</p>
          </div>
          <div className="ml-auto hidden sm:flex flex-col items-end gap-1.5">
            <span className="px-3 py-1 rounded-full bg-emerald-900/40 text-xs font-bold text-emerald-400 border border-emerald-700">
              ✓ Full Access
            </span>
            <span className="px-3 py-1 rounded-full bg-amber-900/40 text-xs font-bold text-amber-400 border border-amber-700">
              {formatRoleLabel(role)}
            </span>
          </div>
        </CardBody>
      </Card>

      {/* Executive Suite Workspace */}
      <Card>
        <CardHeader>
          <CardTitle>Executive Admin Suite</CardTitle>
        </CardHeader>
        <CardBody>
          <EmptyState
            icon={ShieldCheck}
            title="Admin Dashboard Ready"
            description="User management, role assignment, course allocation, bulk operations, and system analytics will connect here in the next phase."
          />
        </CardBody>
      </Card>
    </div>
  );
}
