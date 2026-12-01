export type SectionId =
  | "home"
  | "about"
  | "why-choose-us"
  | "services"
  | "achievements"
  | "contact";

export interface NavItem {
  id: Exclude<SectionId, "contact">;
  label: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  inquiryCategory: InquiryType;
  iconName: "Users" | "Factory" | "Wrench" | "Timer" | "Briefcase" | "UsersRound";
}

export interface MetricItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  context: string;
}

export interface MilestoneItem {
  id: string;
  year: string;
  title: string;
  detail: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export type InquiryType =
  | "Permanent Recruitment"
  | "Manufacturing & Industrial Recruitment"
  | "Engineering & Technical Recruitment"
  | "Contract & Temporary Staffing"
  | "Executive & Middle-Level Hiring"
  | "Bulk Recruitment"
  | "General Inquiry";

export const COMPANY_INFO = {
  name: "HR Consultent",
  tagline:
    "Strategic people advisory, talent acquisition, and organizational compliance for high-growth teams.",
  phone: "9600751197",
  phoneHref: "tel:+919600751197",
  email: "advisory@hrconsultent.com",
  emailHref: "mailto:advisory@hrconsultent.com",
  address: "No 114, Keela Street, Usilankulam, Thoothukudi - 627951",
  hours: "Mon – Fri · 8:30 AM – 6:00 PM PT",
  socials: [
    { name: "LinkedIn", href: "https://linkedin.com" },
    { name: "X", href: "https://x.com" },
    { name: "Instagram", href: "https://instagram.com" },
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "why-choose-us", label: "Why Choose Us" },
  { id: "services", label: "Services" },
  { id: "achievements", label: "Achievements" },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "permanent-recruitment",
    number: "01",
    title: "Permanent Recruitment",
    description:
      "Identifying and placing qualified candidates for permanent positions across various industries and functional areas.",
    inquiryCategory: "Permanent Recruitment",
    iconName: "Users",
  },
  {
    id: "manufacturing-industrial-recruitment",
    number: "02",
    title: "Manufacturing & Industrial Recruitment",
    description:
      "Recruitment of skilled, semi-skilled, technical, supervisory, and management professionals for manufacturing and industrial organizations.",
    inquiryCategory: "Manufacturing & Industrial Recruitment",
    iconName: "Factory",
  },
  {
    id: "engineering-technical-recruitment",
    number: "03",
    title: "Engineering & Technical Recruitment",
    description:
      "Sourcing qualified engineers, technicians, maintenance professionals, production personnel, quality professionals, and other technical specialists.",
    inquiryCategory: "Engineering & Technical Recruitment",
    iconName: "Wrench",
  },
  {
    id: "contract-temporary-staffing",
    number: "04",
    title: "Contract & Temporary Staffing",
    description:
      "Supporting businesses with flexible workforce requirements based on project demands, operational needs, and staffing requirements.",
    inquiryCategory: "Contract & Temporary Staffing",
    iconName: "Timer",
  },
  {
    id: "executive-middle-level-hiring",
    number: "05",
    title: "Executive & Middle-Level Hiring",
    description:
      "Identifying experienced professionals and leadership talent for supervisory, managerial, and senior-level positions.",
    inquiryCategory: "Executive & Middle-Level Hiring",
    iconName: "Briefcase",
  },
  {
    id: "bulk-recruitment",
    number: "06",
    title: "Bulk Recruitment",
    description:
      "Managing high-volume hiring requirements through structured sourcing, screening, coordination, and candidate selection.",
    inquiryCategory: "Bulk Recruitment",
    iconName: "UsersRound",
  },
];

export const METRICS: MetricItem[] = [
  {
    id: "placements",
    value: 540,
    suffix: "+",
    label: "Senior & Specialist Placements",
    context: "Across engineering, finance, and GTM leadership",
  },
  {
    id: "retention",
    value: 98,
    suffix: "%",
    label: "Client Retention Rate",
    context: "Multi-year advisory partnerships since 2012",
  },
  {
    id: "partners",
    value: 65,
    suffix: "+",
    label: "Partner Organizations",
    context: "From Series A ventures to 800-person enterprises",
  },
  {
    id: "experience",
    value: 14,
    suffix: "+",
    label: "Years of Advisory Practice",
    context: "Dedicated people operations & talent architecture",
  },
];

export const MILESTONES: MilestoneItem[] = [
  {
    id: "shrm-2025",
    year: "2025",
    title: "Workplace Excellence Advisory Award",
    detail:
      "Recognized for designing hybrid retention frameworks that lifted client 18-month tenure by 24% across 19 tech portfolios.",
  },
  {
    id: "compliance-2024",
    year: "2024",
    title: "Zero-Finding Multi-State Audits",
    detail:
      "Maintained a 100% clean audit record across 12 US jurisdictions for all retained payroll and labor compliance clients.",
  },
  {
    id: "benchmark-2023",
    year: "2023",
    title: "42% Faster Executive Time-to-Hire",
    detail:
      "Reduced average VP and Director search duration from 96 days to 55 days through structured pre-vetted talent pipelines.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "HR Consultent rebuilt our engineering hiring rubric and multi-state onboarding in eight weeks. Our offer acceptance rate climbed from 68% to 91% in two quarters.",
    author: "Elena Vance",
    role: "Chief Operating Officer",
    company: "Northstar Grid Systems",
  },
  {
    id: "t2",
    quote:
      "Having a fractional people partner who handles both executive search and board-level compensation bands gave our leadership team immediate operational calm.",
    author: "David Park",
    role: "Co-Founder & CEO",
    company: "Harborline Logistics",
  },
];

export const INQUIRY_TYPES: InquiryType[] = [
  "Permanent Recruitment",
  "Manufacturing & Industrial Recruitment",
  "Engineering & Technical Recruitment",
  "Contract & Temporary Staffing",
  "Executive & Middle-Level Hiring",
  "Bulk Recruitment",
  "General Inquiry",
];
