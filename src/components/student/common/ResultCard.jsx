import React from 'react';
import { Award, FileText } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function ResultCard({ result }) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-smit-50 dark:bg-smit-950/40 border border-smit-100 dark:border-smit-900/50 text-smit-600 dark:text-smit-400 flex items-center justify-center font-bold text-lg">
          {result.grade}
        </div>
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            {result.code} • {result.semester}
          </span>
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {result.subject}
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Marks: <span className="font-bold text-slate-900 dark:text-slate-100">{result.marks}</span> / {result.maxMarks}
          </p>
        </div>
      </div>
      <StatusBadge status={result.status} />
    </div>
  );
}
