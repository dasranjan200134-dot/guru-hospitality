import { useState } from 'react';
import { Mail, Menu, Phone, X } from 'lucide-react';
import { AppRoute } from '../types/navigation';
import { COMPANY_INFO } from '../data/siteContent';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

const PRIMARY_NAV_ITEMS: { label: string; route: AppRoute; matches: AppRoute[] }[] = [
  { label: 'Home', route: 'home', matches: ['home'] },
  { label: 'Career', route: 'career', matches: ['career'] },
  { label: 'Employers', route: 'employers', matches: ['employers'] },
  { label: 'Employees', route: 'employees', matches: ['employees'] },
  { label: 'Product Offering', route: 'product-offering', matches: ['product-offering'] },
  { label: 'About Us', route: 'about', matches: ['about', 'our-team'] },
  { label: 'Services', route: 'services', matches: ['services', 'flexsourcing', 'social-media'] },
];

const MOBILE_ALL_ROUTES: { label: string; route: AppRoute }[] = [
  { label: 'Home', route: 'home' },
  { label: 'About Us', route: 'about' },
  { label: 'Our Team', route: 'our-team' },
  { label: 'Employers', route: 'employers' },
  { label: 'Employees', route: 'employees' },
  { label: 'Career', route: 'career' },
  { label: 'Product Offering', route: 'product-offering' },
  { label: 'Services', route: 'services' },
  { label: 'FlexSourcing', route: 'flexsourcing' },
  { label: 'Social Media & Digital', route: 'social-media' },
  { label: 'FAQ', route: 'faq' },
  { label: 'Contact Us', route: 'contact' },
];

function SocialIconLinks() {
  const iconButtonClass =
    'inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#172B4D] border border-[#26416E] text-[#F7F5F0] hover:text-[#0F1F38] hover:bg-[#C49A45] hover:border-[#C49A45] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C49A45]';

  return (
    <div className="flex items-center gap-2.5" aria-label="Guru Hospitality social media links">
      <a
        href={COMPANY_INFO.socialLinks.facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Guru Hospitality on Facebook"
        title="Facebook"
        className={iconButtonClass}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
          <path d="M13.5 9H16l-.5 3h-2v9h-3.2v-9H8.5V9h1.8V7.2c0-2.1 1.2-3.7 3.6-3.7h2.1v2.9h-1.4c-.8 0-1.1.4-1.1 1.1V9z" />
        </svg>
      </a>

      <a
        href={COMPANY_INFO.socialLinks.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Guru Hospitality on LinkedIn"
        title="LinkedIn"
        className={iconButtonClass}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.42 8.22 13.48 9.18 13.02 9.91V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.07 12.11 17.07 13.6V19.5H20.44V13.02Z" />
        </svg>
      </a>

      <a
        href={COMPANY_INFO.socialLinks.youtube}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Guru Hospitality on YouTube"
        title="YouTube"
        className={iconButtonClass}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-[22px] h-[22px]" aria-hidden="true">
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.75 12 4.75 12 4.75s-5.93 0-7.64.49A2.75 2.75 0 0 0 2.42 7.19 28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.49 7.64.49 7.64.49s5.93 0 7.64-.49a2.75 2.75 0 0 0 1.94-1.95A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81ZM10 15.2V8.8l5.5 3.2-5.5 3.2Z" />
        </svg>
      </a>

      <a
        href={COMPANY_INFO.socialLinks.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Guru Hospitality on Instagram"
        title="Instagram"
        className={iconButtonClass}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5"
          aria-hidden="true"
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" ry="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      </a>
    </div>
  );
}

export function Navbar({ activeRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (route: AppRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F7F5F0]/95 backdrop-blur-sm border-b border-[#E2DDD3]">
      {/* Contrasting Top Header Utility Bar Above Navbar */}
      <div className="bg-[#0F1F38] text-[#F7F5F0] border-b border-[#1E3356]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3">
          <SocialIconLinks />

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[#CBD5E1]">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-[#C49A45] transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#C49A45]" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-[#C49A45] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#C49A45]" />
              <span>{COMPANY_INFO.email}</span>
            </a>
            <span className="hidden md:inline text-[#94A3B8]">
              USCIS E-Verified · Princeton, NJ
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-24 flex items-center justify-between gap-4 xl:gap-8">
        {/* Zone 1: Brand Wordmark + Emblem */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('home');
          }}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C49A45] rounded-sm shrink-0"
        >
          <BrandMark />
        </a>

        {/* Zone 2: Primary single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-sm font-medium text-[#475569]"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = item.matches.includes(activeRoute);
            return (
              <a
                key={item.route}
                href={`/${item.route === 'home' ? '' : item.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(item.route);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C49A45] ${
                  isActive
                    ? 'text-[#0F1F38] font-semibold'
                    : 'text-[#475569] hover:text-[#0F1F38]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#C49A45] transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Contact Us CTA action (desktop) + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('contact')}
            aria-current={activeRoute === 'contact' ? 'page' : undefined}
            className={`hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C49A45] cursor-pointer ${
              activeRoute === 'contact'
                ? 'bg-[#C49A45] text-[#0F1F38]'
                : 'text-[#F7F5F0] bg-[#0F1F38] hover:bg-[#172B4D]'
            }`}
          >
            Contact Us
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#E2DDD3] bg-white text-[#0F1F38] hover:bg-[#EFECE4] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-[#E2DDD3] bg-[#F7F5F0] px-4 py-4 max-h-[80vh] overflow-y-auto"
        >
          <div className="grid grid-cols-1 gap-1">
            {MOBILE_ALL_ROUTES.map((item) => {
              const isActive = activeRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={`/${item.route === 'home' ? '' : item.route}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect(item.route);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between min-h-[44px] px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#0F1F38] text-[#F7F5F0]'
                      : 'text-[#0F1F38] hover:bg-[#EFECE4]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs text-[#C49A45]">Active</span>}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
