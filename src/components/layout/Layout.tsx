'use client';

import React from 'react';

import Footer from './Footer';
import Header from './Header';
import Sidebar, { MenuItem } from './Sidebar';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  logo?: React.ReactNode;
  headerClassName?: string;
  sidebarClassName?: string;
  mainClassName?: string;
  footerClassName?: string;
}

const DEFAULT_MENU_ITEMS: MenuItem[] = [
  {
    id: 'home',
    label: '首页',
    icon: <span>🏠</span>,
    href: '/',
  },
  {
    id: 'income',
    label: '收入',
    icon: <span>💰</span>,
    href: '/income',
  },
  {
    id: 'cost',
    label: '成本',
    icon: <span>💸</span>,
    href: '/cost',
  },
  {
    id: 'time',
    label: '时间',
    icon: <span>⏰</span>,
    href: '/time',
  },
  {
    id: 'reports',
    label: '报表',
    icon: <span>📊</span>,
    href: '/reports',
  },
  {
    id: 'goals',
    label: '目标',
    icon: <span>🎯</span>,
    href: '/goals',
  },
];

const Layout: React.FC<LayoutProps> = ({
  children,
  title = '锋维智能',
  logo,
  headerClassName = '',
  sidebarClassName = '',
  mainClassName = '',
  footerClassName = '',
}) => {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      {/* Header */}
      <Header title={title} logo={logo} className={headerClassName} />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          menuItems={DEFAULT_MENU_ITEMS}
          profile={{
            name: '锋哥',
            email: 'feng@fengweisoft.com',
          }}
          className={sidebarClassName}
        />

        {/* Main Content */}
        <main className={`flex-1 overflow-y-auto ${mainClassName}`}>
          <div className="mx-auto max-w-[1600px] px-6 py-6">{children}</div>
        </main>
      </div>

      {/* Footer */}
      <Footer
        copyright="© 2024 锋维智能. All rights reserved."
        links={[]}
        className={footerClassName}
      />
    </div>
  );
};

export default Layout;
