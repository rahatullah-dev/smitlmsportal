import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardBody } from '../../common/ui/Card';
import { cn } from '../../../utils/cn';

export default function StatisticsCard({
  title,
  value,
  icon: Icon,
  iconBgColor = 'bg-smit-100 dark:bg-smit-900/40',
  iconColor = 'text-smit-600',
  trend = null,
  trendValue = null,
  subtitle = null,
  className = '',
}) {
  const isPositiveTrend = trend === 'up';
  const isNegativeTrend = trend === 'down';

  return (
    <Card className={cn('hover:shadow-lg transition-shadow duration-200', className)}>
      <CardBody className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wide">
            {title}
          </p>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-2">
            {value}
          </h3>
          
          {(trend || subtitle) && (
            <div className="mt-2 flex items-center gap-2">
              {trend && trendValue && (
                <span
                  className={cn(
                    'inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-md',
                    isPositiveTrend && 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400',
                    isNegativeTrend && 'bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400'
                  )}
                >
                  {isPositiveTrend && <TrendingUp className="w-3 h-3" />}
                  {isNegativeTrend && <TrendingDown className="w-3 h-3" />}
                  {trendValue}
                </span>
              )}
              {subtitle && (
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {subtitle}
                </span>
              )}
            </div>
          )}
        </div>

        <div className={cn('p-3 rounded-2xl shrink-0', iconBgColor, iconColor)}>
          <Icon className="w-6 h-6" />
        </div>
      </CardBody>
    </Card>
  );
}
