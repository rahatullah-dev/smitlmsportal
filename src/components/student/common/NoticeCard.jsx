import React from 'react';
import { Bell, Calendar } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function NoticeCard({ notice }) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-smit-50 dark:bg-smit-950/40 text-smit-600 dark:text-smit-400 flex items-center justify-center">
            <Bell className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {notice.title}
            </h4>
            <span className="text-[10px] text-slate-400 font-medium">{notice.category} • {notice.date}</span>
          </div>
        </div>
        <StatusBadge status={notice.priority} />
      </div>

      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
        {notice.text}
      </p>
    </div>
  );
}
