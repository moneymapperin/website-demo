import React, { useEffect, Suspense } from 'react';
import { Hero } from '../components/Hero';
import { Reveal } from '../components/common/Reveal';

const FeatureCards = React.lazy(() => import('../components/FeatureCards').then((m) => ({ default: m.FeatureCards })));
const WhyMoneyMapper = React.lazy(() => import('../components/WhyMoneyMapper').then((m) => ({ default: m.WhyMoneyMapper })));
const FinancialFitnessScoreSection = React.lazy(() => import('../components/FinancialFitnessScoreSection').then((m) => ({ default: m.FinancialFitnessScoreSection })));
const ProductPreviewSection = React.lazy(() => import('../components/ProductPreviewSection').then((m) => ({ default: m.ProductPreviewSection })));
const HowItWorksSection = React.lazy(() => import('../components/HowItWorksSection').then((m) => ({ default: m.HowItWorksSection })));
const HomeAiAssistantSection = React.lazy(() => import('../components/HomeAiAssistantSection').then((m) => ({ default: m.HomeAiAssistantSection })));
const InsideDashboardSection = React.lazy(() => import('../components/InsideDashboardSection').then((m) => ({ default: m.InsideDashboardSection })));
const BusinessSection = React.lazy(() => import('../components/BusinessSection').then((m) => ({ default: m.BusinessSection })));
const SecurityPrivacySection = React.lazy(() => import('../components/SecurityPrivacySection').then((m) => ({ default: m.SecurityPrivacySection })));
const TeamSection = React.lazy(() => import('../components/TeamSection').then((m) => ({ default: m.TeamSection })));
const StartJourneySection = React.lazy(() => import('../components/StartJourneySection').then((m) => ({ default: m.StartJourneySection })));
const CTASection = React.lazy(() => import('../components/CTASection').then((m) => ({ default: m.CTASection })));

const SectionFallback: React.FC<{ minHeight?: string }> = ({ minHeight = 'min-h-[360px]' }) => (
  <div className={`w-full ${minHeight}`} aria-hidden="true" />
);

export const HomePage: React.FC = () => {
  useEffect(() => {
    document.title = 'MoneyMapper - Understand Your Money. Own Your Future.';
  }, []);

  return (
    <>
      <Hero />
      <Reveal>
        <Suspense fallback={<SectionFallback minHeight="min-h-[340px]" />}>
          <FeatureCards />
        </Suspense>
      </Reveal>
      <Reveal>
        <Suspense fallback={<SectionFallback minHeight="min-h-[400px]" />}>
          <WhyMoneyMapper />
        </Suspense>
      </Reveal>
      <Reveal>
        <Suspense fallback={<SectionFallback minHeight="min-h-[420px]" />}>
          <FinancialFitnessScoreSection />
        </Suspense>
      </Reveal>
      <Reveal>
        <Suspense fallback={<SectionFallback minHeight="min-h-[480px]" />}>
          <ProductPreviewSection />
        </Suspense>
      </Reveal>
      <Reveal>
        <Suspense fallback={<SectionFallback minHeight="min-h-[360px]" />}>
          <HowItWorksSection />
        </Suspense>
      </Reveal>
      <Reveal>
        <Suspense fallback={<SectionFallback minHeight="min-h-[420px]" />}>
          <HomeAiAssistantSection />
        </Suspense>
      </Reveal>
      <Reveal>
        <Suspense fallback={<SectionFallback minHeight="min-h-[420px]" />}>
          <InsideDashboardSection />
        </Suspense>
      </Reveal>
      <Reveal>
        <Suspense fallback={<SectionFallback minHeight="min-h-[360px]" />}>
          <BusinessSection />
        </Suspense>
      </Reveal>
      <Reveal>
        <Suspense fallback={<SectionFallback minHeight="min-h-[360px]" />}>
          <SecurityPrivacySection />
        </Suspense>
      </Reveal>
      <Reveal>
        <Suspense fallback={<SectionFallback minHeight="min-h-[360px]" />}>
          <TeamSection />
        </Suspense>
      </Reveal>
      <Reveal>
        <Suspense fallback={<SectionFallback minHeight="min-h-[300px]" />}>
          <StartJourneySection />
        </Suspense>
      </Reveal>
      <Reveal>
        <Suspense fallback={<SectionFallback minHeight="min-h-[320px]" />}>
          <CTASection />
        </Suspense>
      </Reveal>
    </>
  );
};

export default HomePage;

