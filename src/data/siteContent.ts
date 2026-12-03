import heroLobby from '../assets/images/hero_hospitality_lobby_1796098404890.jpg';
import employersTeam from '../assets/images/employers_hotel_team_1796098403952.jpg';
import candidatesBanquet from '../assets/images/candidates_culinary_banquet_1796098405192.jpg';
import servicesDigital from '../assets/images/services_digital_revenue_1796098405567.jpg';
import aboutPrinceton from '../assets/images/about_princeton_office_1796098404977.jpg';
import employeeFrontDesk from '../assets/images/employee_frontdesk_service_1796110719225.jpg';
import employeeHousekeeping from '../assets/images/employee_housekeeping_care_1796110720308.jpg';
import employeeRelocation from '../assets/images/employee_relocation_onboarding_1796110721932.jpg';

import devKarlekarImg from '../assets/team/dev_karlekar.png';
import nayanaRajeshImg from '../assets/team/nayana_rajesh.jpg';
import mitalHajiyaniImg from '../assets/team/mital_hajiyani.jpg';
import haarshChaturImg from '../assets/team/haarsh_chatur.jpg';
import sulbhaKutwalImg from '../assets/team/sulbha_kutwal.png';

export const IMAGES = {
  heroLobby,
  employersTeam,
  candidatesBanquet,
  servicesDigital,
  aboutPrinceton,
  employeeFrontDesk,
  employeeHousekeeping,
  employeeRelocation,
} as const;

export const COMPANY_INFO = {
  name: 'Guru Hospitality',
  legalName: 'Guru Hospitality Inc.',
  parentGroup: 'Guru Group of Companies',
  address: '5 Independence Way, Princeton, NJ 08540, United States',
  phoneDisplay: '+1 908-367-7037',
  phoneHref: 'tel:+19083677037',
  whatsappHref: 'https://wa.me/19083677037',
  email: 'inquiries@guruhospitality.net',
  socialLinks: {
    facebook: 'https://www.facebook.com/guruhospitality.net/',
    linkedin: 'https://www.linkedin.com/company/guru-hospitalityusa/',
    youtube: 'https://www.youtube.com/@guruhospitality_us',
    instagram: 'https://www.instagram.com/guruhospitality_us/',
  },
  activeMarkets: [
    'New Jersey',
    'Pennsylvania',
    'Delaware',
    'New York',
    'Florida',
    'Texas',
    'Mississippi',
    'Arkansas',
  ],
  credentials: [
    'USCIS E-Verified Employer',
    'NJ State Certified MBE',
    'NJ State Certified SBE',
    '50-State U.S. Placement Footprint',
  ],
} as const;

