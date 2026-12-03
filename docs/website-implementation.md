# Website brief implementation

The source is `website-content-brief.txt`, copied from the text attachment supplied by the client. The screenshots are visual references. Existing navy, teal and white styling and local WebP photography are retained.

## Content coverage

The public catalogue covers the following pages:

- Homepage: hero, about, three core services, why choose us, five-step process, school outreach and final consultation CTA, in the supplied order.
- About Us: supplied introduction, mission, vision, values and journey.
- Education: education overview; international admissions and four subpages; domestic admissions and three subpages; MBBS overview linking India and abroad.
- Work & Earn Abroad: overview, work abroad, study and work, international career counselling, application/documentation and visa guidance. The Job Opportunities link leads to the supplied Work Abroad guidance rather than unverified vacancies.
- Digital marketing: overview and all nine authored service pages. Online Reputation Management and Graphic Designing & Video Editing are included in the main service list and menu; no extra service descriptions were invented.
- Company and outreach: Why Choose Us, school/student outreach, Our Team, Careers and Contact Us.
- Resources: Blog, FAQs, Success Stories, Events & Webinars and Student Resources.
- Conversion: the consultation form on Contact Us, Apply Now, Enquiry Form, Partner With Us and Thank You.
- Legal: existing factual privacy notice, supplied education/work disclaimers, and Terms & Conditions and Refund & Cancellation routes awaiting approved policy text.

The header uses the seven requested navigation items and Book Consultation. Admissions, Work & Earn Abroad and Digital Marketing have grouped dropdowns. The footer has the five requested columns plus legal links and the existing contact/social details. Previously published route names redirect permanently to the new paths.

Book Consultation and Get Free Consultation links use `/contact-us#book`. The former `/free-consultation` page redirects permanently to that form, preserving incoming query parameters, and is excluded from the page catalogue and sitemap. Existing forms within the homepage and service pages remain available.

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

Firebase settings belong in the ignored local environment file and the hosting provider's environment settings. The form displays an email fallback and disables submission when configuration is missing. A configured default Firestore database, deployed security rules and a real authorised enquiry are required to verify live delivery; browser checks alone cannot verify it.

The homepage and service-page copy remain code-managed under `src/content`. The admin phase now provides enquiry management, article publishing and business settings. Contact information and approved profiles/testimonials continue to use the existing CMS schema. See [admin setup](admin-setup.md) and the [feature map](admin-architecture.md). The client-supplied marketing additions are maintained separately from the original brief.

No DNS changes, live deployment or external messages are part of this implementation.

## Layout refinement — 2 December 2026

The public content catalogue, homepage copy, FAQs, blog topics and navigation data are unchanged. Shared layout refinements cover the full-width sticky header, grouped desktop dropdowns, collapsible mobile categories, current-page highlighting, parent breadcrumbs, service-page sections, balanced related-page cards, forms, FAQs and footer alignment.

Browser verification covered all 48 public pages at 1440, 768, 390 and 320 pixels, with enlarged text and the exact authored paragraphs checked. Additional menu checks covered 1181 pixels, short landscape screens, keyboard controls, mobile scroll restoration, reachable category links and active service highlighting. Form selection keeps dimensions and typed values stable. Source-file hashes confirm that the content and navigation catalogues were preserved.

## Homepage and capsule navigation refinement

The header now sits inside a rounded, inset sticky capsule. Existing dropdown groups, keyboard controls and mobile categories are preserved. The homepage uses a full-width photographic hero with centered text, balanced headline and paragraph wrapping, and three aligned desktop actions. The actions stack on mobile. A uniform dark overlay keeps the text readable. Other sections retain consistent spacing, three horizontal desktop service cards, a contained process panel and a lighter final consultation section. The existing WebP photographs are cropped for their respective subjects. Decorative CTA arrows were removed.

Desktop dropdowns place their existing overview link and consultation action in a tinted side panel, alongside clearly separated service columns. Each dropdown now reuses its corresponding homepage WebP photograph: graduates for admissions, an office team for work abroad, and analytics for digital marketing. On mobile the photograph becomes a compact thumbnail beside the existing actions. Images load when their menu opens. Mobile categories use rounded accordions with an expanded-state surface. Menus retain every original label, URL and link order; no descriptions or additional services were introduced. Hover transfer, dismissal, keyboard focus, mobile selection and scroll restoration were checked, including open desktop menus at 200% text size.

