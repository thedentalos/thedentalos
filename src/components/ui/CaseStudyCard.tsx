import Image from "next/image";
import type { CaseStudy } from "@/types";

type PreviewProps = Pick<
  CaseStudy,
  "clinicName" | "website" | "desktopPreview" | "mobilePreview"
> & { eager?: boolean };

export function ClinicPreview({
  clinicName,
  website,
  desktopPreview,
  mobilePreview,
  eager,
}: PreviewProps) {
  return (
    <figure className="case-preview">
      <div className="case-desktop">
        <div aria-hidden="true">{new URL(website).hostname}</div>
        <Image
          src={desktopPreview}
          alt={`${clinicName} homepage showing the reception and appointment link`}
          width={1420}
          height={832}
          unoptimized
          loading={eager ? "eager" : "lazy"}
        />
      </div>
      <Image
        className="case-phone"
        src={mobilePreview}
        alt={`${clinicName} mobile website with a prominent booking button`}
        width={585}
        height={1191}
        unoptimized
      />
    </figure>
  );
}

export function CaseStudyCard({
  id,
  clinicName,
  location,
  desktopPreview,
  mobilePreview,
  website,
  narrative,
  highlights,
  stats,
  quote,
}: CaseStudy) {
  return (
    <article className="case-study" id={id} aria-labelledby={`${id}-name`}>
      <header>
        <p className="case-location">{location}</p>
        <h2 id={`${id}-name`}>{clinicName}</h2>
      </header>
      <ClinicPreview
        clinicName={clinicName}
        website={website}
        desktopPreview={desktopPreview}
        mobilePreview={mobilePreview}
        eager
      />
      <div className="case-copy">
        <p>{narrative}</p>
        {highlights.map(({ title, text }) => (
          <div key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
        {stats && stats.length > 0 && (
          <dl>
            {stats.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}
        {quote && <blockquote>“{quote}”</blockquote>}
        <a className="text-link" href={website} target="_blank" rel="noopener noreferrer">
          Visit clinic website ↗
        </a>
      </div>
    </article>
  );
}
