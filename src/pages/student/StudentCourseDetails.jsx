import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BookOpen, Clock, User, CheckCircle2, FileText, ArrowLeft, PlayCircle } from 'lucide-react';
import StatusBadge from '../../components/student/common/StatusBadge';
import Button from '../../components/common/ui/Button';
import { studentService } from '../../services/student.service';
import { ROUTES } from '../../constants/routes';

export default function StudentCourseDetails() {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCourse() {
      setLoading(true);
      const res = await studentService.getCourseById(courseId);
      setCourse(res.data);
      setLoading(false);
    }
    loadCourse();
  }, [courseId]);

  if (loading || !course) {
    return <div className="p-8 text-center text-slate-500">Loading course curriculum...</div>;
  }

  const modules = [
    { id: 1, title: 'Module 1: Foundations & Architecture Setup', duration: '2 Weeks', status: 'Completed' },
    { id: 2, title: 'Module 2: Component State & Custom Hooks', duration: '3 Weeks', status: 'Completed' },
    { id: 3, title: 'Module 3: RESTful APIs, Express & MongoDB', duration: '4 Weeks', status: 'In Progress' },
    { id: 4, title: 'Module 4: Authentication, OAuth & Authorization', duration: '3 Weeks', status: 'Upcoming' },
    { id: 5, title: 'Module 5: Docker, CI/CD & Cloud Deployment', duration: '3 Weeks', status: 'Upcoming' },
  ];

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <Link
        to={ROUTES.STUDENT_COURSES}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-smit-600 dark:hover:text-smit-400 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to My Courses</span>
      </Link>

      {/* Header Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-900 text-white p-6 md:p-8 space-y-4">
        <img
          src={course.banner}
          alt={course.title}
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative z-10 space-y-3">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-smit-500 text-white font-mono text-xs font-extrabold">
              {course.code}
            </span>
            <StatusBadge status={course.status} />
          </div>

          <h1 className="text-2xl md:text-3xl font-extrabold">{course.title}</h1>
          <p className="text-xs md:text-sm text-slate-300 max-w-3xl leading-relaxed">
            {course.description}
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-slate-800 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-smit-400" />
              <span>{course.instructor}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-smit-400" />
              <span>{course.duration}</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-smit-400" />
              <span>{course.totalModules} Total Modules</span>
            </div>
          </div>
        </div>
      </div>

      {/* Progress & Modules Breakdown */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-6">
        <div>
          <div className="flex justify-between items-center text-xs font-bold text-slate-900 dark:text-slate-100 mb-2">
            <span>Overall Course Progress</span>
            <span className="text-smit-600 dark:text-smit-400">{course.progress}%</span>
          </div>
          <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-smit-500 rounded-full transition-all duration-500"
              style={{ width: `${course.progress}%` }}
            />
          </div>
        </div>

        <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 pt-4 border-t border-slate-100 dark:border-slate-800">
          Course Syllabus & Module Progression
        </h3>

        <div className="space-y-3">
          {modules.map((mod) => (
            <div
              key={mod.id}
              className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <PlayCircle className="w-5 h-5 text-smit-500 shrink-0" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">{mod.title}</h4>
                  <p className="text-[11px] text-slate-400">{mod.duration}</p>
                </div>
              </div>
              <StatusBadge status={mod.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
