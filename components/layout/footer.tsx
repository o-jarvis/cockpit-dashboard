export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-zinc-200 bg-white py-4 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="container mx-auto flex flex-col items-center justify-between gap-2 px-4 sm:flex-row">
        <p className="text-center text-xs text-zinc-500 dark:text-zinc-400 sm:text-sm">
          © {currentYear} 锋维智能. 保留所有权利。
        </p>
        <div className="flex items-center gap-4">
          <a 
            href="#" 
            className="text-xs text-zinc-500 transition-colors hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300 sm:text-sm"
          >
            帮助中心
          </a>
          <a 
            href="#" 
            className="text-xs text-zinc-500 transition-colors hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300 sm:text-sm"
          >
            隐私政策
          </a>
          <a 
            href="#" 
            className="text-xs text-zinc-500 transition-colors hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300 sm:text-sm"
          >
            联系我们
          </a>
        </div>
      </div>
    </footer>
  )
}
