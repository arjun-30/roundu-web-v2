import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { CtaBand } from '@/components/ui';
import Hero from '@/components/apple/Hero';
import Statement from '@/components/apple/Statement';
import Features from '@/components/apple/Features';
import Steps from '@/components/apple/Steps';
import ServicesRail from '@/components/apple/ServicesRail';
import ProSection from '@/components/apple/ProSection';

export default function Home() {
  return (
    <main className="relative bg-white">
      <Nav />
      <Hero />
      <Statement />
      <Features />
      <Steps />
      <ServicesRail />
      <ProSection />
      <CtaBand />
      <Footer />
    </main>
  );
}
