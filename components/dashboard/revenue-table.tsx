'use client'

import { formatCurrency } from '@/lib/format'

interface RevenueTableProps {
  revenues: Array<{
    id: string
    amount: number
    date: string
    category: string
    source: string
    createdAt: string
  }>
  onEdit?: (revenue: any) => void
  onDelete?: (id: string) => void
}

export function RevenueTable({ revenues, onEdit, onDelete }: RevenueTableProps) {
  return (
    <div className="w-full overflow-auto">
      <table className="w-full caption-bottom text-sm">
        <thead className="[&_tr]:border-b">
          <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
            <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pl-3">
              日期
            </th>
            <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pl-3">
              分类
            </th>
            <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pl-3">
              来源
            </th>
            <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-3">
              金额
            </th>
            <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-3">
              操作
            </th>
          </tr>
        </thead>
        <tbody className="[&_tr:last-child]:border-0">
          {revenues.map((revenue) => (
            <tr key={revenue.id} className="border-b transition-colors hover:bg-muted/50">
              <td className="p-4 align-middle font-medium">
                {revenue.date}
              </td>
              <td className="p-4 align-middle">
                <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
                  {revenue.category}
                </span>
              </td>
              <td className="p-4 align-middle text-muted-foreground">
                {revenue.source}
              </td>
              <td className="p-4 align-middle text-right font-medium text-green-600">
                {formatCurrency(revenue.amount)}
              </td>
              <td className="p-4 align-middle text-right">
                <div className="flex items-center justify-end gap-2">
                  {onEdit && (
                    <Button variant="ghost" size="sm" onClick={() => onEdit(revenue)}>
                      编辑
                    </Button>
                  )}
                  {onDelete && (
                    <Button variant="destructive" size="sm" onClick={() => onDelete(revenue.id)}>
                      删除
                    </Button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
