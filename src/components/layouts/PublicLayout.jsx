import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../common/layout/Navbar';
import Footer from '../common/layout/Footer';
import PageTransition from '../common/layout/PageTransition';

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 transition-colors">
      <Navbar />
      <main className="flex-1 flex flex-col">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
      <Footer />
    </div>
  );
}
