import React from 'react';
import { Edit2, Trash2, Eye, Send, Users } from 'lucide-react';
import Button from '../common/ui/Button';
import StatusBadge from '../student/common/StatusBadge';

export default function AssignmentListTable({ assignments, onEdit, onDelete, onPublish, onViewSubmissions }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-200 dark:border-slate-800">
            <th className="text-left py-3 px-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Assignment Title
            </th>
            <th className="text-left py-3 px-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Batch
            </th>
            <th className="text-center py-3 px-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Total Marks
            </th>
            <th className="text-center py-3 px-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Due Date
            </th>
            <th className="text-center py-3 px-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Submissions
            </th>
            <th className="text-center py-3 px-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Status
            </th>
            <th className="text-right py-3 px-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {assignments.map((assignment) => (
            <tr
              key={assignment.id}
              className="border-b border-slate-100 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
            >
              <td className="py-4 px-4">
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {assignment.title}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {assignment.courseName}
                  </p>
                </div>
              </td>
              <td className="py-4 px-4">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {assignment.batchCode}
                </span>
              </td>
              <td className="py-4 px-4 text-center">
                <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {assignment.totalMarks}
                </span>
              </td>
              <td className="py-4 px-4 text-center">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {new Date(assignment.dueDate).toLocaleDateString()}
                </span>
              </td>
              <td className="py-4 px-4 text-center">
                <button
                  onClick={() => onViewSubmissions(assignment)}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>{assignment.submissions?.length || 0}</span>
                </button>
              </td>
              <td className="py-4 px-4 text-center">
                <StatusBadge status={assignment.status} />
              </td>
              <td className="py-4 px-4">
                <div className="flex items-center justify-end gap-2">
                  {assignment.status === 'Published' && assignment.submissions && assignment.submissions.length > 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      icon={Eye}
                      onClick={() => onViewSubmissions(assignment)}
                      title="View Submissions"
                    >
                      Review
                    </Button>
                  )}
                  {assignment.status === 'Draft' && (
                    <Button
                      variant="outline"
                      size="sm"
                      icon={Send}
                      onClick={() => onPublish(assignment.id)}
                      title="Publish Assignment"
                    >
                      Publish
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={Edit2}
                    onClick={() => onEdit(assignment)}
                    title="Edit Assignment"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={Trash2}
                    onClick={() => onDelete(assignment.id)}
                    className="text-rose-600 hover:text-rose-700 dark:text-rose-400"
                    title="Delete Assignment"
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
