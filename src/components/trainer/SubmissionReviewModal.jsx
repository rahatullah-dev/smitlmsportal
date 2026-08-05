import React, { useState } from 'react';
import Modal from '../common/ui/Modal';
import Button from '../common/ui/Button';
import { Download, Save, FileText, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function SubmissionReviewModal({ isOpen, onClose, assignment, submission, onGrade }) {
  const [marks, setMarks] = useState(submission?.marks || '');
  const [feedback, setFeedback] = useState(submission?.feedback || '');
  const [error, setError] = useState('');

  if (!assignment || !submission) return null;

  const isAlreadyGraded = submission.status === 'Graded';

  const handleSubmit = () => {
    if (!marks || marks === '') {
      setError('Please enter marks');
      return;
    }

    const marksNum = parseInt(marks);
    if (marksNum < 0 || marksNum > assignment.totalMarks) {
      setError(`Marks must be between 0 and ${assignment.totalMarks}`);
      return;
    }

    if (!feedback.trim()) {
      setError('Please provide feedback');
      return;
    }

    setError('');
    onGrade(submission.id, marksNum, feedback);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Review Submission: ${assignment.title}`}
      maxWidth="max-w-3xl"
    >
      <div className="space-y-6">
        {/* Student Info */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Student Name</p>
              <p className="font-bold text-slate-900 dark:text-slate-100 mt-0.5">{submission.studentName}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Student ID</p>
              <p className="font-bold text-slate-900 dark:text-slate-100 mt-0.5">{submission.studentIdDisplay}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Submitted At</p>
              <p className="font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                {new Date(submission.submittedAt).toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Status</p>
              <div className="mt-0.5 flex items-center gap-2">
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold border ${
                    submission.isLate
                      ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400 border-rose-200 dark:border-rose-800'
                      : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800'
                  }`}
                >
                  {submission.isLate ? 'Late Submission' : 'On Time'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Assignment Brief */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
            Assignment Brief
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-300 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
            {assignment.description}
          </p>
        </div>

        {/* Student Comments */}
        {submission.comments && (
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
              Student Comments
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 italic p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
              "{submission.comments}"
            </p>
          </div>
        )}

        {/* Submitted File */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
            Submitted File
          </h4>
          <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-smit-500" />
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{submission.fileName}</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              icon={Download}
              onClick={() => window.open(submission.fileUrl, '_blank')}
            >
              Download
            </Button>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {isAlreadyGraded && (
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>This submission has been graded. You can update the marks and feedback below.</span>
          </div>
        )}

        {/* Grading Form */}
        <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Marks Obtained * (Out of {assignment.totalMarks})
              </label>
              <input
                type="number"
                value={marks}
                onChange={(e) => {
                  setMarks(e.target.value);
                  setError('');
                }}
                className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-smit-500/20"
                placeholder="e.g., 85"
                min="0"
                max={assignment.totalMarks}
              />
            </div>

            {marks && (
              <div className="flex items-end">
                <div className="w-full p-3 rounded-xl bg-smit-50 dark:bg-smit-950/30 border border-smit-200 dark:border-smit-800">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Percentage</p>
                  <p className="text-2xl font-extrabold text-smit-600 dark:text-smit-400 mt-0.5">
                    {((marks / assignment.totalMarks) * 100).toFixed(1)}%
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              Instructor Feedback *
            </label>
            <textarea
              rows={4}
              value={feedback}
              onChange={(e) => {
                setFeedback(e.target.value);
                setError('');
              }}
              className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-smit-500/20"
              placeholder="Provide detailed feedback on the submission..."
            />
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800 mt-6">
        <Button variant="outline" size="md" onClick={onClose}>
          {isAlreadyGraded ? 'Close' : 'Cancel'}
        </Button>
        <Button variant="primary" size="md" icon={Save} onClick={handleSubmit}>
          {isAlreadyGraded ? 'Update Grade' : 'Submit Grade & Feedback'}
        </Button>
      </div>
    </Modal>
  );
}
