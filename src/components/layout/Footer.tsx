'use client';

import React from 'react';
import Link from 'next/link';

interface FooterProps {
  copyright?: string;
  links?: Array<{ label: string; href: string }>;
  className?: string;
}

const Footer: React.FC<FooterProps> = ({ 
  copyright = '© 2024 锋维智能. All rights reserved.',
  links = [],
  className = '' 
}) => {
  return (
    <footer className={`bg-white border-t border-gray-200 py-4 px-6 ${className}`}>
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-gray-500 text-center md:text-left">
          {copyright}
        </div>

        {links.length > 0 && (
          <div className="flex items-center gap-6">
            {links.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className="text-sm text-gray-500 hover:text-blue-600 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </footer>
  );
};

export default Footer;