`features/home/components/ServiceCard.tsx` and its Tailwind preset isolate the photo interaction. Hover and keyboard focus reveal the photograph across the card behind a dark text surface. The copy switches to high-contrast colours without fading, while text positions and card dimensions remain stable. Descriptions remain visible at rest and on touch devices; a single tap opens the service. Reduced-motion preferences disable the zoom and transitions. Hero buttons and dropdown overview links use subtle colour changes without text movement or sudden underlining.

Reference research covered [Study Group's image-led education offerings](https://www.studygroup.com/) and [Impression's service grouping](https://www.impressiondigital.com/). These informed the presentation only. No reference copy, claims, sections or assets were added. The homepage content source hash is unchanged, and browser checks confirmed all 49 authored text entries and seven sections remain.

Verification: lint, all 17 existing tests and production build passed. Homepage browser checks covered 320, 390, 768, 820, 1024, 1181 and 1440 pixels, including 200% text, sticky positioning, dropdown containment, keyboard focus, touch navigation and reduced motion. Shared navigation checks on inner pages also passed. This refinement is local; publishing and DNS were not changed.

The footer uses tighter section padding, smaller gaps between links and a shared legal/copyright row on wide screens. All contact details, descriptions, social profiles, navigation and legal links remain. At 1440 pixels the measured footer height decreased from 870 to 579 pixels; at 390 pixels it decreased from 1696 to 1356 pixels. Exact text/link comparisons and enlarged-text checks passed at 1440, 768, 390 and 320 pixels. Mobile and touch footer links retain at least 40-pixel target heights.

## Public-page layout refinement

Shared templates extend the presentation to the full public catalogue. Breadcrumbs sit above both hero columns; text-only introductions pair headings with their existing descriptions on wide screens. The existing WebP photographs use centralised focal points so people remain visible in landscape crops. Content headings align with readable body columns, service lists sit inside a single quiet surface, and related-page cards retain steady text on hover. FAQs, contact details, resource topics, empty states and the privacy notice share the same spacing and corner treatments. Consultation panels combine a navy introduction with a light form area, without an outer form frame or changes to the five fixed fields.

Presentation references included [Study Group](https://www.studygroup.com/) and [Impression's digital marketing service page](https://www.impressiondigital.com/digital-marketing/). No reference wording, claims or additional website content was introduced. All 48 public pages were compared against a pre-edit record: exact visible wording, link labels and destinations, link order, form labels and image descriptions remain unchanged, excluding decorative CTA arrows. Every source file under `src/content` retains its original hash.

Browser checks covered all 48 pages at 1440, 1024, 768, 390 and 320 pixels, with no horizontal overflow or clipped text, plus 200% text sizing. Interaction checks confirmed service-card photo reveals and stable text positions, keyboard focus, reduced motion, one-tap mobile navigation, menu dismissal, unchanged form dimensions and drafts, FAQ disclosures, receipt states and legacy redirects. Loaded images and footer navigation were checked on representative desktop and mobile pages with the development toolbar excluded. All 17 existing tests passed. These changes are local; hosting, DNS and admin functionality are unchanged. Online submission still depends on configuring Firebase.

## Slug-page presentation

The catch-all public routes use framed photographic heroes with stronger display typography, consistent image insets and breadcrumbs above the frame. Text-only pages retain a quieter heading layout. Hero styling lives directly in `components/sections/PageHero.tsx` as Tailwind classes. On service pages, the existing supporting paragraphs sit alongside the service heading and list on desktop, then return to a single reading column on mobile. These classes live in `features/website/components/PageContent.tsx`. Related-page cards use pale surfaces, larger headings and colour-only hover feedback. The homepage and its service-card reveal were preserved during this refinement.

Design research included [ViiVue's Koru education-consultancy case study](https://www.viivue.com/case-studies/education-consultant-website-koru-education-case-study/), [Study Group's direct-admission page](https://students.studygroup.com/study-options/direct-admit) and [Impression's SEO service page](https://www.impressiondigital.com/seo/). The references informed layout and content hierarchy only. Original wording, images, image descriptions, CTA labels, destinations and form fields remain intact. A comparison of all 48 public pages confirmed unchanged content-file hashes, visible copy and link order at five viewport widths and enlarged text. All 17 existing tests and the production build passed.
