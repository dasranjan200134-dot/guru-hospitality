import { FormEvent, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { AppRoute } from '../types/navigation';
import { IMAGES, JOB_OPENINGS, JobOpening } from '../data/siteContent';
import { EditorialImage } from '../components/BrandMark';
import { submitPortalForm } from '../services/api';

interface CareerPageProps {
  onNavigate: (route: AppRoute) => void;
}

const DEPARTMENTS = [
  'All',
  'Front Office',
  'Food & Beverage',
  'Housekeeping',
  'Customer Support',
] as const;

const EMPLOYMENT_TYPES = [
  'All Types',
  'Full-Time',
  'Part-Time',
  'Temporary',
  'Freelance',
  'Internship',
] as const;

const STATE_REGIONS = [
  'All States',
  'Florida (FL)',
  'Texas (TX)',
  'New York (NY)',
  'Arkansas (AR)',
  'Mississippi (MS)',
  'Pennsylvania (PA)',
  'Delaware (DE)',
  'New Jersey / Tri-State',
  'Remote / Nationwide',
] as const;

interface CandidateReceipt {
  referenceId: string;
  submittedAt: string;
  summary: {
    fullName: string;
    email: string;
    targetRole: string;
    workAuthorization: string;
    countryOrigin: string;
  };
}

export function CareerPage({ onNavigate }: CareerPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState<string>('All');
  const [employmentTypeFilter, setEmploymentTypeFilter] = useState<string>('All Types');
  const [stateFilter, setStateFilter] = useState<string>('All States');
  const [sponsorshipOnly, setSponsorshipOnly] = useState(false);

  const [selectedJob, setSelectedJob] = useState<JobOpening>(JOB_OPENINGS[0]);

  // Candidate Intake Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [countryOrigin, setCountryOrigin] = useState('');
  const [targetRole, setTargetRole] = useState(
    `${JOB_OPENINGS[0].title} (${JOB_OPENINGS[0].location})`
  );
  const [workAuthorization, setWorkAuthorization] = useState(
    'Outside U.S. — Seeking Sponsorship'
  );
  const [yearsExperience, setYearsExperience] = useState('2–4 years');
  const [relocationReady, setRelocationReady] = useState(true);
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [receipt, setReceipt] = useState<CandidateReceipt | null>(null);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredJobs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return JOB_OPENINGS.filter((job) => {
      const matchesDept = departmentFilter === 'All' || job.department === departmentFilter;
      const matchesType =
        employmentTypeFilter === 'All Types' || job.employmentType === employmentTypeFilter;
      const matchesState = stateFilter === 'All States' || job.stateRegion === stateFilter;
      const matchesSponsorship =
        !sponsorshipOnly || job.visaSupport.toLowerCase().includes('sponsorship');
      const matchesQuery =
        !query ||
        job.title.toLowerCase().includes(query) ||
        job.location.toLowerCase().includes(query) ||
        job.summary.toLowerCase().includes(query);
      return matchesDept && matchesType && matchesState && matchesSponsorship && matchesQuery;
    });
  }, [departmentFilter, employmentTypeFilter, stateFilter, searchQuery, sponsorshipOnly]);

  const handleInspectJob = (job: JobOpening) => {
    setSelectedJob(job);
    scrollToSection('job-details');
  };

  const handleApplyForJob = (job: JobOpening) => {
    setSelectedJob(job);
    setTargetRole(`${job.title} (${job.location})`);
    setStatus('idle');
    setErrorMessage('');
    scrollToSection('apply-now');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setStatus('submitting');

    try {
      const { ok, data } = await submitPortalForm<CandidateReceipt>('candidate-apply', {
        fullName,
        email,
        phone,
        countryOrigin,
        targetRole,
        workAuthorization,
        yearsExperience,
        relocationReady,
        notes,
      });

      if (!ok) {
        setStatus('error');
        setErrorMessage(data.error || 'Unable to submit application.');
        return;
      }

      setReceipt(data);
      setStatus('success');
    } catch {
      setStatus('error');
      setErrorMessage('Network error submitting application. Please try again or email us.');
    }
  };

  const resetApplication = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setCountryOrigin('');
    setNotes('');
    setReceipt(null);
    setStatus('idle');
    setErrorMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
      {/* Career Job-Seeker Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
              Careers · Nationwide U.S. Hospitality Openings
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#0F1F38] text-balance">
              Explore live hotel, banquet, and guest-support openings across America.
            </h1>
            <p className="text-base text-[#475569] leading-relaxed">
              Browse active roles across Florida, Texas, New York, Arkansas, Mississippi,
              Pennsylvania, Delaware, and New Jersey. Review full shift and sponsorship details and
              apply directly to our placement desk.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-[#475569] mr-1">Jump to section:</span>
              <button
                type="button"
                onClick={() => scrollToSection('current-openings')}
                className="px-3 py-1.5 font-semibold text-[#0F1F38] bg-[#EFECE4] border border-[#D4CEC2] rounded hover:border-[#0F1F38] cursor-pointer"
              >
                Current Openings
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('job-details')}
                className="px-3 py-1.5 font-semibold text-[#0F1F38] bg-white border border-[#D4CEC2] rounded hover:border-[#0F1F38] cursor-pointer"
              >
                Job Details
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('apply-now')}
                className="px-3 py-1.5 font-semibold text-[#0F1F38] bg-white border border-[#D4CEC2] rounded hover:border-[#0F1F38] cursor-pointer"
              >
                Apply Now
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => scrollToSection('apply-now')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#F7F5F0] bg-[#0F1F38] hover:bg-[#172B4D] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('employees')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F1F38] bg-white border border-[#D4CEC2] hover:border-[#0F1F38] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Employee Benefits &amp; Resources</span>
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full min-h-[280px] sm:min-h-[340px] rounded-lg overflow-hidden border border-[#E2DDD3] bg-[#0F1F38]">
            <EditorialImage
              src={IMAGES.candidatesBanquet}
              alt="Hospitality culinary and banquet service team preparing an upscale hotel dining room"
              fallbackLabel="Hospitality Career Placements"
              className="w-full h-full lg:h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 1. Current Openings */}
      <section id="current-openings" className="space-y-6 scroll-mt-24">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
            01. Current Openings
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F38]">
            Filter active hotel, banquet, and guest-support positions.
          </h2>
        </div>

        <div className="bg-white border border-[#E2DDD3] rounded-lg p-5 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row gap-3 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search role title, city (e.g., Tampa, Dallas, Fayetteville)..."
                  aria-label="Search open hospitality roles"
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
                />
              </div>
              <select
                aria-label="Filter by U.S. state or region"
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                className="px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
              >
                {STATE_REGIONS.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <label className="inline-flex items-center gap-2 text-sm text-[#0F1F38] cursor-pointer">
                <input
                  type="checkbox"
                  checked={sponsorshipOnly}
                  onChange={(e) => setSponsorshipOnly(e.target.checked)}
                  className="w-4 h-4 accent-[#0F1F38]"
                />
                <span>Sponsorship eligible only</span>
              </label>
              <span className="text-xs font-medium text-[#475569] tabular-nums">
                {filteredJobs.length} {filteredJobs.length === 1 ? 'role' : 'roles'} shown
              </span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2 border-t border-[#EFECE4]">
            <div className="flex flex-wrap gap-2">
              {DEPARTMENTS.map((dept) => {
                const selected = departmentFilter === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setDepartmentFilter(dept)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selected
                        ? 'bg-[#0F1F38] text-[#F7F5F0]'
                        : 'bg-[#F7F5F0] text-[#475569] hover:text-[#0F1F38]'
                    }`}
                  >
                    {dept}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {EMPLOYMENT_TYPES.map((type) => {
                const selected = employmentTypeFilter === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setEmploymentTypeFilter(type)}
                    className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selected
                        ? 'bg-[#C49A45] text-[#0F1F38] border-[#C49A45] font-semibold'
                        : 'bg-white text-[#475569] border-[#E2DDD3] hover:text-[#0F1F38]'
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {filteredJobs.length === 0 ? (
          <div className="bg-white border border-[#E2DDD3] rounded-lg p-10 text-center space-y-3">
            <p className="font-display text-2xl font-semibold text-[#0F1F38]">
              No matching roles found
            </p>
            <p className="text-sm text-[#475569]">
              Clear your filters or submit your candidate profile below so our team can match your
              background to upcoming openings.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setDepartmentFilter('All');
                setEmploymentTypeFilter('All Types');
                setStateFilter('All States');
                setSponsorshipOnly(false);
              }}
              className="px-4 py-2 text-xs font-semibold text-[#0F1F38] border border-[#D4CEC2] rounded-md cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredJobs.map((job) => {
              const isSelectedForDetails = selectedJob.id === job.id;
              return (
                <article
                  key={job.id}
                  className={`bg-white rounded-lg p-6 flex flex-col justify-between gap-5 border transition-colors ${
                    isSelectedForDetails ? 'border-[#0F1F38]' : 'border-[#E2DDD3]'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#475569]">
                      <span className="font-semibold text-[#8A6A24]">{job.department}</span>
                      <span aria-hidden="true">·</span>
                      <span>{job.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{job.employmentType}</span>
                    </div>

                    <h3 className="font-display text-2xl font-semibold text-[#0F1F38]">
                      {job.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed">{job.summary}</p>
                  </div>

                  <div className="pt-4 border-t border-[#EFECE4] flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-medium text-[#0F1F38]">{job.visaSupport}</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleInspectJob(job)}
                        className="px-3.5 py-2 text-xs font-semibold text-[#0F1F38] bg-[#F7F5F0] border border-[#D4CEC2] hover:border-[#0F1F38] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Job Details
                      </button>
                      <button
                        type="button"
                        onClick={() => handleApplyForJob(job)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#F7F5F0] bg-[#0F1F38] hover:bg-[#172B4D] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Apply Now</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* 2. Job Details */}
      <section id="job-details" className="space-y-6 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
              02. Job Details · Selected Opening Specification
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F38]">
              Inspect shift schedule, qualifications, and authorization pathway.
            </h2>
          </div>

          <div className="w-full md:w-80">
            <label
              htmlFor="job-details-switcher"
              className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
            >
              Switch Position to Inspect
            </label>
            <select
              id="job-details-switcher"
              value={selectedJob.id}
              onChange={(e) => {
                const found = JOB_OPENINGS.find((j) => j.id === e.target.value);
                if (found) setSelectedJob(found);
              }}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
            >
              {JOB_OPENINGS.map((job) => (
                <option key={job.id} value={job.id}>
                  {job.title} — {job.location}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="bg-[#0F1F38] text-[#F7F5F0] rounded-lg p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#C49A45]">
                {selectedJob.department} · {selectedJob.employmentType}
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-semibold">
                {selectedJob.title}
              </h3>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#CBD5E1] pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#C49A45]" />
                  <span>{selectedJob.location}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#C49A45]" />
                  <span>{selectedJob.shiftType}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C49A45]" />
                  <span>{selectedJob.visaSupport}</span>
                </span>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
              {selectedJob.summary}
            </p>

            <div className="space-y-2.5 pt-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C49A45]">
                Role Qualifications &amp; Expectations
              </p>
              <ul className="space-y-2">
                {selectedJob.requirements.map((req) => (
                  <li key={req} className="flex items-start gap-2.5 text-sm text-[#E2E8F0]">
                    <CheckCircle2 className="w-4 h-4 text-[#C49A45] mt-0.5 shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#172B4D] border border-[#26416E] rounded-lg p-6 space-y-5">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#C49A45]">
                <Briefcase className="w-4 h-4" />
                <span>Employment &amp; Onboarding Terms</span>
              </div>
              <p className="font-display text-2xl font-semibold text-[#F7F5F0]">
                Written Offer &amp; E-Verify Track
              </p>
            </div>

            <ul className="space-y-2 text-xs text-[#CBD5E1] border-t border-[#26416E] pt-4">
              <li>· Zero candidate placement fees</li>
              <li>· Written offer letter specifying hourly or salaried compensation</li>
              <li>· Timely digital pay slips &amp; scheduled performance reviews</li>
              <li>· Arrival transportation coordination &amp; HR desk onboarding</li>
            </ul>

            <button
              type="button"
              onClick={() => handleApplyForJob(selectedJob)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F1F38] bg-[#C49A45] hover:bg-[#AD8434] rounded-md transition-colors cursor-pointer"
            >
              <span>Apply for {selectedJob.title}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. Apply Now */}
      <section id="apply-now" className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-2 scroll-mt-24">
        <div className="lg:col-span-4 space-y-4">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
            03. Apply Now
          </p>
          <h2 className="font-display text-3xl font-semibold text-[#0F1F38] text-balance">
            Apply for a U.S. hospitality position.
          </h2>
          <p className="text-sm text-[#475569] leading-relaxed">
            Click “Apply Now” on any role above or select your target position below. Our
            recruitment specialists verify work authorization and schedule property interviews.
          </p>
          <div className="bg-[#EFECE4] border border-[#E2DDD3] rounded-lg p-5 text-xs text-[#475569] space-y-1.5">
            <p className="font-semibold text-[#0F1F38]">Zero Placement Fees to Candidates</p>
            <p>
              All placements follow USCIS E-Verify rules and written offer documentation managed by
              Guru Hospitality Inc.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8 bg-white border border-[#E2DDD3] rounded-lg p-6 sm:p-8">
          {status === 'success' && receipt ? (
            <div className="space-y-6 py-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#15803D] mt-0.5 shrink-0" />
                <div className="space-y-1">
                  <h3 className="font-display text-2xl font-semibold text-[#0F1F38]">
                    Candidate Application Received
                  </h3>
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
                  <span className="font-medium text-[#475569]">Applicant:</span>{' '}
                  <span className="font-semibold text-[#0F1F38]">{receipt.summary.fullName}</span>{' '}
                  ({receipt.summary.email})
                </p>
                <p>
                  <span className="font-medium text-[#475569]">Target Position:</span>{' '}
                  <span className="text-[#0F1F38]">{receipt.summary.targetRole}</span>
                </p>
                <p>
                  <span className="font-medium text-[#475569]">Authorization Track:</span>{' '}
                  <span className="text-[#0F1F38]">{receipt.summary.workAuthorization}</span>
                </p>
                <p>
                  <span className="font-medium text-[#475569]">Origin Country:</span>{' '}
                  <span className="text-[#0F1F38]">{receipt.summary.countryOrigin}</span>
                </p>
              </div>

              <button
                type="button"
                onClick={resetApplication}
                className="px-5 py-2.5 text-sm font-semibold text-[#0F1F38] border border-[#D4CEC2] hover:border-[#0F1F38] rounded-md cursor-pointer"
              >
                Submit Another Application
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
                    htmlFor="can-name"
                    className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                  >
                    Full Legal Name *
                  </label>
                  <input
                    id="can-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g., Arjun Sharma"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="can-email"
                    className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="can-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="candidate@email.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="can-phone"
                    className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                  >
                    Phone or WhatsApp Number *
                  </label>
                  <input
                    id="can-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX or +1 (908)..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="can-country"
                    className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                  >
                    Current Country of Residence *
                  </label>
                  <input
                    id="can-country"
                    type="text"
                    required
                    value={countryOrigin}
                    onChange={(e) => setCountryOrigin(e.target.value)}
                    placeholder="e.g., India, Philippines, Mexico, USA"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label
                    htmlFor="can-role"
                    className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                  >
                    Target Hospitality Role *
                  </label>
                  <select
                    id="can-role"
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
                  >
                    {JOB_OPENINGS.map((job) => {
                      const label = `${job.title} (${job.location})`;
                      return (
                        <option key={job.id} value={label}>
                          {label}
                        </option>
                      );
                    })}
                    <option value="General Hotel / Restaurant Placement">
                      General Hotel / Restaurant Placement
                    </option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="can-auth"
                    className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                  >
                    U.S. Work Authorization *
                  </label>
                  <select
                    id="can-auth"
                    value={workAuthorization}
                    onChange={(e) => setWorkAuthorization(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
                  >
                    <option>Outside U.S. — Seeking Sponsorship</option>
                    <option>Valid U.S. Work Visa (H-2B / J-1 / OPT)</option>
                    <option>U.S. Citizen / Permanent Resident</option>
                    <option>EAD / Other Legal Authorization</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="can-exp"
                    className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                  >
                    Hospitality Experience
                  </label>
                  <select
                    id="can-exp"
                    value={yearsExperience}
                    onChange={(e) => setYearsExperience(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
                  >
                    <option>Under 1 year</option>
                    <option>1–2 years</option>
                    <option>2–4 years</option>
                    <option>5+ years (Supervisory / Management)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="inline-flex items-center gap-2.5 text-sm text-[#0F1F38] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={relocationReady}
                    onChange={(e) => setRelocationReady(e.target.checked)}
                    className="w-4 h-4 accent-[#0F1F38]"
                  />
                  <span>I am open to relocating to partner hotel regions across the U.S.</span>
                </label>
              </div>

              <div>
                <label
                  htmlFor="can-notes"
                  className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                >
                  Hotel Brands, Certifications &amp; Languages Spoken
                </label>
                <textarea
                  id="can-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Mention hotel PMS software (Opera, Fosse), hospitality diploma, culinary specialties, or languages..."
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
                  {status === 'submitting'
                    ? 'Submitting Application...'
                    : 'Submit Candidate Profile'}
                </span>
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
