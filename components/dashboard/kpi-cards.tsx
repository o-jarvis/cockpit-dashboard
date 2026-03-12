'use client'

import { Card, CardContent } from '@/components/ui/card'
import { ArrowUpRight, ArrowDownRight, DollarSign, TrendingUp, TrendingDown, Users, Loader2 } from 'lucide-react'
import { useState, useEffect } from 'react'

interface KPICardProps {
  title: string
  value: string
  change: string
  trend: 'up' | 'down' | 'neutral'
  icon: React.ElementType
  isLoading?: boolean
}

function KPICard({ title, value, change, trend, icon: Icon, isLoading }: KPICardProps) {
  const trendConfig = {
    up: {
      color: 'text-emerald-600 dark:text-emerald-400',
      bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
      Icon: ArrowUpRight,
    },
    down: {
      color: 'text-rose-600 dark:text-rose-400',
      bgColor: 'bg-rose-50 dark:bg-rose-950/30',
      Icon: ArrowDownRight,
    },
    neutral: {
      color: 'text-zinc-500 dark:text-zinc-400',
      bgColor: 'bg-zinc-100 dark:bg-zinc-800',
      Icon: TrendingUp,
    },
  }

  const config = trendConfig[trend]
  const TrendIcon = config.Icon

  if (isLoading) {
    return (
      <Card className="overflow-hidden border-zinc-200 dark:border-zinc-800">
        <CardContent className="p-6">
          <div className="flex animate-pulse items-center justify-between">
            <div className="space-y-3">
              <div className="h-4 w-24 rounded bg-zinc-200 dark:bg-zinc-700" />
              <div className="h-8 w-32 rounded bg-zinc-200 dark:bg-zinc-700" />
            </div>
            <div className="h-12 w-12 rounded-full bg-zinc-200 dark:bg-zinc-700" />
          </div>
          <div className="mt-4 flex items-center gap-2">
            <div className="h-4 w-16 rounded bg-zinc-200 dark:bg-zinc-700" />
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="group overflow-hidden border-zinc-200 transition-all duration-200 hover:shadow-md hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700">
      <CardContent className="p-4 sm:p-6">
        <div className="flex items-start justify-between">
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400 sm:text-sm">
              {title}
            </p>
            <h3 className="mt-1 text-xl font-bold text-zinc-900 dark:text-zinc-50 sm:text-2xl lg:text-3xl">
              {value}
            </h3>
          </div>
          <div className={`ml-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${config.bgColor} transition-transform duration-200 group-hover:scale-110 sm:h-12 sm:w-12`}>
            <Icon className={`h-5 w-5 ${config.color} sm:h-6 sm:w-6`} />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2">
          <div className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${config.bgColor} ${config.color}`}>
            <TrendIcon className="h-3 w-3" />
            <span>{change}</span>
          </div>
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            相比上月
          </span>
        </div>
      </CardContent>
    </Card>
  )
}

export function KPICards() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => setIsLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  const kpiData = [
    {
      title: '月经常性收入 (MRR)',
      value: '¥128,450',
      change: '+12.5%',
      trend: 'up' as const,
      icon: DollarSign,
    },
    {
      title: '总成本',
      value: '¥45,230',
      change: '-2.3%',
      trend: 'down' as const,
      icon: TrendingDown,
    },
    {
      title: '客户数量',
      value: '1,234',
      change: '+8.1%',
      trend: 'up' as const,
      icon: Users,
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {kpiData.map((kpi) => (
        <KPICard
          key={kpi.title}
          {...kpi}
          isLoading={isLoading}
        />
      ))}
    </div>
  )
}
