import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Shield, ChevronDown, Mail } from 'lucide-react';
import { MONEYMAPPER_LOGO } from '../config/brand';
import { useDeviceOS } from '../hooks/useDeviceOS';
import { IosInstallGuide } from './IosInstallGuide';
import playBadge from '../assets/badges/google-play-badge.webp';
import { APK_FILE_NAME, getApkDownloadHref, PLAY_STORE_URL } from '../config/appDownload';

// Custom Crisp SVGs matching Lucide stroke style for Brand Socials
const XIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const LinkedinIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.3a1.6 1.6 0 0 0-1.6 1.6 1.6 1.6 0 0 0 1.6 1.6 1.6 1.6 0 0 0 1.6-1.6 1.6 1.6 0 0 0-1.6-1.6z" />
  </svg>
);

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const YoutubeIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="#0d0a1a" />
  </svg>
);

export const Footer: React.FC = () => {
  const [contactOpen, setContactOpen] = useState(false);
  const [isIosGuideOpen, setIsIosGuideOpen] = useState(false);
  const os = useDeviceOS();
  const contactRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (!contactOpen) return;

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (contactRef.current && !contactRef.current.contains(event.target as Node)) {
        setContactOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setContactOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside, { passive: true });
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [contactOpen]);

  const socialLinks: {
    name: string;
    icon: React.FC<{ className?: string }>;
    href?: string;
    target?: string;
    rel?: string;
  }[] = [
    { name: 'X', icon: XIcon, href: '#' },
    {
      name: 'LinkedIn',
      icon: LinkedinIcon,
      href: 'https://www.linkedin.com/company/moneymapper/',
      target: '_blank',
      rel: 'noopener noreferrer',
    },
    {
      name: 'Instagram',
      icon: InstagramIcon,
      href: 'https://www.instagram.com/moneymapper_in?srtk=MThrcXZ2Y3RhMGppMw%3D%3D',
      target: '_blank',
      rel: 'noopener noreferrer',
    },
    { name: 'YouTube', icon: YoutubeIcon },
  ];

  const productLinks: { label: string; path: string }[] = [
    { label: 'Features', path: '/features' },
    { label: 'Insights', path: '/explore-insights' },
    { label: 'AI Assistant', path: '/features' },
    { label: 'Pricing', path: '/pricing' },
  ];

  const companyLinks: { label: string; path?: string }[] = [
    { label: 'About Us', path: '/about' },
    { label: 'Blog' },
  ];

  const supportLinks: { label: string; href?: string }[] = [
    { label: 'Help Center' },
    { label: 'FAQs', href: '/faq' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Service', href: '/terms-and-conditions' },
    { label: 'Cookie Policy', href: '/cookie-policy' },
    { label: 'Grievance Redressal Policy', href: '/grievance-redressal-policy' },
    { label: 'Disclaimer & Data Consent', href: '/disclaimer-and-data-processing-consent' },
    { label: 'Data Deletion Request', href: '/delete_my_data' },
  ];

  return (
    <footer className="relative bg-[#06040f] border-t border-white/[0.08] text-white text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-14 pb-8">
        
        {/* Main Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 text-left">
          
          {/* Left Column: Brand, Tagline & Socials */}
          <div className="lg:col-span-4 text-left">
            <div className="flex items-center gap-2.5">
              <img
                src={MONEYMAPPER_LOGO}
                alt="MoneyMapper"
                loading="lazy"
                decoding="async"
                className="w-7 h-7 sm:w-8 sm:h-8 object-contain"
              />
              <span className="text-xl font-bold text-white tracking-tight">MoneyMapper</span>
            </div>

            <p className="text-xs text-white/50 mt-3 mb-5 max-w-xs leading-relaxed text-left">
              Your AI-Powered Personal Money Manager
            </p>

            {/* Circular Social Buttons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                const buttonClasses =
                  'w-8 h-8 rounded-full bg-[#161326] border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:border-white/25 hover:bg-[#1f1a35] transition-all shadow-sm';

                if (social.href) {
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target={social.target}
                      rel={social.rel}
                      aria-label={social.name}
                      className={`${buttonClasses} cursor-pointer`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </a>
                  );
                }

                return (
                  <span
                    key={social.name}
                    role="img"
                    aria-label={social.name}
                    className={`${buttonClasses} cursor-default`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                );
              })}
            </div>

            {/* Google Play Store Badge / iOS Web App Link & Trademark */}
            <div className="mt-4 text-left">
              {os === 'ios' ? (
                <button
                  id="footer-download-ios-btn"
                  type="button"
                  onClick={() => setIsIosGuideOpen(true)}
                  className="text-xs text-purple-200 hover:text-white underline underline-offset-4 transition-colors cursor-pointer bg-transparent border-0 p-0 text-left"
                >
                  Download web app for iOS
                </button>
              ) : (
                <a
                  id="footer-google-play-btn"
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Get MoneyMapper on Google Play"
                  className="inline-block transition-opacity hover:opacity-90 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple/60 rounded-lg"
                >
                  <img
                    src={playBadge}
                    alt="Get it on Google Play"
                    width={568}
                    height={176}
                    loading="lazy"
                    decoding="async"
                    className="h-10 w-auto"
                  />
                </a>
              )}
              <p className="mt-2 text-[10px] text-white/30 leading-snug">
                Google Play and the Google Play logo are trademarks of Google LLC.
              </p>
            </div>

            {/* Company Info & Registered Address */}
            <div className="mt-5 text-xs text-white/50 leading-relaxed max-w-xs sm:max-w-sm text-left">
              <p className="font-semibold text-white/70">MONEZRAMAPPER Private Limited</p>
              <p className="mt-1">
                Registered Address: Jawahar Nagar, D.S.S Stadium, Shop No. 3, Satna, Raghurajnagar, Madhya Pradesh, India - 485001
              </p>
            </div>
          </div>

          {/* Three Link Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8 text-left">
            
            {/* 1. Product */}
            <div>
              <h3 className="text-sm font-semibold text-white mb-3 tracking-wide text-left">Product</h3>
              <ul className="space-y-2">
                {productLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.path}
                      className="text-xs text-white/50 hover:text-white transition-colors text-left py-0.5 block cursor-pointer"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                {os !== 'ios' && (
                  <li>
                    <a
                      href={getApkDownloadHref()}
                      download={APK_FILE_NAME}
                      rel="noopener noreferrer"
                      className="text-xs text-white/50 hover:text-white transition-colors text-left py-0.5 block cursor-pointer"
                    >
                      Download App (APK)
                    </a>
                  </li>
                )}
              </ul>
            </div>

            {/* 2. Company */}
            <div>
              <h3 className="text-sm font-semibold text-white mb-3 tracking-wide text-left">Company</h3>
              <ul className="space-y-2">
                {companyLinks.map((item) => (
                  <li key={item.label}>
                    {item.path ? (
                      <Link
                        to={item.path}
                        className="text-xs text-white/50 hover:text-white transition-colors text-left py-0.5 block cursor-pointer"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <span className="text-xs text-white/50 text-left py-0.5 block cursor-default">
                        {item.label}
                      </span>
                    )}
                  </li>
                ))}
                <li ref={contactRef}>
                  <button
                    type="button"
                    onClick={() => setContactOpen((prev) => !prev)}
                    aria-expanded={contactOpen}
                    aria-controls="footer-contact-panel"
                    className="text-xs text-white/50 hover:text-white transition-colors text-left py-0.5 cursor-pointer flex items-center gap-1 w-full"
                  >
                    <span>Contact Us</span>
                    <ChevronDown
                      className={`w-3 h-3 transition-transform duration-200 ${
                        contactOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {contactOpen && (
                    <div
                      id="footer-contact-panel"
                      className="mt-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 flex items-center gap-2 animate-fade-in"
                    >
                      <Mail className="w-3.5 h-3.5 text-white/70 shrink-0" />
                      <a
                        href="mailto:info@moneymapper.in"
                        className="text-xs text-white/70 hover:text-white transition-colors break-all"
                      >
                        info@moneymapper.in
                      </a>
                    </div>
                  )}
                </li>
              </ul>
            </div>

            {/* 3. Support */}
            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-sm font-semibold text-white mb-3 tracking-wide text-left">Support</h3>
              <ul className="space-y-2">
                {supportLinks.map((item) => (
                  <li key={item.label}>
                    {item.href ? (
                      item.href.startsWith('http') || item.href.startsWith('mailto:') ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-white/50 hover:text-white transition-colors text-left py-0.5 block cursor-pointer"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          to={item.href}
                          className="text-xs text-white/50 hover:text-white transition-colors text-left py-0.5 block cursor-pointer"
                        >
                          {item.label}
                        </Link>
                      )
                    ) : (
                      <span className="text-xs text-white/50 text-left py-0.5 block cursor-default">
                        {item.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>

        {/* Divider Line */}
        <div className="border-t border-white/[0.08] mt-12 mb-6" />

        {/* Bottom Bar: Copyright (left) & Security Badges (right) */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <div>
            <span>© {new Date().getFullYear()} MoneyMapper. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            {/* SSL Secured Badge (Decorative, non-clickable) */}
            <div className="flex items-center gap-1.5 text-white/60 select-none">
              <div className="w-4 h-4 rounded bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <Lock className="w-2.5 h-2.5 text-emerald-400" />
              </div>
              <span className="text-xs font-medium text-white/70">SSL Secured</span>
            </div>

            {/* Data Protected Badge (Decorative, non-clickable) */}
            <div className="flex items-center gap-1.5 text-white/60 select-none">
              <div className="w-4 h-4 rounded bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <Shield className="w-2.5 h-2.5 text-emerald-400" />
              </div>
              <span className="text-xs font-medium text-white/70">Data Protected</span>
            </div>
          </div>
        </div>

      </div>

      {/* iOS Install Guide Modal */}
      <IosInstallGuide isOpen={isIosGuideOpen} onClose={() => setIsIosGuideOpen(false)} />
    </footer>
  );
};

export default Footer;
