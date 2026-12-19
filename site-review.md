# DentalOS site review and launch notes

## What changed

| Finding | Change in this branch | What to check after launch |
| --- | --- | --- |
| The [published homepage](https://thedentalos.com/) initially returns an empty heading and counters at zero. Its loss and performance numbers have no visible evidence. | The heading, service descriptions, prices and internal links are present in the initial HTML. A sample appointment flow lets owners try confirming or rescheduling a visit. | Inspect the rendered page in Search Console. Compare qualified enquiries per landing-page visit. |
| The [pricing FAQ](https://thedentalos.com/pricing) mentions a free audit alongside a paid review. | An introductory chat is free. The written audit is free for a limited time. The sticky banner opens a WhatsApp request and has no automatic expiry. Monthly prices are Essential at PKR 14,999, Growth at PKR 34,999 and Premium at PKR 69,999. Six and twelve months prepaid save 5% and 10% on standard prices. | Confirm the eligibility and duration for the introductory Growth offer at PKR 24,999. Review production scope, service areas, usage fees and the individual quotes before publishing. |
| The [Results page](https://thedentalos.com/results) says case studies are in progress. | The [Case studies template](templates/results.html) now features Dr. Hashim & Associates. The page is linked in navigation and included in the sitemap. | Verify the case description with the clinic. Add booking or attendance figures only with permission, a denominator and a measurement period. |
| Existing city pages repeat much of the same text. | The URLs are retained, with a different example for each market. Remote support is distinguished from weekend visits. | Add real local examples as they become available. Check for overlapping queries before creating more city pages. |
| A floating shortcut, a mobile bar with repeated destinations and multiple promotions compete on small screens. | One sticky header, a compact menu and a direct WhatsApp action. Keyboard users can open, close and reset the example. | Test on an actual mobile connection and on the phones used by your first clinics. |

## Use the templates

Open [index.html](templates/index.html) or any HTML file in the same directory. The 16 standalone pages include eight main pages, five service-area pages and three guides. Keep the assets and subdirectories together. No local web server is needed for these files. The Next.js app is the deployable source. The HTML bundle is a portable copy with production canonicals and external share-image URLs. Avoid publishing a second copy alongside the app.

The homepage cycles through three sample notifications. The pause control next to the platform logos stops both animations. Visitors who prefer reduced motion see the first notification and a static list of all four platforms.

For lasting edits, update the page components and configuration in `src`. Run `npm run templates` to build the app, check metadata, headings and internal links, and regenerate the HTML files. This overwrites corresponding exports. The exporter reads the prerendered output of the installed Next.js version. Recheck it when upgrading Next.js. Run `npm run lint` for the source checks.

The appointment diary is an illustration. The portraits on About come from the existing team directory. See [visual sources](visual-assets.md).

## Lead measurement

When Google Analytics is configured, the site reports `plan_finder_open`, `plan_suggested`, `billing_change` and `plan_enquiry_click`. A plan click only opens a draft. Count actual conversations, qualified clinics, meetings and paid plans separately. The HTML templates omit analytics. Test the plan finder against a direct WhatsApp link using qualified conversations per homepage visit as the primary measure.

## Local verification

The production build, TypeScript checks and ESLint passed. Chromium checked all 16 exported files and their Next.js routes for a visible heading, loaded images and horizontal overflow at 320, 360, 390, 430, 600, 760, 768, 900, 1024, 1280, 1440 and 1920 CSS pixels. Tests covered animation timing, logo movement, pause and resume, reduced motion, case study navigation, keyboard dismissal, the mobile menu, the reminder demo, all three billing choices, FAQs, form validation, WhatsApp draft construction and simulated email service success and failure. No enquiry was sent.

The exporter checks unique titles and descriptions, canonical paths, local navigation, social metadata and JSON parsing. All 16 social preview endpoints returned 1200 × 630 images. Automated accessibility checks covered the main page types in Chromium. Physical phones, Safari, Firefox and a real inbox remain unverified.

The Lighthouse measurements below are a baseline from before the homepage animations and case study were added.

| Local mobile Lighthouse test | Performance | SEO | Accessibility | Best practices | Largest contentful paint | Total blocking time |
| --- | --- | --- | --- | --- | --- | --- |
| HTML homepage, one run | 89 | 100 | 100 | 100 | 2.5 s | 350 ms |
| Production Next.js homepage, three runs | 68–74 | 100 | 100 | 100 | 2.4–3.1 s | 1,190–2,060 ms |

These are local lab results. The machine’s speed varied between runs. Font and image changes cut the measured Next.js homepage transfer from 603 KiB to 372 KiB. The main remaining cost was client-side JavaScript. Profile hydration on a representative Android device before increasing traffic. Track field performance after deployment.

## Before going public

1. Confirm both WhatsApp destinations, support hours and the offer. The HTML contact form opens an editable WhatsApp draft. The local app does the same while `NEXT_PUBLIC_FORMSPREE_ID` is a placeholder. To deliver to email, use a verified Formspree ID in the deployment environment, rebuild and test inbox delivery. The HTML export deliberately omits the endpoint.
2. Confirm the production domain in `src/config/site.ts`. The current canonical origin is `https://thedentalos.com`. Keep preview environments private. Review organisation data, service area and public image rights. No client ratings or invented offices were added.
3. After deploying, inspect the site’s [robots file](https://thedentalos.com/robots.txt) and [sitemap](https://thedentalos.com/sitemap.xml). Submit the sitemap through [Google Search Console](https://search.google.com/search-console). Check representative pages in [Schema Markup Validator](https://validator.schema.org/) and verify social previews from the live domain. Follow [Google Search Essentials](https://developers.google.com/search/docs/essentials) as content changes.
4. If analytics is enabled, verify `whatsapp_click`, `phone_click`, `whatsapp_draft`, `reminder_demo_complete` and `generate_lead` in a test property. Only a successful form response fires `generate_lead`. Reconcile clicks with actual conversations. Do not send submitted field values to analytics.
5. Compare the first 28 days with the prior 28 days in Search Console by landing page and query. Check mobile field performance, qualified conversations, free audit requests and renewals. A local Lighthouse score cannot establish ranking, indexing or field performance.

See [the 90-day growth plan](growth-plan.md) for recommended services, owners’ questions and capacity tests.
