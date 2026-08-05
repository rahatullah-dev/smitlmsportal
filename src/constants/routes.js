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
  STUDENT_PROFILE: '/student/profile',
  STUDENT_COURSES: '/student/courses',
  STUDENT_COURSE_DETAILS: '/student/courses/:courseId',
  STUDENT_ATTENDANCE: '/student/attendance',
  STUDENT_ASSIGNMENTS: '/student/assignments',
  STUDENT_ASSIGNMENT_DETAILS: '/student/assignments/:assignmentId',
  STUDENT_QUIZZES: '/student/quizzes',
  STUDENT_QUIZ_DETAILS: '/student/quizzes/:quizId',
  STUDENT_RESULTS: '/student/results',
  STUDENT_CERTIFICATES: '/student/certificates',
  STUDENT_DOWNLOADS: '/student/downloads',
  STUDENT_EVENTS: '/student/events',
  STUDENT_NOTICES: '/student/notices',
  STUDENT_MESSAGES: '/student/messages',
  STUDENT_NOTIFICATIONS: '/student/notifications',
  STUDENT_CALENDAR: '/student/calendar',
  STUDENT_SETTINGS: '/student/settings',
  STUDENT_HELP: '/student/help',

  TRAINER_DASHBOARD: '/trainer/dashboard',
  TRAINER_STUDENTS: '/trainer/students',
  TRAINER_ATTENDANCE: '/trainer/attendance',
  TRAINER_ASSIGNMENTS: '/trainer/assignments',
  TRAINER_QUIZZES: '/trainer/quizzes',
  
  // Admin Routes
  ADMIN_DASHBOARD: '/admin/dashboard',
  ADMIN_STUDENTS: '/admin/users/students',
  ADMIN_TRAINERS: '/admin/users/trainers',
  ADMIN_ADMINS: '/admin/users/admins',

  // CMS Routes
  ADMIN_CMS: '/admin/cms',
  ADMIN_CMS_HERO: '/admin/cms/hero',
  ADMIN_CMS_ABOUT: '/admin/cms/about',
  ADMIN_CMS_STATISTICS: '/admin/cms/statistics',
  ADMIN_CMS_COURSES: '/admin/cms/courses',
  ADMIN_CMS_TRAINERS: '/admin/cms/trainers',
  ADMIN_CMS_TESTIMONIALS: '/admin/cms/testimonials',
  ADMIN_CMS_GALLERY: '/admin/cms/gallery',
  ADMIN_CMS_EVENTS: '/admin/cms/events',
  ADMIN_CMS_NOTICES: '/admin/cms/notices',
  ADMIN_CMS_FAQS: '/admin/cms/faqs',
  ADMIN_CMS_DOWNLOADS: '/admin/cms/downloads',
  ADMIN_CMS_CONTACT: '/admin/cms/contact',
  ADMIN_CMS_SOCIAL: '/admin/cms/social',
  ADMIN_CMS_SEO: '/admin/cms/seo',

  // Admission Routes (Public)
  APPLY_ADMISSION: '/apply',
  ADMISSION_SUCCESS: '/apply/success',
  ADMISSION_STATUS: '/apply/status/:applicationId',

  // Admin Admission Management
  ADMIN_ADMISSIONS: '/admin/admissions',
  ADMIN_ADMISSION_DETAILS: '/admin/admissions/:applicationId',

  // Fallbacks
  NOT_FOUND: '*',
});
