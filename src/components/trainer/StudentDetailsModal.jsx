import React from 'react';
import Modal from '../common/ui/Modal';
import Button from '../common/ui/Button';
import StatusBadge from '../student/common/StatusBadge';
import { User, Mail, Phone, BookOpen, CheckCircle2, Clock, FileText, CheckSquare, Award } from 'lucide-react';

export default function StudentDetailsModal({ isOpen, onClose, student }) {
  if (!student) return null;

  const att = student.attendance || { percentage: 0, present: 0, total: 0, late: 0, absent: 0 };
  const asgn = student.assignments || { submitted: 0, totalAssigned: 0, graded: 0, avgScore: 0 };
  const quiz = student.quizzes || { attempted: 0, totalQuizzes: 0, avgScore: 0 };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Student Profile: ${student.fullName}`}>
      <div className="space-y-6">
        {/* Header Profile Info */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
          <img
            src={student.avatar}
            alt={student.fullName}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-smit-500 shadow-sm"
          />
          <div className="flex-1 text-center sm:text-left space-y-1">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">{student.fullName}</h3>
              <StatusBadge status={student.status} />
            </div>
            <p className="text-xs font-mono font-bold text-smit-600 dark:text-smit-400">
              ID: {student.studentId} • Batch: {student.batchCode}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{student.courseName}</p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-slate-500 pt-2">
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                {student.email}
              </span>
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                {student.phone}
              </span>
            </div>
          </div>
        </div>

        {/* 3 Metric Performance Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Attendance Summary */}
          <div className="p-4 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Attendance
              </span>
              <span className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400">{att.percentage}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-emerald-100 dark:bg-emerald-900/50 overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${att.percentage}%` }} />
            </div>
            <div className="text-[11px] text-slate-500 flex justify-between pt-1">
              <span>Present: {att.present}/{att.total}</span>
              <span>Late: {att.late} • Absent: {att.absent}</span>
            </div>
          </div>

          {/* Assignment Performance */}
          <div className="p-4 rounded-2xl bg-amber-50/50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-800 dark:text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-amber-600" /> Assignments
              </span>
              <span className="text-lg font-extrabold text-amber-600 dark:text-amber-400">{asgn.avgScore}% Avg</span>
            </div>
            <div className="w-full h-2 rounded-full bg-amber-100 dark:bg-amber-900/50 overflow-hidden">
              <div className="h-full bg-amber-500 rounded-full" style={{ width: `${asgn.avgScore}%` }} />
            </div>
            <div className="text-[11px] text-slate-500 flex justify-between pt-1">
              <span>Submitted: {asgn.submitted}/{asgn.totalAssigned}</span>
              <span>Graded: {asgn.graded}</span>
            </div>
          </div>

          {/* Quiz Performance */}
          <div className="p-4 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-indigo-800 dark:text-indigo-300 uppercase tracking-wider flex items-center gap-1.5">
                <CheckSquare className="w-4 h-4 text-indigo-600" /> Quizzes
              </span>
              <span className="text-lg font-extrabold text-indigo-600 dark:text-indigo-400">{quiz.avgScore}% Score</span>
            </div>
            <div className="w-full h-2 rounded-full bg-indigo-100 dark:bg-indigo-900/50 overflow-hidden">
              <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${quiz.avgScore}%` }} />
            </div>
            <div className="text-[11px] text-slate-500 flex justify-between pt-1">
              <span>Attempted: {quiz.attempted}/{quiz.totalQuizzes}</span>
              <span>Overall Score</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <Button variant="outline" size="sm" onClick={onClose}>
            Close Profile
          </Button>
        </div>
      </div>
    </Modal>
  );
}
