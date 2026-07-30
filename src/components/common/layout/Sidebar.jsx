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
  Shield
} from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { ROLES } from '../../../constants/roles';
import { useAuth } from '../../../hooks/useAuth';
import { cn } from '../../../utils/cn';

const navigationByRole = {
  [ROLES.STUDENT]: [
    { label: 'Overview', path: ROUTES.STUDENT_DASHBOARD, icon: LayoutDashboard },
    { label: 'My Courses (Placeholder)', path: `${ROUTES.STUDENT_DASHBOARD}#courses`, icon: BookOpen },
    { label: 'Attendance (Placeholder)', path: `${ROUTES.STUDENT_DASHBOARD}#attendance`, icon: UserCheck },
    { label: 'Assignments (Placeholder)', path: `${ROUTES.STUDENT_DASHBOARD}#assignments`, icon: FileText },
  ],
  [ROLES.TRAINER]: [
    { label: 'Trainer Dashboard', path: ROUTES.TRAINER_DASHBOARD, icon: LayoutDashboard },
    { label: 'Batches (Placeholder)', path: `${ROUTES.TRAINER_DASHBOARD}#batches`, icon: Users },
    { label: 'Mark Attendance (Placeholder)', path: `${ROUTES.TRAINER_DASHBOARD}#attendance`, icon: UserCheck },
    { label: 'Assessments (Placeholder)', path: `${ROUTES.TRAINER_DASHBOARD}#assignments`, icon: FileText },
  ],
  [ROLES.ADMIN]: [
    { label: 'Admin Executive', path: ROUTES.ADMIN_DASHBOARD, icon: LayoutDashboard },
    { label: 'User Directory (Placeholder)', path: `${ROUTES.ADMIN_DASHBOARD}#users`, icon: Users },
    { label: 'Course Catalog (Placeholder)', path: `${ROUTES.ADMIN_DASHBOARD}#courses`, icon: BookOpen },
    { label: 'System Settings (Placeholder)', path: `${ROUTES.ADMIN_DASHBOARD}#settings`, icon: Settings },
  ],
  [ROLES.SUPER_ADMIN]: [
    { label: 'Super Admin Control', path: ROUTES.ADMIN_DASHBOARD, icon: Shield },
    { label: 'User Directory (Placeholder)', path: `${ROUTES.ADMIN_DASHBOARD}#users`, icon: Users },
    { label: 'Course Catalog (Placeholder)', path: `${ROUTES.ADMIN_DASHBOARD}#courses`, icon: BookOpen },
    { label: 'System Settings (Placeholder)', path: `${ROUTES.ADMIN_DASHBOARD}#settings`, icon: Settings },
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
