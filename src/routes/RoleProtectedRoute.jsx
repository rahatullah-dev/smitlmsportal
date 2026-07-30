import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Loader from '../components/common/ui/Loader';
import { ROUTES } from '../constants/routes';

/**
 * Role-Based Access Guard Component (RBAC)
 * Verifies role stored in Firestore user document.
 * @param {Array<string>} allowedRoles
 */
export default function RoleProtectedRoute({ allowedRoles = [], children }) {
  const { role, isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <Loader fullScreen text="Validating role permissions..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  const hasRequiredRole = allowedRoles.includes(role);

  if (!hasRequiredRole) {
    return <Navigate to={ROUTES.UNAUTHORIZED} state={{ from: location }} replace />;
  }

  return children;
}
