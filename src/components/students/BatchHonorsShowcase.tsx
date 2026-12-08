'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Six_Caps } from 'next/font/google';
import { getOptimizedPhotoUrl } from '@/lib/cloudinary';
import { Student } from '@/types/student';

const displayFont = Six_Caps({
  weight: '400',
  subsets: ['latin'],
});

interface NomineeCriteria {
  sectionLetters: string[];
  roll: string;
  rolePrefix?: string;
  orgName?: string;
  orgUrl?: string;
  creatorBadge?: string;
}

interface HonorSection {
  id: string;
  titleWhite: string;
  titleCrimson: string;
  nominees: NomineeCriteria[];
}

const HONOR_SECTIONS: HonorSection[] = [
  {
    id: 'best-brain',
    titleWhite: 'BEST BRAIN',
    titleCrimson: 'OF THE CAMPUS',
    nominees: [
      {
        sectionLetters: ['A'],
        roll: '1',
      },
    ],
  },
  {
    id: 'co-curricular',
    titleWhite: 'BEST IN',
    titleCrimson: 'CO-CURRICULAR',
    nominees: [
      {
        sectionLetters: ['B'],
        roll: '8',
        rolePrefix: 'Founder & CEO of',
        orgName: 'Exclamatory',
        orgUrl: 'https://exclamatory-web.netlify.app',
        creatorBadge: 'Creator of the website you are visiting now',
      },
    ],
  },
  {
    id: 'academics',
    titleWhite: 'BEST IN',
    titleCrimson: 'ACADEMICS',
    nominees: [
      {
        sectionLetters: ['B'],
        roll: '2',
      },
      {
        sectionLetters: ['C'],
        roll: '7',
      },
    ],
  },
];

interface BatchHonorsShowcaseProps {
  students: Student[];
  loading: boolean;
}

export default function BatchHonorsShowcase({
  students,
  loading,
}: BatchHonorsShowcaseProps) {
  const resolvedSections = useMemo(() => {
    if (!students.length) return [];

    return HONOR_SECTIONS.map((section) => {
      const matchedMembers = section.nominees
        .map((criteria) => {
          const found = students.find((s) => {
            const normalizedRoll = String(parseInt(s.roll.trim(), 10) || s.roll.trim());
            if (normalizedRoll !== criteria.roll) return false;

            const sec = s.section_name.trim().toUpperCase();
            return criteria.sectionLetters.some(
              (letter) =>
                sec === letter ||
                sec === `SECTION ${letter}` ||
                sec === `SEC ${letter}` ||
                sec.endsWith(` ${letter}`) ||
                sec.endsWith(`-${letter}`)
            );
          });

          if (!found || !found.id) return null;
          return { criteria, student: found };
        })
        .filter((item): item is NonNullable<typeof item> => item !== null);

      if (matchedMembers.length === 0) return null;
      return { ...section, members: matchedMembers };
    }).filter((sec): sec is NonNullable<typeof sec> => sec !== null);
  }, [students]);

  if (loading || resolvedSections.length === 0) return null;

  return (
    <div className="space-y-16 sm:space-y-20 mb-16 sm:mb-20">
      {resolvedSections.map((section, idx) => (
        <section
          key={section.id}
          aria-labelledby={`heading-${section.id}`}
          className="border-b border-white/10 pb-12 sm:pb-14"
        >
          {/* Top back link only on the very first section */}
          {idx === 0 && (
            <div className="flex justify-end mb-3">
              <Link
                href="/"
                className="text-[11px] font-mono uppercase tracking-[0.25em] text-neutral-500 hover:text-white transition-colors"
              >
                ← 3D Room
              </Link>
            </div>
          )}

          {/* Clean Display Heading Only (No extra labels or counts) */}
          <h2
            id={`heading-${section.id}`}
            className={`${displayFont.className} uppercase leading-[0.82] tracking-[-0.01em] text-white text-[clamp(3.4rem,10.5vw,7rem)] scale-y-[1.2] origin-left`}
          >
            {section.titleWhite}{' '}
            <span className="text-[#9e1f1f]">{section.titleCrimson}</span>
          </h2>

          {/* Uniform Vertical Portrait Cards (4GB RAM Optimized Glassmorphism) */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5 items-stretch">
            {section.members.map(({ criteria, student }) => (
              <div
                key={student.id}
                className="group relative flex h-full flex-col justify-between rounded-3xl border border-white/12 bg-white/[0.035] backdrop-blur-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.09),0_14px_32px_rgba(0,0,0,0.6)] hover:border-white/30 hover:bg-white/[0.055] hover:-translate-y-1 p-3 sm:p-4 transition-[border-color,background-color,transform] duration-300 overflow-hidden"
              >
                {/* Top Hairline Crimson Accent */}
                <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#9e1f1f]/75 to-transparent" />

                {/* Full Card Link to Dedicated Student Profile */}
                <Link
                  href={`/students/${student.id}`}
                  aria-label={`View profile of ${student.name}`}
                  className="absolute inset-0 z-10"
                />

                <div>
                  {/* Portrait Photo Frame (Matching Directory Card Aspect Ratio) */}
                  <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-2xl bg-neutral-950 border border-white/10">
                    <img
                      src={getOptimizedPhotoUrl(student.photo_url, 440)}
                      alt={student.name}
                      loading="lazy"
                      className="h-full w-full object-cover grayscale-15 group-hover:grayscale-0 group-hover:scale-105 transition-transform duration-500"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

                    {/* Top Roll Pill */}
                    <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1">
                      <span className="rounded-full bg-black/70 backdrop-blur-sm border border-white/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-white">
                        #{student.roll}
                      </span>
                    </div>

                    {/* Hover Arrow */}
                    <span className="absolute bottom-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-white text-black opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-lg">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  {/* Section & Student Name */}
                  <div className="mt-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 truncate">
                      {student.section_name}
                    </p>
                    <h3 className="mt-0.5 text-sm sm:text-base font-semibold tracking-tight text-white truncate">
                      {student.name}
                    </h3>

                    {/* Inline Role with Highlighted Exclamatory Link */}
                    {criteria.rolePrefix && (
                      <p className="mt-1.5 text-xs text-neutral-300 leading-snug">
                        {criteria.rolePrefix}{' '}
                        {criteria.orgUrl && criteria.orgName ? (
                          <a
                            href={criteria.orgUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative z-20 inline-flex items-center gap-0.5 font-semibold text-white underline decoration-[#9e1f1f] decoration-2 underline-offset-4 hover:text-[#ef4444] transition-colors"
                          >
                            {criteria.orgName}
                            <ArrowUpRight className="h-3 w-3 text-[#ef4444]" />
                          </a>
                        ) : (
                          <span className="font-semibold text-white">
                            {criteria.orgName}
                          </span>
                        )}
                      </p>
                    )}
                  </div>
                </div>

                {/* Bottom Footer (Keeps all cards uniform in height) */}
                <div className="mt-3.5 pt-3 border-t border-white/8">
                  {criteria.creatorBadge ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#9e1f1f]/45 bg-[#9e1f1f]/15 px-2.5 py-1 text-[10.5px] font-medium text-neutral-100 leading-tight">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#ef4444]" />
                      {criteria.creatorBadge}
                    </span>
                  ) : (
                    <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 group-hover:text-white transition-colors">
                      View Profile →
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}