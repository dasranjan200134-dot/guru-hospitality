import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  CheckCircle2,
  Globe,
  Megaphone,
  MessageSquareText,
  Users,
} from 'lucide-react';
import { AppRoute } from '../types/navigation';
import { IMAGES } from '../data/siteContent';
import { EditorialImage } from '../components/BrandMark';

interface ServicesPageProps {
  initialFocus?: 'all' | 'flexsourcing' | 'social-media' | 'revenue-reputation' | 'kpo';
  onNavigate: (route: AppRoute) => void;
}

interface HospitalityServiceBlock {
  id: 'hospitality-staffing' | 'revenue-management' | 'digital-marketing' | 'reputation-management' | 'website-design' | 'flexsourcing-kpo';
  number: string;
  sectionLabel: string;
  title: string;
  shortTag: string;
  summary: string;
  outcomes: string[];
  deliverables: string[];
  ctaLabel: string;
  ctaRoute: AppRoute;
  icon: typeof Users;
}

const SERVICE_SECTIONS: HospitalityServiceBlock[] = [
  {
    id: 'hospitality-staffing',
    number: '01',
    sectionLabel: 'Hospitality Staffing',
    title: 'Hospitality Staffing & Immigration Compliance',
    shortTag: 'E-Verified International & U.S. Placement',
    summary:
      'We recruit, vet, and place skilled international and domestic hospitality personnel across front desk, night audit, housekeeping, culinary, banquet, and guest call centers—handling USCIS E-Verify, legal work-permit coordination, and full HR/payroll.',
    outcomes: [
      'Eliminate chronic front-office, housekeeping, and kitchen shortages',
      '100% E-Verify verification and legal employment authorization',
      'Single-partner HR, payroll, and onboarding administration',
    ],
    deliverables: [
      'International & U.S. candidate sourcing and skill vetting',
      'In-house USCIS sponsorship & I-9 compliance management',
      'Turnkey payroll, tax withholding, and arrival support',
    ],
    ctaLabel: 'Request Hospitality Staffing',
    ctaRoute: 'employers',
    icon: Users,
  },
  {
    id: 'revenue-management',
    number: '02',
    sectionLabel: 'Revenue Management',
    title: 'Hotel & Motel Revenue Management Systems',
    shortTag: 'ADR Optimization & Occupancy Yield',
    summary:
      'Structured room-rate pricing, seasonal demand forecasting, and OTA channel parity engineered for independent hotels, motels, and franchised properties to capture maximum RevPAR.',
    outcomes: [
      'Higher Average Daily Rate (ADR) across peak and shoulder seasons',
      'Reduced rate leakage across third-party distribution channels',
      'Clear weekly pacing and occupancy reports for owners and GMs',
    ],
    deliverables: [
      'Dynamic BAR pricing & local comp-set rate tracking',
      'OTA inventory allocation & parity auditing',
      'Direct-booking rate advantage strategy',
    ],
    ctaLabel: 'Discuss Revenue Management',
    ctaRoute: 'contact',
    icon: BarChart3,
  },
  {
    id: 'digital-marketing',
    number: '03',
    sectionLabel: 'Digital Marketing',
    title: 'Hospitality Digital Marketing & Social Media',
    shortTag: 'Email Campaigns · Promotional Flyers · Video · SEO',
    summary:
      'Targeted hotel and restaurant campaigns—spanning seasonal email marketing, promotional flyers, short-form property video assets, local hospitality SEO, and managed social media calendars.',
    outcomes: [
      'Consistent local search rankings for travelers and group events',
      'Stronger direct guest inquiries without raising OTA commissions',
      'Cohesive visual promotions across social feeds and email',
    ],
    deliverables: [
      'Managed social media content, flyers & promotional video reels',
      'Email marketing automation for repeat stays & banquet events',
      'Hospitality SEO and Google Business Profile optimization',
    ],
    ctaLabel: 'Schedule Marketing Consultation',
    ctaRoute: 'contact',
    icon: Megaphone,
  },
  {
    id: 'reputation-management',
    number: '04',
    sectionLabel: 'Reputation Management',
    title: 'Online Reputation & Guest Review Management',
    shortTag: 'TripAdvisor · Google · Booking.com · Expedia',
    summary:
      'Daily monitoring and courteous, brand-aligned responses across every major guest review channel so your public property rating accurately reflects your on-site hospitality standards.',
    outcomes: [
      'Timely, professional responses to verified positive and critical reviews',
      'Early GM escalation of recurring housekeeping or check-in friction',
      'Higher traveler booking confidence on TripAdvisor and Google',
    ],
    deliverables: [
      'Daily monitoring on TripAdvisor, Google, Booking.com & Expedia',
      'Property-specific guest response workflows within 24–48 hours',
      'Monthly sentiment & operational feedback briefings',
    ],
    ctaLabel: 'Protect Property Reputation',
    ctaRoute: 'contact',
    icon: MessageSquareText,
  },
  {
    id: 'website-design',
    number: '05',
    sectionLabel: 'Website Design',
    title: 'Privacy-Compliant Hospitality Website Design',
    shortTag: 'Secure, Mobile-Responsive & Direct-Booking Ready',
    summary:
      'Custom hotel, motel, and restaurant websites engineered for mobile speed, SSL privacy compliance, ADA accessibility awareness, and seamless direct room or table reservation flows.',
    outcomes: [
      'Higher direct-booking conversion on desktop and mobile devices',
      'Privacy-compliant, SSL-hardened guest inquiry and booking forms',
      'Modern property presentation matching brand franchise standards',
    ],
    deliverables: [
      'Responsive hospitality website architecture & copywriting',
      'Booking engine & PMS link integration',
      'Privacy policy, cookie compliance & performance tuning',
    ],
    ctaLabel: 'Request Website Design',
    ctaRoute: 'contact',
    icon: Globe,
  },
  {
    id: 'flexsourcing-kpo',
    number: '06',
    sectionLabel: 'FlexSourcing & KPO',
    title: 'FlexSourcing 24/7 & Hospitality KPO Outsourcing',
    shortTag: 'On-Demand Shift Scaling · Accounting & Paralegal Support',
    summary:
      'Combine our 24/7 FlexSourcing workforce model for rapid shift continuity with Hospitality KPO outsourcing—offloading daily night-audit reconciliation, accounts payable, vendor ledgers, and paralegal paperwork.',
    outcomes: [
      '24/7 rapid-response staffing coverage for sudden vacancies or buyouts',
      'Clean monthly hotel P&L closes and audited daily night-audit logs',
      'Lower fixed labor and back-office administrative overhead',
    ],
    deliverables: [
      '24/7 FlexSourcing front-office, banquet & housekeeping rosters',
      'Hospitality bookkeeping, vendor invoicing & night-audit reconciliation',
      'Structured paralegal & compliance documentation support',
    ],
    ctaLabel: 'Configure FlexSourcing & KPO',
    ctaRoute: 'employers',
    icon: Briefcase,
  },
];