export interface JobOpening {
  id: string;
  title: string;
  department: 'Front Office' | 'Food & Beverage' | 'Housekeeping' | 'Customer Support';
  location: string;
  stateRegion: string;
  employmentType: string;
  visaSupport: string;
  shiftType: string;
  summary: string;
  requirements: string[];
}

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'front-desk-manager-ar',
    title: 'Front Desk Manager',
    department: 'Front Office',
    location: 'Fayetteville, AR',
    stateRegion: 'Arkansas (AR)',
    employmentType: 'Full-Time',
    visaSupport: 'E-Verify & Sponsorship Eligible',
    shiftType: 'Rotational Day & Evening',
    summary:
      'Lead front-office guest check-ins, room inventory coordination, night-audit handoffs, and shift scheduling at partner hotels in Fayetteville, Arkansas.',
    requirements: [
      '2+ years hotel front-office leadership or hospitality management degree',
      'Property management system (Opera / Choice / Marriott) familiarity',
      'Clear guest communication and multi-shift team supervision',
    ],
  },
  {
    id: 'front-desk-manager-fl',
    title: 'Front Desk Manager',
    department: 'Front Office',
    location: 'Tampa, FL',
    stateRegion: 'Florida (FL)',
    employmentType: 'Full-Time',
    visaSupport: 'E-Verify & Sponsorship Eligible',
    shiftType: 'Full-Time Rotational Shifts',
    summary:
      'Oversee guest arrival standards, room rate coordination, and front-desk shift training at partner hotels in Tampa, Florida.',
    requirements: [
      '2+ years hotel front-office supervisory experience',
      'Strong PMS billing and guest resolution expertise',
      'Fluent English hospitality communication',
    ],
  },
  {
    id: 'front-desk-agent-tx',
    title: 'Hotel Front Desk Agent',
    department: 'Front Office',
    location: 'Dallas, TX',
    stateRegion: 'Texas (TX)',
    employmentType: 'Full-Time',
    visaSupport: 'E-Verify & Work Permit Support',
    shiftType: 'Day, Evening & Night Audit',
    summary:
      'Deliver attentive check-in experiences, reservation verification, and nightly folio reconciliation for Dallas hospitality properties.',
    requirements: [
      '1+ year hotel front-desk or guest service experience',
      'Reservation software accuracy and night-audit familiarity',
      'Reliable schedule flexibility across hotel shifts',
    ],
  },
  {
    id: 'banquet-staff-ny',
    title: 'Banquet & Event Staff',
    department: 'Food & Beverage',
    location: 'Rochester, NY',
    stateRegion: 'New York (NY)',
    employmentType: 'Full-Time',
    visaSupport: 'E-Verify & Sponsorship Eligible',
    shiftType: 'Conference & Event Schedules',
    summary:
      'Prepare banquet dining rooms, coordinate plated catering service, and assist conference organizers in Rochester, New York.',
    requirements: [
      'Hotel banquet, catering, or fine-dining service experience',
      'Polished guest service and table setup discipline',
      'Team coordination across multi-room hotel events',
    ],
  },
  {
    id: 'front-desk-agent-ms',
    title: 'Hotel Front Desk Agent',
    department: 'Front Office',
    location: 'Gulfport, MS',
    stateRegion: 'Mississippi (MS)',
    employmentType: 'Full-Time',
    visaSupport: 'E-Verify & Work Permit Support',
    shiftType: 'Morning, Evening, or Night Audit',
    summary:
      'Manage warm guest arrivals, reservation accuracy, nightly folio reconciliation, and concierge recommendations along the Gulfport hospitality corridor.',
    requirements: [
      '1+ year hotel front-desk or guest-facing hospitality experience',
      'Accurate reservation billing and POS/PMS entry discipline',
      'Reliability across rotational hotel shift schedules',
    ],
  },
  {
    id: 'banquet-staff-ar',
    title: 'Banquet & Event Staff',
    department: 'Food & Beverage',
    location: 'Little Rock, AR',
    stateRegion: 'Arkansas (AR)',
    employmentType: 'Full-Time',
    visaSupport: 'E-Verify & Sponsorship Eligible',
    shiftType: 'Banquet & Conference Schedules',
    summary:
      'Execute ballroom room flips, plated meal service, and banquet beverage stations for conferences, weddings, and corporate events in Little Rock.',
    requirements: [
      'Experience in hotel banquet operations or upscale dining service',
      'Attention to table presentation, pacing, and guest courtesy',
      'Ability to coordinate smoothly with kitchen and catering leads',
    ],
  },
  {
    id: 'customer-service-receptionist-pa',
    title: 'Customer Service Receptionist',
    department: 'Customer Support',
    location: 'Pittsburgh, PA',
    stateRegion: 'Pennsylvania (PA)',
    employmentType: 'Full-Time',
    visaSupport: 'E-Verify & Legal Authorization',
    shiftType: 'Standard & Rotational Shifts',
    summary:
      'Handle multi-line guest inquiries, corporate lodging requests, check-in coordination, and front-lobby hospitality support in Pittsburgh, Pennsylvania.',
    requirements: [
      'Polished telephone and in-person hospitality etiquette',
      'Experience managing guest inquiries and booking calendars',
      'Strong written and verbal English communication',
    ],
  },
  {
    id: 'customer-service-receptionist-ms',
    title: 'Customer Service Receptionist',
    department: 'Customer Support',
    location: 'Jackson, MS',
    stateRegion: 'Mississippi (MS)',
    employmentType: 'Full-Time',
    visaSupport: 'E-Verify & Legal Authorization',
    shiftType: 'Day & Evening Shifts',
    summary:
      'Support hotel guest reception, group reservation follow-ups, and property service coordination in Jackson, Mississippi.',
    requirements: [
      'Prior reception, front-desk, or hospitality service background',
      'Comfortable handling reservation software and guest feedback',
      'Consistent punctual attendance for front-lobby coverage',
    ],
  },
  {
    id: 'call-center-agent-de',
    title: 'Hospitality Call Center Agent',
    department: 'Customer Support',
    location: 'Wilmington, DE',
    stateRegion: 'Delaware (DE)',
    employmentType: 'Full-Time',
    visaSupport: 'E-Verify & Work Authorization',
    shiftType: '24/7 Coverage Rotations',
    summary:
      'Convert inbound traveler calls into confirmed hotel bookings, manage loyalty reservations, and resolve stay inquiries for Wilmington partner properties.',
    requirements: [
      'Customer-focused reservation sales and active listening skills',
      'Comfort navigating multi-property room rates and availability',
      'Dependability across scheduled call-center shift blocks',
    ],
  },
  {
    id: 'call-center-agent-ar',
    title: 'Hospitality Call Center Agent',
    department: 'Customer Support',
    location: 'Fort Smith, AR',
    stateRegion: 'Arkansas (AR)',
    employmentType: 'Part-Time',
    visaSupport: 'E-Verify & Work Authorization',
    shiftType: 'Flexible Morning & Weekend Shifts',
    summary:
      'Assist guests with direct room reservations, itinerary updates, and multi-property hospitality inquiries from Fort Smith, Arkansas.',
    requirements: [
      'Friendly, clear phone presence and CRM data-entry accuracy',
      'Ability to resolve guest questions efficiently',
      'Availability for peak booking windows and weekends',
    ],
  },
  {
    id: 'housekeeping-supervisor-nj',
    title: 'Executive Housekeeping Supervisor',
    department: 'Housekeeping',
    location: 'Princeton & Edison, NJ',
    stateRegion: 'New Jersey / Tri-State',
    employmentType: 'Full-Time',
    visaSupport: 'E-Verify & Relocation Support',
    shiftType: 'Daytime Shift',
    summary:
      'Inspect guest rooms and public corridors, coordinate room turnaround schedules with the front desk, and uphold brand cleanliness audits in New Jersey.',
    requirements: [
      'Prior hotel housekeeping inspection or supervisory experience',
      'Structured checklist discipline and room-attendant mentoring',
      'Clear coordination with maintenance and front-office leads',
    ],
  },
  {
    id: 'seasonal-banquet-server',
    title: 'Seasonal Banquet & Culinary Support',
    department: 'Food & Beverage',
    location: 'New Jersey, New York & Florida',
    stateRegion: 'New Jersey / Tri-State',
    employmentType: 'Temporary',
    visaSupport: 'E-Verify & Seasonal Sponsorship',
    shiftType: 'Peak Season & Event Rosters',
    summary:
      'Support high-volume hotel conferences, weddings, and seasonal resort dining through our 24/7 FlexSourcing hospitality roster.',
    requirements: [
      'Courteous banquet service or commercial kitchen prep experience',
      'Flexibility for weekend and evening event schedules',
      'Team-first reliability during peak hospitality months',
    ],
  },
  {
    id: 'hospitality-digital-content',
    title: 'Hospitality Social Media & Flyer Designer',
    department: 'Customer Support',
    location: 'Remote / Princeton, NJ',
    stateRegion: 'Remote / Nationwide',
    employmentType: 'Freelance',
    visaSupport: 'Open to Authorized Talent',
    shiftType: 'Project-Based & Campaign Retainers',
    summary:
      'Produce seasonal hotel promotional flyers, short-form video reels, email marketing assets, and localized social calendars for partner properties.',
    requirements: [
      'Portfolio of hospitality, dining, or travel visual campaigns',
      'Experience producing promotional flyers and short video promos',
      'Consistent turnaround for multi-property calendars',
    ],
  },
  {
    id: 'hotel-management-intern',
    title: 'Hotel Operations & Front Office Intern (InternGuru)',
    department: 'Front Office',
    location: 'Princeton, NJ & Partner Hotels',
    stateRegion: 'New Jersey / Tri-State',
    employmentType: 'Internship',
    visaSupport: 'J-1 / OPT & Academic Pathways',
    shiftType: 'Structured Rotational Training',
    summary:
      'Hands-on rotational training coordinated with InternGuru across front-desk check-in, guest relations, housekeeping inspection, and night audit workflows.',
    requirements: [
      'Enrolled in or recent graduate of Hospitality Management',
      'Strong guest communication and computer literacy',
      'Eagerness to learn multi-department hotel operations',
    ],
  },
];

