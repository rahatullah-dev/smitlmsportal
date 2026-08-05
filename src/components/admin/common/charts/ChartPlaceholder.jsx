import React from 'react';
import { BarChart3, LineChart as LineChartIcon, PieChart as PieChartIcon, Activity } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardBody } from '../../../common/ui/Card';
import { cn } from '../../../../utils/cn';

/**
 * Chart Component Architecture Placeholder
 * 
 * This component provides the UI structure for charts.
 * Actual charting library integration (e.g., Recharts, Chart.js) will be added in future phases.
 */

const chartTypeConfig = {
  bar: {
    icon: BarChart3,
    label: 'Bar Chart',
  },
  line: {
    icon: LineChartIcon,
    label: 'Line Chart',
  },
  pie: {
    icon: PieChartIcon,
    label: 'Pie Chart',
  },
  area: {
    icon: Activity,
    label: 'Area Chart',
  },
};

export default function ChartPlaceholder({
  title,
  type = 'bar',
  height = 300,
  description = 'Chart visualization will be implemented in future phases',
  className = '',
}) {
  const config = chartTypeConfig[type] || chartTypeConfig.bar;
  const Icon = config.icon;

  return (
    <Card className={className}>
      {title && (
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
      )}
      <CardBody>
        <div
          className="flex flex-col items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-800/50 border-2 border-dashed border-slate-200 dark:border-slate-700"
          style={{ height: `${height}px` }}
        >
          <Icon className="w-12 h-12 text-slate-300 dark:text-slate-600 mb-3" />
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {config.label} Placeholder
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs text-center">
            {description}
          </p>
        </div>
      </CardBody>
    </Card>
  );
}

/**
 * Pre-configured Chart Components
 */
export function BarChart(props) {
  return <ChartPlaceholder type="bar" {...props} />;
}

export function LineChart(props) {
  return <ChartPlaceholder type="line" {...props} />;
}

export function PieChart(props) {
  return <ChartPlaceholder type="pie" {...props} />;
}

export function AreaChart(props) {
  return <ChartPlaceholder type="area" {...props} />;
}
