export interface ServiceLocation {
  slug: string;
  name: string;
  title: string;
  description: string;
  inPerson: boolean;
  availability: string;
  focus: string;
  example: string;
}

export const serviceLocations: ServiceLocation[] = [
  {
    slug: "islamabad",
    name: "Islamabad",
    focus: "Check the route from search to reception",
    example: "At a weekend visit, walk through the clinic entrance as a new patient would. Check whether the map pin leads to the right side of the building, then test a WhatsApp enquiry with reception. Use the sector, markaz and floor in your directions where relevant.",
    title: "Dental Clinic Marketing Services in Islamabad",
    description:
      "In-person and remote growth services for dental clinics in Islamabad, including WhatsApp automation, websites, SEO, ads, and patient follow-ups.",
    inPerson: true,
    availability:
      "DentalOS can meet clinic teams in person in Islamabad on Saturdays and Sundays, and supports them remotely throughout the week.",
  },
  {
    slug: "sargodha",
    name: "Sargodha",
    focus: "Plan content with your front desk",
    example: "Use a weekend meeting to collect the questions your receptionist hears most often. Choose one to answer in a short video, show the entrance and nearby landmark, then link the post to a booking conversation. Review the first week’s replies with your team.",
    title: "Dental Clinic Marketing Services in Sargodha",
    description:
      "In-person and remote growth services for dental clinics in Sargodha, including WhatsApp automation, websites, SEO, ads, and patient follow-ups.",
    inPerson: true,
    availability:
      "DentalOS can meet clinic teams in person in Sargodha on Saturdays and Sundays, and supports them remotely throughout the week.",
  },
  {
    slug: "lahore",
    name: "Lahore",
    focus: "Connect patients to the right branch",
    example: "If you have practices in both Gulberg and Johar Town, give each one its own directions, hours and booking number. We can test the two enquiry routes remotely and help your team compare attended visits by branch.",
    title: "Dental Clinic Marketing Services in Lahore",
    description:
      "Remote dental clinic marketing services for Lahore practices: WhatsApp automation, websites, SEO, social media, paid ads, and patient follow-ups.",
    inPerson: false,
    availability:
      "DentalOS supports dental clinics in Lahore remotely through WhatsApp, calls, and online working sessions.",
  },
  {
    slug: "karachi",
    name: "Karachi",
    focus: "Make travel and timing clear before booking",
    example: "For a practice in Clifton or Gulshan-e-Iqbal, help patients judge the journey before confirming a visit. Put the exact entrance, nearby landmark and hours next to the booking button. Include a map link and an easy way to request a later time in the reminder.",
    title: "Dental Clinic Marketing Services in Karachi",
    description:
      "Remote dental clinic marketing services for Karachi practices: WhatsApp automation, websites, SEO, social media, paid ads, and patient follow-ups.",
    inPerson: false,
    availability:
      "DentalOS supports dental clinics in Karachi remotely through WhatsApp, calls, and online working sessions.",
  },
  {
    slug: "pakistan",
    name: "Pakistan",
    focus: "Run a remote booking review",
    example: "Share your public clinic listing and website with us. With your team on a call, we can walk through a test enquiry from a phone, check the reply patients receive after hours and agree who follows up when reception reopens. No patient records are needed.",
    title: "Dental Clinic Marketing Services Across Pakistan",
    description:
      "Pakistan-wide remote growth services for dental clinics: WhatsApp automation, websites, SEO, social media, paid ads, and patient follow-ups.",
    inPerson: false,
    availability:
      "DentalOS provides remote services for dental clinics throughout Pakistan through WhatsApp, calls, and online working sessions.",
  },
];
