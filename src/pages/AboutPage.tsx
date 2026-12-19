import React, { useEffect, Suspense } from 'react';

const AboutSection = React.lazy(() => import('../components/AboutSection').then((m) => ({ default: m.AboutSection })));

export const AboutPage: React.FC = () => {
  useEffect(() => {
    document.title = 'About Us | MoneyMapper';
  }, []);

  return (
    <Suspense fallback={<div className="min-h-[600px]" aria-hidden="true" />}>
      <AboutSection />
    </Suspense>
  );
};

export default AboutPage;

