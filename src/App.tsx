import React from 'react';
import { BrowserRouter, MemoryRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, ProtectedRoute, PublicOnlyRoute } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { ComingSoonProvider } from './context/ComingSoonContext';
import { FeatureFlagProvider } from './context/FeatureFlagContext';
import { ComingSoonModal } from './components/ComingSoonModal';
import { NavigationBridge } from './components/NavigationBridge';
import { AppShell } from './components/app/AppShell';
import { PublicLayout } from './components/PublicLayout';

import { HomePage } from './pages/HomePage';
const FeaturesPage = React.lazy(() => import('./pages/FeaturesPage').then((m) => ({ default: m.FeaturesPage })));
const InsightsMarketingPage = React.lazy(() => import('./pages/InsightsMarketingPage').then((m) => ({ default: m.InsightsMarketingPage })));
const PricingPage = React.lazy(() => import('./pages/PricingPage').then((m) => ({ default: m.PricingPage })));
const AboutPage = React.lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const LoginPage = React.lazy(() => import('./pages/LoginPage').then((m) => ({ default: m.LoginPage })));
const RegisterPage = React.lazy(() => import('./pages/RegisterPage').then((m) => ({ default: m.RegisterPage })));
const ForgotPasswordPage = React.lazy(() => import('./pages/ForgotPasswordPage').then((m) => ({ default: m.ForgotPasswordPage })));
const ResetPasswordPage = React.lazy(() => import('./pages/ResetPasswordPage').then((m) => ({ default: m.ResetPasswordPage })));
const AuthCallbackPage = React.lazy(() => import('./pages/AuthCallbackPage').then((m) => ({ default: m.AuthCallbackPage })));
const CorporateLoginPage = React.lazy(() => import('./pages/CorporateLoginPage').then((m) => ({ default: m.CorporateLoginPage })));
const DashboardPage = React.lazy(() => import('./pages/DashboardPage').then((m) => ({ default: m.DashboardPage })));
const MasterDataPage = React.lazy(() => import('./pages/MasterDataPage').then((m) => ({ default: m.MasterDataPage })));
const OnboardingPage = React.lazy(() => import('./pages/OnboardingPage').then((m) => ({ default: m.OnboardingPage })));
const WeeklyPage = React.lazy(() => import('./pages/WeeklyPage').then((m) => ({ default: m.WeeklyPage })));
const InsightsPage = React.lazy(() => import('./pages/InsightsPage').then((m) => ({ default: m.InsightsPage })));
const NewsDetailPage = React.lazy(() => import('./pages/NewsDetailPage').then((m) => ({ default: m.NewsDetailPage })));
const GoldRatesPage = React.lazy(() => import('./pages/GoldRatesPage').then((m) => ({ default: m.GoldRatesPage })));
const StockScreenerPage = React.lazy(() => import('./pages/StockScreenerPage').then((m) => ({ default: m.StockScreenerPage })));
const MutualFundScreenerPage = React.lazy(() => import('./pages/MutualFundScreenerPage').then((m) => ({ default: m.MutualFundScreenerPage })));
const MfRecommendationsPage = React.lazy(() => import('./pages/MfRecommendationsPage').then((m) => ({ default: m.MfRecommendationsPage })));
const InsuranceScreenerPage = React.lazy(() => import('./pages/InsuranceScreenerPage').then((m) => ({ default: m.InsuranceScreenerPage })));
const AiAssistantPage = React.lazy(() => import('./pages/AiAssistantPage').then((m) => ({ default: m.AiAssistantPage })));
import { PillarGuard } from './components/common/PillarGuard';
import { FeatureFlagGuard } from './components/common/FeatureFlagGuard';
const InsurancePillarPage = React.lazy(() => import('./pages/pillars/InsurancePillarPage').then((m) => ({ default: m.InsurancePillarPage })));
const IncomePillarPage = React.lazy(() => import('./pages/pillars/IncomePillarPage').then((m) => ({ default: m.IncomePillarPage })));
const WeeklyExpensePredictorPage = React.lazy(() => import('./pages/pillars/WeeklyExpensePredictorPage').then((m) => ({ default: m.WeeklyExpensePredictorPage })));
const MutualFundPillarPage = React.lazy(() => import('./pages/pillars/MutualFundPillarPage').then((m) => ({ default: m.MutualFundPillarPage })));
const EmergencyFundPage = React.lazy(() => import('./pages/pillars/EmergencyFundPage').then((m) => ({ default: m.EmergencyFundPage })));
const SubscriptionPage = React.lazy(() => import('./pages/SubscriptionPage').then((m) => ({ default: m.SubscriptionPage })));
const ProfilePage = React.lazy(() => import('./pages/ProfilePage').then((m) => ({ default: m.ProfilePage })));
const AchievementsPage = React.lazy(() => import('./pages/AchievementsPage').then((m) => ({ default: m.AchievementsPage })));
const ReferralPage = React.lazy(() => import('./pages/ReferralPage').then((m) => ({ default: m.ReferralPage })));
import { CorporateGuard } from './components/common/CorporateGuard';
const CorporateDashboardPage = React.lazy(() => import('./pages/CorporateDashboardPage').then((m) => ({ default: m.CorporateDashboardPage })));
import { LegalLayout } from './pages/legal/LegalLayout';

