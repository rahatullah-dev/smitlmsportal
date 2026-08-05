import React from 'react';
import { Calendar, FileText, Upload, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { formatDate } from '../../../utils/formatters';

export default function AssignmentCard({ assignment, onSelectSubmit }) {
  const isGraded = assignment.status === 'Graded';
  const isSubmitted = assignment.status === 'Submitted';
  const isPending = assignment.status === 'Pending';
  const hasSubmission = assignment.submission && assignment.submission.fileName;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold text-smit-600 dark:text-smit-400 uppercase tracking-wider">
              {assignment.courseName}
            </span>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">
              {assignment.title}
            </h3>
          </div>
          <StatusBadge status={assignment.status} />
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2">
          {assignment.description}
        </p>

        <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-smit-500" />
            <span>Due: {formatDate(assignment.dueDate)}</span>
          </div>
          <div className="flex items-center gap-1.5 font-medium">
            <FileText className="w-3.5 h-3.5 text-slate-400" />
            <span>
              {isGraded && assignment.obtainedMarks !== null
                ? `${assignment.obtainedMarks}/${assignment.totalMarks} Marks`
                : `${assignment.totalMarks} Marks`}
            </span>
          </div>
        </div>

        {/* Submission Date & Feedback Available */}
        {hasSubmission && (
          <div className="flex items-center gap-3 text-[11px] mt-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            {assignment.submission.submittedAt && (
              <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                <Clock className="w-3 h-3" />
                <span>Submitted: {formatDate(assignment.submission.submittedAt)}</span>
              </div>
            )}
            {isGraded && assignment.submission.feedback && (
              <div className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 font-bold">
                <CheckCircle2 className="w-3 h-3" />
                <span>Feedback Available</span>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 pt-2">
        {isGraded ? (
          <div className="flex-1 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
              <span>Graded: {assignment.obtainedMarks}/{assignment.totalMarks}</span>
            </div>
            <button
              onClick={() => onSelectSubmit(assignment)}
              className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
            >
              View Details
            </button>
          </div>
        ) : isSubmitted ? (
          <div className="flex-1 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400">
              <Clock className="w-4 h-4" />
              <span>Under Review</span>
            </div>
            <button
              onClick={() => onSelectSubmit(assignment)}
              className="text-xs font-bold text-smit-600 dark:text-smit-400 hover:underline"
            >
              Update Submission
            </button>
          </div>
        ) : isPending ? (
          <button
            onClick={() => onSelectSubmit(assignment)}
            className="flex-1 py-2 px-3 rounded-xl bg-smit-500 hover:bg-smit-600 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Submit Solution</span>
          </button>
        ) : (
          <button
            onClick={() => onSelectSubmit(assignment)}
            className="flex-1 py-2 px-3 rounded-xl bg-slate-500 hover:bg-slate-600 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
          >
            <AlertCircle className="w-3.5 h-3.5" />
            <span>View Assignment</span>
          </button>
        )}
      </div>
    </div>
  );
}
