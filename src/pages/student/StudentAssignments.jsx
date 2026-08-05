import React, { useState, useEffect } from 'react';
import { Search, FileText, Upload } from 'lucide-react';
import AssignmentCard from '../../components/student/common/AssignmentCard';
import SkeletonLoader from '../../components/student/common/SkeletonLoader';
import EmptyState from '../../components/common/ui/EmptyState';
import AssignmentSubmissionModal from '../../components/student/AssignmentSubmissionModal';
import { studentService } from '../../services/student.service';
import { useAuth } from '../../hooks/useAuth';

export default function StudentAssignments() {
  const { userProfile } = useAuth();
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAssignment, setSelectedAssignment] = useState(null);

  useEffect(() => {
    async function loadAssignments() {
      setLoading(true);
      const res = await studentService.getAssignments(userProfile?.uid);
      setAssignments(res.data || []);
      setLoading(false);
    }
    loadAssignments();
  }, [userProfile?.uid]);

  const filteredAssignments = assignments.filter((a) => {
    const matchesTab =
      activeTab === 'all' || a.status.toLowerCase() === activeTab.toLowerCase();
    const matchesSearch =
      a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.courseName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
            Course Assignments
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Submit coursework solutions, review instructor feedback, and track submission deadlines.
          </p>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search assignments..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-smit-500/20 w-full sm:w-64"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2 overflow-x-auto">
        {['all', 'pending', 'submitted', 'graded'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-xs font-bold rounded-xl capitalize transition-colors ${
              activeTab === tab
                ? 'bg-smit-500 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {tab} Assignments
          </button>
        ))}
      </div>

      {loading ? (
        <SkeletonLoader count={3} />
      ) : filteredAssignments.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No assignments found"
          description="There are no assignments matching your current tab or search criteria."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAssignments.map((asgn) => (
            <AssignmentCard
              key={asgn.id}
              assignment={asgn}
              onSelectSubmit={(a) => setSelectedAssignment(a)}
            />
          ))}
        </div>
      )}

      {/* Submission Modal */}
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
