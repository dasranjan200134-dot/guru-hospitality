import { Mail, MapPin, Phone, MessageSquare } from 'lucide-react';
import { AppRoute } from '../types/navigation';
import { COMPANY_INFO } from '../data/siteContent';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const linkClass =
    'text-sm text-[#CBD5E1] hover:text-[#F7F5F0] transition-colors duration-150 text-left cursor-pointer';

  return (
    <footer className="bg-[#0F1F38] text-[#F7F5F0] border-t border-[#1E3356]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#1E3356]">
          {/* Brand & Credentials */}
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C49A45] rounded-sm"
            >
              <BrandMark light />
            </button>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              Part of the {COMPANY_INFO.parentGroup}. Delivering E-Verified international
              hospitality staffing and property growth solutions across the United States.
            </p>
            <p className="text-xs text-[#C49A45] font-medium">
              USCIS E-Verified · NJ MBE Certified · NJ SBE Certified
            </p>
          </div>

          {/* Primary Navigation Pages */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-[#F7F5F0] tracking-wide">
              Company &amp; Talent
            </h2>
            <ul className="space-y-2.5">
              <li>
                <button type="button" onClick={() => onNavigate('home')} className={linkClass}>
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('about')} className={linkClass}>
                  About Us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('our-team')} className={linkClass}>
                  Our Team
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('employers')} className={linkClass}>
                  Employers
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('employees')} className={linkClass}>
                  Employees
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('career')} className={linkClass}>
                  Career
                </button>
              </li>
            </ul>
          </div>

          {/* Services & Support Pages */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-[#F7F5F0] tracking-wide">
              Offerings &amp; Resources
            </h2>
            <ul className="space-y-2.5">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('product-offering')}
                  className={linkClass}
                >
                  Product Offering
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('services')} className={linkClass}>
                  All Services
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('flexsourcing')} className={linkClass}>
                  FlexSourcing
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('social-media')} className={linkClass}>
                  Social Media &amp; Digital
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('faq')} className={linkClass}>
                  FAQ
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('contact')} className={linkClass}>
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Office Contact */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-[#F7F5F0] tracking-wide">
              Princeton Headquarters
            </h2>
            <ul className="space-y-3 text-sm text-[#CBD5E1]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C49A45] mt-0.5 shrink-0" />
                <span>{COMPANY_INFO.address}</span>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#F7F5F0] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#C49A45] shrink-0" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-[#F7F5F0] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#C49A45] shrink-0" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#F7F5F0] transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#C49A45] shrink-0" />
                  <span>WhatsApp Operations Desk</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 grid grid-cols-1 md:grid-cols-3 items-center gap-4 text-xs text-[#94A3B8] text-center">
          <p className="md:text-left">
            © {new Date().getFullYear()} {COMPANY_INFO.name} · {COMPANY_INFO.parentGroup}. All
            rights reserved.
          </p>
          <p className="text-center">
            <a
              href="https://www.aksglobaltech.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold tracking-wider text-[#CBD5E1] hover:text-[#C49A45] transition-colors"
            >
              POWERED BY AKS GLOBALTECH
            </a>
          </p>
          <p className="md:text-right">
            Princeton, New Jersey · Nationwide U.S. Hospitality Placement
          </p>
        </div>
      </div>
    </footer>
  );
}
