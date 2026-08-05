import React from 'react';
import { Clock, HelpCircle, CheckCircle, Play } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function QuizCard({ quiz, onAttempt }) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold text-smit-600 dark:text-smit-400 uppercase tracking-wider">
              {quiz.courseName}
            </span>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">
              {quiz.title}
            </h3>
          </div>
          <StatusBadge status={quiz.status} />
        </div>

        <div className="grid grid-cols-3 gap-2 mt-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-center">
          <div>
            <p className="text-[10px] uppercase font-bold text-slate-400">Duration</p>
            <p className="text-xs font-bold text-slate-900 dark:text-slate-100 mt-0.5">{quiz.durationMinutes} Mins</p>
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-slate-400">Questions</p>
            <p className="text-xs font-bold text-slate-900 dark:text-slate-100 mt-0.5">{quiz.totalQuestions} Qs</p>
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-slate-400">Total Marks</p>
            <p className="text-xs font-bold text-slate-900 dark:text-slate-100 mt-0.5">{quiz.totalMarks} Pts</p>
          </div>
        </div>
      </div>

      <div className="pt-2 flex items-center justify-between">
        {quiz.status === 'Completed' ? (
          <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
            <CheckCircle className="w-4 h-4" />
            <span>Score: {quiz.obtainedScore}/{quiz.totalMarks}</span>
          </div>
        ) : (
          <button
            onClick={() => onAttempt(quiz)}
            className="w-full py-2.5 px-4 rounded-xl bg-slate-900 dark:bg-slate-100 hover:bg-smit-500 text-white dark:text-slate-900 dark:hover:text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Attempt Quiz</span>
          </button>
        )}
      </div>
    </div>
  );
}