export interface ServiceOffering {
  id: 'flexsourcing' | 'staffing' | 'social-media' | 'revenue' | 'reputation' | 'kpo' | 'training-legal';
  number: string;
  category: 'Workforce' | 'Digital & Growth' | 'Operations';
  title: string;
  shortTag: string;
  summary: string;
  outcomes: string[];
  deliverables: string[];
}

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: 'staffing',
    number: '01',
    category: 'Workforce',
    title: 'Global Hospitality Staffing & Immigration Support',
    shortTag: 'E-Verified International & Domestic Placement',
    summary:
      'We recruit, vet, and place skilled international and U.S.-based hospitality personnel into hotels, motels, and restaurants—handling USCIS E-Verify compliance, legal work-permit coordination, and full HR/payroll administration.',
    outcomes: [
      'Eliminate chronic front-desk, housekeeping, and culinary shortages',
      'Full E-Verify documentation and legal employment authorization',
      'Single-partner HR, payroll, and onboarding administration',
    ],
    deliverables: [
      'International candidate sourcing & hospitality skill screening',
      'USCIS immigration sponsorship & permit coordination',
      'Payroll, tax compliance, and employee onboarding',
    ],
  },
  {
    id: 'flexsourcing',
    number: '02',
    category: 'Workforce',
    title: 'FlexSourcing 24/7 On-Demand Coverage',
    shortTag: 'Rapid Workforce Scaling & Shift Continuity',
    summary:
      'Our FlexSourcing model gives hotel general managers and restaurant operators flexible, around-the-clock staffing continuity for seasonal occupancy spikes, group buyouts, and sudden shift vacancies.',
    outcomes: [
      '24/7 staffing desk responsiveness for urgent property shifts',
      'Predictable labor coverage without inflating fixed overhead',
      'Seamless integration with existing hotel department leads',
    ],
    deliverables: [
      'Rapid-deployment front office, banquet, and housekeeping rosters',
      'Dedicated payroll & scheduling coordination',
      'Multi-property coverage across U.S. hospitality corridors',
    ],
  },
  {
    id: 'social-media',
    number: '03',
    category: 'Digital & Growth',
    title: 'Digital Marketing, Websites & Social Media',
    shortTag: 'Hospitality Brand Presence & Direct Bookings',
    summary:
      'Custom hotel and restaurant websites, seasonal promotional flyers, short-form property video assets, and managed social media campaigns designed to convert travelers into direct bookers.',
    outcomes: [
      'Stronger direct-booking conversion versus third-party OTAs',
      'Cohesive visual identity across web, Instagram, and local search',
      'Consistent local SEO rankings for regional travelers and events',
    ],
    deliverables: [
      'Mobile-first hospitality website design & booking UX',
      'Social media content calendar, flyers & video production',
      'Hospitality SEO and Google Business Profile optimization',
    ],
  },
  {
    id: 'revenue',
    number: '04',
    category: 'Digital & Growth',
    title: 'Revenue Management Systems',
    shortTag: 'ADR Optimization & Occupancy Yield',
    summary:
      'Structured room-rate pricing, seasonal demand forecasting, and channel parity management engineered for independent hotels, motels, and franchised properties.',
    outcomes: [
      'Higher Average Daily Rate (ADR) and RevPAR across peak seasons',
      'Reduced rate leakage across OTA distribution channels',
      'Clear weekly pacing reports for owners and GMs',
    ],
    deliverables: [
      'Dynamic room pricing & competitive comp-set tracking',
      'OTA inventory & channel distribution alignment',
      'Direct booking funnel optimization',
    ],
  },
  {
    id: 'reputation',
    number: '05',
    category: 'Operations',
    title: 'Online Reputation & Review Management',
    shortTag: 'TripAdvisor · Google · Booking.com · Expedia',
    summary:
      'Active monitoring and thoughtful, brand-aligned responses across every major guest review platform so your property rating reflects the real hospitality delivered on-site.',
    outcomes: [
      'Timely, courteous responses to every verified guest review',
      'Early escalation of recurring housekeeping or service issues',
      'Higher traveler trust scores during booking comparisons',
    ],
    deliverables: [
      'Daily monitoring across TripAdvisor, Google, Booking.com & Expedia',
      'Property-specific guest response workflows',
      'Monthly sentiment & service-gap briefings',
    ],
  },
  {
    id: 'kpo',
    number: '06',
    category: 'Operations',
    title: 'Hospitality KPO Outsourcing',
    shortTag: 'Dedicated Accounting & Paralegal Support',
    summary:
      'Offload recurring hospitality back-office work—including daily hotel audit reconciliation, accounts payable, vendor ledgers, and compliance documentation—to trained KPO specialists.',
    outcomes: [
      'Clean monthly financial closes across multi-property portfolios',
      'Structured paralegal and compliance documentation support',
      'Lower back-office administrative cost for property owners',
    ],
    deliverables: [
      'Hospitality bookkeeping, night-audit & ledger reconciliation',
      'Vendor invoicing and payroll accounting support',
      'Administrative & paralegal document preparation',
    ],
  },
  {
    id: 'training-legal',
    number: '07',
    category: 'Operations',
    title: 'In-House Legal Immigration & IT Training',
    shortTag: 'Work-Permit Sponsorship & Career Readiness',
    summary:
      'Our in-house legal team coordinates E-Verified work authorizations and immigration sponsorship alongside affordable hospitality IT and PMS systems training programs.',
    outcomes: [
      'Compliant sponsorship filings managed by an in-house legal unit',
      'Faster property onboarding with pre-trained PMS & IT fundamentals',
      'Clear documentation pathways for international hospitality staff',
    ],
    deliverables: [
      'USCIS E-Verify & legal immigration sponsorship coordination',
      'Affordable IT & hotel property software readiness workshops',
      'Ongoing employee compliance & documentation support',
    ],
  },
];

