import { Card } from '@/components/ui/card'
import { ArrowUpRight, ArrowDownRight, DollarSign, TrendingUp, TrendingDown, Users } from 'lucide-react'

interface KPICardProps {
  title: string
  value: string
  change: string
  trend: 'up' | 'down' | 'neutral'
  icon: React.ElementType
}

function KPICard({ title, value, change, trend, icon: Icon }: KPICardProps) {
  const trendColor =
    trend === 'up'
      ? 'text-emerald-600 dark:text-emerald-400'
      : trend === 'down'
        ? 'text-rose-600 dark:text-rose-400'
        : 'text-zinc-500 dark:text-zinc-400'

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{title}</p>
          <h3 className="mt-2 text-3xl font-bold text-zinc-900 dark:text-zinc-50">{value}</h3>
        </div>
        <div className="rounded-full bg-zinc-100 p-3 dark:bg-zinc-800">
          <Icon className="h-6 w-6 text-zinc-600 dark:text-zinc-300" />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2">
        <Icon className={`h-4 w-4 ${trendColor}`} />
        <span className={`text-sm font-medium ${trendColor}`}>{change}</span>
        <span className="text-sm text-zinc-500 dark:text-zinc-400">相比上月</span>
      </div>
    </Card>
  )
}

export function KPICards() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      <KPICard
        title="月经常性收入 (MRR)"
        value="¥128,450"
        change="+12.5%"
        trend="up"
        icon={DollarSign}
      />
      <KPICard
        title="总成本"
        value="¥45,230"
        change="-2.3%"
        trend="down"
        icon={TrendingDown}
      />
      <KPICard
        title="客户数量"
        value="1,234"
        change="+8.1%"
        trend="up"
        icon={Users}
      />
    </div>
  )
}
