import PageShell from '@/components/PageShell';

export default function InMemoriamPage() {
  return (
    <PageShell
      chapterNumber="07"
      title="In Memoriam"
      bnTitle="চিরস্মরণীয়"
      subtitle="যাঁরা আমাদের মাঝে না থেকেও প্রতিটি স্মৃতিতে চিরকাল অম্লান হয়ে থাকবেন।"
      currentHref="/in-memoriam"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* প্রয়াত শিক্ষক কার্ড ডেমো */}
        <div className="rounded-2xl border border-white/15 bg-neutral-950 p-6 sm:p-8">
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-neutral-500">
            Respected Teacher
          </span>
          <div className="mt-4 flex items-center gap-4">
            <div className="h-20 w-20 shrink-0 rounded-full bg-neutral-900 border border-white/15 grayscale flex items-center justify-center text-[10px] font-mono text-neutral-500">
              PORTRAIT
            </div>
            <div>
              <h3 className="text-xl font-serif font-bold text-white">
                শ্রদ্ধেয় স্যারের নাম
              </h3>
              <p className="text-xs text-neutral-400 mt-0.5">
                বিভাগ / পদবি • চিরস্মরণীয়
              </p>
            </div>
          </div>
          <p className="mt-5 text-sm text-neutral-300 leading-relaxed border-t border-white/10 pt-4">
            তাঁর আদর্শ, স্নেহ এবং শিক্ষাদান আমাদের জীবনের প্রতিটি পদক্ষেপে পথ দেখাবে। স্রোতশৌর্য &apos;২৭ ব্যাচের পক্ষ থেকে বিনম্র শ্রদ্ধা।
          </p>
        </div>

        {/* প্রয়াত বন্ধু কার্ড ডেমো */}
        <div className="rounded-2xl border border-white/15 bg-neutral-950 p-6 sm:p-8">
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-neutral-500">
            Beloved Friend
          </span>
          <div className="mt-4 flex items-center gap-4">
            <div className="h-20 w-20 shrink-0 rounded-full bg-neutral-900 border border-white/15 grayscale flex items-center justify-center text-[10px] font-mono text-neutral-500">
              PORTRAIT
            </div>
            <div>
              <h3 className="text-xl font-serif font-bold text-white">
                প্রিয় বন্ধুর নাম
              </h3>
              <p className="text-xs text-neutral-400 mt-0.5">
                PLSC &apos;27 • বন্ধু চিরদিন
              </p>
            </div>
          </div>
          <p className="mt-5 text-sm text-neutral-300 leading-relaxed border-t border-white/10 pt-4">
            ক্লাসরুমের হাসি আর আড্ডায় তোর শূন্যতা কখনো পূরণ হওয়ার নয়। যেখানেই থাকিস, ভালো থাকিস বন্ধু।
          </p>
        </div>
      </div>
    </PageShell>
  );
}