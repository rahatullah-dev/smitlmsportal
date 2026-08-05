import React from 'react';
import { Card, CardHeader, CardTitle, CardBody } from '../../common/ui/Card';
import { cn } from '../../../utils/cn';

export default function ActivityTimeline({ activities = [] }) {
  if (!activities || activities.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Activities</CardTitle>
        </CardHeader>
        <CardBody>
          <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-8">
            No recent activities to display
          </p>
        </CardBody>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activities</CardTitle>
      </CardHeader>
      <CardBody>
        <div className="space-y-4">
          {activities.map((activity, index) => {
            const Icon = activity.icon;
            const isLast = index === activities.length - 1;

            return (
              <div key={activity.id} className="flex gap-4 relative">
                {/* Timeline Line */}
                {!isLast && (
                  <div className="absolute left-[15px] top-8 bottom-0 w-[2px] bg-slate-200 dark:bg-slate-700" />
                )}

                {/* Icon */}
                <div
                  className={cn(
                    'relative z-10 w-8 h-8 rounded-full flex items-center justify-center shrink-0',
                    activity.iconBgColor || 'bg-smit-100 dark:bg-smit-900/40',
                    activity.iconColor || 'text-smit-600'
                  )}
                >
                  <Icon className="w-4 h-4" />
                </div>

                {/* Content */}
                <div className="flex-1 pb-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {activity.title}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {activity.description}
                      </p>
                    </div>
                    <span className="text-xs text-slate-400 dark:text-slate-500 whitespace-nowrap">
                      {activity.time}
                    </span>
                  </div>
                  {activity.badge && (
                    <span
                      className={cn(
                        'inline-block mt-2 px-2 py-0.5 rounded-md text-xs font-semibold',
                        activity.badgeColor || 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      )}
                    >
                      {activity.badge}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </CardBody>
    </Card>
  );
}
