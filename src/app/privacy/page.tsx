import Link from "next/link";
import { Invitation, JsonLd } from "@/components/site/Common";
import { breadcrumbSchema, privacyMetadata } from "@/config/seo";
import { siteConfig as site } from "@/config/site";

export const metadata = privacyMetadata;

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ])}
      />
      <article className="wrap section guide">
        <p className="eyebrow">Legal</p>
        <h1>Privacy policy</h1>
        <p>Last updated: December 2026</p>
        <div className="article-body">
          <p>
            DentalOS (“we”, “our”, “us”) provides marketing and booking automation services for
            dental clinics in Pakistan from our base in Islamabad. This policy explains what
            information we collect on {site.url} and how we use it.
          </p>

          <h2>Information you share with us</h2>
          <p>
            When you contact us through our website form, WhatsApp, phone, or email, we receive the
            details you choose to provide — such as your name, clinic name, phone number, email
            address, and message. Please do not include patient medical records or patient personal
            data in website enquiries or initial WhatsApp chats.
          </p>

          <h2>How we use your information</h2>
          <p>
            We use clinic enquiry details only to reply to your request, prepare a clinic audit if
            you ask for one, discuss our services, or schedule a call or meeting. We do not sell or
            rent your contact details to third parties.
          </p>

          <h2>Website analytics</h2>
          <p>
            When Google Analytics is enabled on {site.url}, it measures aggregate page visits and
            anonymous button interactions (such as opening the plan finder, switching billing
            intervals, or clicking a WhatsApp link). We do not send submitted form field values,
            phone numbers, or clinic names to Google Analytics.
          </p>

          <h2>Third-party services</h2>
          <p>
            If you click a WhatsApp link or submit the enquiry form in WhatsApp mode, your message
            is sent through WhatsApp and is governed by WhatsApp’s own privacy policy. When email
            form delivery is active, form submissions are routed through Formspree to our team
            inbox. Our website is hosted on Vercel.
          </p>

          <h2>Your choices and contact</h2>
          <p>
            You can ask us to review, update, or delete your clinic enquiry details at any time by
            emailing <a href={`mailto:${site.email}`}>{site.email}</a> or visiting our{" "}
            <Link href="/contact">contact page</Link>.
          </p>
        </div>
      </article>
      <Invitation />
    </>
  );
}
