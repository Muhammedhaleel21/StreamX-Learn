import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { TrustedSection } from '@/components/sections/TrustedSection';
import { FeaturedCourses } from '@/components/sections/FeaturedCourses';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { LearningExperience } from '@/components/sections/LearningExperience';
import { StatisticsSection } from '@/components/sections/StatisticsSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { FAQSection } from '@/components/sections/FAQSection';
import { CTASection } from '@/components/sections/CTASection';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950">
      <Navbar />
      <HeroSection />
      <TrustedSection />
      <FeaturedCourses />
      <WhyChooseUs />
      <LearningExperience />
      <StatisticsSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </main>
  );
}
