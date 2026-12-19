import type { Metadata } from "next";
import { siteConfig } from "./site";
import { caseStudies } from "./case-studies";
import { pricingPlans } from "./pricing";
import type { FAQItem, BlogPost } from "@/types";

export function pageMeta(path: string, title: string, description: string, date?: string): Metadata {
  const url = new URL(path, siteConfig.url).href;
  const image = {
    url: `/api/og?${new URLSearchParams({ title, subtitle: description })}`,
    width: 1200,
    height: 630,
    alt: title,
  };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      url,
      title,
      description,
      siteName: siteConfig.name,
      locale: "en_PK",
      images: [image],
      ...(date ? { type: "article" as const, publishedTime: date } : { type: "website" as const }),
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const homeMetadata = pageMeta(
  "/",
  "Dental Clinic Marketing & Automation in Pakistan | DentalOS",
  "Grow your dental clinic in Pakistan with local SEO, social ads, a booking website and WhatsApp appointment reminders from DentalOS.",
);

export const pricingMetadata = pageMeta(
  "/pricing",
  "Dental Marketing Packages & Pricing in Pakistan",
  "Compare DentalOS Essential, Growth and Premium plans from PKR 14,999 per month. See dental marketing costs, WhatsApp automation, individual services and audits.",
);

export const servicesMetadata = pageMeta(
  "/services",
  "Dental SEO, Social Ads & WhatsApp Booking Services",
  "Explore local SEO, clinic websites, video ads and WhatsApp booking tools for dentists across Pakistan. See what your front desk can automate.",
);

export const howItWorksMetadata = pageMeta(
  "/how-it-works",
  "How WhatsApp Bookings Work for Dental Clinics",
  "Try an interactive dental appointment reminder. Learn how DentalOS connects WhatsApp bookings, schedule changes and follow-ups to your clinic website.",
);

export const resultsMetadata: Metadata = {
  ...pageMeta(
    "/results",
    "Dental Clinic Case Studies in Pakistan",
    "Explore the Dr. Hashim & Associates website in Islamabad, from finding a dental service to requesting an appointment online or by WhatsApp.",
  ),
  ...(!caseStudies.length && { robots: { index: false, follow: true } }),
};

export const aboutMetadata = pageMeta(
  "/about",
  "Our Dental Marketing Team in Islamabad",
  "Meet the people behind DentalOS and learn how our engineers and marketing team work with dental practices in Islamabad and across Pakistan.",
);

export const contactMetadata = pageMeta(
  "/contact",
  "Contact Our Dental Marketing Team in Pakistan",
  "Contact DentalOS in Islamabad by WhatsApp, phone or email. Discuss your clinic goals, claim a free clinic audit or arrange a weekend meeting.",
);

export const blogIndexMetadata = pageMeta(
  "/blog",
  "Dental Marketing & Patient Booking Guides",
  "Practical guides for dentists in Pakistan on Google Business Profile, WhatsApp reminders, patient recalls and tracking attended visits.",
);

export const privacyMetadata = pageMeta(
  "/privacy",
  "Privacy Policy",
  "How DentalOS handles clinic enquiry details, WhatsApp messages and website analytics on thedentalos.com.",
);

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}${siteConfig.logo}`,
    email: siteConfig.email,
    description:
      "Growth services for dental clinics in Pakistan, including WhatsApp automation, websites, SEO, paid ads, social media, and patient follow-ups.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Islamabad",
      addressCountry: "PK",
    },
    areaServed: {
      "@type": "Country",
      name: siteConfig.serviceArea,
    },
    contactPoint: siteConfig.contactNumbers.map((telephone) => ({
      "@type": "ContactPoint",
      telephone,
      contactType: "customer service",
      availableLanguage: ["English", "Urdu"],
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: siteConfig.hours.days,
        opens: siteConfig.hours.opens,
        closes: siteConfig.hours.closes,
      },
    })),
    sameAs: [siteConfig.social.instagram, siteConfig.social.facebook].filter(Boolean),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.tagline,
    inLanguage: "en-PK",
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, siteConfig.url).href,
    })),
  };
}

export function serviceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteConfig.url}/#dental-clinic-growth-service`,
    name: "Dental clinic growth services",
    description:
      "Automated growth for dental clinics in Pakistan — WhatsApp reminders, Google presence, websites, ads, and patient follow-ups.",
    provider: {
      "@id": `${siteConfig.url}/#organization`,
    },
    areaServed: {
      "@type": "Country",
      name: siteConfig.serviceArea,
    },
    offers: pricingPlans.map(plan => ({
      "@type": "Offer",
      name: plan.title,
      url: `${siteConfig.url}/pricing#${plan.id}`,
      description: plan.note,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: plan.price,
        priceCurrency: "PKR",
        unitCode: "MON",
      },
    })),
    serviceType: [
      "WhatsApp automation",
      "Dental clinic websites and SEO",
      "Social media management",
      "Paid ad boosting and optimization",
      "Clinic management and scheduling tools",
    ],
  };
}

export function faqPageSchema(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function articleSchema(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: "en-PK",
    description: post.excerpt,
    image: {
      "@type": "ImageObject",
      url: `${siteConfig.url}/api/og?${new URLSearchParams({ title: post.title, subtitle: post.excerpt })}`,
      width: 1200,
      height: 630,
    },
    author: {
      "@type": "Organization",
      name: post.author ?? siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.url}/blog/${post.slug}`,
    },
  };
}
