import React from 'react';
import { cn } from '../../../utils/cn';

export default function StatCard({ title, value, subtitle, icon: Icon, trend, color = 'smit' }) {
  const colorMap = {
    smit: 'bg-smit-50 text-smit-600 dark:bg-smit-950/40 dark:text-smit-400 border-smit-100 dark:border-smit-900/50',
    blue: 'bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400 border-blue-100 dark:border-blue-900/50',
    emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/50',
    amber: 'bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400 border-amber-100 dark:border-amber-900/50',
    purple: 'bg-purple-50 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400 border-purple-100 dark:border-purple-900/50',
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            {title}
          </p>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            {value}
          </p>
          {subtitle && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {subtitle}
            </p>
          )}
        </div>
        {Icon && (
          <div className={cn('p-3 rounded-xl border', colorMap[color] || colorMap.smit)}>
            <Icon className="w-6 h-6" />
          </div>
        )}
      </div>
    </div>
  );
}
