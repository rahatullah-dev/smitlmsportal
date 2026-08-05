import React from 'react';
import {
  GraduationCap,
  Users,
  BookOpen,
  UserCheck,
  FileText,
  Calendar,
  Award,
  Bell,
  TrendingUp,
  UserPlus,
  CheckCircle,
  Upload,
  ClipboardCheck,
  BarChart3,
  Settings,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import PageHeader from '../../components/common/ui/PageHeader';
import { formatRoleLabel } from '../../utils/formatters';
import StatisticsCard from '../../components/admin/dashboard/StatisticsCard';
import ActivityTimeline from '../../components/admin/dashboard/ActivityTimeline';
import QuickActionsWidget from '../../components/admin/dashboard/QuickActionsWidget';
import LatestRecordsTable from '../../components/admin/dashboard/LatestRecordsTable';
import SystemStatusWidget from '../../components/admin/dashboard/SystemStatusWidget';
import QuickLinksWidget from '../../components/admin/dashboard/QuickLinksWidget';
import { BarChart, LineChart } from '../../components/admin/common/charts/ChartPlaceholder';
import {
  adminStatsMock,
  adminTrendsMock,
  adminActivitiesMock,
  adminLatestRegistrationsMock,
  adminLatestAdmissionsMock,
  adminSystemServicesMock,
  adminQuickActionsMock,
  adminQuickLinksMock,
} from '../../data/adminMockData';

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

  // Map activities with actual icon components
  const activities = adminActivitiesMock.map((activity) => {
    const iconMap = {
      Users,
      FileText,
      UserPlus,
      CheckCircle,
      Upload,
    };
    return {
      ...activity,
      icon: iconMap[activity.icon] || Users,
    };
  });

  // Map quick actions with actual icon components
  const quickActions = adminQuickActionsMock.map((action) => {
    const iconMap = {
      UserPlus,
      Users,
      UserCheck,
      BookOpen,
    };
    return {
      ...action,
      icon: iconMap[action.icon] || Users,
      onClick: () => alert(`${action.label} - Coming in Phase 6B`),
    };
  });

  // Map quick links with actual icon components
  const quickLinks = adminQuickLinksMock.map((link) => {
    const iconMap = {
      Users,
      BookOpen,
      ClipboardCheck,
      BarChart3,
      Settings,
    };
    return {
      ...link,
      icon: iconMap[link.icon] || Users,
    };
  });

  // Registration table columns
  const registrationColumns = [
    {
      label: 'Student Name',
      key: 'studentName',
      render: (row) => (
        <div>
          <p className="font-semibold text-slate-900 dark:text-slate-100">{row.studentName}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{row.email}</p>
        </div>
      ),
    },
    {
      label: 'Course',
      key: 'course',
      render: (row) => (
        <span className="text-sm text-slate-700 dark:text-slate-300">{row.course}</span>
      ),
    },
    {
      label: 'Date',
      key: 'registrationDate',
      render: (row) => (
        <span className="text-sm text-slate-600 dark:text-slate-400">{row.registrationDate}</span>
      ),
    },
    {
      label: 'Status',
      key: 'status',
      render: (row) => {
        const statusColors = {
          Pending: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400',
          Approved: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400',
          'Under Review': 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
          Rejected: 'bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400',
        };
        return (
          <span className={`px-2 py-1 rounded-md text-xs font-semibold ${statusColors[row.status] || ''}`}>
            {row.status}
          </span>
        );
      },
    },
  ];

  // Admission table columns
  const admissionColumns = [
    {
      label: 'Student',
      key: 'studentName',
      render: (row) => (
        <div>
          <p className="font-semibold text-slate-900 dark:text-slate-100">{row.studentName}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{row.studentId}</p>
        </div>
      ),
    },
    {
      label: 'Course & Batch',
      key: 'course',
      render: (row) => (
        <div>
          <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{row.course}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{row.batch}</p>
        </div>
      ),
    },
    {
      label: 'Date',
      key: 'admissionDate',
      render: (row) => (
        <span className="text-sm text-slate-600 dark:text-slate-400">{row.admissionDate}</span>
      ),
    },
    {
      label: 'Status',
      key: 'status',
      render: (row) => (
        <span className="px-2 py-1 rounded-md text-xs font-semibold bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400">
          {row.status}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title={`${greeting}, ${displayName}! 🛡️`}
        subtitle="Full system governance, campus management, and global SMIT academy metrics at your fingertips."
        breadcrumbs={['Portal', formatRoleLabel(role), 'Dashboard']}
      />

      {/* Key Statistics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        <StatisticsCard
          title="Total Students"
          value={adminStatsMock.totalStudents.toLocaleString()}
          icon={GraduationCap}
          iconBgColor="bg-smit-100 dark:bg-smit-900/40"
          iconColor="text-smit-600"
          trend={adminTrendsMock.students.trend}
          trendValue={adminTrendsMock.students.value}
          subtitle={adminTrendsMock.students.subtitle}
        />
        <StatisticsCard
          title="Active Trainers"
          value={adminStatsMock.totalTrainers}
          icon={Users}
          iconBgColor="bg-blue-100 dark:bg-blue-900/40"
          iconColor="text-blue-600"
          trend={adminTrendsMock.trainers.trend}
          trendValue={adminTrendsMock.trainers.value}
          subtitle={adminTrendsMock.trainers.subtitle}
        />
        <StatisticsCard
          title="Total Courses"
          value={adminStatsMock.totalCourses}
          icon={BookOpen}
          iconBgColor="bg-emerald-100 dark:bg-emerald-900/40"
          iconColor="text-emerald-600"
          trend={adminTrendsMock.courses.trend}
          trendValue={adminTrendsMock.courses.value}
          subtitle={adminTrendsMock.courses.subtitle}
        />
        <StatisticsCard
          title="Active Batches"
          value={adminStatsMock.activeBatches}
          icon={Users}
          iconBgColor="bg-purple-100 dark:bg-purple-900/40"
          iconColor="text-purple-600"
          trend={adminTrendsMock.batches.trend}
          trendValue={adminTrendsMock.batches.value}
          subtitle={adminTrendsMock.batches.subtitle}
        />
        <StatisticsCard
          title="Pending Admissions"
          value={adminStatsMock.pendingAdmissions}
          icon={ClipboardCheck}
          iconBgColor="bg-amber-100 dark:bg-amber-900/40"
          iconColor="text-amber-600"
          subtitle="Require review"
        />
      </div>

      {/* Secondary Statistics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatisticsCard
          title="Today's Attendance"
          value={`${adminStatsMock.todayAttendance}%`}
          icon={UserCheck}
          iconBgColor="bg-emerald-100 dark:bg-emerald-900/40"
          iconColor="text-emerald-600"
        />
        <StatisticsCard
          title="Assignments Pending"
          value={adminStatsMock.assignmentsPendingReview}
          icon={FileText}
          iconBgColor="bg-rose-100 dark:bg-rose-900/40"
          iconColor="text-rose-600"
        />
        <StatisticsCard
          title="Upcoming Quizzes"
          value={adminStatsMock.upcomingQuizzes}
          icon={Calendar}
          iconBgColor="bg-blue-100 dark:bg-blue-900/40"
          iconColor="text-blue-600"
        />
        <StatisticsCard
          title="Certificates Issued"
          value={adminStatsMock.certificatesIssued.toLocaleString()}
          icon={Award}
          iconBgColor="bg-amber-100 dark:bg-amber-900/40"
          iconColor="text-amber-600"
        />
      </div>

      {/* Quick Actions */}
      <QuickActionsWidget actions={quickActions} />

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BarChart title="Student Enrollment Trends" height={300} description="Student enrollment analytics will be visualized here" />
        <LineChart title="Attendance Overview" height={300} description="Attendance trends will be displayed here" />
      </div>

      {/* Activity Timeline and System Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ActivityTimeline activities={activities} />
        </div>
        <div>
          <SystemStatusWidget services={adminSystemServicesMock} />
        </div>
      </div>

      {/* Latest Records Tables */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <LatestRecordsTable
          title="Latest Registrations"
          columns={registrationColumns}
          data={adminLatestRegistrationsMock}
          emptyMessage="No recent registrations"
        />
        <LatestRecordsTable
          title="Latest Admissions"
          columns={admissionColumns}
          data={adminLatestAdmissionsMock}
          emptyMessage="No recent admissions"
        />
      </div>

      {/* Quick Links */}
      <QuickLinksWidget links={quickLinks} />
    </div>
  );
}