export interface TeamUnit {
  id: string;
  number: string;
  division: string;
  title: string;
  description: string;
  focus: string;
  icon: 'building' | 'legal' | 'global' | 'users' | 'award';
}

export const TEAM_UNITS: TeamUnit[] = [
  {
    id: 'employer-relations',
    number: '01',
    division: 'Client Partnerships',
    title: 'Hotel & Restaurant Employer Desk',
    description:
      'Works directly with hotel general managers, franchise owners, and restaurant operators to forecast staffing gaps and deploy 24/7 FlexSourcing rosters.',
    focus: '50-State Property Coverage & Account Management',
    icon: 'building',
  },
  {
    id: 'legal-immigration',
    number: '02',
    division: 'Compliance & Legal',
    title: 'In-House Legal & E-Verify Unit',
    description:
      'Handles USCIS E-Verify verification, I-9 auditing, and legal immigration sponsorship pathways so every international hire is properly documented.',
    focus: 'Work-Permit Authorization & NJ MBE/SBE Compliance',
    icon: 'legal',
  },
  {
    id: 'global-talent',
    number: '03',
    division: 'International Sourcing',
    title: 'Global Talent & Relocation Desk',
    description:
      'Screens hospitality candidates abroad and stateside, issues formal offer letters, and coordinates arrival transportation and property orientation.',
    focus: 'Candidate Screening, Onboarding & Logistics',
    icon: 'global',
  },
  {
    id: 'digital-revenue',
    number: '04',
    division: 'Growth & Marketing',
    title: 'Digital Marketing & Revenue Team',
    description:
      'Builds high-converting hotel websites, promotional flyers, video campaigns, SEO visibility, and dynamic room-rate revenue systems.',
    focus: 'Direct Bookings, Social Media & ADR Yield',
    icon: 'award',
  },
  {
    id: 'kpo-payroll',
    number: '05',
    division: 'Back-Office & HR',
    title: 'Payroll & KPO Operations Team',
    description:
      'Administers timely digital pay slips, wage increments, hospitality bookkeeping, night-audit reconciliation, and paralegal documentation.',
    focus: 'In-House Payroll & Hospitality KPO Support',
    icon: 'users',
  },
];

