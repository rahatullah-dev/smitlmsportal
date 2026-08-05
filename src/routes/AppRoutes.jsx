import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import PublicLayout from '../components/layouts/PublicLayout';
import StudentLayout from '../components/layouts/StudentLayout';
import TrainerLayout from '../components/layouts/TrainerLayout';
import AdminLayout from '../components/layouts/AdminLayout';
import ProtectedRoute from './ProtectedRoute';
import RoleProtectedRoute from './RoleProtectedRoute';
import GuestRoute from './GuestRoute';
import Loader from '../components/common/ui/Loader';
import ScrollToTop from '../components/common/layout/ScrollToTop';
import { ROUTES } from '../constants/routes';
import { ROLES } from '../constants/roles';

// Public Lazy Loaded Pages
const Home = lazy(() => import('../pages/public/Home'));
const About = lazy(() => import('../pages/public/About'));
const Courses = lazy(() => import('../pages/public/Courses'));
const Admissions = lazy(() => import('../pages/public/Admissions'));
const Gallery = lazy(() => import('../pages/public/Gallery'));
const Events = lazy(() => import('../pages/public/Events'));
const FAQs = lazy(() => import('../pages/public/FAQs'));
const Contact = lazy(() => import('../pages/public/Contact'));
const Unauthorized = lazy(() => import('../pages/public/Unauthorized'));

// Auth Pages (Guest Protected)
const Login = lazy(() => import('../pages/auth/Login'));
const ForgotPassword = lazy(() => import('../pages/auth/ForgotPassword'));

// Student Portal Lazy Loaded Pages
const StudentDashboard = lazy(() => import('../pages/student/StudentDashboard'));
const StudentProfile = lazy(() => import('../pages/student/StudentProfile'));
const MyCourses = lazy(() => import('../pages/student/MyCourses'));
const StudentCourseDetails = lazy(() => import('../pages/student/StudentCourseDetails'));
const StudentAttendance = lazy(() => import('../pages/student/StudentAttendance'));
const StudentAssignments = lazy(() => import('../pages/student/StudentAssignments'));
const AssignmentDetails = lazy(() => import('../pages/student/AssignmentDetails'));
const StudentQuizzes = lazy(() => import('../pages/student/StudentQuizzes'));
const StudentResults = lazy(() => import('../pages/student/StudentResults'));
const StudentCertificates = lazy(() => import('../pages/student/StudentCertificates'));
const StudentDownloads = lazy(() => import('../pages/student/StudentDownloads'));
const StudentEvents = lazy(() => import('../pages/student/StudentEvents'));
const StudentNotices = lazy(() => import('../pages/student/StudentNotices'));
const StudentMessages = lazy(() => import('../pages/student/StudentMessages'));
const StudentNotifications = lazy(() => import('../pages/student/StudentNotifications'));
const StudentCalendar = lazy(() => import('../pages/student/StudentCalendar'));
const StudentSettings = lazy(() => import('../pages/student/StudentSettings'));
const StudentHelp = lazy(() => import('../pages/student/StudentHelp'));

const TrainerDashboard = lazy(() => import('../pages/trainer/TrainerDashboard'));
const TrainerStudents = lazy(() => import('../pages/trainer/TrainerStudents'));
const TrainerAttendance = lazy(() => import('../pages/trainer/TrainerAttendance'));
const TrainerAssignments = lazy(() => import('../pages/trainer/TrainerAssignments'));
const TrainerQuizzes = lazy(() => import('../pages/trainer/TrainerQuizzes'));

// Admin Portal Lazy Loaded Pages
const AdminDashboard = lazy(() => import('../pages/admin/AdminDashboard'));
const StudentsList = lazy(() => import('../pages/admin/users/StudentsList'));
const TrainersList = lazy(() => import('../pages/admin/users/TrainersList'));
const AdminsList = lazy(() => import('../pages/admin/users/AdminsList'));

// CMS Admin Pages
const CMSDashboard = lazy(() => import('../pages/admin/cms/CMSDashboard'));
const HeroManagement = lazy(() => import('../pages/admin/cms/HeroManagement'));
const StatisticsManagement = lazy(() => import('../pages/admin/cms/StatisticsManagement'));
const GalleryManagement = lazy(() => import('../pages/admin/cms/GalleryManagement'));
const EventsManagement = lazy(() => import('../pages/admin/cms/EventsManagement'));

// Admission Pages (Public)
const ApplyAdmission = lazy(() => import('../pages/public/ApplyAdmission'));
const AdmissionSuccess = lazy(() => import('../pages/public/AdmissionSuccess'));
const ApplicationStatus = lazy(() => import('../pages/public/ApplicationStatus'));

// Admin Admission Management
const AdmissionsList = lazy(() => import('../pages/admin/admissions/AdmissionsList'));
const AdmissionDetails = lazy(() => import('../pages/admin/admissions/AdmissionDetails'));

// Fallback 404 Page
const NotFound = lazy(() => import('../pages/NotFound'));

