import React from 'react';
import Spinner from './Spinner';
import { cn } from '../../../utils/cn';

export default function Loader({ text = 'Loading system resources...', fullScreen = false, className = '' }) {
  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-900/40 backdrop-blur-sm">
        <div className="p-8 rounded-2xl bg-white dark:bg-slate-800 shadow-elevated border border-slate-200 dark:border-slate-700 flex flex-col items-center gap-4">
          <Spinner size="lg" />
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 animate-pulse">{text}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('flex flex-col items-center justify-center p-8 gap-3 min-h-[200px]', className)}>
      <Spinner size="md" />
      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{text}</p>
    </div>
  );
}
