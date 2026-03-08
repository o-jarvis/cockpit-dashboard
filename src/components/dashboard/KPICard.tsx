'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface KPICardProps {
  title: string;
  value: string | number;
  trend?: number;
  trendLabel?: string;
  icon?: React.ReactNode;
  className?: string;
  loading?: boolean;
}

const KPICard: React.FC<KPICardProps> = ({
  title,
  value,
  trend,
  trendLabel = '同比',
  icon,
  className,
  loading = false,
}) => {
  const getTrendColor = (trend: number | undefined) => {
    if (trend === undefined) return 'text-gray-500';
    if (trend > 0) return 'text-emerald-600';
    if (trend < 0) return 'text-rose-600';
    return 'text-gray-500';
  };

  const getTrendIcon = (trend: number | undefined) => {
    if (trend === undefined) return '→';
    if (trend > 0) return '↑';
    if (trend < 0) return '↓';
    return '→';
  };

  if (loading) {
    return (
      <Card className={cn('shadow-sm', className)}>
        <CardContent className="flex h-32 items-center justify-center">
          <div className="animate-spin rounded-full border-2 border-gray-200 border-t-blue-600 w-8 h-8"></div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={cn('shadow-sm transition-all hover:shadow-md', className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-600">{title}</CardTitle>
        {icon && (
          <div className="rounded-lg bg-gray-100 p-2 text-gray-600 dark:bg-gray-800 dark:text-gray-400">
            {icon}
          </div>
        )}
      </CardHeader>
      <CardContent>
        <div className="mb-2 flex items-baseline gap-2">
          <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {value}
          </span>
        </div>
        {trend !== undefined && (
          <p className={`text-xs ${getTrendColor(trend)} flex items-center gap-1`}>
            {getTrendIcon(trend)} {Math.abs(trend)}% {trendLabel}
          </p>
        )}
      </CardContent>
    </Card>
  );
};

export default KPICard;
