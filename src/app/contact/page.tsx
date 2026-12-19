import { JsonLd, WhatsApp } from "@/components/site/Common";
import { ContactForm } from "@/components/ui/ContactForm";
import { formatPhone, siteConfig as site } from "@/config/site";
import { breadcrumbSchema, contactMetadata } from "@/config/seo";

export const metadata = contactMetadata;

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <section className="tint">
      <div className="wrap section feature contact">
        <div>
          <p className="eyebrow">Contact DentalOS</p>
          <h1>Start with a free conversation</h1>
          <p className="lead">
            Want help with local search, bookings or follow-ups? Ask us on WhatsApp or leave your
            details.
          </p>
          <WhatsApp />
          <address>
            <div>
              <strong>Hours</strong>
              Every day, 10 am to 8 pm (PKT)
            </div>
            <div>
              <strong>Phone</strong>
              <span>
                {site.contactNumbers.map((phone) => (
                  <a key={phone} href={`tel:${phone}`}>
                    {formatPhone(phone)}
                  </a>
                ))}
              </span>
            </div>
            <div>
              <strong>Email</strong>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
            <div>
              <strong>Visits</strong>
              Weekend meetings in Islamabad and Sargodha. Remote support across Pakistan.
            </div>
          </address>
        </div>
        <ContactForm />
      </div>
    </section>
    </>
  );
}
