import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  DollarSign,
  Loader2,
  ShieldCheck,
  TrendingDown,
} from 'lucide-react';
import { AppRoute } from '../types/navigation';
import { IMAGES } from '../data/siteContent';
import { EditorialImage } from '../components/BrandMark';
import { submitPortalForm } from '../services/api';

interface EmployersPageProps {
  onNavigate: (route: AppRoute) => void;
}

const ROLE_OPTIONS = [
  'Front Desk / Night Audit',
  'Housekeeping & Laundry',
  'Culinary & Kitchen Staff',
  'Banquet & Event Service',
  'Customer Service / Call Center',
  'FlexSourcing 24/7 Coverage',
  'Digital Marketing / Revenue',
];

const COST_SAVING_LEVERS = [
  {
    number: '01',
    title: 'Zero Internal Recruiting & HR Overhead',
    metric: '1 Consolidated Partner',
    description:
      'Replace fragmented job-board spend, background screening fees, payroll administration, and I-9 compliance overhead with a single invoice and dedicated Princeton HR desk.',
  },
  {
    number: '02',
    title: 'Curb Overtime & Shift-Gap Revenue Loss',
    metric: '24/7 FlexSourcing Backfill',
    description:
      'Prevent burnout-driven overtime and unstaffed check-in counters during peak occupancy by drawing on pre-vetted front desk, housekeeping, and banquet rosters on demand.',
  },
  {
    number: '03',
    title: 'Lower Back-Office Accounting & Legal Costs',
    metric: 'KPO + In-House Legal',
    description:
      'Bundle night-audit reconciliation, accounts payable, and paralegal paperwork through our Hospitality KPO desk alongside in-house USCIS E-Verify and sponsorship handling.',
  },
  {
    number: '04',
    title: 'Reduce Third-Party OTA Commission Drain',
    metric: 'Direct Booking Lift',
    description:
      'Pair property staffing with our Revenue Management System (RMS) and privacy-compliant hotel website design to grow higher-margin direct guest bookings.',
  },
] as const;

interface SubmissionReceipt {
  referenceId: string;
  submittedAt: string;
  summary: {
    propertyName: string;
    contactName: string;
    email: string;
    rolesNeeded: string[];
    headcount: number;
    timeline: string;
  };
}

