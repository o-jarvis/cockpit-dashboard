import { 
  LayoutDashboard, 
  BarChart3, 
  Users, 
  Settings, 
  CreditCard, 
  FileText,
  Bell,
  Menu
} from 'lucide-react'
import Link from 'next/link'

const navItems = [
  {
    title: '仪表盘',
    icon: LayoutDashboard,
    href: '/',
  },
  {
    title: '报表',
    icon: BarChart3,
    href: '/reports',
  },
  {
    title: '客户',
    icon: Users,
    href: '/customers',
  },
  {
    title: '订单',
    icon: CreditCard,
    href: '/orders',
  },
  {
    title: '文档',
    icon: FileText,
    href: '/docs',
  },
]

export function Sidebar() {
  return (
    <aside className="w-64 border-r border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950 hidden md:block">
      <div className="flex h-16 items-center px-4 border-b border-zinc-200 dark:border-zinc-800">
        <Menu className="h-6 w-6 text-zinc-600 dark:text-zinc-400" />
        <span className="ml-2 text-sm font-medium text-zinc-900 dark:text-zinc-50">
          菜单
        </span>
      </div>
      <nav className="p-4 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
          >
            <item.icon className="h-5 w-5" />
            {item.title}
          </Link>
        ))}
      </nav>
      <div className="mt-auto p-4 border-t border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-3 rounded-lg p-2">
          <div className="h-8 w-8 rounded-full bg-zinc-200 dark:bg-zinc-700" />
          <div className="flex-1 overflow-hidden">
            <p className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-50">
              锋维智能
            </p>
            <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
              admin@example.com
            </p>
          </div>
        </div>
      </div>
    </aside>
  )
}
