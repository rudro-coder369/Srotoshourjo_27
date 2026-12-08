'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { Student } from '@/types/student';
import ProfileView from '@/components/students/ProfileView';
import Navbar from '@/components/Navbar';

function ProfileSkeleton() {
  return (
    <div className="min-h-screen bg-[#050608] text-white">
      <Navbar />
      <div className="mx-auto max-w-5xl px-4 sm:px-8 pt-28 pb-20 grid grid-cols-1 md:grid-cols-12 gap-8 animate-pulse">
        <div className="md:col-span-5 aspect-[4/4.6] rounded-3xl bg-white/5" />
        <div className="md:col-span-7 space-y-5">
          <div className="h-6 w-40 rounded-full bg-white/5" />
          <div className="h-14 w-3/4 rounded-xl bg-white/5" />
          <div className="h-36 w-full rounded-3xl bg-white/5" />
        </div>
      </div>
    </div>
  );
}

function StudentProfileContent() {
  const params = useParams<{ id: string }>();
  const studentId = params?.id;

  const [student, setStudent] = useState<Student | null>(null);
  const [prevStudent, setPrevStudent] = useState<{
    id: string;
    name: string;
    roll: string;
  } | null>(null);
  const [nextStudent, setNextStudent] = useState<{
    id: string;
    name: string;
    roll: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!studentId) return;

    const loadStudent = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('students')
        .select('*')
        .eq('is_approved', true);

      if (!error && data) {
        const sorted = (data as Student[]).sort((a, b) =>
          a.roll.localeCompare(b.roll, undefined, { numeric: true })
        );
        const idx = sorted.findIndex((s) => s.id === studentId);

        if (idx !== -1) {
          setStudent(sorted[idx]);
          setPrevStudent(
            idx > 0
              ? {
                  id: sorted[idx - 1].id,
                  name: sorted[idx - 1].name,
                  roll: sorted[idx - 1].roll,
                }
              : null
          );
          setNextStudent(
            idx < sorted.length - 1
              ? {
                  id: sorted[idx + 1].id,
                  name: sorted[idx + 1].name,
                  roll: sorted[idx + 1].roll,
                }
              : null
          );
        } else {
          setStudent(null);
        }
      }
      setLoading(false);
    };

    loadStudent();
  }, [studentId]);

  if (loading) {
    return <ProfileSkeleton />;
  }

  if (!student) {
    return (
      <div className="min-h-screen bg-[#050608] text-white flex flex-col items-center justify-center px-4 text-center">
        <Navbar />
        <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
          404 // ARCHIVE RECORD NOT FOUND
        </p>
        <h1 className="mt-2 text-2xl font-semibold">Student profile not available</h1>
        <Link
          href="/students"
          className="mt-6 rounded-full border border-white/15 hover:border-white px-5 py-2 text-xs font-mono uppercase tracking-wider transition-colors"
        >
          ← Back to Directory
        </Link>
      </div>
    );
  }

  return (
    <ProfileView
      student={student}
      prevStudent={prevStudent}
      nextStudent={nextStudent}
    />
  );
}

export default function StudentProfilePage() {
  return (
    <Suspense fallback={<ProfileSkeleton />}>
      <StudentProfileContent />
    </Suspense>
  );
}