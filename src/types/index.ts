export interface NavLink {
  label: string;
  href: string;
}

export interface PricingPlan {
  id: string;
  title: string;
  price: number; // base monthly price in PKR
  priceUnit: string;
  features: string[];
  featured: boolean;
  note: string;
  ctaText: string;
  ctaHref: string;
}

export interface BillingOption {
  id: string;
  label: string;
  months: number;
  discountPercent: number; // e.g. 5 for 5%
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface CaseStudy {
  id: string;
  clinicName: string;
  location: string;
  website: string;
  desktopPreview: string;
  mobilePreview: string;
  narrative: string;
  highlights: { title: string; text: string }[];
  stats?: { label: string; value: string }[];
  quote?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  body: React.ReactNode;
  image?: string;
  author?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image?: string;
  specialty?: "Technical" | "Marketing & Sales";
}

export interface CTAConfig {
  label: string;
  href: string;
}
