'use client'

import { Header } from '@/components/layout/header'
import { Sidebar } from '@/components/layout/sidebar'
import { Footer } from '@/components/layout/footer'
import { RevenueCard, RevenueTable, RevenueTrendChart, AddRevenueDialog } from '@/components/dashboard'
import { formatCurrency } from '@/lib/format'
import { useState, useEffect } from 'react'
import '@/app/globals.css'

interface Revenue {
  id: string
  amount: number
  date: string
  category: string
  source: string
  createdAt: string
}

interface RevenueStats {
  total: number
  trend: Array<{ month: string; revenue: number }>
  categories: Array<{ category: string; total: number; count: number }>
  recentRevenues: Revenue[]
}

export default function DashboardPage() {
  const [revenues, setRevenues] = useState<Revenue[]>([])
  const [stats, setStats] = useState<RevenueStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchRevenues()
    fetchStats()
  }, [])

  const fetchRevenues = async () => {
    try {
      const response = await fetch('/api/revenue')
      const data = await response.json()
      setRevenues(data.data || [])
    } catch (err) {
      setError('Failed to fetch revenues')
    }
  }

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/revenue/stats')
      const data = await response.json()
      setStats(data.data)
    } catch (err) {
      console.error('Failed to fetch stats:', err)
    }
  }

  const handleAddRevenue = async (data: any) => {
    try {
      const response = await fetch('/api/revenue', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: data.amount,
          date: data.date,
          category: data.category,
          source: data.source,
        }),
      })
      
      if (response.ok) {
        await fetchRevenues()
        await fetchStats()
      }
    } catch (err) {
      setError('Failed to add revenue')
    }
  }

  const handleDeleteRevenue = async (id: string) => {
    if (!confirm('确定要删除这条收入记录吗？')) return
    
    try {
      const response = await fetch(`/api/revenue?id=${id}`, {
        method: 'DELETE',
      })
      
      if (response.ok) {
        await fetchRevenues()
        await fetchStats()
      }
    } catch (err) {
      setError('Failed to delete revenue')
    }
  }

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="mx-auto max-w-6xl">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                仪表盘
              </h1>
              <AddRevenueDialog onAdd={handleAddRevenue} />
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-4 rounded-md bg-red-50 p-4 dark:bg-red-900/20">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg
                      className="h-5 w-5 text-red-400"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-red-800 dark:text-red-200">
                      注意
                    </h3>
                    <div className="mt-2 text-sm text-red-700 dark:text-red-300">
                      <p>{error}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* KPI Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
              {stats && (
                <>
                  <RevenueCard
                    title="总收益"
                    value={stats.total}
                    description="所有收入的总计"
                  />
                  <RevenueCard
                    title="平均收入"
                    value={stats.total / (stats.categories.length || 1)}
                    description="每次交易的平均金额"
                  />
                  <RevenueCard
                    title="交易次数"
                    value={stats.categories.reduce((acc, cat) => acc + cat.count, 0)}
                    description="总收入笔数"
                  />
                  <RevenueCard
                    title="主要分类"
                    value={stats.categories.length || 0}
                    description="收入分类数量"
                  />
                </>
              )}
            </div>

            {/* Revenue Trend Chart */}
            {stats && <RevenueTrendChart data={stats.trend || []} />}

            {/* Revenue Table */}
            <div className="mt-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                  最近收入
                </h2>
              </div>
              <RevenueTable
                revenues={revenues}
                onDelete={handleDeleteRevenue}
              />
            </div>

            {/* Category Breakdown */}
            {stats && stats.categories.length > 0 && (
              <div className="mt-8">
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
                  收入分类
                </h2>
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {stats.categories.map((category) => (
                    <div
                      key={category.category}
                      className="flex items-center justify-between rounded-lg border bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"
                    >
                      <div>
                        <p className="font-medium">{category.category}</p>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400">
                          {category.count} 笔交易
                        </p>
                      </div>
                      <p className="font-bold text-green-600">
                        {formatCurrency(category.total)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
      <Footer />
    </div>
  )
}