export function ServicesPage({ initialFocus = 'all', onNavigate }: ServicesPageProps) {
  const [selectedSection, setSelectedSection] = useState<string>('all');

  useEffect(() => {
    if (initialFocus === 'flexsourcing') setSelectedSection('flexsourcing-kpo');
    else if (initialFocus === 'social-media') setSelectedSection('digital-marketing');
    else if (initialFocus === 'revenue-reputation') setSelectedSection('revenue-management');
    else if (initialFocus === 'kpo') setSelectedSection('flexsourcing-kpo');
    else setSelectedSection('all');
  }, [initialFocus]);

  const handleSelectSection = (sectionId: string) => {
    setSelectedSection(sectionId);
    if (sectionId === 'all') {
      onNavigate('services');
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
      {/* Intro Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
              Services · Workforce, Revenue, Digital &amp; Operations
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#0F1F38] text-balance">
              Hospitality services built for staffing, revenue, digital growth, and KPO.
            </h1>
            <p className="text-base text-[#475569] leading-relaxed">
              Every service from Guru Hospitality supports hotels, motels, resorts, and
              restaurants across six core disciplines: Hospitality Staffing, Revenue Management,
              Digital Marketing, Reputation Management, Website Design, and FlexSourcing &amp; KPO.
            </p>
          </div>

          {/* Interactive Service Section Jump Bar */}
          <div
            role="tablist"
            aria-label="Navigate hospitality service sections"
            className="flex flex-wrap gap-1.5 p-1.5 bg-[#EFECE4] border border-[#E2DDD3] rounded-md self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedSection === 'all'}
              onClick={() => handleSelectSection('all')}
              className={`px-3 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedSection === 'all'
                  ? 'bg-[#0F1F38] text-[#F7F5F0] font-semibold'
                  : 'text-[#475569] hover:text-[#0F1F38]'
              }`}
            >
              All 6 Services
            </button>
            {SERVICE_SECTIONS.map((sec) => {
              const active = selectedSection === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectSection(sec.id)}
                  className={`px-3 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0F1F38] text-[#F7F5F0] font-semibold'
                      : 'text-[#475569] hover:text-[#0F1F38]'
                  }`}
                >
                  {sec.sectionLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full min-h-[280px] sm:min-h-[340px] rounded-lg overflow-hidden border border-[#E2DDD3] bg-[#0F1F38]">
            <EditorialImage
              src={IMAGES.servicesDigital}
              alt="Hospitality executive reviewing hotel occupancy and digital booking analytics"
              fallbackLabel="Hospitality Growth & Revenue"
              className="w-full h-full lg:h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 6 Structured Service Sections */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {SERVICE_SECTIONS.map((service) => {
          const Icon = service.icon;
          const isHighlighted = selectedSection === service.id;
          return (
            <article
              key={service.id}
              id={service.id}
              className={`bg-white rounded-lg p-7 flex flex-col justify-between gap-6 scroll-mt-24 border transition-colors ${
                isHighlighted ? 'border-[#0F1F38] ring-1 ring-[#C49A45]/40' : 'border-[#E2DDD3]'
              }`}
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
                  <span className="inline-flex items-center gap-2 font-semibold text-[#8A6A24] tabular-nums">
                    <Icon className="w-4 h-4 text-[#C49A45]" />
                    <span>
                      {service.number}. {service.sectionLabel}
                    </span>
                  </span>
                  <span>{service.shortTag}</span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F1F38]">
                  {service.title}
                </h2>

                <p className="text-sm text-[#475569] leading-relaxed">{service.summary}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-3 border-t border-[#EFECE4]">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[#0F1F38]">Property Outcomes</p>
                    <ul className="space-y-1.5">
                      {service.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="flex items-start gap-2 text-xs text-[#475569]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#C49A45] mt-0.5 shrink-0" />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[#0F1F38]">Key Deliverables</p>
                    <ul className="space-y-1.5">
                      {service.deliverables.map((deliv) => (
                        <li key={deliv} className="text-xs text-[#475569]">
                          · {deliv}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#EFECE4] flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate(service.ctaRoute)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F1F38] hover:text-[#8A6A24] transition-colors cursor-pointer"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('product-offering')}
                  className="text-xs font-medium text-[#475569] hover:text-[#0F1F38] cursor-pointer"
                >
                  Solution Specs →
                </button>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
