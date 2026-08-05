import React, { useState, useEffect } from 'react';
import { Plus, FileText, ClipboardCheck } from 'lucide-react';
import Button from '../../components/common/ui/Button';
import SkeletonLoader from '../../components/student/common/SkeletonLoader';
import EmptyState from '../../components/common/ui/EmptyState';
import AssignmentListTable from '../../components/trainer/AssignmentListTable';
import AssignmentFormModal from '../../components/trainer/AssignmentFormModal';
import SubmissionReviewModal from '../../components/trainer/SubmissionReviewModal';
import { trainerService } from '../../services/trainer.service';
import { useAuth } from '../../hooks/useAuth';

const TABS = [
  { id: 'manage', label: 'Manage Assignments', icon: FileText },
  { id: 'submissions', label: 'Review Submissions', icon: ClipboardCheck },
];

export default function TrainerAssignments() {
  const { userProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('manage');
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState(null);

  useEffect(() => {
    loadAssignments();
  }, [userProfile?.uid]);

  const loadAssignments = async () => {
    setLoading(true);
    const res = await trainerService.getAssignments(userProfile?.uid);
    setAssignments(res.data || []);
    setLoading(false);
  };

  const handleCreateAssignment = () => {
    setSelectedAssignment(null);
    setIsFormModalOpen(true);
  };

  const handleEditAssignment = (assignment) => {
    setSelectedAssignment(assignment);
    setIsFormModalOpen(true);
  };

  const handleDeleteAssignment = async (assignmentId) => {
    if (!confirm('Are you sure you want to delete this assignment? This action cannot be undone.')) {
      return;
    }
    await trainerService.deleteAssignment(assignmentId);
    setAssignments((prev) => prev.filter((a) => a.id !== assignmentId));
  };

  const handlePublishAssignment = async (assignmentId) => {
    await trainerService.publishAssignment(assignmentId);
    setAssignments((prev) =>
      prev.map((a) => (a.id === assignmentId ? { ...a, status: 'Published' } : a))
    );
  };

  const handleAssignmentSaved = async (assignmentData) => {
    if (selectedAssignment) {
      // Update existing
      await trainerService.updateAssignment(selectedAssignment.id, assignmentData, userProfile?.uid);
      setAssignments((prev) =>
        prev.map((a) => (a.id === selectedAssignment.id ? { ...selectedAssignment, ...assignmentData } : a))
      );
    } else {
      // Create new
      const res = await trainerService.createAssignment(assignmentData, userProfile?.uid);
      if (res.data) {
        setAssignments((prev) => [{ id: `asgn_${Date.now()}`, ...assignmentData, submissions: [] }, ...prev]);
      }
    }
    setIsFormModalOpen(false);
    setSelectedAssignment(null);
  };

  const handleReviewSubmission = (assignment, submission) => {
    setSelectedAssignment(assignment);
    setSelectedSubmission(submission);
    setIsReviewModalOpen(true);
  };

  const handleGradeSubmitted = async (submissionId, marks, feedback) => {
    await trainerService.gradeSubmission(submissionId, marks, feedback);
    // Update local state
    setAssignments((prev) =>
      prev.map((a) => ({
        ...a,
        submissions: a.submissions?.map((s) =>
          s.id === submissionId
            ? { ...s, marks, feedback, status: 'Graded', reviewedAt: new Date().toISOString() }
            : s
        ),
      }))
    );
    setIsReviewModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
            Assignment Management
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Create assignments, upload resources, review student submissions, and provide feedback.
          </p>
        </div>

        {activeTab === 'manage' && (
          <Button variant="primary" size="md" icon={Plus} onClick={handleCreateAssignment}>
            Create New Assignment
          </Button>
        )}
      </div>

      {/* Tab Switcher */}
      <div className="flex items-center gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl w-fit">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                isActive
                  ? 'bg-white dark:bg-slate-900 text-smit-600 dark:text-smit-400 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* MANAGE ASSIGNMENTS TAB */}
      {activeTab === 'manage' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
          {loading ? (
            <SkeletonLoader count={3} />
          ) : assignments.length === 0 ? (
            <EmptyState
              icon={FileText}
              title="No assignments created yet"
              description="Create your first assignment to give students coursework."
              action={
                <Button variant="primary" size="sm" icon={Plus} onClick={handleCreateAssignment}>
                  Create First Assignment
                </Button>
              }
            />
          ) : (
            <AssignmentListTable
              assignments={assignments}
              onEdit={handleEditAssignment}
              onDelete={handleDeleteAssignment}
              onPublish={handlePublishAssignment}
              onViewSubmissions={(assignment) => {
                setSelectedAssignment(assignment);
                setActiveTab('submissions');
              }}
            />
          )}
        </div>
      )}

      {/* REVIEW SUBMISSIONS TAB */}
      {activeTab === 'submissions' && (
        <div className="space-y-4">
          {loading ? (
            <SkeletonLoader count={3} />
          ) : (
            assignments
              .filter((a) => a.status === 'Published' && a.submissions && a.submissions.length > 0)
              .map((assignment) => (
                <div
                  key={assignment.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="text-xs font-extrabold text-smit-600 dark:text-smit-400 uppercase tracking-wider">
                        {assignment.batchCode} • {assignment.courseName}
                      </span>
                      <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                        {assignment.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {assignment.submissions.length} submission(s) received
                      </p>
                    </div>
                  </div>

                  {/* Submissions List */}
                  <div className="space-y-3">
                    {assignment.submissions.map((submission) => (
                      <div
                        key={submission.id}
                        className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-smit-500 dark:hover:border-smit-500 transition-all"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                                {submission.studentName}
                              </span>
                              <span className="text-xs text-slate-500 dark:text-slate-400">
                                ({submission.studentIdDisplay})
                              </span>
                              {submission.isLate && (
                                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400 border-rose-200 dark:border-rose-800">
                                  Late
                                </span>
                              )}
                              <span
                                className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                                  submission.status === 'Graded'
                                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800'
                                    : 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border-amber-200 dark:border-amber-800'
                                }`}
                              >
                                {submission.status}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              Submitted: {new Date(submission.submittedAt).toLocaleString()} • File: {submission.fileName}
                            </p>
                            {submission.status === 'Graded' && (
                              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold mt-1">
                                Marks: {submission.marks}/{assignment.totalMarks}
                              </p>
                            )}
                          </div>
                          <Button
                            variant={submission.status === 'Graded' ? 'outline' : 'primary'}
                            size="sm"
                            onClick={() => handleReviewSubmission(assignment, submission)}
                          >
                            {submission.status === 'Graded' ? 'View Review' : 'Review & Grade'}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
          )}

          {!loading && assignments.filter((a) => a.submissions && a.submissions.length > 0).length === 0 && (
            <EmptyState
              icon={ClipboardCheck}
              title="No submissions yet"
              description="Student submissions will appear here once they submit their assignments."
            />
          )}
        </div>
      )}

      {/* Assignment Form Modal */}
      {isFormModalOpen && (
        <AssignmentFormModal
          isOpen={isFormModalOpen}
          onClose={() => {
            setIsFormModalOpen(false);
            setSelectedAssignment(null);
          }}
          assignment={selectedAssignment}
          onSave={handleAssignmentSaved}
        />
      )}

      {/* Submission Review Modal */}
      {isReviewModalOpen && selectedSubmission && (
        <SubmissionReviewModal
          isOpen={isReviewModalOpen}
          onClose={() => {
            setIsReviewModalOpen(false);
            setSelectedSubmission(null);
          }}
          assignment={selectedAssignment}
          submission={selectedSubmission}
          onGrade={handleGradeSubmitted}
        />
      )}
    </div>
  );
}
