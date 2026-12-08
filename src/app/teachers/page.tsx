import PageShell from '@/components/PageShell';

export default function TeachersPage() {
  return (
    <PageShell
      chapterNumber="05"
      title="Teachers"
      bnTitle="শিক্ষকমণ্ডলী"
      subtitle="Demo Page — আমাদের পথপ্রদর্শক শ্রদ্ধেয় শিক্ষকমণ্ডলীর পরিচিতি ও বাণী।"
      currentHref="/teachers"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3, 4, 5, 6].map((id) => (
          <div
            key={id}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 flex items-center gap-4"
          >
            <div className="h-16 w-16 shrink-0 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center text-[10px] font-mono text-neutral-600">
              SIR/MADAM
            </div>
            <div>
              <h3 className="text-base font-semibold text-white">Teacher Name {id}</h3>
              <p className="text-xs text-neutral-400">Department / Subject</p>
              <p className="text-[11px] text-neutral-500 mt-1">
                &ldquo;স্রোতশৌর্য &apos;২৭ ব্যাচের জন্য শুভকামনা।&rdquo;
              </p>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}