export const GURU_GROUP_DIVISIONS = [
  {
    name: 'Guru Hospitality',
    sector: 'Hospitality Staffing & Growth',
    summary:
      'E-Verified hotel, motel, and restaurant workforce placement, FlexSourcing, revenue management, and digital marketing.',
  },
  {
    name: 'GuruSchools',
    sector: 'Career & IT Training',
    summary:
      'Affordable IT training, workplace readiness, and career advancement mentoring for aspiring professionals.',
  },
  {
    name: 'Guru Consulting',
    sector: 'Enterprise & KPO Services',
    summary:
      'Business process outsourcing, accounting, paralegal operations, and technology consulting.',
  },
  {
    name: 'InternGuru',
    sector: 'Internships & Early Talent',
    summary:
      'Structured hospitality and corporate internship pathways connecting students and graduates with host employers.',
  },
  {
    name: 'Guru Education',
    sector: 'Professional Learning',
    summary:
      'Hospitality systems instruction, compliance workshops, and continuing professional skills.',
  },
  {
    name: 'Guru Healthcare',
    sector: 'Clinical & Support Staffing',
    summary:
      'Compliant healthcare workforce placement backed by the group’s E-Verified HR and payroll infrastructure.',
  },
] as const;

export interface FaqItem {
  id: string;
  category: 'Employers & Compliance' | 'International Candidates' | 'Digital & KPO Services';
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-everify',
    category: 'Employers & Compliance',
    question: 'Are all employees placed by Guru Hospitality legally authorized to work in the U.S.?',
    answer:
      'Yes. Guru Hospitality Inc. is a USCIS E-Verified employer certified as a Minority Business Enterprise (MBE) and Small Business Enterprise (SBE) by the State of New Jersey. Every candidate undergoes verification and legal work-authorization review prior to property placement.',
  },
  {
    id: 'faq-payroll',
    category: 'Employers & Compliance',
    question: 'Who handles payroll, onboarding paperwork, and HR compliance for placed staff?',
    answer:
      'Guru Hospitality manages end-to-end HR administration, payroll processing, tax withholding, and compliance tracking so hotel general managers and restaurant owners can focus on guest operations rather than administrative overhead.',
  },
  {
    id: 'faq-flexsourcing',
    category: 'Employers & Compliance',
    question: 'How does FlexSourcing work for seasonal surges or urgent shift gaps?',
    answer:
      'FlexSourcing provides 24/7 staffing coordination for properties experiencing peak occupancy, conference buyouts, or unexpected vacancies. Our operations desk matches pre-vetted front-desk, banquet, culinary, and housekeeping talent to your property schedule.',
  },
  {
    id: 'faq-states',
    category: 'International Candidates',
    question: 'Which U.S. states and hospitality roles are actively hiring through Guru Hospitality?',
    answer:
      'We actively place candidates nationwide across key hospitality hubs including New Jersey, Pennsylvania (Pittsburgh), Delaware (Wilmington), Mississippi (Gulfport & Jackson), Arkansas (Fayetteville, Little Rock & Fort Smith), New York, Florida, and Texas for Front Desk, Call Center, Reception, Banquet, and Housekeeping roles.',
  },
  {
    id: 'faq-foreign-candidates',
    category: 'International Candidates',
    question: 'Do you place international hospitality professionals from outside the United States?',
    answer:
      'Yes. Our in-house legal team coordinates eligible immigration sponsorship and work-permit documentation alongside formal written offers and transparent onboarding timelines.',
  },
  {
    id: 'faq-employee-benefits',
    category: 'International Candidates',
    question: 'What transparency and logistics support do employees receive after placement?',
    answer:
      'Employees receive clear written offer terms, consistent digital pay slips, scheduled performance increment reviews, and practical relocation/transportation guidance when arriving at a partner hotel property.',
  },
  {
    id: 'faq-digital-services',
    category: 'Digital & KPO Services',
    question: 'Can independent hotel and motel owners engage Guru Hospitality for websites, revenue, or KPO?',
    answer:
      'Yes. We build privacy-compliant, responsive hotel websites, manage email and social media campaigns (including flyers and promotional videos), run Revenue Management Systems (RMS) to lift room bookings, respond to reviews on TripAdvisor, Google, Booking.com, and Expedia, and provide KPO accounting and paralegal support.',
  },
  {
    id: 'faq-training',
    category: 'Digital & KPO Services',
    question: 'How do GuruSchools and InternGuru connect with Guru Hospitality?',
    answer:
      'As sister divisions within the Guru Group of Companies, GuruSchools and Guru Education provide affordable IT and software readiness programs while InternGuru supports structured hospitality internships for emerging talent.',
  },
];

