import { Invitation, JsonLd } from "@/components/site/Common";
import { CaseStudyCard } from "@/components/ui/CaseStudyCard";
import { caseStudies } from "@/config/case-studies";
import { breadcrumbSchema, resultsMetadata } from "@/config/seo";
import { siteConfig } from "@/config/site";

export const metadata = resultsMetadata;

export default function ResultsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Case studies", path: "/results" },
        ])}
      />
      <header className="intro wrap">
        <p className="eyebrow">Our work</p>
        <h1>
          Dental clinic <em>case studies</em>
        </h1>
      </header>
      {caseStudies.length > 0 && (
        <div className="wrap case-list">
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "CollectionPage",
              name: "Dental clinic case studies",
              url: `${siteConfig.url}/results`,
              publisher: { "@id": `${siteConfig.url}/#organization` },
              hasPart: caseStudies.map((study) => ({
                "@type": "Article",
                url: `${siteConfig.url}/results#${study.id}`,
                headline: study.clinicName,
                description: study.narrative,
                image: new URL(study.desktopPreview, siteConfig.url).href,
                about: { "@type": "Dentist", name: study.clinicName, url: study.website },
              })),
            }}
          />
          {caseStudies.map((study) => (
            <CaseStudyCard key={study.id} {...study} />
          ))}
        </div>
      )}
      <Invitation />
    </>
  );
}
