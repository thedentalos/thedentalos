import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { Mark } from "./Mark";
import { brandPaths } from "./brand-paths";

export function Brand() {
  return (
    <Link className="wordmark" href="/" prefetch={false} aria-label="DentalOS home">
      <Mark />
      <span>
        Dental<span>OS</span>
      </span>
    </Link>
  );
}

export function BrandIcon({ name }: { name: keyof typeof brandPaths }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
      <path d={brandPaths[name]} />
    </svg>
  );
}

function PlatformList({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul aria-hidden={duplicate || undefined}>
      <li className="google">
        <BrandIcon name="google" />
        Google
      </li>
      <li className="instagram">
        <BrandIcon name="instagram" />
        Instagram
      </li>
      <li className="facebook">
        <BrandIcon name="facebook" />
        Facebook
      </li>
      <li className="whatsapp">
        <BrandIcon name="whatsapp" />
        WhatsApp
      </li>
    </ul>
  );
}

export function Platforms() {
  return (
    <div className="platforms">
      <div className="wrap platform-row">
        <p>Platforms we work with</p>
        <div className="platform-slider">
          <PlatformList />
          <PlatformList duplicate />
        </div>
        <label className="motion-control">
          <input type="checkbox" aria-label="Pause homepage animations" />
          <Pause size={15} fill="currentColor" aria-hidden="true" />
          <Play size={15} fill="currentColor" aria-hidden="true" />
        </label>
      </div>
    </div>
  );
}
