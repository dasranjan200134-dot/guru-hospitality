import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Loader2,
  Minus,
  Play,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Youtube,
} from 'lucide-react';
import { AppRoute } from '../types/navigation';
import { IMAGES, PRODUCT_VIDEOS, ProductVideoItem } from '../data/siteContent';
import { EditorialImage } from '../components/BrandMark';
import {
  formatStorePrice,
  getRuntimeConfig,
  StoreApiCart,
  StoreApiProduct,
  wcStoreApi,
} from '../services/api';

interface ProductOfferingsPageProps {
  onNavigate: (route: AppRoute) => void;
}

interface ProductSolution {
  id: string;
  code: string;
  name: string;
  tagline: string;
  targetPropertyFit: string;
  deploymentWindow: string;
  overview: string;
  modules: string[];
  deliverables: string[];
  linkedVideoId: string;
  ctaLabel: string;
  ctaRoute: AppRoute;
}

const PRODUCT_SOLUTIONS: ProductSolution[] = [
  {
    id: 'flexsourcing-suite',
    code: '01',
    name: 'FlexSourcing 24/7 Workforce Suite',
    tagline: 'On-Demand Shift Continuity & Multi-Property Scaling',
    targetPropertyFit: 'Full-service hotels, convention venues, and high-turnaround restaurants',
    deploymentWindow: 'Immediate dispatch · 24/7 scheduling desk',
    overview:
      'Engineered to protect guest service scores during occupancy spikes, group buyouts, and unexpected shift gaps. Guru Hospitality deploys pre-vetted front office, housekeeping, and banquet staff while absorbing payroll and compliance overhead.',
    modules: [
      '24/7 dispatch & standby shift backfill desk',
      'Front desk, night audit, banquet & housekeeping rosters',
      'Single-invoice billing with consolidated timekeeping',
      'Multi-property coverage across key U.S. corridors',
    ],
    deliverables: [
      'Dedicated FlexSourcing account coordinator',
      'Verified shift schedules synced with hotel department leads',
      'Turnkey payroll, tax reporting & worker onboarding',
    ],
    linkedVideoId: 'unlock-success',
    ctaLabel: 'Configure Staffing Scope',
    ctaRoute: 'employers',
  },
  {
    id: 'ai-agents-chatbot',
    code: '02',
    name: 'Guru Agents & AI Hospitality ChatBOT Suite',
    tagline: 'AI Proposal Automation & 24/7 Guest Booking Assistant',
    targetPropertyFit: 'Hotels, motels, and restaurant groups scaling direct inquiries',
    deploymentWindow: '7–14 days setup & property training',
    overview:
      'Transform property sales and guest response times with Guru Agents for rapid U.S. hotel proposals alongside an AI-integrated hospitality ChatBOT that handles traveler inquiries, dining bookings, and room availability 24/7.',
    modules: [
      'Guru Agents automated RFP & corporate proposal generation',
      '24/7 AI ChatBOT for hotel, motel & restaurant websites',
      'Direct reservation & group inquiry capture',
      'Seamless handoff to front-desk or sales coordinators',
    ],
    deliverables: [
      'Custom-trained property AI knowledge base',
      'Branded web & messaging ChatBOT widget integration',
      'Standardized hotel sales proposal templates',
    ],
    linkedVideoId: 'guru-agents',
    ctaLabel: 'Schedule AI Solution Demo',
    ctaRoute: 'contact',
  },
  {
    id: 'lms-esign-cloud',
    code: '03',
    name: 'Hospitality LMS & eSign SaaS Cloud',
    tagline: 'Custom Staff Training Portals & Paperless Digital Signatures',
    targetPropertyFit: 'Hospitality HR teams, multi-site properties & franchise operators',
    deploymentWindow: '5–10 business days cloud rollout',
    overview:
      'Standardize employee onboarding and paperwork across shifts. Build custom hospitality courses with manuals and training videos inside our LMS while executing offer letters, vendor contracts, and HR forms via eSign SaaS Cloud.',
    modules: [
      'Learning Management System (LMS) with course & video modules',
      'Real-time employee training progress & audit tracking',
      'eSign / Digital Sign SaaS Cloud for HR & vendor agreements',
      'Tamper-evident digital records & cloud archiving',
    ],
    deliverables: [
      'Branded hospitality training & compliance portal',
      'Reusable offer letter & onboarding eSign templates',
      'Department manager completion dashboards',
    ],
    linkedVideoId: 'lms-offering',
    ctaLabel: 'Request SaaS Cloud Access',
    ctaRoute: 'contact',
  },
  {
    id: 'rms-digital-suite',
    code: '04',
    name: 'Revenue Management (RMS) & Privacy-Compliant Web Suite',
    tagline: 'Dynamic Pricing, SEO, Flyers & Direct-Booking Websites',
    targetPropertyFit: 'Independent hotels, extended-stay motels & boutique inns',
    deploymentWindow: '10–14 days setup & channel calibration',
    overview:
      'Maximize occupancy and average daily rate while reducing third-party OTA dependency. We combine dynamic BAR pricing and comp-set analysis with responsive SSL-hardened websites, promotional flyers, video reels, and local SEO.',
    modules: [
      'Dynamic room rate optimization & OTA parity auditing',
      'Privacy-compliant, mobile-responsive direct-booking websites',
      'Promotional flyers, email campaigns & short video assets',
      'Google Business Profile & local hospitality SEO',
    ],
    deliverables: [
      '90-day seasonal demand & event calendar pricing',
      'High-speed mobile hospitality website & booking integration',
      'Weekly GM & owner pacing reports',
    ],
    linkedVideoId: 'ai-chatbot',
    ctaLabel: 'Request Digital & RMS Plan',
    ctaRoute: 'contact',
  },
  {
    id: 'cyber-lcap-compliance',
    code: '05',
    name: 'Cyber Security Audit & LCAP Governance Suite',
    tagline: 'Hospitality Data Security, CSR, EHS, ESG & BRSR Integration',
    targetPropertyFit: 'Enterprise hospitality ownership groups & regulated operators',
    deploymentWindow: '10–15 days audit & framework setup',
    overview:
      'Safeguard guest reservation data and meet modern institutional reporting requirements. Our Cyber Security Audit hardens property networks while LCAP unifies CSR, Environment Health & Safety (EHS), ESG, and BRSR compliance.',
    modules: [
      'Hospitality Cyber Security Audit & vulnerability compliance',
      'LCAP unified governance platform (CSR, EHS & BRSR)',
      'Environment, Health & Safety (EHS) shift checklists',
      'ESG sustainability & governance reporting packs',
    ],
    deliverables: [
      'Property cyber readiness & risk remediation report',
      'Structured LCAP / EHS / ESG compliance dashboard',
      'Quarterly executive governance & audit briefings',
    ],
    linkedVideoId: 'cyber-security',
    ctaLabel: 'Book Compliance Review',
    ctaRoute: 'contact',
  },
  {
    id: 'kpo-staffing-compliance',
    code: '06',
    name: 'E-Verified Staffing & Hospitality KPO Desk',
    tagline: 'USCIS Sponsorship, Night-Audit Accounting & Paralegal Support',
    targetPropertyFit: 'Single-site & multi-property hospitality ownership groups',
    deploymentWindow: '7–14 days transition & onboarding',
    overview:
      'Unite USCIS E-Verified global hospitality recruitment and in-house immigration sponsorship with dedicated Hospitality KPO specialists handling daily night-audit reconciliation, accounts payable, vendor ledgers, and paralegal paperwork.',
    modules: [
      'International & U.S. hospitality staffing + E-Verify checks',
      'Daily night-audit & PMS folio reconciliation',
      'Accounts payable, vendor ledgers & payroll accounting',
      'In-house paralegal & immigration documentation desk',
    ],
    deliverables: [
      'Pre-screened hospitality rosters & arrival logistics',
      'Standardized monthly property P&L close packages',
      'Written offer letters, pay slips & HR record retention',
    ],
    linkedVideoId: 'esign-cloud',
    ctaLabel: 'Request Staffing & KPO Proposal',
    ctaRoute: 'employers',
  },
];