export interface TeamMemberProfile {
  id: string;
  name: string;
  role: string;
  department: string;
  image: string;
  bio: string;
}

export const TEAM_MEMBERS: TeamMemberProfile[] = [
  {
    id: 'dev-karlekar',
    name: 'Dev Karlekar',
    role: 'CEO',
    department: 'Executive Leadership',
    image: devKarlekarImg,
    bio: 'Provides strategic leadership and overall direction for Guru Hospitality, driving business growth, client relationships, operational excellence, and the delivery of innovative hospitality solutions.',
  },
  {
    id: 'nayana-rajesh',
    name: 'Nayana Rajesh',
    role: 'Director Operation',
    department: 'Hospitality Operations',
    image: nayanaRajeshImg,
    bio: 'Leads and oversees hospitality operations, ensuring efficient service delivery, operational excellence, team performance, and client satisfaction across hotel, motel, and restaurant engagements.',
  },
  {
    id: 'mital-hajiyani',
    name: 'Mital Hajiyani',
    role: 'Operation Manager',
    department: 'Service Delivery',
    image: mitalHajiyaniImg,
    bio: 'Manages day-to-day hospitality operations, coordinates teams and resources, monitors service quality, and ensures smooth and efficient execution of client requirements.',
  },
  {
    id: 'haarsh-chatur',
    name: 'Haarsh Chatur',
    role: 'Client Partner',
    department: 'Client Partnerships',
    image: haarshChaturImg,
    bio: 'Builds and manages strong client relationships, understands business needs, coordinates tailored hospitality solutions, and serves as a trusted partner to support client growth and satisfaction.',
  },
  {
    id: 'sulbha-kutwal',
    name: 'Sulbha Kutwal',
    role: 'Client Partner',
    department: 'Client Partnerships',
    image: sulbhaKutwalImg,
    bio: 'Builds and manages strong client relationships, understands business needs, coordinates tailored hospitality solutions, and serves as a trusted partner to support client growth and satisfaction.',
  },
];

