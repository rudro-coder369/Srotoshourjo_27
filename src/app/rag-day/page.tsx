import PageShell from '@/components/PageShell';

export default function RagDayPage() {
  return (
    <PageShell
      chapterNumber="01"
      title="Rag Day"
      bnTitle="র‍্যাগ ডে"
      subtitle="Demo Page — এখানে র‍্যাগ ডে-এর ফটো গ্যালারি, র‍্যালি ও স্মৃতিময় মুহূর্তগুলো থাকবে।"
      currentHref="/rag-day"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
          >
            <div className="aspect-video rounded-xl bg-neutral-900 border border-white/5 flex items-center justify-center text-xs font-mono text-neutral-600">
              RAG DAY PHOTO 0{item}
            </div>
            <h3 className="mt-3 text-sm font-semibold text-white">
              Moment Title #{item}
            </h3>
            <p className="mt-1 text-xs text-neutral-400">
              ডেমো ক্যাপশন — র‍্যাগ ডে-এর একটি বিশেষ মুহূর্ত।
            </p>
          </div>
        ))}
      </div>
    </PageShell>
  );
}