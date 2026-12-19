import type { PricingPlan, BillingOption } from "@/types";
import { siteConfig } from "./site";

export const billingOptions: BillingOption[] = [
  { id: "monthly", label: "Monthly", months: 1, discountPercent: 0 },
  { id: "semi-annual", label: "6 months", months: 6, discountPercent: 5 },
  { id: "yearly", label: "Yearly", months: 12, discountPercent: 10 },
];

export const money = (n: number) => n.toLocaleString("en-US");

export function chatLink(request: string) {
  return `https://wa.me/${siteConfig.whatsappNumber.slice(1)}?text=${encodeURIComponent("Hi DentalOS, " + request)}`;
}

export const auditLink = chatLink(
  "I’d like to claim the free clinic audit. What details do you need from me?",
);
export const introductoryGrowth = 24999;

export const pricingPlans = [
  {
    id: "essential",
    title: "Essential",
    price: 14999,
    note: "For a clinic that gets enquiries and needs help filling its schedule.",
    goal: "Get more patients to show up",
    reason:
      "Start with WhatsApp reminders and an appointment dashboard so reception can confirm visits and follow up on missed replies.",
    features: [
      "Google Business Profile management",
      "WhatsApp confirmations and reminders",
      "Appointment dashboard",
      "Review requests and responses",
      "Monthly booking and attendance report",
    ],
  },
  {
    id: "growth",
    title: "Growth",
    price: 34999,
    note: "For a clinic ready to bring in new patients through search and ads.",
    goal: "Bring in more local enquiries",
    reason:
      "Local SEO, two monthly reels and ads on one platform bring your services to nearby patients. You also get Essential’s booking tools.",
    features: [
      "Everything in Essential",
      "Website maintenance and local SEO",
      "8 social media graphics per month",
      "2 edited reels from your footage",
      "Ad management on one platform",
    ],
  },
  {
    id: "premium",
    title: "Premium",
    price: 69999,
    note: "For a busy team that wants us to run campaigns and produce content on site.",
    goal: "Outsource content and campaigns",
    reason:
      "A dedicated manager coordinates your monthly clinic shoot, five reels, ads on two platforms and patient recall campaigns.",
    features: [
      "All Growth services with higher limits",
      "12 social graphics and 5 reels per month",
      "Ad management on two platforms",
      "Monthly on-site shoot and patient recall campaigns",
      "Dedicated account manager",
    ],
  },
].map((plan) => ({
  ...plan,
  featured: plan.id === "growth",
  priceUnit: "/month",
  ctaText: `Discuss ${plan.title}`,
  ctaHref: chatLink(`I’m interested in the ${plan.title} plan. Can we discuss my clinic?`),
})) satisfies (PricingPlan & { goal: string; reason: string })[];

export const additionalServices = [
  ["Custom dental website", "45,000–85,000", "once"],
  ["Google Maps optimisation", "10,000–15,000", "once"],
  ["Clinic management software", "4,999–9,999", "month"],
  ["AI-assisted WhatsApp receptionist", "10,000–20,000", "month"],
  ["Patient recall campaigns", "8,000–15,000", "month"],
  ["Clinic photography", "15,000–30,000", "shoot"],
  ["Dental video production", "20,000–40,000", "shoot"],
  ["Google Ads management", "15,000–25,000", "month"],
  ["Personal branding for dentists", "25,000–50,000", "month"],
  ["Multi-branch management", "", "Custom quote"],
] as const;

export function calculatePrice(basePrice: number, billing: BillingOption) {
  const full = basePrice * billing.months;
  const monthly = Math.round((basePrice * (100 - billing.discountPercent)) / 100);
  const total = monthly * billing.months;
  return { monthly, total, savings: full - total };
}
