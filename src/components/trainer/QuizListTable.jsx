import React from 'react';
import { Edit2, Trash2, Eye, Send } from 'lucide-react';
import Button from '../common/ui/Button';
import StatusBadge from '../student/common/StatusBadge';

export default function QuizListTable({ quizzes, onEdit, onDelete, onPublish, onViewResults }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-200 dark:border-slate-800">
            <th className="text-left py-3 px-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Quiz Title
            </th>
            <th className="text-left py-3 px-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Batch
            </th>
            <th className="text-center py-3 px-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Questions
            </th>
            <th className="text-center py-3 px-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Marks
            </th>
            <th className="text-center py-3 px-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Duration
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
          {quizzes.map((quiz) => (
            <tr
              key={quiz.id}
              className="border-b border-slate-100 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
            >
              <td className="py-4 px-4">
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {quiz.title}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {quiz.courseName}
                  </p>
                </div>
              </td>
              <td className="py-4 px-4">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {quiz.batchCode}
                </span>
              </td>
              <td className="py-4 px-4 text-center">
                <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {quiz.totalQuestions}
                </span>
              </td>
              <td className="py-4 px-4 text-center">
                <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {quiz.totalMarks}
                </span>
              </td>
              <td className="py-4 px-4 text-center">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {quiz.durationMinutes} min
                </span>
              </td>
              <td className="py-4 px-4 text-center">
                <StatusBadge status={quiz.status} />
              </td>
              <td className="py-4 px-4">
                <div className="flex items-center justify-end gap-2">
                  {quiz.status === 'Published' && (
                    <Button
                      variant="ghost"
                      size="sm"
                      icon={Eye}
                      onClick={() => onViewResults(quiz)}
                      title="View Results"
                    >
                      Results
                    </Button>
                  )}
                  {quiz.status === 'Draft' && (
                    <Button
                      variant="outline"
                      size="sm"
                      icon={Send}
                      onClick={() => onPublish(quiz.id)}
                      title="Publish Quiz"
                    >
                      Publish
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={Edit2}
                    onClick={() => onEdit(quiz)}
                    title="Edit Quiz"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={Trash2}
                    onClick={() => onDelete(quiz.id)}
                    className="text-rose-600 hover:text-rose-700 dark:text-rose-400"
                    title="Delete Quiz"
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
