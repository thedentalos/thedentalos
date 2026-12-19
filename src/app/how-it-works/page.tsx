import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Intro, Invitation, JsonLd } from "@/components/site/Common";
import { BookingDemo } from "@/components/site/BookingDemo";
import { breadcrumbSchema, howItWorksMetadata } from "@/config/seo";

export const metadata = howItWorksMetadata;

const steps = [
  [
    "Choose a starting point",
    "Tell us where you lose bookings. For a limited time, you can get a free written clinic audit before choosing a plan.",
  ],
  [
    "Set up the booking process",
    "We connect your Google listing and WhatsApp enquiry links. Your team checks the schedule and approves the messages before launch.",
  ],
  [
    "Review attended visits",
    "We review enquiries, confirmed bookings and visits with your team. If patients book but miss visits, we work on reminders before increasing ad spend.",
  ],
];

export default function HowItWorksPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "How it works", path: "/how-it-works" },
        ])}
      />
      <Intro
        label="How it works"
        title={
          <>
            From enquiry to <em>appointment.</em>
          </>
        }
      >
        See how a WhatsApp reminder fits into your front desk’s day, then explore what it takes to
        set up.
      </Intro>
      <section className="tint">
        <div className="wrap section reminder-example">
          <div>
            <p className="eyebrow">Interactive demo</p>
            <h2>Try a patient reminder</h2>
            <p className="lead">
              Confirm or change the time, then watch the clinic’s schedule update. This demo uses
              sample appointments and sends no messages.
            </p>
          </div>
          <BookingDemo />
          <Link className="text-link" href="/blog/reduce-no-shows-whatsapp-dental-clinic">
            Read the reminder guide <ArrowRight size={18} />
          </Link>
        </div>
      </section>
      <section className="wrap section overview">
        <div>
          <h2>Getting started</h2>
          <Link className="text-link" href="/pricing">
            Compare plans <ArrowRight size={18} />
          </Link>
        </div>
        <ol className="steps">
          {steps.map(([title, body]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </section>
      <Invitation />
    </>
  );
}
