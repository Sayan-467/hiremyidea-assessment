import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Benefits from '@/components/Benefits';
import Testimonials from '@/components/Testimonials';
import Comparison from '@/components/Comparison';
import Pricing from '@/components/Pricing';
import Independence from '@/components/Independence';
import FAQ from '@/components/FAQ';
import CTA from '@/components/CTA';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <Benefits />
        <Testimonials />
        <Comparison />
        <Pricing />
        <CTA />
        <Independence />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
