import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  UserCheck, 
  FileText, 
  Users, 
  Settings, 
  ChevronLeft,
  ChevronRight,
  LogOut,
  Shield,
  User,
  HelpCircle,
  Calendar as CalendarIcon,
  Bell,
  MessageSquare,
  Award,
  Download,
  GraduationCap,
  BellRing,
  HelpCircle as HelpIcon,
  CheckSquare,
  FileCheck
} from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { ROLES } from '../../../constants/roles';
import { useAuth } from '../../../hooks/useAuth';
import { cn } from '../../../utils/cn';

const navigationByRole = {
  [ROLES.STUDENT]: [
    { label: 'Dashboard', path: ROUTES.STUDENT_DASHBOARD, icon: LayoutDashboard },
    { label: 'My Profile', path: ROUTES.STUDENT_PROFILE, icon: User },
    { label: 'My Courses', path: ROUTES.STUDENT_COURSES, icon: BookOpen },
    { label: 'Attendance', path: ROUTES.STUDENT_ATTENDANCE, icon: UserCheck },
    { label: 'Assignments', path: ROUTES.STUDENT_ASSIGNMENTS, icon: FileText },
    { label: 'Quizzes', path: ROUTES.STUDENT_QUIZZES, icon: CheckSquare },
    { label: 'Results', path: ROUTES.STUDENT_RESULTS, icon: FileCheck },
    { label: 'Certificates', path: ROUTES.STUDENT_CERTIFICATES, icon: Award },
    { label: 'Downloads', path: ROUTES.STUDENT_DOWNLOADS, icon: Download },
    { label: 'Events', path: ROUTES.STUDENT_EVENTS, icon: GraduationCap },
    { label: 'Notices', path: ROUTES.STUDENT_NOTICES, icon: BellRing },
    { label: 'Messages', path: ROUTES.STUDENT_MESSAGES, icon: MessageSquare },
    { label: 'Notifications', path: ROUTES.STUDENT_NOTIFICATIONS, icon: Bell },
    { label: 'Calendar', path: ROUTES.STUDENT_CALENDAR, icon: CalendarIcon },
    { label: 'Settings', path: ROUTES.STUDENT_SETTINGS, icon: Settings },
    { label: 'Help & Support', path: ROUTES.STUDENT_HELP, icon: HelpIcon },
  ],
  [ROLES.TRAINER]: [
    { label: 'Trainer Dashboard', path: ROUTES.TRAINER_DASHBOARD, icon: LayoutDashboard },
    { label: 'Assigned Batches', path: `${ROUTES.TRAINER_DASHBOARD}#batches`, icon: Users },
    { label: 'Mark Attendance', path: ROUTES.TRAINER_ATTENDANCE, icon: UserCheck },
    { label: 'Assignments & Review', path: ROUTES.TRAINER_ASSIGNMENTS, icon: FileText },
    { label: 'Quizzes & Tests', path: ROUTES.TRAINER_QUIZZES, icon: CheckSquare },
    { label: 'Student Directory', path: ROUTES.TRAINER_STUDENTS, icon: User },
    { label: 'Announcements', path: `${ROUTES.TRAINER_DASHBOARD}#announcements`, icon: BellRing },
    { label: 'Class Schedule', path: `${ROUTES.TRAINER_DASHBOARD}#schedule`, icon: CalendarIcon },
  ],
  [ROLES.ADMIN]: [
    { label: 'Admin Executive', path: ROUTES.ADMIN_DASHBOARD, icon: LayoutDashboard },
    { label: 'Admissions', path: ROUTES.ADMIN_ADMISSIONS, icon: FileCheck },
    { label: 'Students Management', path: ROUTES.ADMIN_STUDENTS, icon: Users },
    { label: 'Trainers Management', path: ROUTES.ADMIN_TRAINERS, icon: GraduationCap },
    { label: 'Admin Management', path: ROUTES.ADMIN_ADMINS, icon: Shield },
    { label: 'Website CMS', path: ROUTES.ADMIN_CMS, icon: Settings },
    { label: 'Course Catalog (Placeholder)', path: `${ROUTES.ADMIN_DASHBOARD}#courses`, icon: BookOpen },
  ],
  [ROLES.SUPER_ADMIN]: [
    { label: 'Super Admin Control', path: ROUTES.ADMIN_DASHBOARD, icon: Shield },
    { label: 'Admissions', path: ROUTES.ADMIN_ADMISSIONS, icon: FileCheck },
    { label: 'Students Management', path: ROUTES.ADMIN_STUDENTS, icon: Users },
    { label: 'Trainers Management', path: ROUTES.ADMIN_TRAINERS, icon: GraduationCap },
    { label: 'Admin Management', path: ROUTES.ADMIN_ADMINS, icon: Shield },
    { label: 'Website CMS', path: ROUTES.ADMIN_CMS, icon: Settings },
    { label: 'Course Catalog (Placeholder)', path: `${ROUTES.ADMIN_DASHBOARD}#courses`, icon: BookOpen },
  ],
};

export default function Sidebar({ isCollapsed, onToggleCollapse, currentRole }) {
  const { logout } = useAuth();
  const menuItems = navigationByRole[currentRole] || navigationByRole[ROLES.STUDENT];

  return (
    <aside
      className={cn(
        'relative h-screen sticky top-0 flex flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-all duration-300 z-30',
        isCollapsed ? 'w-20' : 'w-64'
      )}
    >
      {/* Sidebar Header */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
        {!isCollapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-smit-500 flex items-center justify-center text-white font-bold text-sm">
              SMIT
            </div>
            <span className="font-extrabold text-sm text-slate-900 dark:text-slate-100 tracking-tight">
              Portal Engine
            </span>
          </div>
        )}
        <button
          onClick={onToggleCollapse}
          className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors mx-auto"
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
      </div>

      {/* Menu Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.label}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-3 py-2.5 text-xs font-semibold rounded-xl transition-all duration-200',
                  isActive
                    ? 'bg-smit-500 text-white shadow-sm shadow-smit-500/20'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                )
              }
            >
              <Icon className="w-5 h-5 shrink-0" />
              {!isCollapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* Sidebar Footer Logout */}
      <div className="p-3 border-t border-slate-200 dark:border-slate-800">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-xl transition-colors"
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {!isCollapsed && <span>Sign Out</span>}
        </button>
      </div>
    </aside>
  );
}
