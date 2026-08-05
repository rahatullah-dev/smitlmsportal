import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, 
  UserCheck, 
  FileText, 
  Award, 
  Clock, 
  Calendar as CalendarIcon, 
  Bell, 
  Download, 
  ArrowRight,
  TrendingUp,
  MessageSquare,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import StatCard from '../../components/student/common/StatCard';
import CourseCard from '../../components/student/common/CourseCard';
import AssignmentCard from '../../components/student/common/AssignmentCard';
import NoticeCard from '../../components/student/common/NoticeCard';
import SkeletonLoader from '../../components/student/common/SkeletonLoader';
import AssignmentSubmissionModal from '../../components/student/AssignmentSubmissionModal';
import { studentService } from '../../services/student.service';
import { useAuth } from '../../hooks/useAuth';
import { ROUTES } from '../../constants/routes';

export default function StudentDashboard() {
  const { userProfile } = useAuth();
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState([]);
  const [attendance, setAttendance] = useState({ summary: {}, records: [] });
  const [assignments, setAssignments] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [notices, setNotices] = useState([]);
  const [selectedAssignment, setSelectedAssignment] = useState(null);

  useEffect(() => {
    async function loadDashboardData() {
      setLoading(true);
      const [cRes, aRes, asgnRes, qRes, certRes, nRes] = await Promise.all([
        studentService.getCourses(userProfile?.uid),
        studentService.getAttendance(userProfile?.uid),
        studentService.getAssignments(userProfile?.uid),
        studentService.getQuizzes(userProfile?.uid),
        studentService.getCertificates(userProfile?.uid),
        studentService.getNotices(),
      ]);

      setCourses(cRes.data || []);
      setAttendance(aRes.data || { summary: {}, records: [] });
      setAssignments(asgnRes.data || []);
      setQuizzes(qRes.data || []);
      setCertificates(certRes.data || []);
      setNotices(nRes.data || []);
      setLoading(false);
    }
    loadDashboardData();
  }, [userProfile?.uid]);

  const pendingAssignments = assignments.filter((a) => a.status === 'Pending');
  const upcomingQuizzes = quizzes.filter((q) => q.status === 'Upcoming');

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-20 bg-slate-200 dark:bg-slate-800 rounded-2xl animate-pulse" />
        <SkeletonLoader count={4} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Banner - Fixed for Light Mode Visibility */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-600 via-primary-500 to-secondary-600 p-6 md:p-8 text-white shadow-xl border border-primary-700/20">
        {/* Background Pattern Overlay */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '32px 32px'
          }} />
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider text-white border border-white/30 shadow-sm">
              <TrendingUp className="w-3.5 h-3.5" /> Active Enrollment
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white drop-shadow-sm">
              Welcome back, {userProfile?.fullName || 'Student'}! 👋
            </h1>
            <p className="text-xs md:text-sm text-white leading-relaxed drop-shadow-sm">
              Track your course progress, complete upcoming assignments, and keep up with your attendance.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to={ROUTES.STUDENT_COURSES}
              className="px-4 py-2.5 rounded-xl bg-white text-primary-700 hover:bg-white/95 font-extrabold text-xs shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4" />
              <span>My Enrolled Courses</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Enrolled Courses"
          value={courses.length}
          subtitle="All active batches"
          icon={BookOpen}
          color="smit"
        />
        <StatCard
          title="Attendance Rate"
          value={`${attendance.summary?.percentage || 0}%`}
          subtitle={`${attendance.summary?.present || 0}/${attendance.summary?.totalClasses || 0} Classes`}
          icon={UserCheck}
          color="emerald"
        />
        <StatCard
          title="Pending Assignments"
          value={pendingAssignments.length}
          subtitle={`${assignments.length - pendingAssignments.length} Submitted`}
          icon={FileText}
          color="amber"
        />
        <StatCard
          title="Certificates Earned"
          value={certificates.length}
          subtitle="Verified Credentials"
          icon={Award}
          color="purple"
        />
      </div>

      {/* Quick Action Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <span className="text-xs font-extrabold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
          Quick Actions:
        </span>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to={ROUTES.STUDENT_ASSIGNMENTS}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 transition-colors flex items-center gap-1.5"
          >
            <FileText className="w-3.5 h-3.5 text-smit-500" />
            <span>Submit Assignment</span>
          </Link>
          <Link
            to={ROUTES.STUDENT_ATTENDANCE}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 transition-colors flex items-center gap-1.5"
          >
            <UserCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>View Attendance</span>
          </Link>
          <Link
            to={ROUTES.STUDENT_DOWNLOADS}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 transition-colors flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5 text-blue-500" />
            <span>Download Notes</span>
          </Link>
          <Link
            to={ROUTES.STUDENT_MESSAGES}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 transition-colors flex items-center gap-1.5"
          >
            <MessageSquare className="w-3.5 h-3.5 text-purple-500" />
            <span>Ask Trainer</span>
          </Link>
        </div>
      </div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Courses & Assignments (2 cols wide) */}
        <div className="lg:col-span-2 space-y-8">
          {/* Courses Progress */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                Continue Learning
              </h2>
              <Link
                to={ROUTES.STUDENT_COURSES}
                className="text-xs font-bold text-smit-600 dark:text-smit-400 hover:underline flex items-center gap-1"
              >
                <span>View All Courses</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {courses.slice(0, 2).map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </div>

          {/* Pending Assignments */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                Urgent Assignments
              </h2>
              <Link
                to={ROUTES.STUDENT_ASSIGNMENTS}
                className="text-xs font-bold text-smit-600 dark:text-smit-400 hover:underline flex items-center gap-1"
              >
                <span>View All ({assignments.length})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {pendingAssignments.length === 0 ? (
              <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">All caught up!</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">No pending assignments due at this time.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {pendingAssignments.slice(0, 2).map((asgn) => (
                  <AssignmentCard
                    key={asgn.id}
                    assignment={asgn}
                    onSelectSubmit={(a) => setSelectedAssignment(a)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar Column: Notices & Quizzes (1 col wide) */}
        <div className="space-y-8">
          {/* Upcoming Quizzes */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Clock className="w-4 h-4 text-smit-500" />
                <span>Upcoming Quizzes</span>
              </h3>
              <Link to={ROUTES.STUDENT_QUIZZES} className="text-xs font-bold text-smit-500 hover:underline">
                See All
              </Link>
            </div>

            {upcomingQuizzes.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400 text-center py-4">No scheduled quizzes today.</p>
            ) : (
              <div className="space-y-3">
                {upcomingQuizzes.map((quiz) => (
                  <div
                    key={quiz.id}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-slate-100 line-clamp-1">
                        {quiz.title}
                      </p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {quiz.durationMinutes} mins • {quiz.totalMarks} Marks
                      </p>
                    </div>
                    <Link
                      to={ROUTES.STUDENT_QUIZZES}
                      className="px-2.5 py-1 rounded-lg bg-smit-500 text-white text-[11px] font-bold hover:bg-smit-600 shrink-0"
                    >
                      Attempt
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Announcements & Notices */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Bell className="w-4 h-4 text-smit-500" />
                <span>Portal Notices</span>
              </h3>
              <Link to={ROUTES.STUDENT_NOTICES} className="text-xs font-bold text-smit-500 hover:underline">
                View All
              </Link>
            </div>

            <div className="space-y-3">
              {notices.slice(0, 2).map((notice) => (
                <NoticeCard key={notice.id} notice={notice} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Assignment Submission Modal */}
      {selectedAssignment && (
        <AssignmentSubmissionModal
          isOpen={!!selectedAssignment}
          onClose={() => setSelectedAssignment(null)}
          assignment={selectedAssignment}
          onSubmitSuccess={(submission) => {
            setAssignments((prev) =>
              prev.map((a) => (a.id === selectedAssignment.id ? { ...a, status: 'Submitted', submission } : a))
            );
          }}
        />
      )}
    </div>
  );
}
