import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import SecondSectionServer from '@/components/SecondSection/SecondSection.server';

export default function Home() {
  return (
    <main className="w-full bg-[#1f1f21]">
      <Navbar />
      <Hero />
      <SecondSectionServer />
    </main>
  );
}
