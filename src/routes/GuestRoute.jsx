import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Loader from '../components/common/ui/Loader';
import { ROUTES } from '../constants/routes';
import { ROLES } from '../constants/roles';

/**
 * Guard Component for Guest Routes (e.g. Login, Forgot Password)
 * Redirects logged-in users directly to their respective role dashboard.
 */
export default function GuestRoute({ children }) {
  const { isAuthenticated, role, loading } = useAuth();

  if (loading) {
    return <Loader fullScreen text="Checking session..." />;
  }

  if (isAuthenticated) {
    if (role === ROLES.SUPER_ADMIN || role === ROLES.ADMIN) {
      return <Navigate to={ROUTES.ADMIN_DASHBOARD} replace />;
    }
    if (role === ROLES.TRAINER) {
      return <Navigate to={ROUTES.TRAINER_DASHBOARD} replace />;
    }
    return <Navigate to={ROUTES.STUDENT_DASHBOARD} replace />;
  }

  return children;
}
