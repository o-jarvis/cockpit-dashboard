'use client';

import React from 'react';
import Link from 'next/link';

interface HeaderProps {
  title?: string;
  logo?: React.ReactNode;
  className?: string;
}

const Header: React.FC<HeaderProps> = ({ 
  title = '锋维智能', 
  logo,
  className = '' 
}) => {
  return (
    <header className={`flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200 ${className}`}>
      <div className="flex items-center gap-3">
        {logo || (
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">F</span>
          </div>
        )}
        <span className="text-xl font-semibold text-gray-900">{title}</span>
      </div>

      <nav className="flex items-center gap-6">
        <Link href="/" className="text-gray-600 hover:text-blue-600 hover:bg-gray-50 px-3 py-2 rounded-md transition-colors">
          首页
        </Link>
        <Link href="/income" className="text-gray-600 hover:text-blue-600 hover:bg-gray-50 px-3 py-2 rounded-md transition-colors">
          收入
        </Link>
        <Link href="/cost" className="text-gray-600 hover:text-blue-600 hover:bg-gray-50 px-3 py-2 rounded-md transition-colors">
          成本
        </Link>
        <Link href="/time" className="text-gray-600 hover:text-blue-600 hover:bg-gray-50 px-3 py-2 rounded-md transition-colors">
          时间
        </Link>
      </nav>

      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-medium">
          <span>今日日志</span>
        </button>
        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-300 transition-colors">
          <span className="text-gray-600 font-medium text-sm">锋</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
