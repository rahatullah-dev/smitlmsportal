import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sun, Moon, Search, LogOut, User, ChevronDown, ShieldCheck } from 'lucide-react';
import { useTheme } from '../../../hooks/useTheme';
import { useAuth } from '../../../hooks/useAuth';
import { formatRoleLabel } from '../../../utils/formatters';
import { ROUTES } from '../../../constants/routes';

export default function Topbar({ portalTitle }) {
  const { theme, toggleTheme } = useTheme();
  const { userProfile, role, logout } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    setDropdownOpen(false);
    await logout();
    navigate(ROUTES.LOGIN);
  };

  // Derive display values from Firestore profile
  const displayName = userProfile?.fullName || userProfile?.email?.split('@')[0] || 'SMIT User';
  const displayEmail = userProfile?.email || '';
  const avatarLetter = displayName.charAt(0).toUpperCase();
  const roleLabel = formatRoleLabel(role);

  return (
    <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-20">
      {/* Title / Search */}
      <div className="flex items-center gap-4">
        <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100 hidden sm:block">
          {portalTitle}
        </h2>

        <div className="relative hidden md:block">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search portal records..."
            className="pl-9 pr-4 py-1.5 text-xs rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-smit-500/20 focus:border-smit-500 w-64"
          />
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Role Badge */}
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-smit-50 dark:bg-smit-900/30 border border-smit-200 dark:border-smit-800">
          <ShieldCheck className="w-3.5 h-3.5 text-smit-600 dark:text-smit-400" />
          <span className="text-[11px] font-bold text-smit-700 dark:text-smit-300">{roleLabel}</span>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        {/* User Avatar Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="flex items-center gap-2.5 pl-3 border-l border-slate-200 dark:border-slate-800 hover:opacity-80 transition-opacity"
            aria-label="User menu"
            aria-haspopup="true"
            aria-expanded={dropdownOpen}
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-smit-500 to-primary-600 text-white font-bold text-sm flex items-center justify-center shadow-sm select-none">
              {avatarLetter}
            </div>
            <div className="hidden sm:flex flex-col items-start">
              <span className="text-xs font-bold text-slate-900 dark:text-slate-100 leading-none max-w-[120px] truncate">
                {displayName}
              </span>
              <span className="text-[10px] text-smit-600 dark:text-smit-400 font-semibold mt-0.5">
                {roleLabel}
              </span>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-slate-400 hidden sm:block transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {/* Dropdown Menu */}
          {dropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              {/* User Info Header */}
              <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800">
                <p className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">{displayName}</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate mt-0.5">{displayEmail}</p>
                <span className="mt-1.5 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-smit-50 dark:bg-smit-900/30 text-[9px] font-bold text-smit-700 dark:text-smit-300 uppercase tracking-wider">
                  <ShieldCheck className="w-2.5 h-2.5" />
                  {roleLabel}
                </span>
              </div>

              {/* Menu Items */}
              <div className="py-1">
                <button
                  className="flex w-full items-center gap-3 px-4 py-2.5 text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors"
                  onClick={() => setDropdownOpen(false)}
                >
                  <User className="w-4 h-4 text-slate-400" />
                  View Profile
                </button>
              </div>

              <div className="border-t border-slate-100 dark:border-slate-800 py-1">
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 px-4 py-2.5 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
