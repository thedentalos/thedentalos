import Image from "next/image";
import { Intro, Invitation, JsonLd } from "@/components/site/Common";
import { teamMembers } from "@/config/team";
import { aboutMetadata, breadcrumbSchema } from "@/config/seo";

export const metadata = aboutMetadata;

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <Intro
        label="About DentalOS"
        title={
          <>
            A team built around <em>dental clinics.</em>
          </>
        }
      >
        We’re engineers and marketers based in Islamabad. We work with dental practices across Pakistan,
        from single-chair clinics to multi-branch teams.
      </Intro>
      <section className="wrap team">
        <h2>Who you’ll work with</h2>
        <div>
          {teamMembers.map((person) => (
            <article key={person.name}>
              {person.image && <Image src={person.image} width={240} height={240} alt={person.name} />}
              <h3>{person.name}</h3>
              <strong>{person.role}</strong>
              <p>{person.bio}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="tint">
        <div className="wrap section overview">
          <h2>Why focus on dentistry?</h2>
          <p>
            A patient might find a clinic through a search, arrange a first visit by phone and book
            several follow-ups in person. Each handoff creates a chance to miss a message. Working with
            dental teams lets us design around those handoffs, from the first enquiry to the next
            reminder.
          </p>
        </div>
      </section>
      <Invitation />
    </>
  );
}
