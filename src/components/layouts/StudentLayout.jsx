import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../common/layout/Sidebar';
import Topbar from '../common/layout/Topbar';
import Breadcrumb from '../common/layout/Breadcrumb';
import PageTransition from '../common/layout/PageTransition';
import { ROLES } from '../../constants/roles';

export default function StudentLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-900 transition-colors">
      <Sidebar
        isCollapsed={isCollapsed}
        onToggleCollapse={() => setIsCollapsed(!isCollapsed)}
        currentRole={ROLES.STUDENT}
      />
      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        <Topbar portalTitle="Student Learning Portal" />
        <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto">
          <Breadcrumb />
          <PageTransition>
            <Outlet />
          </PageTransition>
        </main>
        <footer className="p-4 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400">
          SMIT Student Portal • Saylani Mass IT Training Program
        </footer>
      </div>
    </div>
  );
}
