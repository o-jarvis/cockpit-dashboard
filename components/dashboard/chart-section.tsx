import { Card } from '@/components/ui/card'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

const revenueData = [
  { month: '1月', revenue: 12000, expenses: 18000 },
  { month: '2月', revenue: 14500, expenses: 17500 },
  { month: '3月', revenue: 13200, expenses: 16000 },
  { month: '4月', revenue: 15800, expenses: 15000 },
  { month: '5月', revenue: 16700, expenses: 14500 },
  { month: '6月', revenue: 18200, expenses: 14000 },
]

export function ChartSection() {
  return (
    <div className="mt-8">
      <Card className="p-6">
        <h3 className="mb-6 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          收入与支出趋势
        </h3>
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" fontSize={12} axisLine={false} tickLine={false} />
              <YAxis stroke="#6b7280" fontSize={12} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb' }}
                itemStyle={{ color: '#374151' }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="revenue"
                name="收入"
                stroke="#10b981"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="expenses"
                name="支出"
                stroke="#f43f5e"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  )
}
