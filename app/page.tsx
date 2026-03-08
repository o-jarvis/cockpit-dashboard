import { Header } from '@/components/layout/header'
import { Sidebar } from '@/components/layout/sidebar'
import { Footer } from '@/components/layout/footer'
import { KPICards } from '@/components/dashboard/kpi-cards'
import { ChartSection } from '@/components/dashboard/chart-section'
import '@/app/globals.css'

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="mx-auto max-w-6xl">
            <h1 className="mb-6 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              仪表盘
            </h1>
            <KPICards />
            <ChartSection />
          </div>
        </main>
      </div>
      <Footer />
    </div>
  )
}
