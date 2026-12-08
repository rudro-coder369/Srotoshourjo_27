import Navbar from '@/components/Navbar';
import YearbookScene from '@/components/YearbookScene';

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-[#06070a] selection:bg-white/20 selection:text-white">
      <Navbar />
      <YearbookScene />
    </main>
  );
}