export default function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<Loader fullScreen text="Loading module resource..." />}>
        <Routes>
          {/* Public Web Site Routes */}
          <Route element={<PublicLayout />}>
            <Route path={ROUTES.HOME} element={<Home />} />
            <Route path={ROUTES.ABOUT} element={<About />} />
            <Route path={ROUTES.COURSES} element={<Courses />} />
            <Route path={ROUTES.ADMISSIONS} element={<Admissions />} />
            <Route path={ROUTES.GALLERY} element={<Gallery />} />
            <Route path={ROUTES.EVENTS} element={<Events />} />
            <Route path={ROUTES.FAQS} element={<FAQs />} />
            <Route path={ROUTES.CONTACT} element={<Contact />} />
            <Route path={ROUTES.UNAUTHORIZED} element={<Unauthorized />} />

            {/* Admission Routes (Public) */}
            <Route path={ROUTES.APPLY_ADMISSION} element={<ApplyAdmission />} />
            <Route path={ROUTES.ADMISSION_SUCCESS} element={<AdmissionSuccess />} />
            <Route path={ROUTES.ADMISSION_STATUS} element={<ApplicationStatus />} />

            {/* Auth Routes wrapped with GuestRoute */}
            <Route
              path={ROUTES.LOGIN}
              element={
                <GuestRoute>
                  <Login />
                </GuestRoute>
              }
            />
            <Route
              path={ROUTES.FORGOT_PASSWORD}
              element={
                <GuestRoute>
                  <ForgotPassword />
                </GuestRoute>
              }
            />
          </Route>

          {/* Protected Student Portal Routes */}
          <Route
            element={
              <ProtectedRoute>
                <RoleProtectedRoute allowedRoles={[ROLES.STUDENT, ROLES.ADMIN, ROLES.SUPER_ADMIN]}>
                  <StudentLayout />
                </RoleProtectedRoute>
              </ProtectedRoute>
            }
          >
            <Route path={ROUTES.STUDENT_DASHBOARD} element={<StudentDashboard />} />
            <Route path={ROUTES.STUDENT_PROFILE} element={<StudentProfile />} />
            <Route path={ROUTES.STUDENT_COURSES} element={<MyCourses />} />
            <Route path={ROUTES.STUDENT_COURSE_DETAILS} element={<StudentCourseDetails />} />
            <Route path={ROUTES.STUDENT_ATTENDANCE} element={<StudentAttendance />} />
            <Route path={ROUTES.STUDENT_ASSIGNMENTS} element={<StudentAssignments />} />
            <Route path={ROUTES.STUDENT_ASSIGNMENT_DETAILS} element={<AssignmentDetails />} />
            <Route path={ROUTES.STUDENT_QUIZZES} element={<StudentQuizzes />} />
            <Route path={ROUTES.STUDENT_RESULTS} element={<StudentResults />} />
            <Route path={ROUTES.STUDENT_CERTIFICATES} element={<StudentCertificates />} />
            <Route path={ROUTES.STUDENT_DOWNLOADS} element={<StudentDownloads />} />
            <Route path={ROUTES.STUDENT_EVENTS} element={<StudentEvents />} />
            <Route path={ROUTES.STUDENT_NOTICES} element={<StudentNotices />} />
            <Route path={ROUTES.STUDENT_MESSAGES} element={<StudentMessages />} />
            <Route path={ROUTES.STUDENT_NOTIFICATIONS} element={<StudentNotifications />} />
            <Route path={ROUTES.STUDENT_CALENDAR} element={<StudentCalendar />} />
            <Route path={ROUTES.STUDENT_SETTINGS} element={<StudentSettings />} />
            <Route path={ROUTES.STUDENT_HELP} element={<StudentHelp />} />
          </Route>

          {/* Protected Trainer Portal Routes */}
          <Route
            element={
              <ProtectedRoute>
                <RoleProtectedRoute allowedRoles={[ROLES.TRAINER, ROLES.ADMIN, ROLES.SUPER_ADMIN]}>
                  <TrainerLayout />
                </RoleProtectedRoute>
              </ProtectedRoute>
            }
          >
            <Route path={ROUTES.TRAINER_DASHBOARD} element={<TrainerDashboard />} />
            <Route path={ROUTES.TRAINER_STUDENTS} element={<TrainerStudents />} />
            <Route path={ROUTES.TRAINER_ATTENDANCE} element={<TrainerAttendance />} />
            <Route path={ROUTES.TRAINER_ASSIGNMENTS} element={<TrainerAssignments />} />
            <Route path={ROUTES.TRAINER_QUIZZES} element={<TrainerQuizzes />} />
          </Route>

          {/* Protected Admin Executive Portal Routes */}
          <Route
            element={
              <ProtectedRoute>
                <RoleProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.SUPER_ADMIN]}>
                  <AdminLayout />
                </RoleProtectedRoute>
              </ProtectedRoute>
            }
          >
            <Route path={ROUTES.ADMIN_DASHBOARD} element={<AdminDashboard />} />
            <Route path={ROUTES.ADMIN_STUDENTS} element={<StudentsList />} />
            <Route path={ROUTES.ADMIN_TRAINERS} element={<TrainersList />} />
            <Route path={ROUTES.ADMIN_ADMINS} element={<AdminsList />} />
            <Route path={ROUTES.ADMIN_ADMISSIONS} element={<AdmissionsList />} />
            <Route path={ROUTES.ADMIN_ADMISSION_DETAILS} element={<AdmissionDetails />} />
            
            {/* CMS Routes */}
            <Route path={ROUTES.ADMIN_CMS} element={<CMSDashboard />} />
            <Route path={ROUTES.ADMIN_CMS_HERO} element={<HeroManagement />} />
            <Route path={ROUTES.ADMIN_CMS_STATISTICS} element={<StatisticsManagement />} />
            <Route path={ROUTES.ADMIN_CMS_GALLERY} element={<GalleryManagement />} />
            <Route path={ROUTES.ADMIN_CMS_EVENTS} element={<EventsManagement />} />
          </Route>

          {/* 404 Catch-All Page */}
          <Route path={ROUTES.NOT_FOUND} element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}
