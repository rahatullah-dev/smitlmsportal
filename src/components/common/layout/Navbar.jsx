import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X, LogIn, GraduationCap, ChevronDown } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { useTheme } from '../../../hooks/useTheme';
import { useAuth } from '../../../hooks/useAuth';
import Button from '../ui/Button';
import { mobileMenuVariants } from '../../../animations/motionVariants';

const navLinks = [
  { label: 'Home', path: ROUTES.HOME },
  { label: 'About', path: ROUTES.ABOUT },
  { label: 'Courses', path: ROUTES.COURSES },
  { label: 'Admissions', path: ROUTES.ADMISSIONS },
  { label: 'Gallery', path: ROUTES.GALLERY },
  { label: 'Events', path: ROUTES.EVENTS },
  { label: 'FAQs', path: ROUTES.FAQS },
  { label: 'Contact', path: ROUTES.CONTACT },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { isAuthenticated, role, logout } = useAuth();
  const location = useLocation();

  const getDashboardPath = () => {
    switch (role) {
      case 'admin':
      case 'super_admin':
        return ROUTES.ADMIN_DASHBOARD;
      case 'trainer':
        return ROUTES.TRAINER_DASHBOARD;
      default:
        return ROUTES.STUDENT_DASHBOARD;
    }
  };

  const closeMobile = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/60 dark:border-slate-800/60 bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg transition-colors shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

        {/* Brand Logo */}
        <Link to={ROUTES.HOME} className="flex items-center gap-2.5 group shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-black text-sm shadow-md group-hover:shadow-glow-primary transition-all duration-300 group-hover:scale-105">
            S
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-slate-900 dark:text-slate-100 text-sm leading-tight tracking-tight">
              SMIT LMS
            </span>
            <span className="text-[9px] text-primary-600 dark:text-secondary-400 font-semibold tracking-widest uppercase">
              Saylani MIT Program
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'text-primary-600 dark:text-secondary-400 font-semibold bg-primary-50 dark:bg-primary-900/30'
                    : 'text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-secondary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="hidden lg:flex items-center gap-2.5">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-secondary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
          </button>

          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <Link to={getDashboardPath()}>
                <Button size="sm" icon={GraduationCap}>
                  My Dashboard
                </Button>
              </Link>
              <Button size="sm" variant="ghost" onClick={logout}>
                Logout
              </Button>
            </div>
          ) : (
            <Link to={ROUTES.LOGIN}>
              <Button
                size="sm"
                icon={LogIn}
                className="bg-primary-500 hover:bg-primary-600 text-white border-none shadow-sm hover:shadow-glow-primary"
              >
                Portal Login
              </Button>
            </Link>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={mobileMenuOpen ? 'close' : 'open'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.div>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile Animated Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="lg:hidden overflow-hidden border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900"
          >
            <div className="px-4 pt-3 pb-5 space-y-1">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={closeMobile}
                    className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-colors ${
                      isActive
                        ? 'text-primary-600 dark:text-secondary-400 bg-primary-50 dark:bg-primary-900/30 font-semibold'
                        : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-500" />
                    )}
                  </Link>
                );
              })}

              <div className="pt-3 mt-2 border-t border-slate-100 dark:border-slate-800">
                {isAuthenticated ? (
                  <div className="space-y-2">
                    <Link to={getDashboardPath()} onClick={closeMobile}>
                      <Button className="w-full justify-center" icon={GraduationCap}>
                        Go to Dashboard
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      className="w-full justify-center"
                      onClick={() => { logout(); closeMobile(); }}
                    >
                      Logout
                    </Button>
                  </div>
                ) : (
                  <Link to={ROUTES.LOGIN} onClick={closeMobile}>
                    <Button className="w-full justify-center bg-primary-500 hover:bg-primary-600 text-white" icon={LogIn}>
                      Portal Login
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
