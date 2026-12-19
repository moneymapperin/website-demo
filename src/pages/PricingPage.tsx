import React, { useEffect, Suspense } from 'react';

const PricingSection = React.lazy(() => import('../components/PricingSection').then((m) => ({ default: m.PricingSection })));

export const PricingPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Pricing | MoneyMapper';
  }, []);

  return (
    <Suspense fallback={<div className="min-h-[600px]" aria-hidden="true" />}>
      <PricingSection />
    </Suspense>
  );
};

export default PricingPage;

