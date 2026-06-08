import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Hero from '@/app/sections/Hero';
import Problem from '@/app/sections/Problem';
import Solution from '@/app/sections/Solution';
import Features from '@/app/sections/Features';
import HowItWorks from '@/app/sections/HowItWorks';
import Numbers from '@/app/sections/Numbers';
import SocialProof from '@/app/sections/SocialProof';
import Pricing from '@/app/sections/Pricing';
import FAQ from '@/app/sections/FAQ';
import FinalCTA from '@/app/sections/FinalCTA';

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <Features />
      <HowItWorks />
      <Numbers />
      <SocialProof />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
