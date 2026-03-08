'use client';

import Link from 'next/link';
import React from 'react';

interface HeaderProps {
  title?: string;
  logo?: React.ReactNode;
  className?: string;
}

const Header: React.FC<HeaderProps> = ({
  title = '锋维智能',
  logo,
  className = '',
}) => {
  return (
    <header
      className={`flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4 ${className}`}
    >
      <div className="flex items-center gap-3">
        {logo || (
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
            <span className="text-lg font-bold text-white">F</span>
          </div>
        )}
        <span className="text-xl font-semibold text-gray-900">{title}</span>
      </div>

      <nav className="flex items-center gap-6">
        <Link
          href="/"
          className="rounded-md px-3 py-2 text-gray-600 transition-colors hover:bg-gray-50 hover:text-blue-600"
        >
          首页
        </Link>
        <Link
          href="/income"
          className="rounded-md px-3 py-2 text-gray-600 transition-colors hover:bg-gray-50 hover:text-blue-600"
        >
          收入
        </Link>
        <Link
          href="/cost"
          className="rounded-md px-3 py-2 text-gray-600 transition-colors hover:bg-gray-50 hover:text-blue-600"
        >
          成本
        </Link>
        <Link
          href="/time"
          className="rounded-md px-3 py-2 text-gray-600 transition-colors hover:bg-gray-50 hover:text-blue-600"
        >
          时间
        </Link>
      </nav>

      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700">
          <span>今日日志</span>
        </button>
        <div className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-gray-200 transition-colors hover:bg-gray-300">
          <span className="text-sm font-medium text-gray-600">锋</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
