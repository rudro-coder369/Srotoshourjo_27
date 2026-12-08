import React from 'react';
import Link from 'next/link';
import Navbar from './Navbar';
import { NAV_ITEMS } from '@/constants/navigation';

interface PageShellProps {
  chapterNumber: string;
  title: string;
  bnTitle: string;
  subtitle: string;
  currentHref: string;
  children: React.ReactNode;
}

export default function PageShell({
  chapterNumber,
  title,
  bnTitle,
  subtitle,
  currentHref,
  children,
}: PageShellProps) {
  const currentIndex = NAV_ITEMS.findIndex((item) => item.href === currentHref);
  const prevPage = currentIndex > 0 ? NAV_ITEMS[currentIndex - 1] : null;
  const nextPage =
    currentIndex >= 0 && currentIndex < NAV_ITEMS.length - 1
      ? NAV_ITEMS[currentIndex + 1]
      : null;

  return (
    <div className="min-h-screen bg-[#050608] text-neutral-100 pb-24 lg:pb-16">
      <Navbar />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 pt-24 sm:pt-32">
        <header className="border-b border-white/10 pb-6 sm:pb-8">
          <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-neutral-500">
            <span>CHAPTER {chapterNumber}</span>
            <Link href="/" className="hover:text-white transition-colors">
              ← Back to 3D Notebook
            </Link>
          </div>

          <h1 className="mt-3 font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white">
            {title} <span className="text-neutral-500 font-normal">/ {bnTitle}</span>
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-neutral-400">
            {subtitle}
          </p>
        </header>

        <div className="mt-8 sm:mt-10">{children}</div>

        <footer className="mt-16 pt-6 border-t border-white/10 flex items-center justify-between gap-4">
          {prevPage ? (
            <Link
              href={prevPage.href}
              className="rounded-xl border border-white/10 bg-white/2 px-4 py-3 text-left hover:border-white/30 transition-colors"
            >
              <span className="block text-[10px] font-mono uppercase text-neutral-500">
                ← Previous
              </span>
              <span className="text-xs sm:text-sm font-semibold text-white">
                {prevPage.label}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextPage ? (
            <Link
              href={nextPage.href}
              className="rounded-xl border border-white/10 bg-white/2 px-4 py-3 text-right hover:border-white/30 transition-colors"
            >
              <span className="block text-[10px] font-mono uppercase text-neutral-500">
                Next →
              </span>
              <span className="text-xs sm:text-sm font-semibold text-white">
                {nextPage.label}
              </span>
            </Link>
          ) : (
            <Link
              href="/"
              className="rounded-xl border border-white/15 bg-white text-black px-4 py-3 text-xs sm:text-sm font-semibold"
            >
              Return to 3D Room ↻
            </Link>
          )}
        </footer>
      </div>
    </div>
  );
}