export function EmployersPage({ onNavigate }: EmployersPageProps) {
  const [propertyName, setPropertyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [propertyType, setPropertyType] = useState('Hotel / Resort');
  const [location, setLocation] = useState('');
  const [rolesNeeded, setRolesNeeded] = useState<string[]>(['Front Desk / Night Audit']);
  const [headcount, setHeadcount] = useState('4');
  const [timeline, setTimeline] = useState('Immediate (2–4 weeks)');
  const [notes, setNotes] = useState('');

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  // Interactive Property Staffing & Scope Planner state
  const [plannerSize, setPlannerSize] = useState<'small' | 'mid' | 'large' | 'restaurant'>('mid');
  const [plannerTrack, setPlannerTrack] = useState<'domestic' | 'international' | 'flex'>('flex');
  const [plannerAddons, setPlannerAddons] = useState<string[]>(['Revenue Management System']);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleAddon = (addon: string) => {
    setPlannerAddons((prev) =>
      prev.includes(addon) ? prev.filter((a) => a !== addon) : [...prev, addon]
    );
  };

  const plannerSummary = (() => {
    const headcountMap = { small: '2–4', mid: '5–10', large: '12–25', restaurant: '4–8' };
    const defaultCount = { small: '3', mid: '6', large: '14', restaurant: '6' };
    const typeMap = {
      small: 'Motel / Extended Stay',
      mid: 'Hotel / Resort',
      large: 'Hotel / Resort',
      restaurant: 'Restaurant / Banquet',
    };
    const timelineMap = {
      domestic: 'Immediate (2–4 weeks)',
      international: 'Long-Term International Sponsorship',
      flex: 'Ongoing FlexSourcing Partnership',
    };
    const complianceNote =
      plannerTrack === 'international'
        ? 'In-house legal & USCIS sponsorship coordination + E-Verify onboarding'
        : plannerTrack === 'flex'
          ? '24/7 FlexSourcing dispatch with consolidated HR & payroll'
          : 'Pre-vetted E-Verified U.S. hospitality roster with turnkey payroll';

    return {
      recommendedCount: headcountMap[plannerSize],
      defaultHeadcount: defaultCount[plannerSize],
      mappedPropertyType: typeMap[plannerSize],
      mappedTimeline: timelineMap[plannerTrack],
      complianceNote,
    };
  })();

  const applyPlannerToForm = () => {
    setPropertyType(plannerSummary.mappedPropertyType);
    setHeadcount(plannerSummary.defaultHeadcount);
    setTimeline(plannerSummary.mappedTimeline);
    const updatedRoles = new Set(rolesNeeded);
    if (plannerTrack === 'flex') updatedRoles.add('FlexSourcing 24/7 Coverage');
    if (plannerAddons.length > 0) updatedRoles.add('Digital Marketing / Revenue');
    setRolesNeeded(Array.from(updatedRoles));
    setNotes(
      `Scope Planner Selection: ${plannerSummary.recommendedCount} staff recommended (${plannerSummary.complianceNote})${
        plannerAddons.length > 0 ? `. Value-added services: ${plannerAddons.join(', ')}.` : '.'
      }`
    );
    scrollToSection('employer-intake');
  };

  const toggleRole = (role: string) => {
    setRolesNeeded((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (rolesNeeded.length === 0) {
      setStatus('error');
      setErrorMessage('Select at least one staffing role or service track.');
      return;
    }

    setStatus('submitting');
    try {
      const { ok, data } = await submitPortalForm<SubmissionReceipt>('employer-inquiry', {
        propertyName,
        contactName,
        email,
        phone,
        propertyType,
        location,
        rolesNeeded,
        headcount: Number(headcount) || 1,
        timeline,
        notes,
      });

      if (!ok) {
        setStatus('error');
        setErrorMessage(data.error || 'Unable to submit staffing request.');
        return;
      }

      setReceipt(data);
      setStatus('success');
    } catch {
      setStatus('error');
      setErrorMessage('Network error submitting request. Please call 908-367-7037 directly.');
    }
  };

  const resetForm = () => {
    setPropertyName('');
    setContactName('');
    setEmail('');
    setPhone('');
    setLocation('');
    setRolesNeeded(['Front Desk / Night Audit']);
    setHeadcount('4');
    setNotes('');
    setReceipt(null);
    setStatus('idle');
    setErrorMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
      {/* 1. Employer Solutions */}
      <section id="employer-solutions" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch scroll-mt-24">
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
              01. Employer Solutions · Hotels, Motels &amp; Restaurants
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#0F1F38] text-balance">
              Dependable international hospitality staffing with turnkey compliance.
            </h1>
            <p className="text-base text-[#475569] leading-relaxed">
              Fill chronic front-office, housekeeping, culinary, and banquet shortages without
              multiplying HR overhead. Guru Hospitality recruits vetted global and U.S. personnel,
              manages USCIS E-Verify and sponsorship documentation, and administers payroll.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-[#475569] mr-1">Jump to section:</span>
              <button
                type="button"
                onClick={() => scrollToSection('employer-solutions')}
                className="px-3 py-1.5 font-semibold text-[#0F1F38] bg-[#EFECE4] border border-[#D4CEC2] rounded hover:border-[#0F1F38] cursor-pointer"
              >
                Employer Solutions
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('staffing-solutions')}
                className="px-3 py-1.5 font-semibold text-[#0F1F38] bg-white border border-[#D4CEC2] rounded hover:border-[#0F1F38] cursor-pointer"
              >
                Staffing Solutions
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('cost-savings')}
                className="px-3 py-1.5 font-semibold text-[#0F1F38] bg-white border border-[#D4CEC2] rounded hover:border-[#0F1F38] cursor-pointer"
              >
                Cost Savings
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white border border-[#E2DDD3] rounded-lg p-5 space-y-1">
                <p className="text-sm font-semibold text-[#0F1F38]">Immigration &amp; E-Verify</p>
                <p className="text-xs text-[#475569]">
                  Complete work-permit coordination and USCIS compliance handled in-house.
                </p>
              </div>
              <div className="bg-white border border-[#E2DDD3] rounded-lg p-5 space-y-1">
                <p className="text-sm font-semibold text-[#0F1F38]">Payroll &amp; HR Offloaded</p>
                <p className="text-xs text-[#475569]">
                  Single consolidated partner for onboarding, timekeeping, and wage administration.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full min-h-[280px] sm:min-h-[360px] rounded-lg overflow-hidden border border-[#E2DDD3] bg-[#0F1F38]">
            <EditorialImage
              src={IMAGES.employersTeam}
              alt="Hotel management and hospitality team coordinating guest operations"
              fallbackLabel="Employer Staffing Solutions"
              className="w-full h-full lg:h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. Staffing Solutions */}
      <section id="staffing-solutions" className="space-y-12 scroll-mt-24">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
            02. Staffing Solutions · Process, Scope Planner &amp; Intake
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F38]">
            Structured hospitality recruitment built around hotel shift realities.
          </h2>
        </div>

        {/* 3-Step Placement Process */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-[#E2DDD3] rounded-lg p-6 space-y-2">
            <p className="text-xs font-semibold text-[#8A6A24] tabular-nums">
              01. Property Discovery
            </p>
            <h3 className="font-display text-2xl font-semibold text-[#0F1F38]">
              Define Shifts &amp; Headcount
            </h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              Share your property type, seasonal occupancy peaks, and required departments—from night
              audit to full banquet teams.
            </p>
          </div>
          <div className="bg-white border border-[#E2DDD3] rounded-lg p-6 space-y-2">
            <p className="text-xs font-semibold text-[#8A6A24] tabular-nums">
              02. Vetting &amp; Authorization
            </p>
            <h3 className="font-display text-2xl font-semibold text-[#0F1F38]">
              Screen &amp; Verify Eligibility
            </h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              We match experienced international and U.S. candidates, complete E-Verify checks, and
              coordinate eligible sponsorship paperwork.
            </p>
          </div>
          <div className="bg-white border border-[#E2DDD3] rounded-lg p-6 space-y-2">
            <p className="text-xs font-semibold text-[#8A6A24] tabular-nums">
              03. Seamless Deployment
            </p>
            <h3 className="font-display text-2xl font-semibold text-[#0F1F38]">
              Onboard &amp; Scale via FlexSourcing
            </h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              Personnel arrive briefed on hospitality standards while Guru Hospitality manages
              payroll and 24/7 schedule backfill.
            </p>
          </div>
        </div>

        {/* Interactive Property Staffing & Service Scope Planner */}
        <div className="bg-[#0F1F38] text-[#F7F5F0] rounded-lg p-7 sm:p-10 space-y-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#C49A45]">
              Property Staffing &amp; Service Scope Planner
            </p>
            <h3 className="font-display text-3xl font-semibold text-balance">
              Estimate your staffing coverage and hospitality service bundle.
            </h3>
            <p className="text-sm text-[#CBD5E1]">
              Configure your property scale, workforce model, and optional growth systems to generate
              an operational plan and pre-fill your staffing request.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[#CBD5E1]">1. Property Scale</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { id: 'small', label: 'Motel (<50 Rooms)' },
                    { id: 'mid', label: 'Hotel (50–150)' },
                    { id: 'large', label: 'Resort (150+)' },
                    { id: 'restaurant', label: 'Restaurant / Banquet' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setPlannerSize(opt.id as 'small' | 'mid' | 'large' | 'restaurant')
                      }
                      className={`px-3 py-2.5 text-xs font-medium rounded-md border text-center transition-colors cursor-pointer ${
                        plannerSize === opt.id
                          ? 'bg-[#C49A45] text-[#0F1F38] border-[#C49A45] font-semibold'
                          : 'bg-[#172B4D] text-[#E2E8F0] border-[#26416E] hover:border-[#C49A45]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[#CBD5E1]">2. Workforce Pathway</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    { id: 'flex', label: 'FlexSourcing 24/7' },
                    { id: 'domestic', label: 'E-Verified U.S. Pool' },
                    { id: 'international', label: 'International Sponsorship' },
                  ].map((track) => (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() =>
                        setPlannerTrack(track.id as 'domestic' | 'international' | 'flex')
                      }
                      className={`px-3.5 py-2.5 text-xs font-medium rounded-md border text-center transition-colors cursor-pointer ${
                        plannerTrack === track.id
                          ? 'bg-[#C49A45] text-[#0F1F38] border-[#C49A45] font-semibold'
                          : 'bg-[#172B4D] text-[#E2E8F0] border-[#26416E] hover:border-[#C49A45]'
                      }`}
                    >
                      {track.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[#CBD5E1]">
                  3. Value-Added Property Services (Optional)
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Revenue Management System',
                    'Review Management (TripAdvisor / Google)',
                    'Privacy-Compliant Website & SEO',
                    'KPO Accounting & Paralegal',
                  ].map((addon) => {
                    const active = plannerAddons.includes(addon);
                    return (
                      <button
                        key={addon}
                        type="button"
                        onClick={() => toggleAddon(addon)}
                        aria-pressed={active}
                        className={`px-3 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#F7F5F0] text-[#0F1F38] border-[#F7F5F0] font-semibold'
                            : 'bg-[#172B4D] text-[#CBD5E1] border-[#26416E] hover:border-[#CBD5E1]'
                        }`}
                      >
                        {addon}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#172B4D] border border-[#26416E] rounded-lg p-6 space-y-5">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#C49A45]">Recommended Operational Plan</p>
                <p className="font-display text-2xl font-semibold text-[#F7F5F0] tabular-nums">
                  {plannerSummary.recommendedCount} Placed Personnel
                </p>
              </div>

              <div className="space-y-2.5 text-xs text-[#CBD5E1] border-t border-[#26416E] pt-4">
                <p>
                  <span className="font-semibold text-[#F7F5F0]">Target Timeline:</span>{' '}
                  {plannerSummary.mappedTimeline}
                </p>
                <p>
                  <span className="font-semibold text-[#F7F5F0]">Compliance Track:</span>{' '}
                  {plannerSummary.complianceNote}
                </p>
                <p>
                  <span className="font-semibold text-[#F7F5F0]">Property Services:</span>{' '}
                  {plannerAddons.length > 0 ? plannerAddons.join(' · ') : 'Staffing only'}
                </p>
              </div>

              <button
                type="button"
                onClick={applyPlannerToForm}
                className="w-full px-5 py-3 text-sm font-semibold text-[#0F1F38] bg-[#C49A45] hover:bg-[#AD8434] rounded-md transition-colors cursor-pointer"
              >
                Apply Scope to Staffing Request
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Employer Staffing Request Intake */}
        <div id="employer-intake" className="grid grid-cols-1 lg:grid-cols-12 gap-10 scroll-mt-24">
          <div className="lg:col-span-4 space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
                Employer Intake Desk
              </p>
              <h3 className="font-display text-3xl font-semibold text-[#0F1F38] text-balance">
                Request hospitality staff for your property.
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Submit your staffing requirements below. Our Princeton, NJ team responds within one
                business day with candidate availability and compliance timelines.
              </p>
            </div>

            <div className="bg-[#EFECE4] border border-[#E2DDD3] rounded-lg p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0F1F38]">
                <ShieldCheck className="w-4 h-4 text-[#C49A45]" />
                <span>Need 24/7 surge coverage?</span>
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">
                Explore our FlexSourcing model or combine staffing with hotel digital marketing and
                revenue management.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('flexsourcing')}
                className="text-xs font-semibold text-[#0F1F38] underline underline-offset-4 hover:text-[#8A6A24] cursor-pointer"
              >
                View FlexSourcing details
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 bg-white border border-[#E2DDD3] rounded-lg p-6 sm:p-8">
            {status === 'success' && receipt ? (
              <div className="space-y-6 py-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#15803D] mt-0.5 shrink-0" />
                  <div className="space-y-1">
                    <h4 className="font-display text-2xl font-semibold text-[#0F1F38]">
                      Staffing Request Received
                    </h4>
                    <p className="text-sm text-[#475569]">
                      Reference ID:{' '}
                      <span className="font-semibold text-[#0F1F38] tabular-nums">
                        {receipt.referenceId}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="bg-[#F7F5F0] border border-[#E2DDD3] rounded-md p-5 space-y-2 text-sm">
                  <p>
                    <span className="font-medium text-[#475569]">Property:</span>{' '}
                    <span className="text-[#0F1F38] font-semibold">
                      {receipt.summary.propertyName}
                    </span>
                  </p>
                  <p>
                    <span className="font-medium text-[#475569]">Contact:</span>{' '}
                    <span className="text-[#0F1F38]">
                      {receipt.summary.contactName} ({receipt.summary.email})
                    </span>
                  </p>
                  <p>
                    <span className="font-medium text-[#475569]">Requested Roles:</span>{' '}
                    <span className="text-[#0F1F38]">{receipt.summary.rolesNeeded.join(', ')}</span>
                  </p>
                  <p className="tabular-nums">
                    <span className="font-medium text-[#475569]">Headcount &amp; Timeline:</span>{' '}
                    <span className="text-[#0F1F38]">
                      {receipt.summary.headcount} staff · {receipt.summary.timeline}
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={resetForm}
                  className="px-5 py-2.5 text-sm font-semibold text-[#0F1F38] border border-[#D4CEC2] hover:border-[#0F1F38] rounded-md transition-colors cursor-pointer"
                >
                  Submit Another Property Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {status === 'error' && errorMessage && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 rounded-md bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#991B1B]"
                  >
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="emp-property"
                      className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                    >
                      Hotel, Motel, or Restaurant Name *
                    </label>
                    <input
                      id="emp-property"
                      type="text"
                      required
                      value={propertyName}
                      onChange={(e) => setPropertyName(e.target.value)}
                      placeholder="e.g., Nassau Inn & Conference Center"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="emp-contact"
                      className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                    >
                      Contact Name &amp; Title *
                    </label>
                    <input
                      id="emp-contact"
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="e.g., Priya Patel, General Manager"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="emp-email"
                      className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                    >
                      Work Email *
                    </label>
                    <input
                      id="emp-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="gm@propertyhotel.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="emp-phone"
                      className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="emp-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(908) 555-0142"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label
                      htmlFor="emp-type"
                      className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                    >
                      Property Type
                    </label>
                    <select
                      id="emp-type"
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
                    >
                      <option>Hotel / Resort</option>
                      <option>Motel / Extended Stay</option>
                      <option>Restaurant / Banquet</option>
                      <option>Multi-Property Group</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="emp-headcount"
                      className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                    >
                      Estimated Staff Needed
                    </label>
                    <input
                      id="emp-headcount"
                      type="number"
                      min={1}
                      max={250}
                      value={headcount}
                      onChange={(e) => setHeadcount(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] tabular-nums focus:outline-none focus:border-[#0F1F38]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="emp-timeline"
                      className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                    >
                      Target Timeline
                    </label>
                    <select
                      id="emp-timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
                    >
                      <option>Immediate (2–4 weeks)</option>
                      <option>Upcoming Season (1–3 months)</option>
                      <option>Long-Term International Sponsorship</option>
                      <option>Ongoing FlexSourcing Partnership</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="emp-location"
                    className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                  >
                    Property City &amp; State
                  </label>
                  <input
                    id="emp-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g., Edison, NJ"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
                  />
                </div>

                <div>
                  <p className="block text-xs font-semibold text-[#0F1F38] mb-2">
                    Roles &amp; Services Needed *
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {ROLE_OPTIONS.map((role) => {
                      const selected = rolesNeeded.includes(role);
                      return (
                        <button
                          key={role}
                          type="button"
                          onClick={() => toggleRole(role)}
                          aria-pressed={selected}
                          className={`px-3.5 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            selected
                              ? 'bg-[#0F1F38] text-[#F7F5F0] border-[#0F1F38]'
                              : 'bg-[#F7F5F0] text-[#0F1F38] border-[#D4CEC2] hover:border-[#0F1F38]'
                          }`}
                        >
                          {role}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="emp-notes"
                    className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                  >
                    Shift Requirements or Additional Notes
                  </label>
                  <textarea
                    id="emp-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share brand standards, shift hours, housing availability, or digital service goals..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#F7F5F0] bg-[#0F1F38] hover:bg-[#172B4D] disabled:opacity-60 rounded-md transition-colors cursor-pointer"
                >
                  {status === 'submitting' && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>
                    {status === 'submitting' ? 'Submitting Request...' : 'Submit Staffing Request'}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 3. Cost Savings */}
      <section id="cost-savings" className="space-y-8 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
              03. Cost Savings · Operating Margin Protection
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F38]">
              How Guru Hospitality lowers total labor and operating overhead.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => scrollToSection('employer-intake')}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0F1F38] bg-[#C49A45] hover:bg-[#AD8434] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            <span>Request Property Cost Estimate</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COST_SAVING_LEVERS.map((item) => (
            <article
              key={item.number}
              className="bg-white border border-[#E2DDD3] rounded-lg p-6 sm:p-7 space-y-3"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#8A6A24] tabular-nums">
                  {item.number}. Cost Advantage
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F1F38]">
                  <TrendingDown className="w-3.5 h-3.5 text-[#C49A45]" />
                  <span>{item.metric}</span>
                </span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#0F1F38]">{item.title}</h3>
              <p className="text-sm text-[#475569] leading-relaxed">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="bg-[#EFECE4] border border-[#E2DDD3] rounded-lg p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-3 max-w-2xl">
            <DollarSign className="w-5 h-5 text-[#8A6A24] mt-1 shrink-0" />
            <div className="space-y-1">
              <p className="font-display text-2xl font-semibold text-[#0F1F38]">
                Bundled Workforce + KPO + Revenue Pricing
              </p>
              <p className="text-sm text-[#475569]">
                Properties combining FlexSourcing hospitality staff with our KPO accounting or
                Revenue Management System receive unified billing and reduced administrative rates.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('product-offering')}
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#F7F5F0] bg-[#0F1F38] hover:bg-[#172B4D] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Compare Product Offerings</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
