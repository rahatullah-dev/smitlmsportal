import React from 'react';
import { Card, CardHeader, CardTitle, CardBody } from '../../common/ui/Card';
import Button from '../../common/ui/Button';
import { cn } from '../../../utils/cn';

export default function QuickActionsWidget({ actions = [] }) {
  if (!actions || actions.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardBody>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {actions.map((action) => {
            const Icon = action.icon;
            
            return (
              <button
                key={action.id}
                onClick={action.onClick}
                disabled={action.disabled}
                className={cn(
                  'flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200',
                  'hover:border-smit-500 hover:bg-smit-50 dark:hover:bg-smit-900/20',
                  'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50',
                  'disabled:opacity-50 disabled:cursor-not-allowed',
                  action.disabled && 'pointer-events-none'
                )}
              >
                <div
                  className={cn(
                    'p-2 rounded-lg shrink-0',
                    action.iconBgColor || 'bg-smit-100 dark:bg-smit-900/40',
                    action.iconColor || 'text-smit-600'
                  )}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-left flex-1">
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {action.label}
                  </p>
                  {action.description && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {action.description}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </CardBody>
    </Card>
  );
}
