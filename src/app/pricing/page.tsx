import { Intro, Invitation, JsonLd } from "@/components/site/Common";
import { Audit, Extras, Packages } from "@/components/site/Packages";
import { pricingFaqs } from "@/config/faq";
import { breadcrumbSchema, pricingMetadata, faqPageSchema, serviceSchema } from "@/config/seo";

export const metadata = pricingMetadata;

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing" },
        ])}
      />
      <JsonLd data={faqPageSchema(pricingFaqs)} />
      <JsonLd data={serviceSchema()} />
      <Intro label="Pricing" title="Choose your clinic’s plan">
        Start with reminders, add local marketing or hand over your campaigns and production. You
        can discuss any plan with us for free.
      </Intro>
      <Packages />
      <Audit />
      <Extras />
      <section className="wrap section overview questions">
        <h2>Common questions</h2>
        <div>
          {pricingFaqs.map((faq) => (
            <details key={faq.id}>
              <summary>
                {faq.question}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
      <Invitation />
    </>
  );
}
