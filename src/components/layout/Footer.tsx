'use client';

import Link from 'next/link';
import React from 'react';

interface FooterProps {
  copyright?: string;
  links?: Array<{ label: string; href: string }>;
  className?: string;
}

const Footer: React.FC<FooterProps> = ({
  copyright = '© 2024 锋维智能. All rights reserved.',
  links = [],
  className = '',
}) => {
  return (
    <footer
      className={`border-t border-gray-200 bg-white px-6 py-4 ${className}`}
    >
      <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
        <div className="text-center text-sm text-gray-500 md:text-left">
          {copyright}
        </div>

        {links.length > 0 && (
          <div className="flex items-center gap-6">
            {links.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className="text-sm text-gray-500 transition-colors hover:text-blue-600"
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
