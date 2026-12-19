import type { CaseStudy } from "@/types";

// Use the clinic's public site for feature descriptions. Only add approved, measured outcomes.
export const caseStudies: CaseStudy[] = [
  {
    id: "dr-hashim-and-associates",
    clinicName: "Dr. Hashim & Associates",
    location: "G-9 Markaz, Islamabad",
    website: "https://drhashimandassociates.com/",
    desktopPreview: "/brand/hashim-desktop.webp",
    mobilePreview: "/brand/hashim-mobile.webp",
    narrative:
      "The clinic’s website gives patients two ways to start. They can explore treatment options or go straight to an appointment request.",
    highlights: [
      {
        title: "Choosing care",
        text: "The site groups services into five stages of care. A first-time visitor can find a routine cleaning under prevention, meet the dentists and read patient reviews.",
      },
      {
        title: "Requesting an appointment",
        text: "Patients can open the booking form or message the clinic on WhatsApp. The booking page explains that the clinic will contact them to confirm a time.",
      },
    ],
  },
];
