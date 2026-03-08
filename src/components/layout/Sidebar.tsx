'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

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
  className = '',
}) => {
  const pathname = usePathname();

  return (
    <aside
      className={`flex w-64 flex-col border-r border-gray-200 bg-gray-50 ${className}`}
    >
      {/* Logo 区域 */}
      <div className="border-b border-gray-200 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
            <span className="text-lg font-bold text-white">F</span>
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
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors ${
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
        <div className="border-t border-gray-200 px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
              <span className="text-lg font-medium text-blue-600">
                {profile.name.charAt(0)}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-gray-900">
                {profile.name}
              </p>
              <p className="truncate text-xs text-gray-500">{profile.email}</p>
            </div>
          </div>
          <div className="mt-3 space-y-1">
            <Link
              href="/settings"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900"
            >
              <span>⚙️</span>
              <span>设置</span>
            </Link>
            <Link
              href="/help"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900"
            >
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