const VIDEO_CATEGORIES = [
  'All Videos',
  'AI & Automation',
  'SaaS & Training',
  'Compliance & Security',
  'ESG, EHS & CSR',
] as const;

export function ProductOfferingsPage({ onNavigate }: ProductOfferingsPageProps) {
  const [selectedSolutionId, setSelectedSolutionId] = useState<string>(PRODUCT_SOLUTIONS[0].id);
  const [activeVideo, setActiveVideo] = useState<ProductVideoItem>(PRODUCT_VIDEOS[0]);
  const [videoCategory, setVideoCategory] = useState<string>('All Videos');

  // WooCommerce Store API state (active when running inside WordPress/WooCommerce or via VITE_WC_STORE_API_BASE)
  const runtimeConfig = getRuntimeConfig();
  const wcEnabled = wcStoreApi.isConfigured();
  const [wcProducts, setWcProducts] = useState<StoreApiProduct[]>([]);
  const [wcCart, setWcCart] = useState<StoreApiCart | null>(null);
  const [wcLoading, setWcLoading] = useState(false);
  const [wcError, setWcError] = useState('');
  const [addingProductId, setAddingProductId] = useState<number | null>(null);
  const [updatingItemKey, setUpdatingItemKey] = useState<string | null>(null);

  useEffect(() => {
    if (!wcEnabled) return;
    let cancelled = false;
    setWcLoading(true);
    setWcError('');

    Promise.all([wcStoreApi.getProducts({ perPage: 9 }), wcStoreApi.getCart()])
      .then(([products, cart]) => {
        if (cancelled) return;
        setWcProducts(products);
        setWcCart(cart);
      })
      .catch((err: Error) => {
        if (cancelled) return;
        setWcError(err.message || 'Unable to load WooCommerce catalog.');
      })
      .finally(() => {
        if (!cancelled) setWcLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [wcEnabled]);

  const handleAddToWcCart = async (productId: number) => {
    setAddingProductId(productId);
    setWcError('');
    try {
      const updated = await wcStoreApi.addToCart(productId, 1);
      setWcCart(updated);
    } catch (err) {
      setWcError(err instanceof Error ? err.message : 'Unable to add item to cart.');
    } finally {
      setAddingProductId(null);
    }
  };

  const handleUpdateWcQuantity = async (key: string, nextQty: number) => {
    setUpdatingItemKey(key);
    setWcError('');
    try {
      const updated =
        nextQty <= 0
          ? await wcStoreApi.removeCartItem(key)
          : await wcStoreApi.updateCartItem(key, nextQty);
      setWcCart(updated);
    } catch (err) {
      setWcError(err instanceof Error ? err.message : 'Unable to update cart.');
    } finally {
      setUpdatingItemKey(null);
    }
  };

  const activeSolution =
    PRODUCT_SOLUTIONS.find((item) => item.id === selectedSolutionId) ?? PRODUCT_SOLUTIONS[0];

  const filteredVideos = useMemo(() => {
    if (videoCategory === 'All Videos') return PRODUCT_VIDEOS;
    return PRODUCT_VIDEOS.filter((video) => video.category === videoCategory);
  }, [videoCategory]);

  const handlePlayVideoInTheater = (video: ProductVideoItem) => {
    setActiveVideo(video);
    document.getElementById('video-theater')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleWatchSolutionVideo = (videoId: string) => {
    const found = PRODUCT_VIDEOS.find((v) => v.id === videoId);
    if (found) {
      handlePlayVideoInTheater(found);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
      {/* Intro Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
              Product Offerings · Hospitality Workforce, AI &amp; SaaS Solutions
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#0F1F38] text-balance">
              Turnkey hospitality products engineered for occupancy, compliance, and margin.
            </h1>
            <p className="text-base text-[#475569] leading-relaxed">
              Explore Guru Hospitality’s productized solutions—from 24/7 FlexSourcing and E-Verified
              staffing to Guru Agents AI, Hospitality ChatBOTs, LMS training, eSign Cloud,
              Cybersecurity Audits, and LCAP/ESG governance.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() =>
                document.getElementById('video-theater')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#F7F5F0] bg-[#0F1F38] hover:bg-[#172B4D] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-4 h-4 text-[#C49A45]" />
              <span>Watch Product Video Walkthroughs</span>
            </button>
            <button
              type="button"
              onClick={() =>
                document.getElementById('solution-details')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F1F38] bg-white border border-[#D4CEC2] hover:border-[#0F1F38] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Inspect Solution Specifications</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full min-h-[280px] sm:min-h-[340px] rounded-lg overflow-hidden border border-[#E2DDD3] bg-[#0F1F38]">
            <EditorialImage
              src={IMAGES.servicesDigital}
              alt="Hospitality operations director reviewing room pricing and guest booking analytics"
              fallbackLabel="Product & Solution Details"
              className="w-full h-full lg:h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Interactive YouTube Video Showcase Theater (New Editorial Multi-Channel Format) */}
      <section id="video-theater" className="space-y-8 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
              Product Video Showcase · @guruhospitality_us
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F38]">
              Interactive product demonstrations and solution briefings.
            </h2>
          </div>

          <a
            href="https://www.youtube.com/@guruhospitality_us"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0F1F38] bg-white border border-[#D4CEC2] hover:border-[#0F1F38] rounded-md transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <Youtube className="w-4 h-4 text-[#B91C1C]" />
            <span>Visit @guruhospitality_us Channel</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#475569]" />
          </a>
        </div>

        {/* Featured Cinema Stage + Up-Next Queue */}
        <div className="bg-[#0F1F38] text-[#F7F5F0] rounded-lg p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          <div className="lg:col-span-8 flex flex-col justify-between space-y-5">
            <div className="aspect-video w-full rounded-md overflow-hidden border border-[#26416E] bg-black">
              <iframe
                key={activeVideo.youtubeId}
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pt-1">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C49A45] tabular-nums">
                  Now Playing {activeVideo.number} · {activeVideo.category}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F7F5F0]">
                  {activeVideo.title}
                </h3>
                <p className="text-sm text-[#CBD5E1] leading-relaxed max-w-2xl">
                  {activeVideo.summary}
                </p>
              </div>

              <a
                href={activeVideo.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0F1F38] bg-[#C49A45] hover:bg-[#AD8434] rounded-md transition-colors whitespace-nowrap shrink-0 self-start"
              >
                <span>Watch on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Scrollable Playlist Queue */}
          <div className="lg:col-span-4 flex flex-col bg-[#172B4D] border border-[#26416E] rounded-md overflow-hidden">
            <div className="px-4 py-3 border-b border-[#26416E] flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#C49A45]">
                Product Video Playlist
              </span>
              <span className="text-xs text-[#CBD5E1] tabular-nums">
                {PRODUCT_VIDEOS.length} Briefings
              </span>
            </div>

            <div className="divide-y divide-[#26416E] max-h-[460px] overflow-y-auto">
              {PRODUCT_VIDEOS.map((video) => {
                const isPlaying = video.id === activeVideo.id;
                return (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    className={`w-full text-left p-3 flex items-start gap-3 transition-colors cursor-pointer ${
                      isPlaying ? 'bg-[#0F1F38]' : 'hover:bg-[#1E355C]'
                    }`}
                  >
                    <div className="relative w-24 aspect-video rounded overflow-hidden bg-black shrink-0 border border-[#2D4A7A]">
                      <img
                        src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
                        alt={video.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      {isPlaying && (
                        <span className="absolute inset-0 bg-[#0F1F38]/60 flex items-center justify-center">
                          <Play className="w-4 h-4 text-[#C49A45] fill-[#C49A45]" />
                        </span>
                      )}
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-[11px] font-semibold text-[#C49A45] tabular-nums">
                        {video.number} · {video.category}
                      </p>
                      <p className="text-xs font-semibold text-[#F7F5F0] line-clamp-2 leading-snug">
                        {video.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Category Filter + Gallery Deck for All 10 Linked YouTube Videos */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter product videos by category"
              className="flex flex-wrap gap-1.5 p-1 bg-[#EFECE4] border border-[#E2DDD3] rounded-md self-start"
            >
              {VIDEO_CATEGORIES.map((category) => {
                const active = videoCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setVideoCategory(category)}
                    className={`px-3 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#0F1F38] text-[#F7F5F0] font-semibold'
                        : 'text-[#475569] hover:text-[#0F1F38]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-medium text-[#475569] tabular-nums">
              Showing {filteredVideos.length} of {PRODUCT_VIDEOS.length} product videos
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVideos.map((video) => {
              const isPlaying = video.id === activeVideo.id;
              return (
                <article
                  key={video.id}
                  className={`bg-white rounded-lg overflow-hidden flex flex-col justify-between border transition-colors ${
                    isPlaying ? 'border-[#0F1F38] ring-1 ring-[#C49A45]/50' : 'border-[#E2DDD3]'
                  }`}
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => handlePlayVideoInTheater(video)}
                      aria-label={`Play ${video.title}`}
                      className="group relative block w-full aspect-video bg-[#0F1F38] overflow-hidden cursor-pointer"
                    >
                      <img
                        src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
                        alt={video.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <span className="absolute inset-0 bg-[#0F1F38]/30 group-hover:bg-[#0F1F38]/45 transition-colors flex items-center justify-center">
                        <span className="w-12 h-12 rounded-full bg-[#C49A45] text-[#0F1F38] flex items-center justify-center shadow-sm">
                          <Play className="w-5 h-5 fill-[#0F1F38] ml-0.5" />
                        </span>
                      </span>
                    </button>

                    <div className="p-5 space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-[#8A6A24] tabular-nums">
                          {video.number}. {video.category}
                        </span>
                        <span className="text-[#475569]">{video.subtitle}</span>
                      </div>
                      <h3 className="font-display text-xl font-semibold text-[#0F1F38] leading-snug">
                        {video.title}
                      </h3>
                      <p className="text-xs text-[#475569] leading-relaxed">{video.summary}</p>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 border-t border-[#EFECE4] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handlePlayVideoInTheater(video)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F1F38] hover:text-[#8A6A24] cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 text-[#C49A45]" />
                      <span>{isPlaying ? 'Playing Above' : 'Play in Theater'}</span>
                    </button>
                    <a
                      href={video.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#475569] hover:text-[#0F1F38]"
                    >
                      <span>YouTube</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product / Solution Details Interactive Inspector */}
      <section id="solution-details" className="space-y-8 scroll-mt-24">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
            Product / Solution Details
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F38]">
            Select a hospitality solution to inspect modules and deliverables.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Solution Selector Rail */}
          <div className="lg:col-span-4 space-y-2.5">
            {PRODUCT_SOLUTIONS.map((solution) => {
              const isSelected = solution.id === activeSolution.id;
              return (
                <button
                  key={solution.id}
                  type="button"
                  onClick={() => setSelectedSolutionId(solution.id)}
                  className={`w-full text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#0F1F38] text-[#F7F5F0] border-[#0F1F38]'
                      : 'bg-white text-[#0F1F38] border-[#E2DDD3] hover:border-[#0F1F38]'
                  }`}
                >
                  <p
                    className={`text-xs font-semibold tabular-nums ${
                      isSelected ? 'text-[#C49A45]' : 'text-[#8A6A24]'
                    }`}
                  >
                    Solution {solution.code}
                  </p>
                  <p className="font-display text-xl font-semibold mt-0.5">{solution.name}</p>
                  <p
                    className={`text-xs mt-1 ${
                      isSelected ? 'text-[#CBD5E1]' : 'text-[#475569]'
                    }`}
                  >
                    {solution.tagline}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Solution Specification Sheet */}
          <div className="lg:col-span-8 bg-white border border-[#E2DDD3] rounded-lg p-7 sm:p-9 space-y-7">
            <div className="space-y-3 border-b border-[#EFECE4] pb-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#8A6A24] uppercase tracking-wider tabular-nums">
                  Product {activeSolution.code} · Specification Sheet
                </span>
                <span className="font-medium text-[#475569]">
                  Deployment: {activeSolution.deploymentWindow}
                </span>
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F38]">
                {activeSolution.name}
              </h3>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                {activeSolution.overview}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-[#F7F5F0] border border-[#E2DDD3] rounded-md p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F1F38]">
                  <Layers className="w-4 h-4 text-[#C49A45]" />
                  <span>Included Solution Modules</span>
                </div>
                <ul className="space-y-2">
                  {activeSolution.modules.map((mod) => (
                    <li key={mod} className="flex items-start gap-2 text-xs sm:text-sm text-[#475569]">
                      <CheckCircle2 className="w-4 h-4 text-[#C49A45] mt-0.5 shrink-0" />
                      <span>{mod}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#F7F5F0] border border-[#E2DDD3] rounded-md p-5 space-y-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F1F38]">
                    <ShieldCheck className="w-4 h-4 text-[#C49A45]" />
                    <span>Target Property Fit</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {activeSolution.targetPropertyFit}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E2DDD3] space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0F1F38]">
                    Core Deliverables
                  </p>
                  <ul className="space-y-1.5">
                    {activeSolution.deliverables.map((deliv) => (
                      <li key={deliv} className="text-xs sm:text-sm text-[#475569]">
                        · {deliv}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => handleWatchSolutionVideo(activeSolution.linkedVideoId)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0F1F38] bg-[#EFECE4] border border-[#D4CEC2] hover:border-[#0F1F38] rounded-md transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 text-[#8A6A24]" />
                <span>Watch Related Product Video</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate(activeSolution.ctaRoute)}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#F7F5F0] bg-[#0F1F38] hover:bg-[#172B4D] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{activeSolution.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* WooCommerce Store API Packages & Live Cart Section */}
      <section id="woocommerce-packages" className="space-y-8 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#8A6A24]">
              WooCommerce Order Desk · Hospitality Service Packages
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F38]">
              Direct service packages &amp; subscription checkout.
            </h2>
          </div>

          {wcEnabled && wcCart && (
            <div className="bg-white border border-[#E2DDD3] rounded-md px-4 py-2.5 flex items-center gap-4 text-xs self-start md:self-auto">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F1F38] tabular-nums">
                <ShoppingBag className="w-4 h-4 text-[#C49A45]" />
                <span>
                  {wcCart.items_count} {wcCart.items_count === 1 ? 'item' : 'items'} ·{' '}
                  {formatStorePrice(
                    wcCart.totals.total_price,
                    wcCart.totals.currency_minor_unit,
                    wcCart.totals.currency_symbol
                  )}
                </span>
              </span>
              {runtimeConfig.checkoutUrl && (
                <a
                  href={runtimeConfig.checkoutUrl}
                  className="px-3 py-1.5 font-semibold text-[#F7F5F0] bg-[#0F1F38] hover:bg-[#172B4D] rounded transition-colors"
                >
                  Checkout
                </a>
              )}
            </div>
          )}
        </div>

        {wcEnabled ? (
          <div className="space-y-6">
            {wcError && (
              <div
                role="alert"
                className="p-4 rounded-md bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#991B1B]"
              >
                {wcError}
              </div>
            )}

            {wcLoading ? (
              <div className="bg-white border border-[#E2DDD3] rounded-lg p-10 flex items-center justify-center gap-3 text-sm text-[#475569]">
                <Loader2 className="w-4 h-4 animate-spin text-[#C49A45]" />
                <span>Loading live WooCommerce catalog...</span>
              </div>
            ) : wcProducts.length === 0 ? (
              <div className="bg-white border border-[#E2DDD3] rounded-lg p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="font-display text-2xl font-semibold text-[#0F1F38]">
                    No published WooCommerce packages found yet
                  </p>
                  <p className="text-sm text-[#475569]">
                    Publish products in WordPress Admin → Products and they will appear here
                    automatically with instant Add to Cart support.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-5 py-2.5 text-sm font-semibold text-[#F7F5F0] bg-[#0F1F38] rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Request Custom Quote
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {wcProducts.map((product) => {
                  const plainSummary = (product.short_description || product.description || '')
                    .replace(/<[^>]+>/g, ' ')
                    .replace(/\s+/g, ' ')
                    .trim();
                  const thumb = product.images?.[0]?.src;
                  const priceFormatted = formatStorePrice(
                    product.prices?.price,
                    product.prices?.currency_minor_unit ?? 2,
                    product.prices?.currency_symbol || '$'
                  );

                  return (
                    <article
                      key={product.id}
                      className="bg-white border border-[#E2DDD3] rounded-lg overflow-hidden flex flex-col justify-between"
                    >
                      <div>
                        {thumb && (
                          <div className="aspect-[16/10] bg-[#EFECE4] overflow-hidden border-b border-[#E2DDD3]">
                            <img
                              src={thumb}
                              alt={product.images?.[0]?.alt || product.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <div className="p-6 space-y-2.5">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-semibold text-[#8A6A24] tabular-nums">
                              {product.sku ? `SKU ${product.sku}` : 'Service Package'}
                            </span>
                            <span className="font-semibold text-[#0F1F38] tabular-nums">
                              {priceFormatted}
                            </span>
                          </div>
                          <h3 className="font-display text-2xl font-semibold text-[#0F1F38]">
                            {product.name}
                          </h3>
                          {plainSummary && (
                            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed line-clamp-3">
                              {plainSummary}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="px-6 py-4 border-t border-[#EFECE4] flex items-center justify-between gap-3">
                        <button
                          type="button"
                          disabled={!product.is_purchasable || addingProductId === product.id}
                          onClick={() => handleAddToWcCart(product.id)}
                          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#F7F5F0] bg-[#0F1F38] hover:bg-[#172B4D] disabled:opacity-50 rounded-md transition-colors cursor-pointer"
                        >
                          {addingProductId === product.id ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <ShoppingBag className="w-3.5 h-3.5 text-[#C49A45]" />
                          )}
                          <span>{product.add_to_cart?.text || 'Add to Cart'}</span>
                        </button>

                        <a
                          href={product.permalink}
                          className="text-xs font-medium text-[#475569] hover:text-[#0F1F38]"
                        >
                          Product Page →
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {wcCart && wcCart.items.length > 0 && (
              <div className="bg-[#EFECE4] border border-[#E2DDD3] rounded-lg p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h3 className="font-display text-2xl font-semibold text-[#0F1F38]">
                    Your WooCommerce Order Bag
                  </h3>
                  <div className="flex items-center gap-3">
                    {runtimeConfig.cartUrl && (
                      <a
                        href={runtimeConfig.cartUrl}
                        className="px-4 py-2 text-xs font-semibold text-[#0F1F38] bg-white border border-[#D4CEC2] hover:border-[#0F1F38] rounded-md"
                      >
                        View WooCommerce Cart
                      </a>
                    )}
                    {runtimeConfig.checkoutUrl && (
                      <a
                        href={runtimeConfig.checkoutUrl}
                        className="px-5 py-2 text-xs font-semibold text-[#F7F5F0] bg-[#0F1F38] hover:bg-[#172B4D] rounded-md"
                      >
                        Proceed to Checkout
                      </a>
                    )}
                  </div>
                </div>

                <div className="bg-white border border-[#E2DDD3] rounded-md divide-y divide-[#EFECE4]">
                  {wcCart.items.map((item) => (
                    <div
                      key={item.key}
                      className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm"
                    >
                      <div>
                        <p className="font-semibold text-[#0F1F38]">{item.name}</p>
                        <p className="text-xs text-[#475569] tabular-nums">
                          Line total:{' '}
                          {formatStorePrice(
                            item.totals.line_total,
                            item.totals.currency_minor_unit,
                            item.totals.currency_symbol
                          )}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={updatingItemKey === item.key}
                          onClick={() => handleUpdateWcQuantity(item.key, item.quantity - 1)}
                          aria-label={`Decrease quantity for ${item.name}`}
                          className="p-1.5 border border-[#D4CEC2] rounded hover:border-[#0F1F38] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          disabled={updatingItemKey === item.key}
                          onClick={() => handleUpdateWcQuantity(item.key, item.quantity + 1)}
                          aria-label={`Increase quantity for ${item.name}`}
                          className="p-1.5 border border-[#D4CEC2] rounded hover:border-[#0F1F38] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={updatingItemKey === item.key}
                          onClick={() => handleUpdateWcQuantity(item.key, 0)}
                          aria-label={`Remove ${item.name}`}
                          className="p-1.5 text-[#991B1B] border border-[#FECACA] rounded hover:bg-[#FEF2F2] cursor-pointer ml-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-[#EFECE4] border border-[#E2DDD3] rounded-lg p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8A6A24]">
                <ShoppingBag className="w-4 h-4 text-[#C49A45]" />
                <span>WooCommerce Store API v1 Connected Mode</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F1F38]">
                Ready for WooCommerce Catalog, Cart &amp; Checkout inside WordPress.
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                When mounted inside WordPress with WooCommerce active via the{' '}
                <code className="text-xs font-semibold text-[#0F1F38]">[guru_hospitality_app]</code>{' '}
                plugin shortcode (or when <code className="text-xs font-semibold text-[#0F1F38]">VITE_WC_STORE_API_BASE</code> is
                configured), live service packages, pricing, Add to Cart actions, and checkout links
                appear here automatically.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('employers')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#F7F5F0] bg-[#0F1F38] hover:bg-[#172B4D] rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Request Custom Property Proposal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-5 py-3 text-sm font-semibold text-[#0F1F38] bg-white border border-[#D4CEC2] hover:border-[#0F1F38] rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                Contact Sales Desk
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
