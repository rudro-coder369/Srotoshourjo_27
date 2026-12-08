'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export interface NavItem {
  href: string;
  label: string;
  bnLabel: string;
}

export const NAV_ITEMS: NavItem[] = [
  { href: '/rag-day', label: 'Rag Day', bnLabel: 'র‍্যাগ ডে' },
  { href: '/after-party', label: 'After Party', bnLabel: 'আফটার পার্টি' },
  { href: '/students', label: 'Students', bnLabel: 'শিক্ষার্থী' },
  { href: '/sections', label: 'Sections', bnLabel: 'শাখাসমূহ' },
  { href: '/teachers', label: 'Teachers', bnLabel: 'শিক্ষকমণ্ডলী' },
  { href: '/stories', label: 'Stories', bnLabel: 'গল্প ও স্মৃতি' },
  { href: '/in-memoriam', label: 'In Memoriam', bnLabel: 'চিরস্মরণীয়' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const activeItem = NAV_ITEMS.find((item) => item.href === pathname);

  return (
    <header className="fixed top-4 sm:top-6 left-0 right-0 z-50 px-4 pointer-events-none">
      {/* ট্রান্সপারেন্ট ফ্লোটিং ডক */}
      <nav
        aria-label="Primary Navigation"
        className="mx-auto w-fit max-w-full flex items-center gap-1 rounded-full border border-white/15 bg-white/5 p-1.5 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.35)] pointer-events-auto"
      >
        {/* হোম আইকন বাটন */}
        <Link
          href="/"
          aria-label="3D Room Home"
          className={`flex items-center justify-center h-8 w-8 sm:h-9 sm:w-9 rounded-full transition-all duration-200 ${
            pathname === '/'
              ? 'bg-white text-black shadow-sm'
              : 'text-white/80 hover:text-white hover:bg-white/10'
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-4 w-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5.5v-6h-5v6H4a1 1 0 01-1-1v-9.5z"
            />
          </svg>
        </Link>

        <span className="h-4 w-px bg-white/15 mx-0.5" />

        {/* ডেস্কটপ ট্রান্সপারেন্ট লিংকসমূহ */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block rounded-full px-4 py-2 text-xs tracking-wider uppercase transition-all duration-200 ${
                    isActive
                      ? 'bg-white text-black font-semibold shadow-sm'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* মোবাইল ও ট্যাবলেট কম্প্যাক্ট টগল */}
        <div className="flex lg:hidden items-center">
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle Menu"
            className="flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-widest text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <span className="font-medium">
              {activeItem ? activeItem.label : 'Menu'}
            </span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className={`h-3.5 w-3.5 text-white/70 transition-transform duration-200 ${
                menuOpen ? 'rotate-180 text-white' : ''
              }`}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </nav>

      {/* মোবাইল ও ট্যাবলেট ট্রান্সপারেন্ট পপওভার */}
      {menuOpen && (
        <div className="lg:hidden mx-auto mt-2.5 w-full max-w-sm rounded-3xl border border-white/15 bg-black/45 p-2.5 backdrop-blur-xl shadow-[0_16px_48px_rgba(0,0,0,0.5)] pointer-events-auto">
          <ul className="grid grid-cols-1 gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all ${
                      isActive
                        ? 'bg-white text-black'
                        : 'text-white/85 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      {item.label}
                    </span>
                    <span
                      className={`text-xs ${
                        isActive ? 'text-neutral-700' : 'text-white/50'
                      }`}
                    >
                      {item.bnLabel}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}