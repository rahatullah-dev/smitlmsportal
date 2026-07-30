/**
 * Application Route Path Definitions
 */
export const ROUTES = Object.freeze({
  // Public Web Site Routes
  HOME: '/',
  ABOUT: '/about',
  COURSES: '/courses',
  ADMISSIONS: '/admissions',
  GALLERY: '/gallery',
  EVENTS: '/events',
  FAQS: '/faqs',
  CONTACT: '/contact',
  LOGIN: '/login',
  FORGOT_PASSWORD: '/forgot-password',
  UNAUTHORIZED: '/unauthorized',

  // Protected Portal Dashboards
  STUDENT_DASHBOARD: '/student/dashboard',
  TRAINER_DASHBOARD: '/trainer/dashboard',
  ADMIN_DASHBOARD: '/admin/dashboard',

  // Fallbacks
  NOT_FOUND: '*',
});
