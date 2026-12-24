import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/site/Common";
import { organizationSchema, websiteSchema } from "@/config/seo";
import { siteConfig } from "@/config/site";
import "./globals.css";
import "./home.css";
import "./pages.css";
import "./packages.css";

export const metadata: Metadata = {
  title: { template: "%s | DentalOS", default: "DentalOS" },
  metadataBase: new URL(siteConfig.url),
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
  icons: { apple: "/brand/dentalos.png" },
  appleWebApp: { capable: true, title: "DentalOS", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#3046ed",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <html lang="en-PK">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema()} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Analytics />
        <Script src="/brand/site.js" strategy="afterInteractive" />
        {gaId && /^G-[A-Z0-9]+$/.test(gaId) && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="gtag-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
