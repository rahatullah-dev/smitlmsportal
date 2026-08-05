import React, { useState, useEffect } from 'react';
import Modal from '../common/ui/Modal';
import Button from '../common/ui/Button';
import SkeletonLoader from '../student/common/SkeletonLoader';
import StatusBadge from '../student/common/StatusBadge';
import { Download, TrendingUp, Users, Award } from 'lucide-react';
import { trainerService } from '../../services/trainer.service';

export default function QuizResultsModal({ isOpen, onClose, quiz }) {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen && quiz) {
      loadResults();
    }
  }, [isOpen, quiz]);

  const loadResults = async () => {
    setLoading(true);
    const res = await trainerService.getQuizResults(quiz.id);
    setResults(res.data);
    setLoading(false);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Quiz Results: ${quiz?.title}`}
      maxWidth="max-w-5xl"
    >
      {loading ? (
        <SkeletonLoader count={4} />
      ) : results ? (
        <div className="space-y-6">
          {/* Summary Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Total Students</p>
                  <p className="text-xl font-extrabold text-slate-900 dark:text-slate-100">{results.totalStudents}</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Passed</p>
                  <p className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">{results.passed}</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Failed</p>
                  <p className="text-xl font-extrabold text-rose-600 dark:text-rose-400">{results.failed}</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-smit-100 dark:bg-smit-950/40 text-smit-600 dark:text-smit-400 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Avg Score</p>
                  <p className="text-xl font-extrabold text-smit-600 dark:text-smit-400">
                    {results.avgScore.toFixed(1)}/{results.totalMarks}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Pass Percentage Bar */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Pass Rate</p>
              <p className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                {results.passPercent.toFixed(1)}%
              </p>
            </div>
            <div className="w-full h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 dark:bg-emerald-400 rounded-full transition-all duration-500"
                style={{ width: `${results.passPercent}%` }}
              />
            </div>
          </div>

          {/* Student Scores Table */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Individual Student Scores ({results.studentScores?.length || 0})
              </h4>
              <Button variant="outline" size="sm" icon={Download} onClick={() => alert('Export feature coming soon!')}>
                Export CSV
              </Button>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
              <table className="w-full">
                <thead className="bg-slate-50 dark:bg-slate-800/50">
                  <tr className="border-b border-slate-200 dark:border-slate-800">
                    <th className="text-left py-3 px-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Student ID
                    </th>
                    <th className="text-left py-3 px-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Student Name
                    </th>
                    <th className="text-center py-3 px-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Score
                    </th>
                    <th className="text-center py-3 px-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Percentage
                    </th>
                    <th className="text-center py-3 px-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="text-center py-3 px-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Submitted At
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {results.studentScores?.map((student) => (
                    <tr
                      key={student.studentId}
                      className="border-b border-slate-100 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
                    >
                      <td className="py-3 px-4">
                        <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                          {student.studentId_display}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                          {student.studentName}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                          {student.score} / {student.totalMarks}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className={`text-sm font-bold ${
                          student.percentage >= 60
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-rose-600 dark:text-rose-400'
                        }`}>
                          {student.percentage}%
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <StatusBadge status={student.status} />
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {new Date(student.submittedAt).toLocaleString()}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-sm text-slate-500">No results available for this quiz yet.</p>
        </div>
      )}
    </Modal>
  );
}
