import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, Home, LogOut, Lock } from 'lucide-react';
import Container from '../../components/common/ui/Container';
import Button from '../../components/common/ui/Button';
import { useAuth } from '../../hooks/useAuth';
import { ROUTES } from '../../constants/routes';
import { formatRoleLabel } from '../../utils/formatters';

export default function Unauthorized() {
  const { role, logout, isAuthenticated } = useAuth();

  return (
    <Container size="narrow" className="min-h-[85vh] flex flex-col items-center justify-center text-center py-16">
      <div className="w-24 h-24 rounded-3xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-6 shadow-lg border border-amber-500/20">
        <ShieldAlert className="w-12 h-12" />
      </div>

      <span className="px-4 py-1.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-extrabold text-xs tracking-wider uppercase mb-3 border border-amber-200 dark:border-amber-800">
        403 - Restricted Access
      </span>

      <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
        Unauthorized Portal Module
      </h1>

      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mt-3 mb-8 leading-relaxed">
        Your current account role (<span className="font-bold text-slate-700 dark:text-slate-200">{formatRoleLabel(role)}</span>) does not have authorization to access this portal module.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link to={ROUTES.HOME}>
          <Button icon={Home} className="bg-primary-600 hover:bg-primary-700 text-white font-bold">
            Return to Homepage
          </Button>
        </Link>
        {isAuthenticated && (
          <Button variant="outline" icon={LogOut} onClick={logout}>
            Sign Out Account
          </Button>
        )}
      </div>
    </Container>
  );
}
