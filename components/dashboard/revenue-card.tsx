'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { formatCurrency, calculatePercentageChange } from '@/lib/format'
import { ArrowDown, ArrowUp, DollarSign } from 'lucide-react'

interface RevenueCardProps {
  title: string
  value: number
  trend?: {
    value: number
    isPositive: boolean
  }
  description?: string
}

export function RevenueCard({ title, value, trend, description }: RevenueCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <DollarSign className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{formatCurrency(value)}</div>
        {trend && (
          <p className="text-xs text-muted-foreground mt-1">
            {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}% from last month
          </p>
        )}
        {description && <CardDescription className="mt-2">{description}</CardDescription>}
      </CardContent>
    </Card>
  )
}

export { formatCurrency, calculatePercentageChange }
