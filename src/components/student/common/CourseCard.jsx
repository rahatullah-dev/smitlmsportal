import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, User, ArrowRight } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function CourseCard({ course }) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col">
      {/* Course Banner */}
      <div className="relative h-40 overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={course.banner}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3">
          <StatusBadge status={course.status} />
        </div>
        <div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-[11px] font-bold text-white">
          {course.code}
        </div>
      </div>

      {/* Course Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 line-clamp-1">
            {course.title}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
            {course.description}
          </p>

          <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mt-3">
            <div className="flex items-center gap-1">
              <User className="w-3.5 h-3.5 text-smit-500" />
              <span className="truncate">{course.instructor}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-smit-500" />
              <span>{course.duration}</span>
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex justify-between items-center text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Progress ({course.completedModules}/{course.totalModules} Modules)</span>
            <span className="text-smit-600 dark:text-smit-400">{course.progress}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-smit-500 rounded-full transition-all duration-500"
              style={{ width: `${course.progress}%` }}
            />
          </div>
        </div>

        {/* Action Button */}
        <Link
          to={`/student/courses/${course.id}`}
          className="w-full py-2.5 px-4 rounded-xl bg-slate-900 dark:bg-slate-100 hover:bg-smit-600 dark:hover:bg-smit-500 text-white dark:text-slate-900 dark:hover:text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
        >
          <span>Continue Learning</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
