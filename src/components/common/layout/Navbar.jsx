import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, LogIn } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { useAuth } from '../../../hooks/useAuth';
import Button from '../ui/Button';

const coursesMenu = [
  { label: 'Web Development', path: '/courses#web' },
  { label: 'Mobile App Development', path: '/courses#mobile' },
  { label: 'Artificial Intelligence', path: '/courses#ai' },
  { label: 'Graphic Design', path: '/courses#design' },
  { label: 'Digital Marketing', path: '/courses#marketing' },
  { label: 'All Courses', path: ROUTES.COURSES },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showCoursesDropdown, setShowCoursesDropdown] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white dark:bg-surface-dark shadow-md'
          : 'bg-white/95 dark:bg-surface-dark/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to={ROUTES.HOME} className="flex items-center gap-2 group">
            <div className="flex items-center gap-2.5">
              <img 
                src="/src/assets/logo.svg" 
                alt="SMIT Logo" 
                className="w-10 h-10 object-contain"
              />
              <div className="flex flex-col">
                <span className="text-2xl font-black text-slate-900 dark:text-white leading-none">
                  SMIT
                </span>
                <span className="text-[9px] text-slate-500 dark:text-slate-400 font-medium leading-none">
                  by Saylani Welfare
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <Link
              to={ROUTES.HOME}
              className={`text-sm font-semibold transition-colors ${
                isActive(ROUTES.HOME)
                  ? 'text-primary-500'
                  : 'text-slate-700 dark:text-slate-300 hover:text-primary-500'
              }`}
            >
              Home
            </Link>

            <Link
              to={ROUTES.ABOUT}
              className={`text-sm font-semibold transition-colors ${
                isActive(ROUTES.ABOUT)
                  ? 'text-primary-500'
                  : 'text-slate-700 dark:text-slate-300 hover:text-primary-500'
              }`}
            >
              About
            </Link>

            {/* Courses Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setShowCoursesDropdown(true)}
              onMouseLeave={() => setShowCoursesDropdown(false)}
            >
              <button
                className={`flex items-center gap-1 text-sm font-semibold transition-colors ${
                  isActive(ROUTES.COURSES)
                    ? 'text-primary-500'
                    : 'text-slate-700 dark:text-slate-300 hover:text-primary-500'
                }`}
              >
                Courses
                <ChevronDown className="w-4 h-4" />
              </button>

              {showCoursesDropdown && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 py-2">
                  {coursesMenu.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-surface-light dark:hover:bg-slate-700 transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/campuses"
              className="text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-primary-500 transition-colors"
            >
              Campuses
            </Link>

            <Link
              to="/check-result"
              className="text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-primary-500 transition-colors"
            >
              Check Result
            </Link>
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            {user ? (
              <Button
                onClick={() => {
                  if (user.role === 'student') navigate(ROUTES.STUDENT_DASHBOARD);
                  else if (user.role === 'trainer') navigate(ROUTES.TRAINER_DASHBOARD);
                  else navigate(ROUTES.ADMIN_DASHBOARD);
                }}
                className="bg-secondary-500 hover:bg-secondary-600 text-white"
              >
                Dashboard
              </Button>
            ) : (
              <>
                <Button
                  variant="outline"
                  icon={LogIn}
                  onClick={() => navigate(ROUTES.LOGIN)}
                  className="border-primary-500 text-primary-500 hover:bg-primary-50"
                >
                  Login
                </Button>
                <Button
                  onClick={() => navigate(ROUTES.APPLY_ADMISSION)}
                  className="bg-gradient-primary text-white hover:opacity-90"
                >
                  Enroll Now
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark">
          <div className="px-4 py-4 space-y-3">
            <Link
              to={ROUTES.HOME}
              className="block py-2 text-sm font-semibold text-slate-700 dark:text-slate-300"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              to={ROUTES.ABOUT}
              className="block py-2 text-sm font-semibold text-slate-700 dark:text-slate-300"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link
              to={ROUTES.COURSES}
              className="block py-2 text-sm font-semibold text-slate-700 dark:text-slate-300"
              onClick={() => setIsOpen(false)}
            >
              Courses
            </Link>
            <Link
              to="/campuses"
              className="block py-2 text-sm font-semibold text-slate-700 dark:text-slate-300"
              onClick={() => setIsOpen(false)}
            >
              Campuses
            </Link>
            <Link
              to="/check-result"
              className="block py-2 text-sm font-semibold text-slate-700 dark:text-slate-300"
              onClick={() => setIsOpen(false)}
            >
              Check Result
            </Link>
            
            <div className="pt-4 space-y-2">
              {user ? (
                <Button
                  onClick={() => {
                    if (user.role === 'student') navigate(ROUTES.STUDENT_DASHBOARD);
                    else if (user.role === 'trainer') navigate(ROUTES.TRAINER_DASHBOARD);
                    else navigate(ROUTES.ADMIN_DASHBOARD);
                    setIsOpen(false);
                  }}
                  className="w-full bg-secondary-500 hover:bg-secondary-600 text-white"
                >
                  Dashboard
                </Button>
              ) : (
                <>
                  <Button
                    variant="outline"
                    icon={LogIn}
                    onClick={() => {
                      navigate(ROUTES.LOGIN);
                      setIsOpen(false);
                    }}
                    className="w-full border-primary-500 text-primary-500"
                  >
                    Login
                  </Button>
                  <Button
                    onClick={() => {
                      navigate(ROUTES.APPLY_ADMISSION);
                      setIsOpen(false);
                    }}
                    className="w-full bg-gradient-primary text-white"
                  >
                    Enroll Now
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
