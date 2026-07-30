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

// Portal Lazy Loaded Pages
const StudentDashboard = lazy(() => import('../pages/student/StudentDashboard'));
const TrainerDashboard = lazy(() => import('../pages/trainer/TrainerDashboard'));
const AdminDashboard = lazy(() => import('../pages/admin/AdminDashboard'));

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
          </Route>

          {/* 404 Catch-All Page */}
          <Route path={ROUTES.NOT_FOUND} element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}
