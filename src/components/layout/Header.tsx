"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Brand } from "@/components/site/Brand";
import { navLinks, ctaLink } from "@/config/navigation";
import { auditLink } from "@/config/pricing";

export function Header() {
  const path = usePathname();
  const links = navLinks.map(({ href, label }) => (
    <Link key={href} href={href} prefetch={false} aria-current={path === href ? "page" : undefined}>
      {label}
    </Link>
  ));

  return (
    <header className="masthead">
      <a
        className="audit-banner"
        data-plan="audit"
        href={auditLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Free clinic audit for a limited time. Claim now on WhatsApp"
      >
        <span>
          <strong>Free clinic audit</strong> for a limited time
        </span>
        <span className="audit-action">
          Claim now <span aria-hidden="true">↗</span>
        </span>
      </a>
      <div className="wrap mast-row">
        <Brand />
        <nav className="main-nav" aria-label="Main">
          {links}
        </nav>
        <Link className="button compact" href={ctaLink.href} prefetch={false}>
          {ctaLink.label}
          <ArrowUpRight size={18} />
        </Link>
        <details className="phone-menu">
          <summary aria-label="Navigation menu">
            <Menu />
            <X />
          </summary>
          <nav aria-label="Mobile">
            {links}
            <Link href="/blog">Clinic guides</Link>
            <Link href="/contact">Contact us</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