const PrivacyPolicyPage = React.lazy(() => import('./pages/legal/PrivacyPolicyPage'));
const TermsPage = React.lazy(() => import('./pages/legal/TermsPage'));
const CookiePolicyPage = React.lazy(() => import('./pages/legal/CookiePolicyPage'));
const DisclaimerPage = React.lazy(() => import('./pages/legal/DisclaimerPage'));
const GrievancePage = React.lazy(() => import('./pages/legal/GrievancePage'));
const DeleteMyDataPage = React.lazy(() => import('./pages/legal/DeleteMyDataPage'));
const FaqPage = React.lazy(() => import('./pages/FaqPage'));
const BusinessDetailsPage = React.lazy(() => import('./pages/BusinessDetailsPage'));
const ScoreStoryPage = React.lazy(() => import('./pages/ScoreStoryPage'));

const SuspenseFallback: React.FC = () => (
  <div className="min-h-screen flex items-center justify-center bg-background text-white">
    <div className="w-8 h-8 border-2 border-brand-purple border-t-transparent rounded-full animate-spin" />
  </div>
);

export interface AppProps {
  initialEntries?: string[];
}

export const App: React.FC<AppProps> = ({ initialEntries }) => {
  const RouterComponent = initialEntries ? (MemoryRouter as any) : BrowserRouter;
  const routerProps = initialEntries ? { initialEntries } : {};

  return (
    <RouterComponent {...routerProps}>
      <AuthProvider>
        <ThemeProvider>
          <ToastProvider>
            <ComingSoonProvider>
              <FeatureFlagProvider>
                <NavigationBridge />
                <React.Suspense fallback={<SuspenseFallback />}>
                <Routes>
                  {/* 1. Landing Page */}
                  {/* 1. Public Marketing Routes */}
                  <Route element={<PublicLayout />}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/features" element={<FeaturesPage />} />
                    <Route path="/explore-insights" element={<InsightsMarketingPage />} />
                    <Route path="/pricing" element={<PricingPage />} />
                    <Route path="/about" element={<AboutPage />} />
                  </Route>

                  {/* 2. QR Login Redirect */}
                  <Route path="/qr-login" element={<Navigate to="/login" replace />} />

                  {/* 3. Public Auth Routes */}
                  <Route
                    path="/login"
                    element={
                      <PublicOnlyRoute>
                        <LoginPage />
                      </PublicOnlyRoute>
                    }
                  />
                  <Route
                    path="/register"
                    element={
                      <PublicOnlyRoute>
                        <RegisterPage />
                      </PublicOnlyRoute>
                    }
                  />
                  <Route
                    path="/forgot-password"
                    element={
                      <PublicOnlyRoute>
                        <ForgotPasswordPage />
                      </PublicOnlyRoute>
                    }
                  />
                  <Route path="/auth/callback" element={<AuthCallbackPage />} />
                  <Route path="/reset-password" element={<ResetPasswordPage />} />
                  <Route path="/corporate-login" element={<CorporateLoginPage />} />

                  {/* FAQ Route */}
                  <Route
                    path="/faq"
                    element={
                      <React.Suspense fallback={<SuspenseFallback />}>
                        <FaqPage />
                      </React.Suspense>
                    }
                  />

                  {/* Business Details Route */}
                  <Route
                    path="/business-details"
                    element={
                      <React.Suspense fallback={<SuspenseFallback />}>
                        <BusinessDetailsPage />
                      </React.Suspense>
                    }
                  />

                  {/* Score Story Route */}
                  <Route
                    path="/score-story"
                    element={
                      <React.Suspense fallback={<SuspenseFallback />}>
                        <ScoreStoryPage />
                      </React.Suspense>
                    }
                  />

                  {/* Legal Pages Layout */}
                  <Route element={<LegalLayout />}>
                    <Route
                      path="/privacy-policy"
                      element={
                        <React.Suspense fallback={<SuspenseFallback />}>
                          <PrivacyPolicyPage />
                        </React.Suspense>
                      }
                    />
                    <Route
                      path="/terms-and-conditions"
                      element={
                        <React.Suspense fallback={<SuspenseFallback />}>
                          <TermsPage />
                        </React.Suspense>
                      }
                    />
                    <Route
                      path="/cookie-policy"
                      element={
                        <React.Suspense fallback={<SuspenseFallback />}>
                          <CookiePolicyPage />
                        </React.Suspense>
                      }
                    />
                    <Route
                      path="/disclaimer-and-data-processing-consent"
                      element={
                        <React.Suspense fallback={<SuspenseFallback />}>
                          <DisclaimerPage />
                        </React.Suspense>
                      }
                    />
                    <Route
                      path="/grievance-redressal-policy"
                      element={
                        <React.Suspense fallback={<SuspenseFallback />}>
                          <GrievancePage />
                        </React.Suspense>
                      }
                    />
                    <Route
                      path="/delete_my_data"
                      element={
                        <React.Suspense fallback={<SuspenseFallback />}>
                          <DeleteMyDataPage />
                        </React.Suspense>
                      }
                    />
                  </Route>

                  {/* SEO & Legacy .html URL Redirects */}
                  <Route path="/privacy-policy.html" element={<Navigate to="/privacy-policy" replace />} />
                  <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
                  <Route path="/terms-and-conditions.html" element={<Navigate to="/terms-and-conditions" replace />} />
                  <Route path="/terms" element={<Navigate to="/terms-and-conditions" replace />} />
                  <Route path="/cookie-policy.html" element={<Navigate to="/cookie-policy" replace />} />
                  <Route path="/grievance-redressal-policy.html" element={<Navigate to="/grievance-redressal-policy" replace />} />
                  <Route path="/disclaimer" element={<Navigate to="/disclaimer-and-data-processing-consent" replace />} />
                  <Route path="/disclaimer-and-data-processing-consent.html" element={<Navigate to="/disclaimer-and-data-processing-consent" replace />} />
                  <Route path="/faq.html" element={<Navigate to="/faq" replace />} />
                  <Route path="/business-details.html" element={<Navigate to="/business-details" replace />} />
                  <Route path="/moneymapper-score-story.html" element={<Navigate to="/score-story" replace />} />
                  <Route path="/delete_my_data.html" element={<Navigate to="/delete_my_data" replace />} />
                  <Route path="/data-deletion-request" element={<Navigate to="/delete_my_data" replace />} />
                  <Route path="/data-deletion-request.html" element={<Navigate to="/delete_my_data" replace />} />

                  {/* 4. Canonical Redirects */}
                  <Route path="/main" element={<Navigate to="/dashboard" replace />} />
                  <Route path="/assistant" element={<Navigate to="/ai-assistant" replace />} />
                  <Route path="/corporate/login" element={<Navigate to="/corporate-login" replace />} />
                  <Route path="/corporate/dashboard" element={<Navigate to="/corporate-dashboard" replace />} />
                  <Route path="/emergency_fund_p" element={<Navigate to="/pillars/emergency" replace />} />
                  <Route path="/income_p" element={<Navigate to="/pillars/income" replace />} />
                  <Route path="/mutual_fund_p" element={<Navigate to="/pillars/investments" replace />} />
                  <Route path="/insurance_p" element={<Navigate to="/pillars/insurance" replace />} />
                  <Route path="/weekly_expense_p" element={<Navigate to="/pillars/expenses" replace />} />
                  <Route path="/ai" element={<Navigate to="/insights" replace />} />
                  <Route path="/stock_screener" element={<Navigate to="/stock-screener" replace />} />
                  <Route path="/mf_screener" element={<Navigate to="/mf-screener" replace />} />
                  <Route path="/insurance_screener" element={<Navigate to="/insurance-screener" replace />} />
                  <Route path="/master_data" element={<Navigate to="/master-data" replace />} />

                  {/* 5. Protected Routes wrapped in ProtectedRoute + AppShell */}
                  <Route
                    element={
                      <ProtectedRoute>
                        <AppShell />
                      </ProtectedRoute>
                    }
                  >
                    <Route path="/dashboard" element={<DashboardPage />} />
                    <Route path="/insights" element={<InsightsPage />} />
                    <Route
                      path="/ai-assistant"
                      element={
                        <FeatureFlagGuard featureKey="ai_assistant">
                          <AiAssistantPage />
                        </FeatureFlagGuard>
                      }
                    />
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route
                      path="/weekly"
                      element={
                        <FeatureFlagGuard featureKey="weekly_expense">
                          <WeeklyPage />
                        </FeatureFlagGuard>
                      }
                    />
                    <Route path="/onboarding" element={<OnboardingPage />} />
                    <Route path="/master-data" element={<MasterDataPage />} />
                    <Route path="/subscription" element={<SubscriptionPage />} />
                    <Route path="/achievements" element={<AchievementsPage />} />
                    <Route path="/referral" element={<ReferralPage />} />

                    {/* Pillar Routes & Aliases */}
                    <Route
                      path="/pillars/expenses"
                      element={
                        <FeatureFlagGuard featureKey="weekly_expense">
                          <WeeklyExpensePredictorPage />
                        </FeatureFlagGuard>
                      }
                    />
                    <Route
                      path="/pillars/weekly-expense"
                      element={
                        <FeatureFlagGuard featureKey="weekly_expense">
                          <WeeklyExpensePredictorPage />
                        </FeatureFlagGuard>
                      }
                    />
                    <Route
                      path="/pillars/income"
                      element={
                        <FeatureFlagGuard featureKey="income_pillar">
                          <IncomePillarPage />
                        </FeatureFlagGuard>
                      }
                    />
                    <Route
                      path="/pillars/emergency"
                      element={
                        <FeatureFlagGuard featureKey="emergency_fund">
                          <PillarGuard pillarName="emergency">
                            <EmergencyFundPage />
                          </PillarGuard>
                        </FeatureFlagGuard>
                      }
                    />
                    <Route
                      path="/pillars/emergency-fund"
                      element={
                        <FeatureFlagGuard featureKey="emergency_fund">
                          <PillarGuard pillarName="emergency">
                            <EmergencyFundPage />
                          </PillarGuard>
                        </FeatureFlagGuard>
                      }
                    />
                    <Route
                      path="/pillars/insurance"
                      element={
                        <FeatureFlagGuard featureKey="insurance">
                          <PillarGuard pillarName="insurance">
                            <InsurancePillarPage />
                          </PillarGuard>
                        </FeatureFlagGuard>
                      }
                    />
                    <Route
                      path="/pillars/investments"
                      element={
                        <FeatureFlagGuard featureKey="mutual_funds">
                          <PillarGuard pillarName="investments">
                            <MutualFundPillarPage />
                          </PillarGuard>
                        </FeatureFlagGuard>
                      }
                    />
                    <Route
                      path="/pillars/mutual-fund"
                      element={
                        <FeatureFlagGuard featureKey="mutual_funds">
                          <PillarGuard pillarName="investments">
                            <MutualFundPillarPage />
                          </PillarGuard>
                        </FeatureFlagGuard>
                      }
                    />

                    {/* Screener & Market Routes */}
                    <Route
                      path="/gold-rates"
                      element={
                        <FeatureFlagGuard featureKey="gold_rates">
                          <GoldRatesPage />
                        </FeatureFlagGuard>
                      }
                    />
                    <Route
                      path="/market/gold"
                      element={
                        <FeatureFlagGuard featureKey="gold_rates">
                          <GoldRatesPage />
                        </FeatureFlagGuard>
                      }
                    />
                    <Route
                      path="/stock-screener"
                      element={
                        <FeatureFlagGuard featureKey="stock_screener">
                          <StockScreenerPage />
                        </FeatureFlagGuard>
                      }
                    />
                    <Route
                      path="/market/stocks"
                      element={
                        <FeatureFlagGuard featureKey="stock_screener">
                          <StockScreenerPage />
                        </FeatureFlagGuard>
                      }
                    />
                    <Route
                      path="/mf-screener"
                      element={
                        <FeatureFlagGuard featureKey="mutual_funds">
                          <MutualFundScreenerPage />
                        </FeatureFlagGuard>
                      }
                    />
                    <Route
                      path="/market/funds"
                      element={
                        <FeatureFlagGuard featureKey="mutual_funds">
                          <MutualFundScreenerPage />
                        </FeatureFlagGuard>
                      }
                    />
                    <Route path="/mf-recommendations" element={<MfRecommendationsPage />} />
                    <Route
                      path="/insurance-screener"
                      element={
                        <FeatureFlagGuard featureKey="insurance">
                          <InsuranceScreenerPage />
                        </FeatureFlagGuard>
                      }
                    />
                    <Route
                      path="/market/insurance"
                      element={
                        <FeatureFlagGuard featureKey="insurance">
                          <InsuranceScreenerPage />
                        </FeatureFlagGuard>
                      }
                    />
                    <Route path="/news/:id" element={<NewsDetailPage />} />
                  </Route>

                  {/* 6. Corporate Dashboard Route (Dedicated Corporate Experience) */}
                  <Route
                    path="/corporate-dashboard"
                    element={
                      <ProtectedRoute>
                        <CorporateGuard>
                          <CorporateDashboardPage />
                        </CorporateGuard>
                      </ProtectedRoute>
                    }
                  />

                  {/* 7. Unknown Route Fallback */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
                </React.Suspense>

                {/* Universal Coming Soon / Please Login Modal */}
                <ComingSoonModal />
              </FeatureFlagProvider>
            </ComingSoonProvider>
          </ToastProvider>
        </ThemeProvider>
      </AuthProvider>
    </RouterComponent>
  );
};

export default App;
