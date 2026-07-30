import React from 'react';
import { FolderOpen } from 'lucide-react';
import Button from './Button';
import { cn } from '../../../utils/cn';

export default function EmptyState({
  title = 'No Data Found',
  description = 'There are no records to display at this moment.',
  icon: Icon = FolderOpen,
  actionText,
  onAction,
  className = '',
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center p-12 text-center rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/30',
        className
      )}
    >
      <div className="p-4 rounded-2xl bg-smit-50 dark:bg-smit-900/30 text-smit-600 dark:text-smit-400 mb-4">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">{title}</h3>
      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mt-1 mb-6">{description}</p>
      {actionText && onAction && (
        <Button size="sm" onClick={onAction}>
          {actionText}
        </Button>
      )}
    </div>
  );
}
