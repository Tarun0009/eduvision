# Website brief implementation

The source is `website-content-brief.txt`, copied from the text attachment supplied by the client. The screenshots are visual references. Existing navy, teal and white styling and local WebP photography are retained.

## Content coverage

The public catalogue contains 48 pages including the homepage:

- Homepage: hero, about, three core services, why choose us, five-step process, school outreach and final consultation CTA, in the supplied order.
- About Us: supplied introduction, mission, vision, values and journey.
- Education: education overview; international admissions and four subpages; domestic admissions and three subpages; MBBS overview linking India and abroad.
- Work & Earn Abroad: overview, work abroad, study and work, international career counselling, application/documentation and visa guidance. The Job Opportunities link leads to the supplied Work Abroad guidance rather than unverified vacancies.
- Digital marketing: overview and all nine authored service pages. Online Reputation Management and Graphic Designing & Video Editing are included in the main service list and menu; no extra service descriptions were invented.
- Company and outreach: Why Choose Us, school/student outreach, Our Team, Careers and Contact Us.
- Resources: Blog, FAQs, Success Stories, Events & Webinars and Student Resources.
- Conversion: Free Consultation, Apply Now, Enquiry Form, Partner With Us and Thank You.
- Legal: existing factual privacy notice, supplied education/work disclaimers, and Terms & Conditions and Refund & Cancellation routes awaiting approved policy text.

The header uses the seven requested navigation items and Apply Now. Admissions, Work & Earn Abroad and Digital Marketing have grouped dropdowns. The footer has the five requested columns plus legal links and the existing contact/social details. Previously published route names redirect permanently to the new paths.

## Content that needs actual records

- The brief gives nine blog topics, not article bodies. These are displayed as topics without fabricated articles or dead article links.
- Team and success-story pages render only complete, visible CMS records. Testimonials require the existing permission confirmation. No profiles, results or client quotes were invented.
- Careers and Events have honest empty states because no vacancy or event records were supplied. School outreach remains linked from Events.
- Terms & Conditions and Refund & Cancellation have contact guidance until the client supplies approved terms. They are marked noindex and omitted from the sitemap. The existing privacy notice describes the implemented data flow; it still needs client review before publication.
- Supported countries, institution affiliations and specific job availability were not supplied. The new public pages make no additional claims about them.
- Existing email, phone, office address and social profiles are retained where the brief has placeholders. Confirm these with the company before release.

## Forms and operational status

The shared form has Full Name, Mobile Number, Email Address, Service Interested In and an optional Your Requirements message. Service selection changes its prompt and source context without inserting extra fields or discarding typed text. Domestic MBBS enquiries retain their domestic source. Legacy service labels in incoming URLs remain supported.

The existing Firebase write, validation, honeypot, rules and notification integration are retained. The new Thank You route displays a receipt only after a saved enquiry has stored a recent reference in the current browser session. It is not indexed.

There is no Firebase configuration in this workspace. The interface therefore displays an email fallback and disables submission. Configuring the project and verifying a real authorised enquiry remains a release prerequisite; browser checks alone cannot verify live delivery.

The public copy and sitemap are code-managed under `src/content`. The existing CMS continues to supply contact information and approved profiles/testimonials. Adapting the admin editor to the new catalogue is intentionally deferred to the requested admin phase.

No DNS changes, live deployment or external messages are part of this implementation.

## Layout refinement — 2 December 2026

The public content catalogue, homepage copy, FAQs, blog topics and navigation data are unchanged. Shared layout refinements cover the full-width sticky header, grouped desktop dropdowns, collapsible mobile categories, current-page highlighting, parent breadcrumbs, service-page sections, balanced related-page cards, forms, FAQs and footer alignment.

Browser verification covered all 48 public pages at 1440, 768, 390 and 320 pixels, with enlarged text and the exact authored paragraphs checked. Additional menu checks covered 1181 pixels, short landscape screens, keyboard controls, mobile scroll restoration, reachable category links and active service highlighting. Form selection keeps dimensions and typed values stable. Source-file hashes confirm that the content and navigation catalogues were preserved.
