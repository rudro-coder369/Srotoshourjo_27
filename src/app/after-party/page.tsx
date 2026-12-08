import PageShell from '@/components/PageShell';

export default function AfterPartyPage() {
  return (
    <PageShell
      chapterNumber="02"
      title="After Party"
      bnTitle="আফটার পার্টি"
      subtitle="Demo Page — Epilogue: The After Party শিডিউল, ভেন্যু ও হাইলাইটস।"
      currentHref="/after-party"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <span className="text-[11px] font-mono text-neutral-500">VENUE & TIME</span>
          <h3 className="mt-1 text-xl font-semibold text-white">Hotel La Vista</h3>
          <p className="mt-2 text-sm text-neutral-400">
            21 December 2026 • বিকেল ৩:০০ টা থেকে রাত পর্যন্ত।
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <span className="text-[11px] font-mono text-neutral-500">HIGHLIGHTS</span>
          <h3 className="mt-1 text-xl font-semibold text-white">Cake Cutting & Dinner</h3>
          <p className="mt-2 text-sm text-neutral-400">
            কেক কাটিং, লাইভ মিউজিক সেশন, গ্রুপ ফটো এবং গ্র্যান্ড ডিনার।
          </p>
        </div>
      </div>
    </PageShell>
  );
}