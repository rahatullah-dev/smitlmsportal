import React from 'react';
import { cn } from '../../../utils/cn';

export default function SectionTitle({
  title,
  subtitle,
  centered = false,
  badge,
  className = '',
}) {
  return (
    <div className={cn('mb-8', centered ? 'text-center' : '', className)}>
      {badge && (
        <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-smit-100 text-smit-700 dark:bg-smit-900/40 dark:text-smit-300 mb-3">
          {badge}
        </span>
      )}
      <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2 max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
