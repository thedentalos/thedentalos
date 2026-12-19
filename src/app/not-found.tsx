import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for does not exist or has been moved.",
  robots: { index: false, follow: true },
};

export default function NotFoundPage() {
  return (
    <section className="intro wrap status-page">
      <p className="eyebrow">404 error</p>
      <h1>Page not found</h1>
      <p className="lead">
        The page you’re looking for doesn’t exist or has been moved.
      </p>
      <div className="actions">
        <Link href="/" className="button">
          <ArrowLeft size={18} />
          Back to home
        </Link>
        <Link href="/contact" className="text-link">
          Talk to our team →
        </Link>
      </div>
    </section>
  );
}
