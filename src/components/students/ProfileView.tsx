'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowUpRight,
  Copy,
  Check,
  Droplet,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  Share2,
} from 'lucide-react';
import { Six_Caps } from 'next/font/google';
import Navbar from '@/components/Navbar';
import { getOptimizedPhotoUrl } from '@/lib/cloudinary';
import { Student } from '@/types/student';

const displayFont = Six_Caps({
  weight: '400',
  subsets: ['latin'],
});

interface ProfileViewProps {
  student: Student;
  prevStudent?: { id: string; name: string; roll: string } | null;
  nextStudent?: { id: string; name: string; roll: string } | null;
}

export default function ProfileView({
  student,
  prevStudent,
  nextStudent,
}: ProfileViewProps) {
  const router = useRouter();
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Keyboard navigation (Escape -> back, ArrowLeft/Right -> prev/next student)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        router.push('/students');
      } else if (e.key === 'ArrowLeft' && prevStudent) {
        router.push(`/students/${prevStudent.id}`);
      } else if (e.key === 'ArrowRight' && nextStudent) {
        router.push(`/students/${nextStudent.id}`);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [router, prevStudent, nextStudent]);

  const handleCopyPhone = () => {
    if (!student.whatsapp_number) return;
    navigator.clipboard.writeText(student.whatsapp_number);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 1800);
  };

  const handleShareProfile = () => {
    if (typeof window === 'undefined') return;
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 1800);
  };

  const formatWhatsAppLink = (phone: string) => {
    const digits = phone.replace(/\D/g, '');
    const formatted = digits.startsWith('01') ? `88${digits}` : digits;
    return `https://wa.me/${formatted}`;
  };

  return (
    <div className="min-h-screen bg-[#050608] text-neutral-100 selection:bg-[#9e1f1f]/40 selection:text-white">
      <Navbar />

      <main className="mx-auto max-w-5xl px-4 sm:px-8 pt-22 sm:pt-30 pb-20">
        {/* Top Breadcrumb & Share Action */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
          <Link
            href="/students"
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/3 hover:bg-white/10 hover:border-white/25 px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider text-neutral-300 hover:text-white transition-all"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Directory</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
              PLSC &apos;27 ARCHIVE
            </span>
            <button
              type="button"
              onClick={handleShareProfile}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/3 hover:bg-white/10 px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider text-neutral-300 hover:text-white transition-all cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Link Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" />
                  <span>Share</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Main Editorial Dossier Card */}
        <article className="mt-6 sm:mt-10 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 items-start">
          {/* Portrait Column (Mobile-optimized aspect ratio + Desktop sticky) */}
          <div className="md:col-span-5 md:sticky md:top-28">
            <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-3xl border border-white/12 bg-neutral-950 shadow-[0_24px_70px_rgba(0,0,0,0.85)]">
              <img
                src={getOptimizedPhotoUrl(student.photo_url, 800)}
                alt={student.name}
                className="h-full w-full object-cover"
              />

              {/* Subtle Bottom Vignette with Roll Tag */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-4 sm:p-5 flex items-end justify-between">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
                    Section
                  </span>
                  <span className="text-sm font-semibold text-white">
                    {student.section_name}
                  </span>
                </div>

                <span className="rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-3 py-1 font-mono text-xs font-semibold text-white">
                  Roll #{student.roll}
                </span>
              </div>
            </div>
          </div>

          {/* Details & Story Column */}
          <div className="md:col-span-7 flex flex-col justify-between space-y-7">
            {/* Header Info */}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-white/12 bg-white/4 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-neutral-300">
                  {student.section_name}
                </span>

                <span className="rounded-full border border-white/12 bg-white/4 px-3 py-1 font-mono text-[11px] font-semibold text-white">
                  Roll {student.roll}
                </span>

                {student.blood_group && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#9e1f1f]/20 border border-[#9e1f1f]/45 px-3 py-1 font-mono text-[11px] font-semibold text-[#ef4444]">
                    <Droplet className="h-3 w-3" />
                    {student.blood_group}
                  </span>
                )}
              </div>

              <h1
                className={`${displayFont.className} mt-4 uppercase leading-[0.86] tracking-[0.01em] text-white text-[clamp(3rem,10vw,5.4rem)] scale-y-[1.15] origin-left`}
              >
                {student.name}
              </h1>
            </div>

            {/* Yearbook Note / Personal Story */}
            <div className="rounded-3xl border border-white/10 bg-white/[0.025] p-5 sm:p-7">
              <span className="block font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-500 mb-3">
                Yearbook Note &amp; Memory
              </span>
              {student.personal_story ? (
                <p className="text-sm sm:text-base text-neutral-200 leading-relaxed whitespace-pre-line">
                  &ldquo;{student.personal_story}&rdquo;
                </p>
              ) : (
                <p className="text-sm italic text-neutral-500">
                  No personal note added to the archive yet.
                </p>
              )}
            </div>

            {/* Contact & Social Actions (Touch-friendly mobile buttons) */}
            <div className="space-y-3">
              <span className="block font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-500">
                Connect
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {student.whatsapp_number && (
                  <div className="flex items-center justify-between rounded-2xl border border-white/12 bg-white/[0.03] px-4 py-3">
                    <a
                      href={formatWhatsAppLink(student.whatsapp_number)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-mono text-white hover:text-emerald-400 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4 text-emerald-400 shrink-0" />
                      <span>{student.whatsapp_number}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      aria-label="Copy WhatsApp number"
                      className="rounded-lg border border-white/10 bg-white/5 hover:bg-white/15 p-1.5 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                    >
                      {copiedPhone ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                )}

                {student.fb_link && (
                  <a
                    href={student.fb_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-white/12 bg-white/[0.03] hover:bg-white hover:text-black px-4 py-3 text-xs sm:text-sm font-medium text-white transition-all"
                  >
                    <span>Facebook Profile</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}

                {student.insta_link && (
                  <a
                    href={student.insta_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-white/12 bg-white/[0.03] hover:bg-white hover:text-black px-4 py-3 text-xs sm:text-sm font-medium text-white transition-all"
                  >
                    <span>Instagram Profile</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>

            {/* Previous / Next Classmate Footer Navigation */}
            {(prevStudent || nextStudent) && (
              <nav
                aria-label="Adjacent profiles"
                className="pt-5 border-t border-white/10 grid grid-cols-2 gap-3"
              >
                {prevStudent ? (
                  <Link
                    href={`/students/${prevStudent.id}`}
                    className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.05] p-3.5 transition-all"
                  >
                    <ChevronLeft className="h-4 w-4 shrink-0 text-neutral-500 group-hover:text-white transition-colors" />
                    <div className="min-w-0">
                      <span className="block font-mono text-[9px] uppercase tracking-widest text-neutral-500">
                        Previous · #{prevStudent.roll}
                      </span>
                      <span className="block text-xs sm:text-sm font-medium text-neutral-200 group-hover:text-white truncate">
                        {prevStudent.name}
                      </span>
                    </div>
                  </Link>
                ) : (
                  <div />
                )}

                {nextStudent ? (
                  <Link
                    href={`/students/${nextStudent.id}`}
                    className="group flex items-center justify-end gap-3 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.05] p-3.5 text-right transition-all"
                  >
                    <div className="min-w-0">
                      <span className="block font-mono text-[9px] uppercase tracking-widest text-neutral-500">
                        Next · #{nextStudent.roll}
                      </span>
                      <span className="block text-xs sm:text-sm font-medium text-neutral-200 group-hover:text-white truncate">
                        {nextStudent.name}
                      </span>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-neutral-500 group-hover:text-white transition-colors" />
                  </Link>
                ) : (
                  <div />
                )}
              </nav>
            )}
          </div>
        </article>
      </main>
    </div>
  );
}