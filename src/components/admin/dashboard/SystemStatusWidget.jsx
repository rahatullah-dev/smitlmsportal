import React from 'react';
import { Card, CardHeader, CardTitle, CardBody } from '../../common/ui/Card';
import { CheckCircle, AlertCircle, AlertTriangle, XCircle } from 'lucide-react';
import { cn } from '../../../utils/cn';

const statusConfig = {
  operational: {
    icon: CheckCircle,
    color: 'text-emerald-600 dark:text-emerald-400',
    bgColor: 'bg-emerald-100 dark:bg-emerald-900/30',
    label: 'Operational',
  },
  degraded: {
    icon: AlertTriangle,
    color: 'text-amber-600 dark:text-amber-400',
    bgColor: 'bg-amber-100 dark:bg-amber-900/30',
    label: 'Degraded',
  },
  warning: {
    icon: AlertCircle,
    color: 'text-orange-600 dark:text-orange-400',
    bgColor: 'bg-orange-100 dark:bg-orange-900/30',
    label: 'Warning',
  },
  down: {
    icon: XCircle,
    color: 'text-rose-600 dark:text-rose-400',
    bgColor: 'bg-rose-100 dark:bg-rose-900/30',
    label: 'Down',
  },
};

export default function SystemStatusWidget({ services = [] }) {
  const overallStatus = services.every((s) => s.status === 'operational')
    ? 'operational'
    : services.some((s) => s.status === 'down')
    ? 'down'
    : services.some((s) => s.status === 'degraded')
    ? 'degraded'
    : 'warning';

  const overallConfig = statusConfig[overallStatus];
  const OverallIcon = overallConfig.icon;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>System Status</CardTitle>
          <div className={cn('flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold', overallConfig.bgColor, overallConfig.color)}>
            <OverallIcon className="w-3.5 h-3.5" />
            {overallConfig.label}
          </div>
        </div>
      </CardHeader>
      <CardBody>
        <div className="space-y-3">
          {services.map((service) => {
            const config = statusConfig[service.status] || statusConfig.operational;
            const StatusIcon = config.icon;

            return (
              <div key={service.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={cn('p-1.5 rounded-lg', config.bgColor, config.color)}>
                    <StatusIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {service.name}
                    </p>
                    {service.description && (
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {service.description}
                      </p>
                    )}
                  </div>
                </div>
                <span className={cn('text-xs font-semibold', config.color)}>
                  {config.label}
                </span>
              </div>
            );
          })}
        </div>
      </CardBody>
    </Card>
  );
}
