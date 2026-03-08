import { Bell, Search, User } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export function Header() {
  return (
    <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
            dashboard-mvp
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              placeholder="搜索..."
              className="h-9 w-64 rounded-full border border-zinc-200 bg-zinc-50 pl-10 pr-4 text-sm outline-none focus:border-zinc-300 focus:ring-1 focus:ring-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-zinc-700 dark:focus:ring-zinc-700"
            />
          </div>
          <button className="rounded-full p-2 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800">
            <Bell className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-3 rounded-full pl-2 pr-1 hover:bg-zinc-100 dark:hover:bg-zinc-800">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-200 dark:bg-zinc-700">
              <User className="h-4 w-4 text-zinc-600 dark:text-zinc-300" />
            </div>
            <span className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
              用户
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}
