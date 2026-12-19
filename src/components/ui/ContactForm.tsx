import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export function ContactForm() {
  const id = process.env.NEXT_PUBLIC_FORMSPREE_ID;
  const endpoint =
    id && /^[a-z0-9]+$/i.test(id) && !/placeholder/i.test(id)
      ? `https://formspree.io/f/${id}`
      : undefined;
  return (
    <form className="contact-form" action={endpoint} method="post" data-chat={siteConfig.whatsappLink}>
      <h2>{endpoint ? "Request a call" : "Send a WhatsApp enquiry"}</h2>
      <p>
        {endpoint
          ? "Share a time that works for you. Please leave out patient details."
          : "Enter your clinic details and a good time to call. We’ll open a pre-filled WhatsApp message — please leave out patient details."}
      </p>
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" hidden />
      <label>
        Your name
        <input required name="name" autoComplete="name" maxLength={80} pattern=".*\S.*" />
      </label>
      <label>
        Clinic name
        <input required name="clinic" autoComplete="organization" maxLength={120} pattern=".*\S.*" />
      </label>
      <label>
        Phone number
        <input
          type="tel"
          required
          name="phone"
          autoComplete="tel"
          inputMode="tel"
          maxLength={22}
          placeholder="+92 300 1234567"
          pattern="\+?(?:[\s\(\)\-]*[0-9]){7,15}"
          title="Enter a phone number with 7 to 15 digits"
        />
      </label>
      <label>
        Message (optional)
        <textarea
          name="message"
          rows={3}
          maxLength={600}
          placeholder="Best time to call and what you’d like help with"
        />
      </label>
      <button className="button" type="submit">
        <span>{endpoint ? "Send message" : "Continue to WhatsApp"}</span> <ArrowUpRight size={17} />
      </button>
      <p role="status" />
      <p data-error="" hidden>
        We couldn’t send your enquiry. Try again or{" "}
        <a href={siteConfig.whatsappLink}>chat on WhatsApp</a>.
      </p>
    </form>
  );
}
