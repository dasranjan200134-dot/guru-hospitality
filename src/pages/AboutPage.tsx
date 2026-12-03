import {
  ArrowRight,
  Award,
  Building,
  CheckCircle2,
  Globe2,
  Scale,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { AppRoute } from '../types/navigation';
import {
  COMPANY_INFO,
  GURU_GROUP_DIVISIONS,
  IMAGES,
  TEAM_MEMBERS,
  TEAM_UNITS,
} from '../data/siteContent';
import { EditorialImage, LOGO_URL } from '../components/BrandMark';

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
      {/* 1. Company Overview */}
      <section id="company-overview" className="space-y-12 scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
                01. Company Overview · {COMPANY_INFO.parentGroup}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#0F1F38] text-balance">
                Built in New Jersey to strengthen hospitality teams nationwide.
              </h1>
              <p className="text-base text-[#475569] leading-relaxed">
                Operating as {COMPANY_INFO.legalName} from {COMPANY_INFO.address} within the{' '}
                {COMPANY_INFO.parentGroup}, Guru Hospitality bridges international and U.S.
                workforce availability with the daily standards of hotels, motels, resorts, and
                restaurants.
              </p>
              <p className="text-base text-[#475569] leading-relaxed">
                With active hospitality placements across {COMPANY_INFO.activeMarkets.join(', ')},
                our team pairs E-Verified staffing and in-house legal sponsorship with
                privacy-compliant website design, revenue management systems, reputation response,
                and KPO accounting.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-[#475569] mr-1">Jump to section:</span>
                <button
                  type="button"
                  onClick={() => scrollToSection('company-overview')}
                  className="px-3 py-1.5 font-semibold text-[#0F1F38] bg-[#EFECE4] border border-[#D4CEC2] rounded hover:border-[#0F1F38] cursor-pointer"
                >
                  Company Overview
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('our-team-section')}
                  className="px-3 py-1.5 font-semibold text-[#0F1F38] bg-white border border-[#D4CEC2] rounded hover:border-[#0F1F38] cursor-pointer"
                >
                  Our Team
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('why-choose-us')}
                  className="px-3 py-1.5 font-semibold text-[#0F1F38] bg-white border border-[#D4CEC2] rounded hover:border-[#0F1F38] cursor-pointer"
                >
                  Why Choose Us
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('employers')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#F7F5F0] bg-[#0F1F38] hover:bg-[#172B4D] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Partner With Us</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('faq')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F1F38] bg-white border border-[#D4CEC2] hover:border-[#0F1F38] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>FAQ</span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] sm:min-h-[360px] rounded-lg overflow-hidden border border-[#E2DDD3] bg-[#0F1F38]">
              <EditorialImage
                src={IMAGES.aboutPrinceton}
                alt="Guru Hospitality corporate campus in Princeton, New Jersey"
                fallbackLabel="Princeton, NJ Headquarters"
                className="w-full h-full lg:h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Institutional Credentials */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white border border-[#E2DDD3] rounded-lg p-6 space-y-3">
            <ShieldCheck className="w-6 h-6 text-[#C49A45]" />
            <h2 className="text-base font-semibold text-[#0F1F38]">USCIS E-Verified</h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              Approved E-Verify participant confirming every employee’s federal work eligibility
              before placement.
            </p>
          </div>

          <div className="bg-white border border-[#E2DDD3] rounded-lg p-6 space-y-3">
            <Award className="w-6 h-6 text-[#C49A45]" />
            <h2 className="text-base font-semibold text-[#0F1F38]">NJ Certified MBE</h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              Recognized as a Minority Business Enterprise by the State of New Jersey for
              institutional supplier diversity.
            </p>
          </div>

          <div className="bg-white border border-[#E2DDD3] rounded-lg p-6 space-y-3">
            <Building className="w-6 h-6 text-[#C49A45]" />
            <h2 className="text-base font-semibold text-[#0F1F38]">NJ Certified SBE</h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              Certified Small Business Enterprise delivering responsive principal-led service across
              every client property.
            </p>
          </div>

          <div className="bg-white border border-[#E2DDD3] rounded-lg p-6 space-y-3">
            <Users className="w-6 h-6 text-[#C49A45]" />
            <h2 className="text-base font-semibold text-[#0F1F38]">Full HR &amp; Payroll</h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              In-house payroll processing, tax reporting, and transparent employee increment
              administration.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Our Team (Leadership Members + Operational Units + Guru Group Ecosystem) */}
      <section id="our-team-section" className="space-y-12 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
              02. Our Team · Leadership &amp; Operational Desks
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F38]">
              Leadership, client partners, and specialized hospitality desks.
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Headquartered at {COMPANY_INFO.address}, Guru Hospitality combines experienced
              executive leadership and client partners with in-house legal, international
              recruitment, and property operations desks.
            </p>
          </div>

          <div className="bg-white border border-[#E2DDD3] rounded-md px-5 py-3 flex items-center gap-4 self-start md:self-auto shrink-0">
            <img
              src={LOGO_URL}
              alt="Guru Hospitality official emblem"
              referrerPolicy="no-referrer"
              className="h-16 w-auto object-contain"
            />
            <div className="text-xs text-[#475569]">
              <p className="font-semibold text-[#0F1F38]">Princeton, NJ Desk</p>
              <p>E-Verified · MBE &amp; SBE</p>
            </div>
          </div>
        </div>

        {/* Leadership & Team Members with Photos and Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="bg-white border border-[#E2DDD3] rounded-lg overflow-hidden flex flex-col"
            >
              <div className="aspect-[3/2] bg-[#EFECE4] overflow-hidden border-b border-[#E2DDD3]">
                <img
                  src={member.image}
                  alt={`${member.name} — ${member.role} at Guru Hospitality`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold uppercase tracking-wider text-[#8A6A24]">
                      {member.role}
                    </span>
                    <span className="text-[#475569]">{member.department}</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#0F1F38]">
                    {member.name}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">{member.bio}</p>
                </div>
              </div>
            </article>
          ))}

          <article className="bg-[#EFECE4] border border-[#E2DDD3] rounded-lg p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8A6A24]">
                Dedicated Desk Access
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#0F1F38]">
                Partner Directly With Our Princeton Team
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Whether you are coordinating a multi-property staffing rollout or evaluating
                digital and KPO support, our Client Partners and Operations leads respond within
                one business day.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#F7F5F0] bg-[#0F1F38] hover:bg-[#172B4D] rounded-md transition-colors cursor-pointer"
              >
                <span>Connect With Our Team</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('our-team')}
                className="text-xs font-semibold text-[#0F1F38] hover:text-[#8A6A24] cursor-pointer"
              >
                Full Our Team Page →
              </button>
            </div>
          </article>
        </div>

        {/* Dedicated Operational Desks */}
        <div className="space-y-5">
          <div className="space-y-1">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
              Organizational Structure
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F1F38]">
              Five specialized desks supporting every client property and employee.
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEAM_UNITS.map((unit) => {
              const Icon =
                unit.icon === 'building'
                  ? Building
                  : unit.icon === 'legal'
                    ? Scale
                    : unit.icon === 'global'
                      ? Globe2
                      : unit.icon === 'award'
                        ? Award
                        : Users;
              return (
                <article
                  key={unit.id}
                  className="bg-white border border-[#E2DDD3] rounded-lg p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#8A6A24] tabular-nums">
                        {unit.number}. {unit.division}
                      </span>
                      <Icon className="w-4 h-4 text-[#C49A45]" />
                    </div>
                    <h4 className="font-display text-2xl font-semibold text-[#0F1F38]">
                      {unit.title}
                    </h4>
                    <p className="text-sm text-[#475569] leading-relaxed">{unit.description}</p>
                  </div>
                  <p className="pt-3 border-t border-[#EFECE4] text-xs font-medium text-[#0F1F38]">
                    Focus: {unit.focus}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        {/* Guru Group of Companies Ecosystem */}
        <div className="bg-[#EFECE4] border border-[#E2DDD3] rounded-lg p-7 sm:p-10 space-y-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
              {COMPANY_INFO.parentGroup}
            </p>
            <h3 className="font-display text-3xl font-semibold text-[#0F1F38]">
              Backed by an integrated multi-sector enterprise group.
            </h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              As part of the Guru Group of Companies, our hospitality team draws on shared
              strengths across workforce education, enterprise consulting, healthcare staffing, and
              IT training.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {GURU_GROUP_DIVISIONS.map((group) => (
              <div
                key={group.name}
                className="bg-white border border-[#E2DDD3] rounded-lg p-5 space-y-1.5"
              >
                <p className="text-xs font-semibold text-[#8A6A24]">{group.sector}</p>
                <h4 className="font-display text-xl font-semibold text-[#0F1F38]">{group.name}</h4>
                <p className="text-xs text-[#475569] leading-relaxed">{group.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Why Choose Us */}
      <section id="why-choose-us" className="space-y-8 scroll-mt-24">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
            03. Why Choose Us
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F38]">
            Why hoteliers, restaurant groups, and hospitality talent choose Guru Hospitality.
          </h2>
        </div>

        <div className="bg-[#0F1F38] text-[#F7F5F0] rounded-lg p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#C49A45] tabular-nums">
              01. Legal Precision
            </p>
            <h3 className="font-display text-2xl font-semibold">Zero Shortcuts on Work Permits</h3>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              International placements succeed when every visa document, E-Verify check, and payroll
              record is handled accurately in-house from day one.
            </p>
            <ul className="space-y-1.5 pt-2 text-xs text-[#E2E8F0]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C49A45] mt-0.5 shrink-0" />
                <span>USCIS E-Verify verification before arrival</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C49A45] mt-0.5 shrink-0" />
                <span>NJ State MBE &amp; SBE certified supplier standing</span>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#C49A45] tabular-nums">
              02. Fair Transparency
            </p>
            <h3 className="font-display text-2xl font-semibold">Clarity for Every Employee</h3>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              Candidates receive clear written offer letters, itemized pay slips, scheduled wage
              reviews, and practical arrival transportation support with zero candidate placement
              fees.
            </p>
            <ul className="space-y-1.5 pt-2 text-xs text-[#E2E8F0]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C49A45] mt-0.5 shrink-0" />
                <span>In-house payroll, experience &amp; relieving letters</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C49A45] mt-0.5 shrink-0" />
                <span>Direct Princeton HR helpline for placed staff</span>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#C49A45] tabular-nums">
              03. Property Yield
            </p>
            <h3 className="font-display text-2xl font-semibold">Beyond Staffing Alone</h3>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              By pairing 24/7 FlexSourcing hospitality teams with Revenue Management, Reputation
              Response, Website Design, and KPO accounting, we protect both guest ratings and
              margins.
            </p>
            <ul className="space-y-1.5 pt-2 text-xs text-[#E2E8F0]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C49A45] mt-0.5 shrink-0" />
                <span>Single partner for labor, direct bookings &amp; accounting</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C49A45] mt-0.5 shrink-0" />
                <span>Active placement support across 8+ U.S. hospitality hubs</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
