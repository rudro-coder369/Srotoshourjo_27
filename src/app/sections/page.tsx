import PageShell from '@/components/PageShell';

export default function SectionsPage() {
  const sections = ['Science A', 'Science B', 'Science C', 'Business Studies', 'Humanities'];
  return (
    <PageShell
      chapterNumber="04"
      title="Sections"
      bnTitle="শাখাসমূহ"
      subtitle="Demo Page — প্রতিটি শাখার ক্লাসরুম স্মৃতি ও গ্রুপ পরিচিতি।"
      currentHref="/sections"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sections.map((sec, idx) => (
          <div
            key={sec}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-5"
          >
            <span className="text-[10px] font-mono text-neutral-500">SECTION 0{idx + 1}</span>
            <h3 className="mt-1 text-lg font-semibold text-white">{sec}</h3>
            <p className="mt-2 text-xs text-neutral-400">
              ডেমো বিবরণ — এই শাখার শিক্ষার্থী সংখ্যা, ক্লাস টিচার এবং গ্রুপ ফটো এখানে যুক্ত হবে।
            </p>
          </div>
        ))}
      </div>
    </PageShell>
  );
}