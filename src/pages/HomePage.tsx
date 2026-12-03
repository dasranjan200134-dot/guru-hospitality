import { useState } from 'react';
import { ArrowRight, CheckCircle2, Globe2, Building2, ShieldCheck, Clock } from 'lucide-react';
import { AppRoute } from '../types/navigation';
import { COMPANY_INFO, IMAGES, SERVICE_OFFERINGS } from '../data/siteContent';
import { EditorialImage } from '../components/BrandMark';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [selectedTrack, setSelectedTrack] = useState<'employers' | 'candidates'>('employers');

  return (
    <div>
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div className="space-y-6">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
                Princeton, New Jersey · Nationwide U.S. Hospitality Placement
              </p>

              <h1 className="font-display text-[clamp(2.35rem,4.2vw,3.85rem)] font-semibold leading-[1.08] tracking-tight text-[#0F1F38] text-balance">
                Global hospitality talent for properties built on service.
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl">
                Guru Hospitality connects hotels, motels, and restaurants with E-Verified
                international and domestic hospitality professionals—while supporting property
                growth through FlexSourcing, revenue management, and digital marketing.
              </p>
            </div>

            <div className="pt-8 space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('employers')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#F7F5F0] bg-[#0F1F38] hover:bg-[#172B4D] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C49A45]"
                >
                  <span>Hire Hospitality Staff</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('career')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0F1F38] bg-white border border-[#D4CEC2] hover:border-[#0F1F38] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C49A45]"
                >
                  <span>Apply for U.S. Roles</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#475569] pt-2 border-t border-[#E2DDD3]">
                <span>USCIS E-Verified</span>
                <span aria-hidden="true">·</span>
                <span>NJ MBE &amp; SBE Certified</span>
                <span aria-hidden="true">·</span>
                <span>{COMPANY_INFO.parentGroup}</span>
              </div>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] rounded-lg overflow-hidden border border-[#E2DDD3] bg-[#0F1F38]">
              <EditorialImage
                src={IMAGES.heroLobby}
                alt="Uniformed international hotel reception team welcoming arriving guests in a sunlit lobby"
                fallbackLabel="Global Hotel Staffing"
                className="w-full h-full lg:h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Trust & Operational Strip below Hero Split */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#E2DDD3] bg-white rounded-lg divide-y sm:divide-y-0 sm:divide-x divide-[#E2DDD3]">
          <div className="p-5 flex items-start gap-3.5">
            <ShieldCheck className="w-5 h-5 text-[#C49A45] mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-[#0F1F38]">USCIS E-Verified</p>
              <p className="text-xs text-[#475569] mt-0.5">
                Legal work-permit &amp; sponsorship compliance
              </p>
            </div>
          </div>
          <div className="p-5 flex items-start gap-3.5">
            <Globe2 className="w-5 h-5 text-[#C49A45] mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-[#0F1F38]">International Sourcing</p>
              <p className="text-xs text-[#475569] mt-0.5">
                Vetted foreign &amp; U.S. hospitality talent
              </p>
            </div>
          </div>
          <div className="p-5 flex items-start gap-3.5">
            <Clock className="w-5 h-5 text-[#C49A45] mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-[#0F1F38] tabular-nums">
                24/7 FlexSourcing
              </p>
              <p className="text-xs text-[#475569] mt-0.5">
                Rapid shift coverage across all 50 states
              </p>
            </div>
          </div>
          <div className="p-5 flex items-start gap-3.5">
            <Building2 className="w-5 h-5 text-[#C49A45] mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-[#0F1F38]">NJ MBE &amp; SBE Certified</p>
              <p className="text-xs text-[#475569] mt-0.5">
                Turnkey HR, payroll &amp; property growth
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dual-Track Interactive Pathway Selector */}
      <section className="bg-[#0F1F38] text-[#F7F5F0] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#1E3356]">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#C49A45]">
                Dual-Track Operations
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-balance">
                Dedicated pathways for hospitality owners and international professionals.
              </h2>
            </div>

            {/* Interactive Segmented Control */}
            <div
              role="tablist"
              aria-label="Select your pathway"
              className="inline-flex p-1 rounded-md bg-[#172B4D] border border-[#26416E] self-start lg:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedTrack === 'employers'}
                onClick={() => setSelectedTrack('employers')}
                className={`px-4 py-2.5 text-sm font-medium rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedTrack === 'employers'
                    ? 'bg-[#C49A45] text-[#0F1F38] font-semibold'
                    : 'text-[#CBD5E1] hover:text-white'
                }`}
              >
                For Hotel &amp; Restaurant Owners
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={selectedTrack === 'candidates'}
                onClick={() => setSelectedTrack('candidates')}
                className={`px-4 py-2.5 text-sm font-medium rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedTrack === 'candidates'
                    ? 'bg-[#C49A45] text-[#0F1F38] font-semibold'
                    : 'text-[#CBD5E1] hover:text-white'
                }`}
              >
                For International Talent
              </button>
            </div>
          </div>

          <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[260px] sm:min-h-[340px] rounded-lg overflow-hidden border border-[#26416E] bg-[#172B4D]">
                <EditorialImage
                  src={
                    selectedTrack === 'employers'
                      ? IMAGES.employersTeam
                      : IMAGES.candidatesBanquet
                  }
                  alt={
                    selectedTrack === 'employers'
                      ? 'Hotel general manager and operations team reviewing shift schedules'
                      : 'International hospitality banquet professionals preparing a dining ballroom'
                  }
                  fallbackLabel={
                    selectedTrack === 'employers' ? 'Employer Staffing Desk' : 'Global Careers'
                  }
                  className="w-full h-full lg:h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              {selectedTrack === 'employers' ? (
                <>
                  <div className="space-y-4">
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F7F5F0]">
                      Reliable, legally authorized teams without HR or payroll friction.
                    </h3>
                    <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                      From front-desk managers and night auditors to executive housekeeping and
                      banquet crews, we recruit pre-vetted hospitality personnel, manage USCIS
                      immigration paperwork, and run full payroll administration.
                    </p>
                    <ul className="space-y-3 pt-2">
                      {[
                        'E-Verified onboarding and legal work-permit authorization',
                        'In-house HR, payroll processing, and compliance recordkeeping',
                        '24/7 FlexSourcing surge coverage for peak occupancy seasons',
                        'Optional revenue management, SEO, and review response support',
                      ].map((point) => (
                        <li key={point} className="flex items-start gap-3 text-sm text-[#E2E8F0]">
                          <CheckCircle2 className="w-4 h-4 text-[#C49A45] mt-1 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => onNavigate('employers')}
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0F1F38] bg-[#C49A45] hover:bg-[#AD8434] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Request Hospitality Staffing</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-4">
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F7F5F0]">
                      Structured U.S. hospitality careers with transparent relocation support.
                    </h3>
                    <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                      Whether you are an experienced hospitality professional applying from abroad
                      or currently authorized to work in the United States, we provide formal written
                      offers, steady hours, and practical onboarding logistics.
                    </p>
                    <ul className="space-y-3 pt-2">
                      {[
                        'Immigration sponsorship coordination for eligible hospitality roles',
                        'Transparent written offer terms, digital pay slips, and wage increments',
                        'Arrival transportation guidance and property orientation support',
                        'Open positions across Front Office, Culinary, Banquet & Support',
                      ].map((point) => (
                        <li key={point} className="flex items-start gap-3 text-sm text-[#E2E8F0]">
                          <CheckCircle2 className="w-4 h-4 text-[#C49A45] mt-1 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-4 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('career')}
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0F1F38] bg-[#C49A45] hover:bg-[#AD8434] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Browse Open Positions</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('employees')}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#F7F5F0] border border-[#2D4A7A] hover:border-[#C49A45] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Employee Benefits</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric Capabilities Bento Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
              Product Offering
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F1F38] text-balance">
              Workforce stability paired with revenue and digital execution.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('product-offering')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F1F38] hover:text-[#8A6A24] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            <span>Explore all product offerings</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICE_OFFERINGS.slice(0, 4).map((service, index) => {
            const isWide = index === 0 || index === 3;
            const targetRoute: AppRoute =
              service.id === 'flexsourcing'
                ? 'flexsourcing'
                : service.id === 'social-media'
                  ? 'social-media'
                  : 'product-offering';

            return (
              <div
                key={service.id}
                className={`${
                  isWide ? 'md:col-span-2' : 'md:col-span-1'
                } bg-white border border-[#E2DDD3] rounded-lg p-7 flex flex-col justify-between gap-6`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#475569]">
                    <span className="font-semibold text-[#8A6A24] tabular-nums">
                      {service.number}. {service.category}
                    </span>
                    <span>{service.shortTag}</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#0F1F38]">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">{service.summary}</p>
                </div>

                <div className="pt-4 border-t border-[#EFECE4] flex items-center justify-between gap-4">
                  <span className="text-xs text-[#475569] truncate">
                    {service.deliverables[0]}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate(targetRoute)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F1F38] hover:text-[#8A6A24] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>View scope</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Proof & Quantitative Outcomes Adjacent to Services */}
      <section className="bg-[#EFECE4] border-y border-[#E2DDD3] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
                Operational Standards
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#0F1F38] text-balance">
                Built for multi-shift hospitality accountability.
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                Hotels and restaurants rely on Guru Hospitality when staffing gaps threaten guest
                scores or when back-office administration distracts property leadership.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => onNavigate('our-team')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F1F38] hover:text-[#8A6A24] transition-colors cursor-pointer"
                >
                  <span>Meet our team &amp; divisions</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] hover:text-[#0F1F38] transition-colors cursor-pointer"
                >
                  <span>Princeton HQ &amp; certifications</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="bg-white border border-[#E2DDD3] rounded-lg p-6 space-y-2">
                <p className="font-display text-4xl font-semibold text-[#0F1F38] tabular-nums">
                  24/7
                </p>
                <p className="text-sm font-semibold text-[#0F1F38]">FlexSourcing Desk</p>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Round-the-clock staffing coordination for front desk, night audit, and banquet
                  shifts.
                </p>
              </div>
              <div className="bg-white border border-[#E2DDD3] rounded-lg p-6 space-y-2">
                <p className="font-display text-4xl font-semibold text-[#0F1F38] tabular-nums">
                  100%
                </p>
                <p className="text-sm font-semibold text-[#0F1F38]">E-Verified Rosters</p>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Every placed candidate completes USCIS E-Verify authorization and payroll setup.
                </p>
              </div>
              <div className="bg-white border border-[#E2DDD3] rounded-lg p-6 space-y-2">
                <p className="font-display text-4xl font-semibold text-[#0F1F38] tabular-nums">
                  50
                </p>
                <p className="text-sm font-semibold text-[#0F1F38]">States Served</p>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Supporting independent properties, branded franchises, and hospitality groups
                  nationwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Conversion Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white border border-[#E2DDD3] rounded-lg p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold text-[#0F1F38] text-balance">
              Ready to staff your property or begin your U.S. hospitality placement?
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              Speak directly with our Princeton, NJ operations desk or submit an employer or
              candidate intake form in under two minutes.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('employers')}
              className="px-5 py-3 text-sm font-semibold text-[#F7F5F0] bg-[#0F1F38] hover:bg-[#172B4D] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Employer Staffing Form
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-5 py-3 text-sm font-semibold text-[#0F1F38] border border-[#D4CEC2] hover:border-[#0F1F38] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Contact Princeton Desk
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
