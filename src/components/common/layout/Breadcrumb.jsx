import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';

const routeLabels = {
  '/student/dashboard': 'Dashboard',
  '/student/profile': 'My Profile',
  '/student/courses': 'My Courses',
  '/student/attendance': 'Attendance',
  '/student/assignments': 'Assignments',
  '/student/quizzes': 'Quizzes',
  '/student/results': 'Results',
  '/student/certificates': 'Certificates',
  '/student/downloads': 'Downloads',
  '/student/events': 'Events',
  '/student/notices': 'Notices',
  '/student/messages': 'Messages',
  '/student/notifications': 'Notifications',
  '/student/calendar': 'Calendar',
  '/student/settings': 'Settings',
  '/student/help': 'Help & Support',
};

export default function Breadcrumb() {
  const location = useLocation();
  const pathSegments = location.pathname.split('/').filter(Boolean);

  let currentPath = '';

  return (
    <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-4 overflow-x-auto py-1">
      <Link
        to={ROUTES.STUDENT_DASHBOARD}
        className="flex items-center gap-1 hover:text-smit-600 dark:hover:text-smit-400 transition-colors font-medium shrink-0"
      >
        <Home className="w-3.5 h-3.5" />
        <span>Student Portal</span>
      </Link>

      {pathSegments.map((segment, index) => {
        currentPath += `/${segment}`;
        const isLast = index === pathSegments.length - 1;
        const label = routeLabels[currentPath] || segment.replace(/-/g, ' ');

        return (
          <React.Fragment key={currentPath}>
            <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
            {isLast ? (
              <span className="font-semibold text-slate-900 dark:text-slate-100 capitalize shrink-0">
                {label}
              </span>
            ) : (
              <Link
                to={currentPath}
                className="hover:text-smit-600 dark:hover:text-smit-400 transition-colors capitalize shrink-0"
              >
                {label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
