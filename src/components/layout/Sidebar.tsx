'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  href: string;
}

export interface SidebarProps {
  menuItems: MenuItem[];
  profile?: {
    name: string;
    email: string;
    avatar?: React.ReactNode;
  };
  className?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  menuItems, 
  profile,
  className = '' 
}) => {
  const pathname = usePathname();

  return (
    <aside className={`w-64 bg-gray-50 border-r border-gray-200 flex flex-col ${className}`}>
      {/* Logo 区域 */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">F</span>
          </div>
          <span className="text-xl font-semibold text-gray-900">锋维智能</span>
        </div>
      </div>

      {/* 菜单区域 */}
      <nav className="flex-1 py-4">
        <ul className="space-y-1 px-3">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-blue-600 text-white' 
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <span className={isActive ? 'text-white' : 'text-gray-500'}>
                    {item.icon}
                  </span>
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* 用户资料区域 */}
      {profile && (
        <div className="px-4 py-4 border-t border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-600 font-medium text-lg">
                {profile.name.charAt(0)}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {profile.name}
              </p>
              <p className="text-xs text-gray-500 truncate">
                {profile.email}
              </p>
            </div>
          </div>
          <div className="mt-3 space-y-1">
            <Link href="/settings" className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
              <span>⚙️</span>
              <span>设置</span>
            </Link>
            <Link href="/help" className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
              <span>❓</span>
              <span>帮助</span>
            </Link>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
