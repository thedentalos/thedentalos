"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Page error:", error);
  }, [error]);

  return (
    <section className="intro wrap status-page">
      <p className="eyebrow">Unexpected error</p>
      <h1>Something went wrong</h1>
      <p className="lead">
        An unexpected error occurred. Please try again, or head back to the homepage.
      </p>
      <div className="actions">
        <button type="button" onClick={reset} className="button">
          <RefreshCw size={18} />
          Try again
        </button>
        <Link href="/" className="text-link">
          Back to home →
        </Link>
      </div>
    </section>
  );
}
