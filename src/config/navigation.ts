import type { NavLink, CTAConfig } from "@/types";
import { caseStudies } from "./case-studies";

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  ...(caseStudies.length ? [{ label: "Case studies", href: "/results" }] : []),
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

export const ctaLink: CTAConfig = { label: "Talk to us", href: "/contact" };
