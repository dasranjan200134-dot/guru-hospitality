import { ArrowRight, Award, Building2, Globe2, Scale, Users } from 'lucide-react';
import { AppRoute } from '../types/navigation';
import { COMPANY_INFO, GURU_GROUP_DIVISIONS, IMAGES, TEAM_UNITS } from '../data/siteContent';
import { EditorialImage, LOGO_URL } from '../components/BrandMark';

interface OurTeamPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function OurTeamPage({ onNavigate }: OurTeamPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
      {/* Header Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
              Our Team · {COMPANY_INFO.parentGroup}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#0F1F38] text-balance">
              Specialized hospitality, legal, and digital teams behind every placement.
            </h1>
            <p className="text-base text-[#475569] leading-relaxed">
              Headquartered at {COMPANY_INFO.address}, Guru Hospitality brings together dedicated
              employer-relations managers, an in-house E-Verify and immigration legal team,
              international talent coordinators, and hotel digital growth specialists.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F1F38] bg-white border border-[#D4CEC2] hover:border-[#0F1F38] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>About Us &amp; Certifications</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#F7F5F0] bg-[#0F1F38] hover:bg-[#172B4D] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Connect With Our Desk</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full min-h-[280px] sm:min-h-[360px] rounded-lg overflow-hidden border border-[#E2DDD3] bg-[#0F1F38]">
            <EditorialImage
              src={IMAGES.employersTeam}
              alt="Guru Hospitality operations and property staffing team collaborating"
              fallbackLabel="Our Team — Princeton, NJ"
              className="w-full h-full lg:h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Core Operational Units */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
              Organizational Structure
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F38]">
              Dedicated operational desks serving owners and international staff.
            </h2>
          </div>

          <div className="bg-white border border-[#E2DDD3] rounded-md px-5 py-3 flex items-center gap-4 self-start md:self-auto">
            <img
              src={LOGO_URL}
              alt="Guru Hospitality official emblem"
              referrerPolicy="no-referrer"
              className="h-20 w-auto object-contain"
            />
            <div className="text-xs text-[#475569]">
              <p className="font-semibold text-[#0F1F38]">Princeton, NJ Desk</p>
              <p>E-Verified · MBE &amp; SBE</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM_UNITS.map((unit) => {
            const Icon =
              unit.icon === 'legal'
                ? Scale
                : unit.icon === 'global'
                  ? Globe2
                  : unit.icon === 'award'
                    ? Award
                    : unit.icon === 'building'
                      ? Building2
                      : Users;

            return (
              <article
                key={unit.id}
                className="bg-white border border-[#E2DDD3] rounded-lg p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#475569]">
                    <span className="font-semibold text-[#8A6A24] tabular-nums">
                      {unit.number}. {unit.division}
                    </span>
                    <Icon className="w-4 h-4 text-[#C49A45]" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#0F1F38]">
                    {unit.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">{unit.description}</p>
                </div>

                <div className="pt-3 border-t border-[#EFECE4] text-xs font-medium text-[#0F1F38]">
                  Focus: {unit.focus}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Guru Group of Companies Ecosystem */}
      <section className="bg-[#0F1F38] text-[#F7F5F0] rounded-lg p-8 sm:p-12 space-y-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#C49A45]">
            {COMPANY_INFO.parentGroup}
          </p>
          <h2 className="font-display text-3xl font-semibold">
            Backed by an integrated multi-sector enterprise group.
          </h2>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            As part of the Guru Group of Companies, our hospitality team draws on shared strengths
            across workforce education, enterprise consulting, healthcare staffing, and IT training.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GURU_GROUP_DIVISIONS.map((group) => (
            <div
              key={group.name}
              className="bg-[#172B4D] border border-[#26416E] rounded-lg p-5 space-y-2"
            >
              <p className="text-xs font-semibold text-[#C49A45]">{group.sector}</p>
              <h3 className="font-display text-xl font-semibold text-[#F7F5F0]">{group.name}</h3>
              <p className="text-xs text-[#CBD5E1] leading-relaxed">{group.summary}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
