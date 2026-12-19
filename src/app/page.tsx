import Link from "next/link";
import { ClinicPreview } from "@/components/ui/CaseStudyCard";
import { HeroSection } from "@/components/sections/HeroSection";
import { Platforms } from "@/components/site/Brand";
import { Invitation, JsonLd } from "@/components/site/Common";
import { ServicesPreview } from "@/components/site/Services";
import { Audit, Packages } from "@/components/site/Packages";
import { homeMetadata, serviceSchema } from "@/config/seo";
import { caseStudies } from "@/config/case-studies";

export const metadata = homeMetadata;

export default function HomePage() {
  const clinic = caseStudies[0];
  return (
    <>
      <JsonLd data={serviceSchema()} />
      <HeroSection />
      <Platforms />
      {clinic && (
        <section className="wrap section proof feature">
          <div>
            <p className="eyebrow">Clinic website · {clinic.location}</p>
            <h2>{clinic.clinicName}</h2>
            <p className="lead">
              See how patients explore treatments, meet the dentists and request an appointment from
              their phone.
            </p>
            <Link href={`/results#${clinic.id}`} className="text-link">
              Read the case study →
            </Link>
          </div>
          <ClinicPreview {...clinic} />
        </section>
      )}
      <ServicesPreview />
      <Packages home />
      <Audit />
      <Invitation />
    </>
  );
}
