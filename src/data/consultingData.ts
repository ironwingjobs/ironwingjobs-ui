export type SectionId =
  | "home"
  | "about"
  | "why-choose-us"
  | "services"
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
  iconName:
    | "Users"
    | "Factory"
    | "Wrench"
    | "Timer"
    | "Briefcase"
    | "UsersRound";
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
  name: "Ironwing Jobs",
  tagline:
    "Strategic people advisory, talent acquisition, and organizational compliance for high-growth teams.",
  phone: "+91 9600751197",
  phoneHref: "tel:+919600751197",
  email: "info@ironwingjobs.com",
  emailHref: "mailto:info@ironwingjobs.com",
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

export const INQUIRY_TYPES: InquiryType[] = [
  "Permanent Recruitment",
  "Manufacturing & Industrial Recruitment",
  "Engineering & Technical Recruitment",
  "Contract & Temporary Staffing",
  "Executive & Middle-Level Hiring",
  "Bulk Recruitment",
  "General Inquiry",
];
