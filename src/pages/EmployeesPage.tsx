import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Car,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Loader2,
  Receipt,
  Scale,
} from 'lucide-react';
import { AppRoute } from '../types/navigation';
import { COMPANY_INFO, IMAGES } from '../data/siteContent';
import { EditorialImage } from '../components/BrandMark';
import { submitPortalForm } from '../services/api';

interface EmployeesPageProps {
  onNavigate: (route: AppRoute) => void;
}

interface HrSupportReceipt {
  referenceId: string;
  submittedAt: string;
  summary: {
    fullName: string;
    employeeId: string;
    email: string;
    propertyLocation: string;
    requestType: string;
  };
}

const HR_DOCUMENT_PILLARS = [
  {
    number: '01',
    title: 'Offer Letters & Immigration Sponsorship',
    body: 'Every employee receives a written offer detailing hourly or salaried terms, while our in-house legal team coordinates USCIS E-Verify authorization and eligible visa sponsorship.',
    icon: Scale,
  },
  {
    number: '02',
    title: 'Pay Slips & Scheduled Increments',
    body: 'Our in-house HR and accounting team administers dependable direct payroll, itemized digital pay slips, tax withholding records, and structured performance increment reviews.',
    icon: Receipt,
  },
  {
    number: '03',
    title: 'Experience & Relieving Letters',
    body: 'Seamless career documentation including verified employment confirmation, experience letters, and formal relieving letters handled promptly by our Princeton HR desk.',
    icon: FileText,
  },
  {
    number: '04',
    title: 'Transportation & Arrival Arrangements',
    body: 'Hassle-free logistics for relocating hospitality professionals—including airport pickup coordination, local commute arrangements, and first-week property orientation.',
    icon: Car,
  },
] as const;

const EMPLOYEE_SHOWCASE = [
  {
    role: 'Front Desk & Guest Relations',
    department: 'Front Office Teams',
    image: IMAGES.employeeFrontDesk,
    alt: 'Smiling uniformed hotel front desk agent welcoming a guest at reception',
    caption:
      'Representing partner hotels with warm check-in etiquette, Opera PMS accuracy, and multilingual guest assistance.',
  },
  {
    role: 'Housekeeping & Suite Standards',
    department: 'Property Care Supervisors',
    image: IMAGES.employeeHousekeeping,
    alt: 'Executive hotel housekeeping supervisor inspecting crisp white hotel bedding',
    caption:
      'Maintaining brand cleanliness scores and room-turnaround coordination across extended-stay and full-service properties.',
  },
  {
    role: 'Banquet & Culinary Service',
    department: 'Food & Beverage Crews',
    image: IMAGES.candidatesBanquet,
    alt: 'Hospitality banquet and culinary professionals preparing a formal dining table',
    caption:
      'Executing conference dining, weddings, and seasonal hotel events with trained hospitality discipline.',
  },
] as const;

const EMPLOYEE_RESOURCE_GUIDES = [
  {
    number: '01',
    title: 'Arrival & I-9 Onboarding Checklist',
    summary:
      'Prepare passport/work-authorization documents, signed offer letter copy, and direct-deposit banking details prior to your first property shift.',
    items: [
      'USCIS E-Verify I-9 verification within 3 business days',
      'Airport pickup & property transit confirmation via HR desk',
      'Hotel uniform & shift schedule orientation brief',
    ],
    icon: ClipboardCheck,
  },
  {
    number: '02',
    title: 'Pay Slips, Payroll & Tax Guide',
    summary:
      'Access clear itemized pay stubs showing regular hours, overtime, statutory withholdings, and scheduled wage increment eligibility.',
    items: [
      'Direct-deposit pay schedule & digital pay-slip archive',
      'Annual W-2 / tax statement delivery from Princeton accounting',
      'Written performance increment review criteria',
    ],
    icon: BookOpen,
  },
  {
    number: '03',
    title: 'Official HR Letters & Legal Verification',
    summary:
      'Request employment verification letters for housing leases, bank accounts, or career records along with experience and relieving letters.',
    items: [
      'Employment & wage verification for landlord or bank checks',
      'Formal experience certificates & relieving letters',
      'In-house legal updates on work-permit & visa extensions',
    ],
    icon: FileText,
  },
  {
    number: '04',
    title: 'IT & Career Upskilling (GuruSchools)',
    summary:
      'Placed hospitality staff can explore affordable IT, Opera PMS, and career advancement pathways through our sister Guru Group divisions.',
    items: [
      'Hospitality PMS & customer service systems training',
      'Affordable IT readiness tracks via GuruSchools & Guru Education',
      'Supervisory & management internship progression via InternGuru',
    ],
    icon: GraduationCap,
  },
] as const;

