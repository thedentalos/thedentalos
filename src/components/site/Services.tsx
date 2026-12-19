import Link from "next/link";

export const services = [
  {
    id: "search",
    name: "Websites & local search",
    summary:
      "Give patients the right directions, clear treatment pages and a way to book from their phone.",
    points: [
      "Check your Google Business Profile, map pin and opening hours against your website.",
      "Create mobile-friendly treatment pages with clear booking links.",
      "Ask for honest reviews after visits and track enquiries from Google.",
    ],
  },
  {
    id: "ads",
    name: "Social media & ads",
    summary:
      "Show patients what to expect through short videos and run campaigns for the services you want to grow.",
    points: [
      "Pick a service your team has room to promote.",
      "Edit two reels a month with Growth or five with Premium. Premium includes a monthly shoot.",
      "Manage ads on one or two platforms and review which enquiries turn into visits.",
    ],
  },
  {
    id: "whatsapp",
    name: "WhatsApp & reception",
    summary:
      "Let patients confirm or move a visit in a message. Give reception a clear list of who still needs a reply.",
    points: [
      "Connect confirmations and reminders to your appointment dashboard.",
      "Offer new times to patients who need to reschedule.",
      "Invite returning patients who opted in to book clinic-approved follow-ups.",
    ],
  },
];

export function ServicesPreview() {
  return (
    <section className="service-summary">
      <div className="wrap section overview">
        <div>
          <p className="eyebrow">Services</p>
          <h2>Where do you lose patients?</h2>
          <Link className="text-link" href="/services">
            Explore all services →
          </Link>
        </div>
        <div>
          {services.map((service) => (
            <Link key={service.id} className="service" href={`/services#${service.id}`}>
              <h3>
                {service.name}
                <span aria-hidden="true">↗</span>
              </h3>
              <p>{service.summary}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
