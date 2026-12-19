import React, { useEffect, Suspense } from 'react';

const PillarsSection = React.lazy(() => import('../components/PillarsSection').then((m) => ({ default: m.PillarsSection })));
const AIAssistantSection = React.lazy(() => import('../components/AIAssistantSection').then((m) => ({ default: m.AIAssistantSection })));

export const FeaturesPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Features | MoneyMapper';
  }, []);

  return (
    <>
      <Suspense fallback={<div className="min-h-[600px]" aria-hidden="true" />}>
        <PillarsSection />
      </Suspense>
      <Suspense fallback={<div className="min-h-[480px]" aria-hidden="true" />}>
        <AIAssistantSection />
      </Suspense>
    </>
  );
};

export default FeaturesPage;

