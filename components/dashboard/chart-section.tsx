'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts'
import { useState, useEffect } from 'react'
import { TrendingUp, Loader2, AlertCircle } from 'lucide-react'

const revenueData = [
  { month: '1月', revenue: 12000, expenses: 18000 },
  { month: '2月', revenue: 14500, expenses: 17500 },
  { month: '3月', revenue: 13200, expenses: 16000 },
  { month: '4月', revenue: 15800, expenses: 15000 },
  { month: '5月', revenue: 16700, expenses: 14500 },
  { month: '6月', revenue: 18200, expenses: 14000 },
]

interface ChartSectionProps {
  isEmpty?: boolean
}

export function ChartSection({ isEmpty = false }: ChartSectionProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  // Loading State
  if (isLoading) {
    return (
      <Card className="border-zinc-200 dark:border-zinc-800">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base font-semibold text-zinc-900 dark:text-zinc-50 sm:text-lg">
            <TrendingUp className="h-5 w-5 text-blue-500" />
            收入与支出趋势
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex h-[250px] items-center justify-center sm:h-[300px] md:h-[400px]">
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
              <p className="text-sm text-zinc-500 dark:text-zinc-400">加载数据中...⏳</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Error State
  if (hasError) {
    return (
      <Card className="border-zinc-200 dark:border-zinc-800">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base font-semibold text-zinc-900 dark:text-zinc-50 sm:text-lg">
            <TrendingUp className="h-5 w-5 text-blue-500" />
            收入与支出趋势
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex h-[250px] flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-zinc-300 bg-zinc-50 sm:h-[300px] md:h-[400px] dark:border-zinc-700 dark:bg-zinc-900/50">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 dark:bg-red-950/30">
              <AlertCircle className="h-6 w-6 text-red-500" />
            </div>
            <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              数据加载失败
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              请稍后重试或联系管理员
            </p>
            <button 
              onClick={() => window.location.reload()}
              className="mt-2 rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-600"
            >
              重试
            </button>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Empty State
  if (isEmpty) {
    return (
      <Card className="border-zinc-200 dark:border-zinc-800">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base font-semibold text-zinc-900 dark:text-zinc-50 sm:text-lg">
            <TrendingUp className="h-5 w-5 text-blue-500" />
            收入与支出趋势
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex h-[250px] flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-zinc-300 bg-zinc-50 sm:h-[300px] md:h-[400px] dark:border-zinc-700 dark:bg-zinc-900/50">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800">
              <TrendingUp className="h-6 w-6 text-zinc-400" />
            </div>
            <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              暂无数据
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              添加数据后将在此处显示图表
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Chart Content
  return (
    <Card className="border-zinc-200 dark:border-zinc-800">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base font-semibold text-zinc-900 dark:text-zinc-50 sm:text-lg">
          <TrendingUp className="h-5 w-5 text-blue-500" />
          收入与支出趋势
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[250px] w-full sm:h-[300px] md:h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
              <XAxis 
                dataKey="month" 
                stroke="#9ca3af" 
                fontSize={12} 
                axisLine={false} 
                tickLine={false}
                dy={10}
              />
              <YAxis 
                stroke="#9ca3af" 
                fontSize={12} 
                axisLine={false} 
                tickLine={false}
                tickFormatter={(value) => `¥${value/1000}k`}
              />
              <Tooltip
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }}
                itemStyle={{ color: '#374151' }}
                formatter={(value: any) => [`¥${Number(value).toLocaleString()}`, '']}
              />
              <Legend 
                wrapperStyle={{ paddingTop: '20px' }}
                iconType="circle"
              />
              <Area
                type="monotone"
                dataKey="revenue"
                name="收入"
                stroke="#10b981"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorRevenue)"
              />
              <Area
                type="monotone"
                dataKey="expenses"
                name="支出"
                stroke="#f43f5e"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorExpenses)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
