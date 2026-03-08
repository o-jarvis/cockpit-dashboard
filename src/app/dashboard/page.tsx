'use client';

import React, { useState, useEffect, useMemo } from 'react';

import KPICard from '@/components/dashboard/KPICard';
import RevenueChart from '@/components/dashboard/RevenueChart';
import DashboardLayout from '@/components/dashboard/DashboardLayout';

// Mock data for demo purposes
const generateMockRevenueData = (days: number = 30) => {
  const data = [];
  const today = new Date();
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = `${date.getMonth() + 1}/${date.getDate()}`;
    
    // Generate somewhat realistic revenue data with weekly patterns
    const dayOfWeek = date.getDay();
    const baseRevenue = 500 + Math.random() * 1000;
    const weekendMultiplier = dayOfWeek === 0 || dayOfWeek === 6 ? 0.6 : 1.2;
    
    data.push({
      name: dateStr,
      revenue: Math.round(baseRevenue * weekendMultiplier * 100) / 100,
      cost: Math.round((baseRevenue * 0.4 + Math.random() * 200) * 100) / 100,
      profit: Math.round((baseRevenue * 0.6 - Math.random() * 200) * 100) / 100,
    });
  }
  
  return data;
};

const generateMockTwelveMonthData = () => {
  const data = [];
  const today = new Date();
  
  for (let i = 11; i >= 0; i--) {
    const date = new Date(today);
    date.setMonth(date.getMonth() - i);
    const monthStr = `${date.getMonth() + 1}月`;
    
    data.push({
      name: monthStr,
      revenue: Math.round((5000 + Math.random() * 8000 + i * 200) * 100) / 100,
      cost: Math.round((2000 + Math.random() * 1500 + i * 100) * 100) / 100,
      profit: Math.round((3000 + Math.random() * 6000 + i * 100) * 100) / 100,
    });
  }
  
  return data;
};

