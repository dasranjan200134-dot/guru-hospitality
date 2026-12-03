import { FormEvent, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { AppRoute } from '../types/navigation';
import { COMPANY_INFO, FAQ_ITEMS } from '../data/siteContent';
import { submitPortalForm } from '../services/api';

const FAQ_CATEGORIES = [
  'All Topics',
  'Employers & Compliance',
  'International Candidates',
  'Digital & KPO Services',
] as const;

export function FaqPage({ onNavigate }: { onNavigate: (route: AppRoute) => void }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Topics');
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const visibleFaqs = useMemo(() => {
    if (selectedCategory === 'All Topics') return FAQ_ITEMS;
    return FAQ_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
      <header className="space-y-4">
        <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
          Frequently Asked Questions
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#0F1F38] text-balance">
          Clear answers on E-Verify staffing, international placement, and digital services.
        </h1>
      </header>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        {FAQ_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#0F1F38] text-[#F7F5F0]'
                  : 'bg-white border border-[#E2DDD3] text-[#475569] hover:text-[#0F1F38]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Accordion List */}
      <div className="bg-white border border-[#E2DDD3] rounded-lg divide-y divide-[#E2DDD3]">
        {visibleFaqs.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id} className="p-6">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? '' : item.id)}
                className="w-full flex items-start justify-between gap-4 text-left cursor-pointer"
              >
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#8A6A24]">{item.category}</p>
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#0F1F38]">
                    {item.question}
                  </h2>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-[#475569] shrink-0 mt-1 transition-transform duration-150 ${
                    isOpen ? 'rotate-180 text-[#0F1F38]' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <p className="mt-4 text-sm sm:text-base text-[#475569] leading-relaxed">
                  {item.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="bg-[#EFECE4] border border-[#E2DDD3] rounded-lg p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-semibold text-[#0F1F38]">
            Have a specific property or visa question?
          </h2>
          <p className="text-sm text-[#475569]">
            Connect directly with our Princeton operations team by phone, WhatsApp, or email.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="px-5 py-3 text-sm font-semibold text-[#F7F5F0] bg-[#0F1F38] hover:bg-[#172B4D] rounded-md whitespace-nowrap shrink-0 cursor-pointer"
        >
          Contact Our Desk
        </button>
      </div>
    </div>
  );
}

interface ContactReceipt {
  referenceId: string;
  summary: {
    fullName: string;
    email: string;
    topic: string;
  };
}

export function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Employer Hospitality Staffing');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [receipt, setReceipt] = useState<ContactReceipt | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setStatus('submitting');

    try {
      const { ok, data } = await submitPortalForm<ContactReceipt>('contact', {
        fullName,
        email,
        phone,
        topic,
        message,
      });

      if (!ok) {
        setStatus('error');
        setErrorMessage(data.error || 'Unable to send message.');
        return;
      }

      setReceipt(data);
      setStatus('success');
    } catch {
      setStatus('error');
      setErrorMessage('Network error sending inquiry. Please call 908-367-7037.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
      <header className="space-y-4 max-w-3xl">
        <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
          Contact Guru Hospitality
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#0F1F38] text-balance">
          Connect with our Princeton, New Jersey operations desk.
        </h1>
        <p className="text-base text-[#475569] leading-relaxed">
          Reach out for property staffing partnerships, international candidate inquiries,
          FlexSourcing coverage, or hospitality digital &amp; KPO proposals.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Direct Contact Channels */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="bg-[#0F1F38] text-[#F7F5F0] rounded-lg p-7 space-y-6">
            <h2 className="font-display text-2xl font-semibold">Headquarters &amp; Direct Lines</h2>

            <div className="space-y-4 text-sm text-[#CBD5E1]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#C49A45] mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-[#F7F5F0]">Office Address</p>
                  <p>{COMPANY_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#C49A45] mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-[#F7F5F0]">Direct Telephone</p>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="hover:text-white underline underline-offset-4 tabular-nums"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#C49A45] mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-[#F7F5F0]">Email Inquiries</p>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="hover:text-white underline underline-offset-4"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageSquare className="w-5 h-5 text-[#C49A45] mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-[#F7F5F0]">WhatsApp Coordination</p>
                  <a
                    href={COMPANY_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white underline underline-offset-4"
                  >
                    Start WhatsApp Chat
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#1E3356] text-xs text-[#94A3B8]">
              USCIS E-Verified · New Jersey Certified MBE &amp; SBE · {COMPANY_INFO.parentGroup}
            </div>
          </div>
        </aside>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white border border-[#E2DDD3] rounded-lg p-6 sm:p-8">
          {status === 'success' && receipt ? (
            <div className="space-y-5 py-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#15803D] mt-0.5 shrink-0" />
                <div className="space-y-1">
                  <h2 className="font-display text-2xl font-semibold text-[#0F1F38]">
                    Message Delivered
                  </h2>
                  <p className="text-sm text-[#475569]">
                    Reference ID:{' '}
                    <span className="font-semibold text-[#0F1F38] tabular-nums">
                      {receipt.referenceId}
                    </span>
                  </p>
                </div>
              </div>
              <p className="text-sm text-[#475569]">
                Thank you, {receipt.summary.fullName}. Our team has logged your inquiry regarding{' '}
                <span className="font-medium text-[#0F1F38]">{receipt.summary.topic}</span> and
                will reply to {receipt.summary.email}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFullName('');
                  setEmail('');
                  setPhone('');
                  setMessage('');
                  setReceipt(null);
                  setStatus('idle');
                }}
                className="px-5 py-2.5 text-sm font-semibold text-[#0F1F38] border border-[#D4CEC2] rounded-md cursor-pointer"
              >
                Send Another Inquiry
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
                    htmlFor="cnt-name"
                    className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                  >
                    Your Name *
                  </label>
                  <input
                    id="cnt-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cnt-email"
                    className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="cnt-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="cnt-phone"
                    className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="cnt-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(908) 555-0199"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cnt-topic"
                    className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                  >
                    Inquiry Topic
                  </label>
                  <select
                    id="cnt-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
                  >
                    <option>Employer Hospitality Staffing</option>
                    <option>International Candidate Placement</option>
                    <option>FlexSourcing 24/7 Coverage</option>
                    <option>Digital Marketing, SEO &amp; Social Media</option>
                    <option>Revenue &amp; Review Management</option>
                    <option>KPO Accounting &amp; Paralegal</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="cnt-msg"
                  className="block text-xs font-semibold text-[#0F1F38] mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id="cnt-msg"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your hotel property, staffing timeline, or hospitality career goals..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D4CEC2] rounded-md text-[#0F1F38] focus:outline-none focus:border-[#0F1F38]"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#F7F5F0] bg-[#0F1F38] hover:bg-[#172B4D] disabled:opacity-60 rounded-md transition-colors cursor-pointer"
              >
                {status === 'submitting' && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>{status === 'submitting' ? 'Sending...' : 'Send Inquiry'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
