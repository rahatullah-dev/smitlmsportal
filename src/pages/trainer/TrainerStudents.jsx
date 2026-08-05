import React, { useState, useEffect } from 'react';
import { Search, Filter, Users, Eye, CheckCircle2, FileText, CheckSquare } from 'lucide-react';
import StatusBadge from '../../components/student/common/StatusBadge';
import SkeletonLoader from '../../components/student/common/SkeletonLoader';
import EmptyState from '../../components/common/ui/EmptyState';
import Pagination from '../../components/student/common/Pagination';
import StudentDetailsModal from '../../components/trainer/StudentDetailsModal';
import { trainerService } from '../../services/trainer.service';
import { useAuth } from '../../hooks/useAuth';

export default function TrainerStudents() {
  const { userProfile } = useAuth();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBatch, setSelectedBatch] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const itemsPerPage = 6;

  useEffect(() => {
    async function loadStudents() {
      setLoading(true);
      const res = await trainerService.getStudentsByTrainer(userProfile?.uid);
      setStudents(res.data || []);
      setLoading(false);
    }
    loadStudents();
  }, [userProfile?.uid]);

  const filteredStudents = students.filter((std) => {
    const matchesSearch =
      std.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      std.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      std.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBatch = selectedBatch === 'all' || std.batchCode === selectedBatch;
    const matchesStatus = selectedStatus === 'all' || std.status.toLowerCase() === selectedStatus.toLowerCase();
    return matchesSearch && matchesBatch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
  const paginatedStudents = filteredStudents.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
            Student Directory & Performance
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Monitor enrolled student rosters across assigned batches, track attendance rates, and review performance analytics.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, ID, email..."
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-smit-500/20 w-52 sm:w-64"
            />
          </div>

          {/* Batch Filter */}
          <select
            value={selectedBatch}
            onChange={(e) => { setSelectedBatch(e.target.value); setCurrentPage(1); }}
            className="px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none font-bold"
          >
            <option value="all">All Batches</option>
            <option value="B-11-MERN-AM">B-11-MERN-AM</option>
            <option value="B-09-NEXT-PM">B-09-NEXT-PM</option>
            <option value="B-04-NODE-EVE">B-04-NODE-EVE</option>
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => { setSelectedStatus(e.target.value); setCurrentPage(1); }}
            className="px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {loading ? (
        <SkeletonLoader count={3} />
      ) : filteredStudents.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No students found"
          description="No student roster records match your search query or selected batch filters."
        />
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="py-3 px-4">Student</th>
                  <th className="py-3 px-4">Batch</th>
                  <th className="py-3 px-4">Attendance %</th>
                  <th className="py-3 px-4">Assignment Avg</th>
                  <th className="py-3 px-4">Quiz Score Avg</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {paginatedStudents.map((std) => (
                  <tr key={std.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={std.avatar}
                          alt={std.fullName}
                          className="w-9 h-9 rounded-xl object-cover border border-slate-200 dark:border-slate-700"
                        />
                        <div>
                          <p className="font-bold text-slate-900 dark:text-slate-100">{std.fullName}</p>
                          <p className="text-[10px] font-mono text-slate-400">{std.studentId} • {std.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-1 rounded-md bg-smit-50 dark:bg-smit-950/50 text-smit-700 dark:text-smit-300 font-mono text-[11px] font-bold">
                        {std.batchCode}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-emerald-600">{std.attendance?.percentage}%</span>
                        <div className="w-16 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden hidden sm:block">
                          <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${std.attendance?.percentage}%` }} />
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-amber-600">
                      {std.assignments?.avgScore}% ({std.assignments?.submitted}/{std.assignments?.totalAssigned})
                    </td>
                    <td className="py-3.5 px-4 font-bold text-indigo-600">
                      {std.quizzes?.avgScore}% ({std.quizzes?.attempted}/{std.quizzes?.totalQuizzes})
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={std.status} />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setSelectedStudent(std)}
                        className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-smit-500 text-slate-700 dark:text-slate-300 hover:text-white font-bold text-xs flex items-center gap-1.5 ml-auto transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View Details</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => setCurrentPage(page)}
          />
        </div>
      )}

      {/* Details Modal */}
      {selectedStudent && (
        <StudentDetailsModal
          isOpen={!!selectedStudent}
          onClose={() => setSelectedStudent(null)}
          student={selectedStudent}
        />
      )}
    </div>
  );
}