const DashboardPage: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [revenueData, setRevenueData] = useState<any[]>([]);
  const [twelveMonthData, setTwelveMonthData] = useState<any[]>([]);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  // Simulate data fetching
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 800));
      
      setRevenueData(generateMockRevenueData(30));
      setTwelveMonthData(generateMockTwelveMonthData());
      setLastUpdated(new Date());
      setLoading(false);
    };
    
    fetchData();
  }, []);

  // Calculate KPIs from latest data
  const currentMonthKPIs = useMemo(() => {
    if (twelveMonthData.length === 0) return null;
    
    const lastMonth = twelveMonthData[twelveMonthData.length - 2];
    const currentMonth = twelveMonthData[twelveMonthData.length - 1];
    
    return {
      mrr: {
        value: currentMonth.revenue,
        trend: lastMonth.revenue > 0 
          ? ((currentMonth.revenue - lastMonth.revenue) / lastMonth.revenue) * 100 
          : 0,
      },
      cost: {
        value: currentMonth.cost,
        trend: lastMonth.cost > 0 
          ? ((currentMonth.cost - lastMonth.cost) / lastMonth.cost) * 100 
          : 0,
      },
      profit: {
        value: currentMonth.profit,
        trend: lastMonth.profit > 0 
          ? ((currentMonth.profit - lastMonth.profit) / lastMonth.profit) * 100 
          : 0,
      },
    };
  }, [twelveMonthData]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('zh-CN', {
      style: 'currency',
      currency: 'CNY',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long',
    });
  };

  return (
    <DashboardLayout>
      {/* Welcome Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            👋 早上好，锋哥！
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            {formatDate(new Date())}
          </p>
        </div>
        
        <div className="flex items-center gap-3 text-sm text-gray-500">
          <span>最后更新: {lastUpdated.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}</span>
          <button 
            onClick={() => {
              setLoading(true);
              setLastUpdated(new Date());
              setTimeout(() => {
                setRevenueData(generateMockRevenueData(30));
                setTwelveMonthData(generateMockTwelveMonthData());
                setLoading(false);
              }, 500);
            }}
            className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-blue-700"
          >
            刷新数据
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          <>
            <KPICard title="本月收入" value={0} loading={true} />
            <KPICard title="本月成本" value={0} loading={true} />
            <KPICard title="本月利润" value={0} loading={true} />
          </>
        ) : currentMonthKPIs ? (
          <>
            <KPICard
              title="本月收入 (MRR)"
              value={formatCurrency(currentMonthKPIs.mrr.value)}
              trend={currentMonthKPIs.mrr.trend}
              trendLabel="环比"
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <line x1="12" y1="1" x2="12" y2="23"></line>
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                </svg>
              }
            />
            <KPICard
              title="本月成本"
              value={formatCurrency(currentMonthKPIs.cost.value)}
              trend={currentMonthKPIs.cost.trend}
              trendLabel="环比"
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <rect x="2" y="5" width="20" height="14" rx="2"></rect>
                  <line x1="2" y1="10" x2="22" y2="10"></line>
                </svg>
              }
            />
            <KPICard
              title="本月利润"
              value={formatCurrency(currentMonthKPIs.profit.value)}
              trend={currentMonthKPIs.profit.trend}
              trendLabel="环比"
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="12" y1="18" x2="12" y2="12"></line>
                  <line x1="9" y1="15" x2="15" y2="15"></line>
                </svg>
              }
            />
          </>
        ) : null}
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Revenue Trend Chart */}
        <div className="lg:col-span-2">
          <RevenueChart
            title="近30天收入趋势"
            data={loading ? [] : revenueData}
            loading={loading}
            showCost={true}
            showProfit={true}
          />
        </div>

        {/* Secondary Chart - Monthly Comparison */}
        <div className="lg:col-span-1">
          {loading ? (
            <div className="h-full rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex h-64 items-center justify-center">
                <div className="animate-spin rounded-full border-2 border-gray-200 border-t-blue-600 w-8 h-8"></div>
              </div>
            </div>
          ) : twelveMonthData.length > 0 ? (
            <div className="h-full rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-sm font-semibold text-gray-900">12个月收入趋势</h3>
              <RevenueChart
                title=""
                data={twelveMonthData}
                height={250}
                showCost={true}
                showProfit={true}
              />
            </div>
          ) : null}
        </div>
      </div>

      {/* Recent Transactions Table */}
      <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 bg-gray-50 px-6 py-4">
          <h3 className="text-lg font-semibold text-gray-900">最近交易记录</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-6 py-3 font-medium">日期</th>
                <th className="px-6 py-3 font-medium">客户</th>
                <th className="px-6 py-3 font-medium">项目</th>
                <th className="px-6 py-3 font-medium">金额</th>
                <th className="px-6 py-3 font-medium">状态</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                    加载中...
                  </td>
                </tr>
              ) : (
                [
                  { date: '03-08', customer: '客户A', project: '产品开发', amount: 2999, status: '已完成', statusColor: 'bg-emerald-100 text-emerald-700' },
                  { date: '03-07', customer: '客户B', project: '技术咨询', amount: 1999, status: '进行中', statusColor: 'bg-blue-100 text-blue-700' },
                  { date: '03-06', customer: '客户C', project: '内容创作', amount: 1499, status: '已完成', statusColor: 'bg-emerald-100 text-emerald-700' },
                  { date: '03-05', customer: '客户D', project: '产品开发', amount: 3499, status: '待收款', statusColor: 'bg-amber-100 text-amber-700' },
                  { date: '03-04', customer: '客户E', project: '技术咨询', amount: 2299, status: '已完成', statusColor: 'bg-emerald-100 text-emerald-700' },
                ].map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">{row.date}</td>
                    <td className="px-6 py-4 text-gray-600">{row.customer}</td>
                    <td className="px-6 py-4 text-gray-600">{row.project}</td>
                    <td className="px-6 py-4 font-medium text-gray-900">¥{row.amount}</td>
                    <td className="px-6 py-4">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${row.statusColor}`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DashboardPage;
