import PageShell from '@/components/PageShell';

export default function StoriesPage() {
  return (
    <PageShell
      chapterNumber="06"
      title="Stories"
      bnTitle="গল্প ও স্মৃতি"
      subtitle="Demo Page — ক্যাম্পাসের না বলা গল্প, আড্ডা আর বন্ধুদের লেখা স্মৃতিকথা।"
      currentHref="/stories"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[1, 2, 3, 4].map((id) => (
          <article
            key={id}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-6"
          >
            <span className="text-[10px] font-mono text-neutral-500">STORY #0{id}</span>
            <h3 className="mt-1 text-lg font-serif font-semibold text-white">
              ক্যাম্পাসের শেষ বিকেলের গল্প #{id}
            </h3>
            <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
              এটি একটি ডেমো গল্পের অংশ। এখানে শিক্ষার্থীদের লেখা ক্যাম্পাসের মজার ঘটনা, ক্লাস ফাঁকি দেওয়া বা শেষ দিনের অনুভূতিগুলো সাজানো থাকবে।
            </p>
            <p className="mt-4 text-xs font-mono text-neutral-500">— Writer Name, PLSC &apos;27</p>
          </article>
        ))}
      </div>
    </PageShell>
  );
}