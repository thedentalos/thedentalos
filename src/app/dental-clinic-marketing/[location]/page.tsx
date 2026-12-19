import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Intro, Invitation, JsonLd } from "@/components/site/Common";
import { Audit } from "@/components/site/Packages";
import { ServicesPreview } from "@/components/site/Services";
import { serviceLocations } from "@/config/locations";
import { breadcrumbSchema, pageMeta, serviceSchema } from "@/config/seo";
import { siteConfig } from "@/config/site";

type Props = { params: Promise<{ location: string }> };

export function generateStaticParams() {
  return serviceLocations.map(({ slug }) => ({ location: slug }));
}

async function getLocation({ params }: Props) {
  const { location: slug } = await params;
  const place = serviceLocations.find((p) => p.slug === slug);
  if (!place) notFound();
  return place;
}

export async function generateMetadata(props: Props) {
  const place = await getLocation(props);
  return pageMeta(`/dental-clinic-marketing/${place.slug}`, place.title, place.description);
}

export default async function LocationPage(props: Props) {
  const place = await getLocation(props);
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: place.name, path: `/dental-clinic-marketing/${place.slug}` },
        ])}
      />
      <JsonLd
        data={{
          ...serviceSchema(),
          "@id": `${siteConfig.url}/dental-clinic-marketing/${place.slug}#service`,
          name: place.title,
          description: place.description,
          areaServed: { "@type": place.slug === "pakistan" ? "Country" : "City", name: place.name },
        }}
      />
      <Intro label={place.inPerson ? "In person & remote" : "Remote support"} title={place.title}>
        {place.availability}
      </Intro>
      <section className="tint">
        <div className="wrap section overview">
          <h2>{place.focus}</h2>
          <div>
            <p>{place.example}</p>
            <div className="actions">
              <Link className="text-link" href="/pricing">
                Compare plans in PKR <ArrowRight size={18} />
              </Link>
              {place.slug === "islamabad" && (
                <Link className="text-link" href="/results#dr-hashim-and-associates">
                  See Islamabad case study <ArrowRight size={18} />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
      <ServicesPreview />
      <Audit />
      <Invitation />
    </>
  );
}