export function EmployeesPage({ onNavigate }: EmployeesPageProps) {
  const [fullName, setFullName] = useState('');
  const [employeeId, setEmployeeId] = useState('');
  const [email, setEmail] = useState('');
  const [propertyLocation, setPropertyLocation] = useState('');
  const [requestType, setRequestType] = useState('Digital Pay Slip / Payroll Copy');
  const [details, setDetails] = useState('');

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [receipt, setReceipt] = useState<HrSupportReceipt | null>(null);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setStatus('submitting');

    try {
      const { ok, data } = await submitPortalForm<HrSupportReceipt>('employee-support', {
        fullName,
        employeeId,
        email,
        propertyLocation,
        requestType,
        details,
      });

      if (!ok) {
        setStatus('error');
        setErrorMessage(data.error || 'Unable to submit HR request.');
        return;
      }

      setReceipt(data);
      setStatus('success');
    } catch {
      setStatus('error');
      setErrorMessage(
        `Network error submitting request. Please call ${COMPANY_INFO.phoneDisplay} or email ${COMPANY_INFO.email}.`
      );
    }
  };

  const resetSupportForm = () => {
    setFullName('');
    setEmployeeId('');
    setEmail('');
    setPropertyLocation('');
    setDetails('');
    setReceipt(null);
    setStatus('idle');
    setErrorMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
      {/* 1. Employee Benefits */}
      <section id="employee-benefits" className="space-y-14 scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
                01. Employee Benefits · In-House HR, Payroll &amp; Relocation Support
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#0F1F38] text-balance">
                Legal, stable hospitality employment backed by our in-house HR &amp; legal team.
              </h1>
              <p className="text-base text-[#475569] leading-relaxed">
                Guru Hospitality Inc. supports every placed employee beyond hiring day—managing
                E-Verify compliance, immigration sponsorship, timely pay slips, formal offer and
                experience letters, wage increments, and arrival transportation arrangements.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-[#475569] mr-1">Jump to section:</span>
                <button
                  type="button"
                  onClick={() => scrollToSection('employee-benefits')}
                  className="px-3 py-1.5 font-semibold text-[#0F1F38] bg-[#EFECE4] border border-[#D4CEC2] rounded hover:border-[#0F1F38] cursor-pointer"
                >
                  Employee Benefits
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('employee-resources')}
                  className="px-3 py-1.5 font-semibold text-[#0F1F38] bg-white border border-[#D4CEC2] rounded hover:border-[#0F1F38] cursor-pointer"
                >
                  Employee Resources
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('employee-support')}
                  className="px-3 py-1.5 font-semibold text-[#0F1F38] bg-white border border-[#D4CEC2] rounded hover:border-[#0F1F38] cursor-pointer"
                >
                  Employee Support
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToSection('employee-support')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#F7F5F0] bg-[#0F1F38] hover:bg-[#172B4D] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Request HR Document or Support</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('career')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F1F38] bg-white border border-[#D4CEC2] hover:border-[#0F1F38] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>View Open Career Positions</span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] sm:min-h-[360px] rounded-lg overflow-hidden border border-[#E2DDD3] bg-[#0F1F38]">
              <EditorialImage
                src={IMAGES.employeeRelocation}
                alt="Newly arrived international hospitality employees welcomed at a partner hotel entrance"
                fallbackLabel="Employee Onboarding & Relocation"
                className="w-full h-full lg:h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* 4 Core Employee Benefits Pillars */}
        <div className="space-y-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
              Core Employee Protections &amp; Benefits
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F38]">
              Transparent paperwork, dependable payroll, and practical arrival care.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HR_DOCUMENT_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.number}
                  className="bg-white border border-[#E2DDD3] rounded-lg p-6 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#8A6A24] tabular-nums">
                      {item.number}.
                    </span>
                    <Icon className="w-4 h-4 text-[#C49A45]" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#0F1F38]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">{item.body}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Employee Roles & Hospitality Teams in Action */}
        <div className="space-y-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
              Our Placed Workforce
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F38]">
              Hospitality professionals serving partner hotels and resorts nationwide.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EMPLOYEE_SHOWCASE.map((item) => (
              <article
                key={item.role}
                className="bg-white border border-[#E2DDD3] rounded-lg overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] bg-[#0F1F38] overflow-hidden">
                  <EditorialImage
                    src={item.image}
                    alt={item.alt}
                    fallbackLabel={item.role}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-2 flex-1">
                  <p className="text-xs font-semibold text-[#8A6A24]">{item.department}</p>
                  <h3 className="font-display text-2xl font-semibold text-[#0F1F38]">{item.role}</h3>
                  <p className="text-sm text-[#475569] leading-relaxed">{item.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Employee Resources */}
      <section id="employee-resources" className="space-y-8 scroll-mt-24">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
            02. Employee Resources · Onboarding, Payroll &amp; Upskilling Guides
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F38]">
            Essential guides for incoming and active Guru Hospitality staff.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EMPLOYEE_RESOURCE_GUIDES.map((guide) => {
            const Icon = guide.icon;
            return (
              <article
                key={guide.number}
                className="bg-white border border-[#E2DDD3] rounded-lg p-6 sm:p-7 space-y-4"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#8A6A24] tabular-nums">
                    {guide.number}. Resource Guide
                  </span>
                  <Icon className="w-4 h-4 text-[#C49A45]" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#0F1F38]">
                  {guide.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">{guide.summary}</p>
                <ul className="space-y-2 pt-2 border-t border-[#EFECE4]">
                  {guide.items.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-xs text-[#475569]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C49A45] mt-0.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Employee Support */}
      <section id="employee-support" className="grid grid-cols-1 lg:grid-cols-12 gap-10 scroll-mt-24">
        <div className="lg:col-span-4 space-y-5">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
              03. Employee Support · HR &amp; Document Desk
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#0F1F38] text-balance">
              Request pay slips, letters, or transportation assistance.
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              Current and incoming Guru Hospitality employees can request official HR documents,
              payroll inquiries, or relocation transit help directly from our Princeton accounting
              and HR desk.
            </p>
          </div>

          <div className="bg-[#0F1F38] text-[#F7F5F0] rounded-lg p-5 space-y-2 text-xs">
            <p className="font-semibold text-[#C49A45]">Direct Employee Helpline</p>
            <p className="text-[#CBD5E1]">
              Phone: <span className="text-white tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
            </p>
            <p className="text-[#CBD5E1]">
              Email: <span className="text-white">{COMPANY_INFO.email}</span>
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
                    Employee Support Ticket Logged
                  </h3>
                  <p className="text-sm text-[#475569]">
                    Ticket Reference:{' '}
                    <span className="font-semibold text-[#0F1F38] tabular-nums">
                      {receipt.referenceId}
                    </span>
                  </p>
                </div>
              </div>

              <div className="bg-[#F7F5F0] border border-[#E2DDD3] rounded-md p-5 space-y-2 text-sm">
                <p>
                  <span className="font-medium text-[#475569]">Employee:</span>{' '}
                  <span className="font-semibold text-[#0F1F38]">{receipt.summary.fullName}</span>{' '}
                  ({receipt.summary.employeeId})
                </p>
                <p>
                  <span className="font-medium text-[#475569]">Request Type:</span>{' '}
                  <span className="text-[#0F1F38]">{receipt.summary.requestType}</span>
                </p>
                <p>
                  <span className="font-medium text-[#475569]">Assigned Property:</span>{' '}
                  <span className="text-[#0F1F38]">{receipt.summary.propertyLocation}</span>
                </p>
              </div>

              <button
                type="button"
                onClick={resetSupportForm}
                className="px-5 py-2.5 text-sm font-semibold text-[#0F1F38] border border-[#D4CEC2] hover:border-[#0F1F38] rounded-md cursor-pointer"
              >
                Submit Another HR Request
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
                    htmlFor="emp-hr-name"
                    className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                  >
                    Employee Full Name *
                  </label>
                  <input
                    id="emp-hr-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your legal name"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="emp-hr-id"
                    className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                  >
                    Employee ID (if assigned)
                  </label>
                  <input
                    id="emp-hr-id"
                    type="text"
                    value={employeeId}
                    onChange={(e) => setEmployeeId(e.target.value)}
                    placeholder="e.g., GH-2048 or Onboarding"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="emp-hr-email"
                    className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="emp-hr-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="employee@email.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="emp-hr-prop"
                    className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                  >
                    Assigned Hotel / City
                  </label>
                  <input
                    id="emp-hr-prop"
                    type="text"
                    value={propertyLocation}
                    onChange={(e) => setPropertyLocation(e.target.value)}
                    placeholder="e.g., Tampa, FL or Gulfport, MS"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="emp-hr-type"
                  className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                >
                  Document or Support Request *
                </label>
                <select
                  id="emp-hr-type"
                  value={requestType}
                  onChange={(e) => setRequestType(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
                >
                  <option>Digital Pay Slip / Payroll Copy</option>
                  <option>Offer Letter / Employment Verification</option>
                  <option>Experience Letter or Relieving Letter</option>
                  <option>Transportation &amp; Arrival Arrangement</option>
                  <option>Immigration / Work-Permit Status Check</option>
                  <option>Scheduled Wage Increment Review</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="emp-hr-details"
                  className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                >
                  Additional Details
                </label>
                <textarea
                  id="emp-hr-details"
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Include pay period dates, arrival flight details, or document mailing instructions..."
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
                  {status === 'submitting' ? 'Submitting Request...' : 'Submit HR Support Request'}
                </span>
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
