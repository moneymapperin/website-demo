import React, { useEffect, Suspense } from 'react';

const InsightsSection = React.lazy(() => import('../components/InsightsSection').then((m) => ({ default: m.InsightsSection })));

export const InsightsMarketingPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Insights | MoneyMapper';
  }, []);

  return (
    <Suspense fallback={<div className="min-h-[600px]" aria-hidden="true" />}>
      <InsightsSection />
    </Suspense>
  );
};

export default InsightsMarketingPage;

