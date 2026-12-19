import Link from "next/link";
import { Brand } from "@/components/site/Brand";
import { navLinks } from "@/config/navigation";
import { serviceLocations } from "@/config/locations";
import { formatPhone, siteConfig as site } from "@/config/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Brand />
            <p>Marketing and booking automation for dental clinics across Pakistan.</p>
          </div>
          <nav aria-label="Footer">
            <strong>Explore</strong>
            {navLinks.slice(1).map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
            <Link href="/blog">Clinic guides</Link>
          </nav>
          <nav aria-label="Service areas">
            <strong>Service areas</strong>
            {serviceLocations.map((place) => (
              <Link key={place.slug} href={`/dental-clinic-marketing/${place.slug}`}>
                {place.name}
              </Link>
            ))}
          </nav>
          <div>
            <strong>
              <Link href="/contact">Contact us</Link>
            </strong>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            {site.contactNumbers.map((phone) => (
              <a key={phone} href={`tel:${phone}`}>
                {formatPhone(phone)}
              </a>
            ))}
            <a href={site.whatsappLink} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <span>{site.location}</span>
          </div>
        </div>
        <div className="footer-end">
          <small>{site.copyright}</small>
          <Link href="/privacy">Privacy</Link>
          <a href={site.social.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href={site.social.facebook} target="_blank" rel="noopener noreferrer">
            Facebook
          </a>
        </div>
      </div>
    </footer>
  );
}
