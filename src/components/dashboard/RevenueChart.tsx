'use client';

import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface RevenueData {
  name: string;
  revenue: number;
  cost?: number;
  profit?: number;
}

interface RevenueChartProps {
  data: RevenueData[];
  title?: string;
  height?: number;
  className?: string;
  loading?: boolean;
  showCost?: boolean;
  showProfit?: boolean;
}

const RevenueChart: React.FC<RevenueChartProps> = ({
  data,
  title = '收入趋势',
  height = 300,
  className,
  loading = false,
  showCost = false,
  showProfit = false,
}) => {
  if (loading) {
    return (
      <Card className={cn('shadow-sm', className)}>
        <CardContent className="flex h-64 items-center justify-center">
          <div className="animate-spin rounded-full border-2 border-gray-200 border-t-blue-600 w-8 h-8"></div>
        </CardContent>
      </Card>
    );
  }

  if (!data || data.length === 0) {
    return (
      <Card className={cn('shadow-sm', className)}>
        <CardContent className="flex h-64 items-center justify-center text-gray-500">
          暂无数据
        </CardContent>
      </Card>
    );
  }

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-lg border border-gray-200 bg-white p-3 shadow-lg">
          <p className="text-sm font-medium text-gray-900">{label}</p>
          <p className="text-sm text-blue-600">
            收入: ¥{payload.find((p: any) => p.name === 'revenue')?.value?.toLocaleString() || 0}
          </p>
          {showCost && (
            <p className="text-sm text-rose-600">
              成本: ¥{payload.find((p: any) => p.name === 'cost')?.value?.toLocaleString() || 0}
            </p>
          )}
          {showProfit && (
            <p className="text-sm text-emerald-600">
              利润: ¥{payload.find((p: any) => p.name === 'profit')?.value?.toLocaleString() || 0}
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <Card className={cn('shadow-sm', className)}>
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-900">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={height}>
          <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 50 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6b7280', fontSize: 12 }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6b7280', fontSize: 12 }}
              tickFormatter={(value) => `¥${value.toLocaleString()}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="revenue"
              name="收入"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ r: 4, fill: '#3b82f6' }}
              activeDot={{ r: 6 }}
            />
            {showCost && (
              <Line
                type="monotone"
                dataKey="cost"
                name="成本"
                stroke="#f43f5e"
                strokeWidth={2}
                dot={{ r: 4, fill: '#f43f5e' }}
              />
            )}
            {showProfit && (
              <Line
                type="monotone"
                dataKey="profit"
                name="利润"
                stroke="#10b981"
                strokeWidth={2}
                dot={{ r: 4, fill: '#10b981' }}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default RevenueChart;
