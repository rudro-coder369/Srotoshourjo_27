'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import {
  Search,
  X,
  ArrowUpRight,
  Copy,
  Check,
} from 'lucide-react';
import { Six_Caps } from 'next/font/google';
import Navbar from '@/components/Navbar';
import BatchHonorsShowcase from '@/components/students/BatchHonorsShowcase';
import { supabase } from '@/lib/supabase';
import { getOptimizedPhotoUrl } from '@/lib/cloudinary';
import { Student, Section, BloodGroup } from '@/types/student';

const displayFont = Six_Caps({
  weight: '400',
  subsets: ['latin'],
});

const BLOOD_GROUPS: BloodGroup[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [sections, setSections] = useState<Section[]>([]);
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSection, setSelectedSection] = useState<string>('ALL');
  const [selectedBloodGroup, setSelectedBloodGroup] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'roll' | 'name' | 'newest'>('roll');
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const [studentsRes, sectionsRes] = await Promise.all([
        supabase
          .from('students')
          .select('*')
          .eq('is_approved', true)
          .order('created_at', { ascending: false }),
        supabase
          .from('sections')
          .select('*')
          .order('display_order', { ascending: true }),
      ]);

      if (!studentsRes.error && studentsRes.data) {
        setStudents(studentsRes.data as Student[]);
      }
      if (!sectionsRes.error && sectionsRes.data) {
        setSections(sectionsRes.data as Section[]);
      }
      setLoading(false);
    };

    fetchData();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const sectionCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: students.length };
    students.forEach((s) => {
      counts[s.section_name] = (counts[s.section_name] || 0) + 1;
    });
    return counts;
  }, [students]);

  const searchIntent = useMemo(() => {
    const raw = searchQuery.trim();
    if (!raw) return null;

    if (/^\d+$/.test(raw)) {
      return { type: 'roll' as const, normalized: String(parseInt(raw, 10)) };
    }

    const q = raw.toLowerCase();
    const matchesSection = sections.some((s) => s.name.toLowerCase().includes(q));
    if (matchesSection) {
      return { type: 'section' as const, query: q };
    }

    return { type: 'name' as const, query: q };
  }, [searchQuery, sections]);

  const filteredStudents = useMemo(() => {
    return students
      .filter((student) => {
        if (selectedSection !== 'ALL' && student.section_name !== selectedSection) {
          return false;
        }
        if (selectedBloodGroup !== 'ALL' && student.blood_group !== selectedBloodGroup) {
          return false;
        }

        if (searchIntent) {
          if (searchIntent.type === 'roll') {
            const studentRoll = String(
              parseInt(student.roll.trim(), 10) || student.roll.trim()
            );
            return (
              studentRoll === searchIntent.normalized ||
              studentRoll.startsWith(searchIntent.normalized)
            );
          }

          if (searchIntent.type === 'section') {
            return (
              student.section_name.toLowerCase().includes(searchIntent.query) ||
              student.name.toLowerCase().includes(searchIntent.query)
            );
          }

          return (
            student.name.toLowerCase().includes(searchIntent.query) ||
            student.section_name.toLowerCase().includes(searchIntent.query)
          );
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'roll') {
          return a.roll.localeCompare(b.roll, undefined, { numeric: true });
        }
        if (sortBy === 'name') {
          return a.name.localeCompare(b.name);
        }
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      });
  }, [students, searchIntent, selectedSection, selectedBloodGroup, sortBy]);

  const handleCopyPhone = (e: React.MouseEvent, phone: string) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(phone);
    setCopiedPhone(phone);
    setTimeout(() => setCopiedPhone(null), 1800);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedSection('ALL');
    setSelectedBloodGroup('ALL');
  };

  const hasActiveFilters =
    searchQuery.trim() !== '' || selectedSection !== 'ALL' || selectedBloodGroup !== 'ALL';

  return (
    <div className="min-h-screen bg-[#050608] text-neutral-100 selection:bg-[#9e1f1f]/40 selection:text-white">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12 pt-24 sm:pt-32 pb-24">
        {/* 1. Special Honors Sections First (Same Big Display Heading Style) */}
        <BatchHonorsShowcase students={students} loading={loading} />

        {/* 2. Main Directory Header ("THE STUDENTS") */}
        <header className="border-b border-white/10 pb-8 sm:pb-10">
          <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-[0.25em] text-neutral-500">
            <span>PLSC &apos;27 DIRECTORY ARCHIVE</span>
            <Link href="/" className="hover:text-white transition-colors">
              ← 3D Room
            </Link>
          </div>

          <div className="mt-4 flex flex-col md:flex-row md:items-end justify-between gap-5">
            <h1
              className={`${displayFont.className} uppercase leading-[0.82] tracking-[-0.01em] text-white text-[clamp(3.6rem,11vw,7.5rem)] scale-y-[1.2] origin-left`}
            >
              THE <span className="text-[#9e1f1f]">STUDENTS</span>
            </h1>

            <div className="flex items-center gap-6 text-xs font-mono text-neutral-400">
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-neutral-600">
                  Total Profiles
                </span>
                <span className="text-lg font-semibold text-white">
                  {String(students.length).padStart(2, '0')}
                </span>
              </div>
              <span className="h-8 w-px bg-white/10" />
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-neutral-600">
                  Sections
                </span>
                <span className="text-lg font-semibold text-white">
                  {String(sections.length).padStart(2, '0')}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Smart Search & Filter Control Bar */}
        <section aria-label="Search and Filters" className="mt-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, school roll, or section..."
                className="w-full rounded-full border border-white/12 bg-white/[0.03] pl-11 pr-24 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-white/40 focus:bg-white/[0.05] focus:outline-none transition-all"
              />

              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                {searchIntent && (
                  <span className="rounded-full bg-[#9e1f1f] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white">
                    {searchIntent.type}
                  </span>
                )}
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="rounded-full p-1 text-neutral-400 hover:text-white cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <kbd className="pointer-events-none hidden sm:inline-block rounded border border-white/12 px-1.5 py-0.5 font-mono text-[10px] text-neutral-500">
                    /
                  </kbd>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <select
                value={selectedBloodGroup}
                onChange={(e) => setSelectedBloodGroup(e.target.value)}
                aria-label="Filter by blood group"
                className="flex-1 sm:flex-initial rounded-full border border-white/12 bg-[#0b0d12] px-4 py-2.5 text-xs font-medium text-neutral-200 focus:border-white/40 focus:outline-none cursor-pointer"
              >
                <option value="ALL">Blood: All</option>
                {BLOOD_GROUPS.map((bg) => (
                  <option key={bg} value={bg}>
                    {bg}
                  </option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'roll' | 'name' | 'newest')}
                aria-label="Sort directory"
                className="flex-1 sm:flex-initial rounded-full border border-white/12 bg-[#0b0d12] px-4 py-2.5 text-xs font-medium text-neutral-200 focus:border-white/40 focus:outline-none cursor-pointer"
              >
                <option value="roll">Sort: Roll</option>
                <option value="name">Sort: Name</option>
                <option value="newest">Sort: Recent</option>
              </select>
            </div>
          </div>

          {/* Section Filter Pills */}
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => setSelectedSection('ALL')}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs uppercase tracking-wider transition-all cursor-pointer ${
                  selectedSection === 'ALL'
                    ? 'bg-white text-black font-semibold'
                    : 'text-neutral-400 hover:bg-white/8 hover:text-white'
                }`}
              >
                All <span className="font-mono opacity-65 ml-1">{sectionCounts.ALL || 0}</span>
              </button>

              {sections.map((sec) => {
                const active = selectedSection === sec.name;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setSelectedSection(sec.name)}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs uppercase tracking-wider transition-all cursor-pointer ${
                      active
                        ? 'bg-white text-black font-semibold'
                        : 'text-neutral-400 hover:bg-white/8 hover:text-white'
                    }`}
                  >
                    {sec.name}{' '}
                    <span className="font-mono opacity-65 ml-1">
                      {sectionCounts[sec.name] || 0}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="shrink-0 flex items-center gap-3 text-xs">
              <span className="font-mono text-neutral-500">
                {filteredStudents.length} shown
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-medium text-[#d94646] hover:text-white underline underline-offset-4 cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Full Directory Grid */}
        <section className="mt-8">
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <div
                  key={n}
                  className="rounded-2xl border border-white/8 bg-white/[0.02] p-3 sm:p-4 space-y-3 animate-pulse"
                >
                  <div className="aspect-[4/4.6] w-full rounded-xl bg-white/5" />
                  <div className="h-3 w-20 rounded bg-white/5" />
                  <div className="h-4 w-3/4 rounded bg-white/5" />
                </div>
              ))}
            </div>
          ) : filteredStudents.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] py-20 text-center space-y-3">
              <p className="text-sm font-medium text-neutral-300">
                No matching student profiles found
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-full border border-white/15 hover:border-white px-5 py-2 text-xs uppercase tracking-wider text-white transition-colors cursor-pointer"
                >
                  Clear Filters
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
              {filteredStudents.map((student) => (
                <Link
                  key={student.id}
                  href={`/students/${student.id}`}
                  className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] hover:border-white/30 hover:bg-white/[0.05] hover:-translate-y-1 p-3 sm:p-4 transition-all duration-300"
                >
                  <div>
                    <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-xl bg-neutral-950 border border-white/8">
                      <img
                        src={getOptimizedPhotoUrl(student.photo_url, 440)}
                        alt={student.name}
                        loading="lazy"
                        className="h-full w-full object-cover grayscale-20 group-hover:grayscale-0 group-hover:scale-105 transition-transform duration-500"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

                      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1">
                        <span className="rounded-full bg-black/70 backdrop-blur-sm border border-white/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-white">
                          #{student.roll}
                        </span>
                        {student.blood_group && (
                          <span className="rounded-full bg-[#9e1f1f]/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
                            {student.blood_group}
                          </span>
                        )}
                      </div>

                      <span className="absolute bottom-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-white text-black opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-lg">
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    <div className="mt-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 truncate">
                        {student.section_name}
                      </p>
                      <h2 className="mt-0.5 text-sm sm:text-base font-semibold tracking-tight text-white group-hover:text-neutral-100 truncate">
                        {student.name}
                      </h2>
                    </div>

                    {student.personal_story && (
                      <p className="mt-2 text-xs text-neutral-400 leading-relaxed line-clamp-2">
                        &ldquo;{student.personal_story}&rdquo;
                      </p>
                    )}
                  </div>

                  <div className="mt-3.5 pt-3 border-t border-white/8 flex items-center justify-between text-[11px] text-neutral-500">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 group-hover:text-white transition-colors">
                      View Profile →
                    </span>

                    {student.whatsapp_number && (
                      <button
                        type="button"
                        onClick={(e) => handleCopyPhone(e, student.whatsapp_number!)}
                        title="Copy WhatsApp number"
                        className="inline-flex items-center gap-1 font-mono text-[10px] text-neutral-400 hover:text-white transition-colors cursor-pointer z-10"
                      >
                        {copiedPhone === student.whatsapp_number ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-400" />
                            <span className="text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span className="hidden sm:inline">WA</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}