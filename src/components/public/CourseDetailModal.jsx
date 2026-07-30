import React from 'react';
import { Clock, BookOpen, UserCheck, ShieldCheck, CheckCircle2, X, GraduationCap, ArrowRight } from 'lucide-react';
import Modal from '../common/ui/Modal';
import Button from '../common/ui/Button';

export default function CourseDetailModal({ course, isOpen, onClose, onApply }) {
  if (!course) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={course.title} maxWidth="max-w-3xl">
      <div className="space-y-6">
        {/* Header Banner */}
        <div className={`p-6 rounded-2xl bg-gradient-to-r ${course.bgGradient || 'from-primary-600 to-secondary-600'} text-white relative overflow-hidden`}>
          <div className="relative z-10 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold">
                {course.category}
              </span>
              <span className="px-3 py-1 rounded-full bg-accent-500 text-slate-900 text-xs font-extrabold">
                {course.badge || '100% Free'}
              </span>
            </div>
            <h2 className="text-2xl font-black">{course.title}</h2>
            <div className="flex flex-wrap gap-4 text-xs font-medium text-white/90">
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {course.duration}</span>
              <span className="flex items-center gap-1.5"><BookOpen className="w-4 h-4" /> {course.level}</span>
              <span className="flex items-center gap-1.5"><UserCheck className="w-4 h-4" /> {course.enrolledCount} Students</span>
            </div>
          </div>
        </div>

        {/* Course Overview */}
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-2">Program Overview</h4>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {course.description}
          </p>
        </div>

        {/* Key Skills Acquired */}
        {course.skills && (
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-3">Skills You Will Master</h4>
            <div className="flex flex-wrap gap-2">
              {course.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1.5 rounded-lg bg-primary-50 dark:bg-primary-950/50 text-primary-700 dark:text-secondary-400 text-xs font-semibold border border-primary-200 dark:border-primary-800"
                >
                  ✓ {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Curriculum Outline */}
        {course.curriculum && (
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-3">Curriculum Structure</h4>
            <div className="space-y-3">
              {course.curriculum.map((module, i) => (
                <div key={i} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
                  <h5 className="font-bold text-slate-900 dark:text-slate-100 text-sm">{module.trimester}</h5>
                  <ul className="mt-2 space-y-1">
                    {module.topics.map((topic, tIdx) => (
                      <li key={tIdx} className="text-xs text-slate-600 dark:text-slate-300 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-secondary-500 shrink-0" />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Prerequisites & Instructor */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-primary-50/50 dark:bg-slate-800/40 border border-primary-100 dark:border-slate-800">
          <div>
            <span className="text-[11px] font-bold uppercase text-primary-600 dark:text-secondary-400">Prerequisites</span>
            <p className="text-xs text-slate-700 dark:text-slate-300 font-medium mt-0.5">{course.prerequisites}</p>
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase text-primary-600 dark:text-secondary-400">Instruction Team</span>
            <p className="text-xs text-slate-700 dark:text-slate-300 font-medium mt-0.5">{course.instructor}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button
            onClick={() => {
              onClose();
              if (onApply) onApply(course);
            }}
            icon={GraduationCap}
            className="bg-primary-600 hover:bg-primary-700 text-white"
          >
            Apply For This Course
          </Button>
        </div>
      </div>
    </Modal>
  );
}
