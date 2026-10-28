import Hero from '@/components/Hero';
import InfiniteMarquee from '@/components/InfiniteMarquee';
import IntroStatement from '@/components/IntroStatement';
import SelectedWork from '@/components/SelectedWork';
import ServicesStack from '@/components/ServicesStack';
import KineticBanner from '@/components/KineticBanner';
import HowWeWork from '@/components/HowWeWork';
import WhyUsLight from '@/components/WhyUsLight';
import FounderSection from '@/components/FounderSection';
import CtaSection from '@/components/CtaSection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <InfiniteMarquee />
      <IntroStatement />
      <SelectedWork />
      <ServicesStack />
      <KineticBanner />
      <HowWeWork />
      <WhyUsLight />
      <FounderSection />
      <CtaSection />
    </>
  );
}
