import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FileText, Calendar, Upload, Download, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';
import StatusBadge from '../../components/student/common/StatusBadge';
import Button from '../../components/common/ui/Button';
import AssignmentSubmissionModal from '../../components/student/AssignmentSubmissionModal';
import { studentService } from '../../services/student.service';
import { formatDate } from '../../utils/formatters';
import { ROUTES } from '../../constants/routes';

export default function AssignmentDetails() {
  const { assignmentId } = useParams();
  const [assignment, setAssignment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    async function loadDetails() {
      setLoading(true);
      const res = await studentService.getAssignments();
      const found = (res.data || []).find((a) => a.id === assignmentId) || res.data?.[0];
      setAssignment(found);
      setLoading(false);
    }
    loadDetails();
  }, [assignmentId]);

  if (loading || !assignment) {
    return <div className="p-8 text-center text-slate-500">Loading assignment specification...</div>;
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <Link
        to={ROUTES.STUDENT_ASSIGNMENTS}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-smit-600 dark:hover:text-smit-400 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Assignments</span>
      </Link>

      {/* Main Details Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 space-y-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <span className="text-xs font-extrabold text-smit-600 dark:text-smit-400 uppercase tracking-wider">
              {assignment.courseName}
            </span>
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">
              {assignment.title}
            </h1>
          </div>
          <StatusBadge status={assignment.status} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 text-xs">
          <div>
            <p className="text-slate-400 uppercase font-bold text-[10px]">Due Date</p>
            <p className="font-bold text-slate-900 dark:text-slate-100 mt-0.5">{formatDate(assignment.dueDate)}</p>
          </div>
          <div>
            <p className="text-slate-400 uppercase font-bold text-[10px]">Total Marks</p>
            <p className="font-bold text-slate-900 dark:text-slate-100 mt-0.5">{assignment.totalMarks} Points</p>
          </div>
          <div>
            <p className="text-slate-400 uppercase font-bold text-[10px]">Instructor</p>
            <p className="font-bold text-slate-900 dark:text-slate-100 mt-0.5">{assignment.instructor}</p>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-xs font-extrabold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
            Assignment Brief & Requirements
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {assignment.description}
          </p>
        </div>

        {/* Attachments */}
        {assignment.attachments && assignment.attachments.length > 0 && (
          <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800">
            <h3 className="text-xs font-extrabold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
              Attached Resources
            </h3>
            <div className="space-y-2">
              {assignment.attachments.map((att, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-smit-500" />
                    <span className="font-bold text-slate-800 dark:text-slate-200">{att.name}</span>
                    <span className="text-slate-400 text-[10px]">({att.size})</span>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => alert(`Downloading ${att.name}`)}>
                    <Download className="w-3.5 h-3.5 mr-1" />
                    Download
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Submission History / Feedback */}
        {assignment.submission && (
          <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <h3 className="text-xs font-extrabold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
              Submission & Review Status
            </h3>

            {/* Submission Info */}
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-3 text-xs">
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Submitted Solution File: {assignment.submission.fileName}</span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-emerald-200 dark:border-emerald-800">
                <div>
                  <p className="text-emerald-600/70 dark:text-emerald-400/70 uppercase font-bold text-[10px]">Submission Date</p>
                  <p className="text-emerald-700 dark:text-emerald-400 font-bold mt-0.5">
                    {formatDate(assignment.submission.submittedAt)}
                  </p>
                </div>
                
                {assignment.status === 'Graded' && assignment.obtainedMarks !== null && (
                  <div>
                    <p className="text-emerald-600/70 dark:text-emerald-400/70 uppercase font-bold text-[10px]">Grade Obtained</p>
                    <p className="text-emerald-700 dark:text-emerald-400 font-bold mt-0.5">
                      {assignment.obtainedMarks}/{assignment.totalMarks} ({Math.round((assignment.obtainedMarks / assignment.totalMarks) * 100)}%)
                    </p>
                  </div>
                )}
              </div>

              {assignment.submission.comments && (
                <div className="pt-2 border-t border-emerald-200 dark:border-emerald-800">
                  <p className="text-emerald-600/70 dark:text-emerald-400/70 uppercase font-bold text-[10px] mb-1">Your Comments</p>
                  <p className="text-slate-700 dark:text-slate-300 italic">"{assignment.submission.comments}"</p>
                </div>
              )}
            </div>

            {/* Grading & Feedback Section */}
            {assignment.status === 'Graded' && assignment.submission.feedback && (
              <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-extrabold text-blue-900 dark:text-blue-100 uppercase tracking-wider flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    Instructor Feedback & Review
                  </h4>
                  <span className="px-2.5 py-1 rounded-lg bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 font-bold text-[10px] border border-blue-300 dark:border-blue-700">
                    REVIEWED
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 rounded-xl bg-blue-100/50 dark:bg-blue-900/30">
                    <div>
                      <p className="text-blue-600/70 dark:text-blue-400/70 uppercase font-bold text-[10px]">Marks Obtained</p>
                      <p className="text-blue-700 dark:text-blue-300 font-extrabold text-lg mt-0.5">
                        {assignment.obtainedMarks}/{assignment.totalMarks}
                      </p>
                    </div>
                    <div>
                      <p className="text-blue-600/70 dark:text-blue-400/70 uppercase font-bold text-[10px]">Percentage</p>
                      <p className="text-blue-700 dark:text-blue-300 font-extrabold text-lg mt-0.5">
                        {Math.round((assignment.obtainedMarks / assignment.totalMarks) * 100)}%
                      </p>
                    </div>
                    <div>
                      <p className="text-blue-600/70 dark:text-blue-400/70 uppercase font-bold text-[10px]">Grade</p>
                      <p className="text-blue-700 dark:text-blue-300 font-extrabold text-lg mt-0.5">
                        {assignment.obtainedMarks >= assignment.totalMarks * 0.9 ? 'A+' :
                         assignment.obtainedMarks >= assignment.totalMarks * 0.8 ? 'A' :
                         assignment.obtainedMarks >= assignment.totalMarks * 0.7 ? 'B+' :
                         assignment.obtainedMarks >= assignment.totalMarks * 0.6 ? 'B' : 'C'}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-blue-200 dark:border-blue-800">
                    <p className="text-blue-600/70 dark:text-blue-400/70 uppercase font-bold text-[10px] mb-2">Instructor Feedback</p>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      {assignment.submission.feedback}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[10px] pt-2 border-t border-blue-200 dark:border-blue-800">
                    <div>
                      <span className="text-blue-600/70 dark:text-blue-400/70 font-bold uppercase">Reviewed By:</span>
                      <span className="ml-1.5 text-blue-700 dark:text-blue-300 font-bold">{assignment.instructor}</span>
                    </div>
                    {assignment.submission.reviewedAt && (
                      <div>
                        <span className="text-blue-600/70 dark:text-blue-400/70 font-bold uppercase">Reviewed On:</span>
                        <span className="ml-1.5 text-blue-700 dark:text-blue-300 font-bold">
                          {formatDate(assignment.submission.reviewedAt)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Pending Review State */}
            {assignment.status === 'Submitted' && !assignment.submission.feedback && (
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold">
                  <AlertCircle className="w-4 h-4" />
                  <span>Awaiting Instructor Review</span>
                </div>
                <p className="text-slate-600 dark:text-slate-400">
                  Your submission has been received and is pending review by {assignment.instructor}. You will be notified once grading is complete.
                </p>
              </div>
            )}

            {/* Status Timeline */}
            <div className="pt-3">
              <h4 className="text-[10px] font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Status Timeline</h4>
              <div className="space-y-2">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0"></div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Assignment Published</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">Instructor created the assignment</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0"></div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Submission Received</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Submitted on {formatDate(assignment.submission.submittedAt)}
                    </p>
                  </div>
                </div>
                {assignment.status === 'Graded' ? (
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 shrink-0"></div>
                    <div className="flex-1">
                      <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Review Completed</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Graded {assignment.submission.reviewedAt ? `on ${formatDate(assignment.submission.reviewedAt)}` : 'by instructor'}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 shrink-0 animate-pulse"></div>
                    <div className="flex-1">
                      <p className="text-xs font-bold text-amber-600 dark:text-amber-400">Under Review</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">Instructor is reviewing your submission</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-end pt-4 border-t border-slate-100 dark:border-slate-800">
          <Button variant="primary" size="sm" onClick={() => setModalOpen(true)}>
            <Upload className="w-4 h-4 mr-1.5" />
            {assignment.submission ? 'Update Submission' : 'Submit Solution'}
          </Button>
        </div>
      </div>

      {modalOpen && (
        <AssignmentSubmissionModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          assignment={assignment}
          onSubmitSuccess={(sub) => {
            setAssignment((prev) => ({ ...prev, status: 'Submitted', submission: sub }));
          }}
        />
      )}
    </div>
  );
}
