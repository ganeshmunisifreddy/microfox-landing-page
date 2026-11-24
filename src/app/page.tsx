import { connection } from 'next/server';
import { Footer } from '@/components/sections/Footer';
import { Hapo } from '@/components/sections/Hapo';
import { Hero } from '@/components/sections/Hero';
import { HowWeWork } from '@/components/sections/HowWeWork';
import { Nav } from '@/components/sections/Nav';
import { Services } from '@/components/sections/Services';

export default async function Home() {
  // Opt out of static prerendering so per-request values (footer year, contact config) stay current.
  await connection();
  const year = new Date().getFullYear();

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Hapo />
        <HowWeWork />
      </main>
      <Footer year={year} />
    </>
  );
}
