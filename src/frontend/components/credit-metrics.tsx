'use client';

import { Card } from '@/components/ui/card';

interface Metric {
  label: string;
  value: string | number;
  status: 'good' | 'fair' | 'poor';
}

interface CreditMetricsProps {
  metrics: Metric[];
}

export function CreditMetrics({ metrics }: CreditMetricsProps) {
  const statusColors = {
    good: 'bg-green-500/10 text-green-600 border-green-200',
    fair: 'bg-yellow-500/10 text-yellow-600 border-yellow-200',
    poor: 'bg-red-500/10 text-red-600 border-red-200',
  };

  const darkStatusColors = {
    good: 'dark:bg-green-500/20 dark:text-green-400 dark:border-green-900',
    fair: 'dark:bg-yellow-500/20 dark:text-yellow-400 dark:border-yellow-900',
    poor: 'dark:bg-red-500/20 dark:text-red-400 dark:border-red-900',
  };

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {metrics.map((metric, idx) => (
        <Card
          key={idx}
          className={`border p-4 ${statusColors[metric.status]} ${darkStatusColors[metric.status]}`}
        >
          <p className="text-xs font-medium opacity-75">{metric.label}</p>
          <p className="mt-1 text-2xl font-bold">{metric.value}</p>
        </Card>
      ))}
    </div>
  );
}