export interface ProductVideoItem {
  id: string;
  number: string;
  youtubeId: string;
  youtubeUrl: string;
  category: 'AI & Automation' | 'SaaS & Training' | 'Compliance & Security' | 'ESG, EHS & CSR';
  title: string;
  subtitle: string;
  summary: string;
}

export const PRODUCT_VIDEOS: ProductVideoItem[] = [
  {
    id: 'unlock-success',
    number: '01',
    youtubeId: 'U0X6KA6VTF8',
    youtubeUrl: 'https://www.youtube.com/watch?v=U0X6KA6VTF8',
    category: 'AI & Automation',
    title: 'Unlock Hospitality Success: Expert Resources & Insights',
    subtitle: 'Full Hospitality Ecosystem Overview',
    summary:
      'An overview of how Guru Hospitality empowers hotel, motel, and restaurant operators with vetted staffing, operational intelligence, and digital modernization.',
  },
  {
    id: 'guru-agents',
    number: '02',
    youtubeId: 'Hpcr69Yi_2E',
    youtubeUrl: 'https://youtu.be/Hpcr69Yi_2E',
    category: 'AI & Automation',
    title: 'Guru Agents — Transforming U.S. Hotel Proposals With AI',
    subtitle: 'AI Proposal & Hospitality Sales Workflow',
    summary:
      'See how Guru Agents automates hotel proposal drafting, speeds up client responses, and standardizes hospitality RFP delivery across U.S. properties.',
  },
  {
    id: 'ai-chatbot',
    number: '03',
    youtubeId: 'TfVg0yL4kU0',
    youtubeUrl: 'https://youtu.be/TfVg0yL4kU0',
    category: 'AI & Automation',
    title: 'ChatBOT With AI Integration for Hotel, Motel & Restaurant Business',
    subtitle: '24/7 Automated Guest Engagement & Reservations',
    summary:
      'Walkthrough of AI-integrated hospitality chatbots designed to answer traveler questions, capture room or dining inquiries, and boost direct conversions.',
  },
  {
    id: 'lms-offering',
    number: '04',
    youtubeId: 'qI18wD0CBqo',
    youtubeUrl: 'https://www.youtube.com/watch?v=qI18wD0CBqo',
    category: 'SaaS & Training',
    title: 'Learning Management Systems (LMS) Product Offering',
    subtitle: 'Hospitality Staff Training & Progress Tracking',
    summary:
      'Build custom hospitality onboarding courses, upload training manuals and videos, and monitor property staff completion across departments.',
  },
  {
    id: 'esign-cloud',
    number: '05',
    youtubeId: 'kk2vh0s_cno',
    youtubeUrl: 'https://www.youtube.com/watch?v=kk2vh0s_cno',
    category: 'SaaS & Training',
    title: 'eSign / Digital Sign SaaS Cloud Product Offering',
    subtitle: 'Paperless Offer Letters, Vendor & Guest Agreements',
    summary:
      'Secure cloud-based digital signature workflows enabling hotels and HR desks to execute employment offers, vendor contracts, and compliance forms rapidly.',
  },
  {
    id: 'cyber-security',
    number: '06',
    youtubeId: '4uwqs6lR5Oc',
    youtubeUrl: 'https://www.youtube.com/watch?v=4uwqs6lR5Oc',
    category: 'Compliance & Security',
    title: 'Cyber Security Audit And Compliance',
    subtitle: 'Property Data Protection & Risk Readiness',
    summary:
      'Protect guest reservation data, payment touchpoints, and internal PMS infrastructure through structured hospitality cybersecurity audits and compliance.',
  },
  {
    id: 'lcap-integration',
    number: '07',
    youtubeId: '8CQPfctdXsc',
    youtubeUrl: 'https://youtu.be/8CQPfctdXsc',
    category: 'Compliance & Security',
    title: 'LCAP With CSR, EHS & BRSR Integration',
    subtitle: 'Unified Governance & Sustainability Framework',
    summary:
      'Integrated Legal, Compliance, and Assurance Platform (LCAP) bringing CSR, Environmental Health & Safety, and BRSR reporting under one system.',
  },
  {
    id: 'ehs-overview',
    number: '08',
    youtubeId: 'YrfEuqpItv0',
    youtubeUrl: 'https://youtu.be/YrfEuqpItv0',
    category: 'ESG, EHS & CSR',
    title: 'EHS — Environment, Health & Safety Hospitality Solution',
    subtitle: 'Workplace Safety & Regulatory Readiness',
    summary:
      'Structured safety audits, incident logging, and compliance tracking tailored for multi-department hotel, kitchen, and housekeeping teams.',
  },
  {
    id: 'csr-program',
    number: '09',
    youtubeId: '6SCjOwMk1eE',
    youtubeUrl: 'https://youtu.be/6SCjOwMk1eE',
    category: 'ESG, EHS & CSR',
    title: 'CSR — Corporate Social Responsibility Solutions',
    subtitle: 'Community Impact & Program Governance',
    summary:
      'Manage corporate social responsibility initiatives, transparent impact reporting, and stakeholder accountability within hospitality enterprises.',
  },
  {
    id: 'esg-solutions',
    number: '10',
    youtubeId: 'UweP--KKVco',
    youtubeUrl: 'https://youtu.be/UweP--KKVco',
    category: 'ESG, EHS & CSR',
    title: 'ESG — Environmental, Social & Governance Solutions',
    subtitle: 'Sustainable Hospitality Reporting',
    summary:
      'Track environmental metrics, workforce governance, and sustainability disclosures aligned with modern hospitality ownership standards.',
  },
];

