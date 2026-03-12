'use client'

import { useState } from 'react'
import { 
  LayoutDashboard, 
  BarChart3, 
  Users, 
  Settings, 
  CreditCard, 
  FileText,
  Bell,
  Menu,
  X
} from 'lucide-react'
import Link from 'next/link'

const navItems = [
  { title: '仪表盘', icon: LayoutDashboard, href: '/' },
  { title: '报表', icon: BarChart3, href: '/reports' },
  { title: '客户', icon: Users, href: '/customers' },
  { title: '订单', icon: CreditCard, href: '/orders' },
  { title: '文档', icon: FileText, href: '/docs' },
]

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleSidebar = () => setIsOpen(!isOpen)
  const closeSidebar = () => setIsOpen(false)

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={toggleSidebar}
        className="fixed left-4 top-4 z-50 rounded-lg bg-white p-2 shadow-md md:hidden dark:bg-zinc-900"
        aria-label="Toggle menu"
      >
        {isOpen ? (
          <X className="h-5 w-5 text-zinc-600 dark:text-zinc-400" />
        ) : (
          <Menu className="h-5 w-5 text-zinc-600 dark:text-zinc-400" />
        )}
      </button>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-40 h-full w-64 transform border-r border-zinc-200 bg-white transition-transform duration-300 ease-in-out md:static md:translate-x-0 dark:border-zinc-800 dark:bg-zinc-950 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo / Brand */}
        <div className="flex h-16 items-center border-b border-zinc-200 px-4 dark:border-zinc-800">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500">
            <LayoutDashboard className="h-5 w-5 text-white" />
          </div>
          <span className="ml-3 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            锋维智能
          </span>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              onClick={closeSidebar}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
            >
              <item.icon className="h-5 w-5" />
              {item.title}
            </Link>
          ))}
        </nav>

        {/* User Profile */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex items-center gap-3 rounded-lg p-2 hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white font-medium">
              锋
            </div>
            <div className="flex-1 min-w-0">
              <p className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-50">
                管理员
              </p>
              <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                admin@fengwei.ai
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
