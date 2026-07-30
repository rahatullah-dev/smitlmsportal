import React from 'react';
import { cn } from '../../../utils/cn';

export default function PageHeader({
  title,
  subtitle,
  children,
  breadcrumbs = [],
  className = '',
}) {
  return (
    <div className={cn('mb-8 pb-6 border-b border-slate-200/80 dark:border-slate-800', className)}>
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 && <span>/</span>}
              <span className={idx === breadcrumbs.length - 1 ? 'font-semibold text-smit-600 dark:text-smit-400' : ''}>
                {crumb}
              </span>
            </React.Fragment>
          ))}
        </nav>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-3xl">
              {subtitle}
            </p>
          )}
        </div>

        {children && <div className="flex items-center gap-3 shrink-0">{children}</div>}
      </div>
    </div>
  );
}
