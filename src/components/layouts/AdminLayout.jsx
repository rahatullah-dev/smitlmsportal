import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../common/layout/Sidebar';
import Topbar from '../common/layout/Topbar';
import PageTransition from '../common/layout/PageTransition';
import SearchBar from '../admin/common/SearchBar';
import NotificationCenter from '../admin/common/NotificationCenter';
import { ROLES } from '../../constants/roles';

// Mock notifications for demonstration
const mockNotifications = [
  { id: 1, title: 'New Student Registration', message: '5 new students registered today', time: '2 hours ago', group: 'Today', read: false },
  { id: 2, title: 'Assignment Pending Review', message: '12 assignments waiting for review', time: '3 hours ago', group: 'Today', read: false },
  { id: 3, title: 'System Update', message: 'System maintenance scheduled for tomorrow', time: '5 hours ago', group: 'Today', read: true },
  { id: 4, title: 'New Trainer Onboarded', message: 'Sir Ahmed joined as Python instructor', time: 'Yesterday', group: 'Earlier', read: true },
];

export default function AdminLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-900 transition-colors">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar
          isCollapsed={isCollapsed}
          onToggleCollapse={() => setIsCollapsed(!isCollapsed)}
          currentRole={ROLES.ADMIN}
        />
      </div>

      {/* Mobile Sidebar Overlay */}
      {isMobileSidebarOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setIsMobileSidebarOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 z-50 lg:hidden">
            <Sidebar
              isCollapsed={false}
              onToggleCollapse={() => setIsMobileSidebarOpen(false)}
              currentRole={ROLES.ADMIN}
            />
          </div>
        </>
      )}

      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        {/* Enhanced Topbar with Search and Notifications */}
        <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between sticky top-0 z-20">
          {/* Left: Mobile Menu + Title */}
          <div className="flex items-center gap-3 sm:gap-4 flex-1">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Open menu"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100 hidden sm:block">
              Super Admin Executive Suite
            </h2>

            {/* Search Bar - Hidden on small mobile */}
            <div className="hidden md:block flex-1 max-w-md">
              <SearchBar placeholder="Search students, courses, trainers..." />
            </div>
          </div>

          {/* Right: Notification Center + Theme + Profile */}
          <div className="flex items-center gap-2">
            <NotificationCenter notifications={mockNotifications} />
            <Topbar portalTitle="" />
          </div>
        </header>

        {/* Mobile Search Bar */}
        <div className="md:hidden px-4 pt-4 pb-2">
          <SearchBar placeholder="Search..." />
        </div>

        <main className="flex-1 p-4 sm:p-6 md:p-8">
          <PageTransition>
            <Outlet />
          </PageTransition>
        </main>

        <footer className="p-4 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400">
          SMIT Executive Administration • Saylani Mass IT Training Program
        </footer>
      </div>
    </div>
  );
}
