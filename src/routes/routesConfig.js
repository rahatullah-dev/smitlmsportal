import { ROUTES } from '../constants/routes';
import { ROLES } from '../constants/roles';

/**
 * Route Configuration Manifest
 */
export const publicRoutes = [
  { path: ROUTES.HOME, title: 'Home' },
  { path: ROUTES.ABOUT, title: 'About SMIT' },
  { path: ROUTES.COURSES, title: 'Courses Catalog' },
  { path: ROUTES.ADMISSIONS, title: 'Admissions' },
  { path: ROUTES.GALLERY, title: 'Campus Gallery' },
  { path: ROUTES.CONTACT, title: 'Contact Us' },
  { path: ROUTES.LOGIN, title: 'Portal Login' },
];

export const portalRoutes = [
  {
    path: ROUTES.STUDENT_DASHBOARD,
    title: 'Student Dashboard',
    allowedRoles: [ROLES.STUDENT, ROLES.ADMIN, ROLES.SUPER_ADMIN],
  },
  {
    path: ROUTES.TRAINER_DASHBOARD,
    title: 'Trainer Dashboard',
    allowedRoles: [ROLES.TRAINER, ROLES.ADMIN, ROLES.SUPER_ADMIN],
  },
  {
    path: ROUTES.ADMIN_DASHBOARD,
    title: 'Admin Dashboard',
    allowedRoles: [ROLES.ADMIN, ROLES.SUPER_ADMIN],
  },
];
