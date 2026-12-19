import type { ReactNode } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { BrandIcon } from "./Brand";

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function WhatsApp({
  children = "Chat on WhatsApp",
  href = siteConfig.whatsappLink as string,
}: {
  children?: ReactNode;
  href?: string;
}) {
  return (
    <a className="button" href={href} target="_blank" rel="noopener noreferrer">
      <BrandIcon name="whatsapp" />
      {children}
    </a>
  );
}

export function Intro({
  label,
  title,
  children,
}: {
  label: string;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <header className="intro wrap">
      <p className="eyebrow">{label}</p>
      <h1>{title}</h1>
      <p className="lead">{children}</p>
    </header>
  );
}

export function Invitation() {
  return (
    <section className="invitation">
      <div className="wrap split">
        <div>
          <h2>Talk to our team for free</h2>
          <p>Tell us where you lose bookings. We’re in Islamabad, available daily from 10 am to 8 pm.</p>
        </div>
        <div className="actions">
          <WhatsApp />
          <Link className="text-link" href="/contact">Request a call →</Link>
        </div>
      </div>
    </section>
  );
}
