import Link from "next/link";
import { Intro, Invitation, JsonLd } from "@/components/site/Common";
import { services } from "@/components/site/Services";
import { Extras } from "@/components/site/Packages";
import { breadcrumbSchema, servicesMetadata, serviceSchema } from "@/config/seo";

export const metadata = servicesMetadata;

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <JsonLd data={serviceSchema()} />
      <Intro label="Services" title="Dental marketing and appointment support">
        Choose help with a single part of your practice or combine services in a monthly plan.
      </Intro>
      <div className="wrap service-list">
        {services.map((service) => (
          <section className="feature" key={service.id} id={service.id}>
            <div>
              <h2>{service.name}</h2>
              {service.id === "whatsapp" ? (
                <Link href="/how-it-works" className="text-link">
                  Try a reminder →
                </Link>
              ) : (
                <Link href="/pricing" className="text-link">
                  Compare packages →
                </Link>
              )}
            </div>
            <ul className="checks">
              {service.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <Extras />
      <Invitation />
    </>
  );
}
