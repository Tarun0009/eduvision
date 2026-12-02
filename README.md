# EduVision

A Next.js website for education and career guidance, with a Firebase-backed content manager at `/admin`.

The blue-and-white layout uses a viewport-height photographic hero, compact floating navigation, country dropdowns, and image cards. Study/work menus use CMS destinations and courses/roles. Dedicated About, Domestic Study, and Digital Marketing pages explain the agency and its services. The hero has no search bar or repeated shortcut strip. Styles use Next.js's native global CSS pipeline.

The agency refresh preserves the home hero and first service-card section, and adds a digital marketing spotlight, a Domestic Study feature, an illustrated process, expanded FAQs, and a shared responsive contact section and footer. The header links to four services. The Domestic Study dropdown groups courses under six subject areas, using editable `india.focusAreas[].courses` data. Course links open `/domestic-study?area=...&course=...#find-your-fit`, select the relevant subject and course, and prefill the enquiry. The old `/study-in-india` address redirects permanently to `/domestic-study` while retaining query parameters. `/digital-marketing` has its own service breakdown, interactive focus areas, preparation guidance, and FAQs. `/privacy` explains the implemented enquiry data flow.

Design and content-structure references: [WebFX](https://www.webfx.com/digital-marketing/agency/usa/) for service breakdowns, [Shiksha](https://www.shiksha.com/) and [CollegeDekho](https://www.collegedekho.com/) for subject-and-course navigation. Copy and layouts were written for EduVision; no client logos, testimonials, results, or affiliations were borrowed. Image sources are recorded in `public/images/SOURCES.txt`.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. The website runs with default content before Firebase is connected. `/admin` includes an explicitly labelled, unsaved editor demo in this mode; public enquiry submission is disabled and the configured contact email is shown instead.

## Production domain

The intended public address is `https://eduvision.co.in`, configured in `src/lib/site-config.ts`. The homepage canonical URL and sitemap use this domain. Public navigation does not show an admin link; `/admin` remains available directly and has `noindex, nofollow` metadata.

For Vercel hosting, import the latest revision of `Tarun0009/eduvision` with the Next.js framework preset, the repository root as the root directory, and the default build settings. Configure the six Firebase variables from `.env.example` before deploying if the enquiry form and CMS need to work. Deploy the matching Firestore rules and notification function as described below.

After verifying the production deployment, add `eduvision.co.in` and `www.eduvision.co.in` in the Vercel project's domain settings, with `www` redirecting to the apex domain. Use the exact DNS values returned for that project at the domain's authoritative DNS provider. Registration is with GoDaddy; the DNS lookup on 1 December 2026 returned `nebula.dns-parking.com` and `aurora.dns-parking.com`, so confirm DNS management before editing records. Keep any existing email records when connecting the website. Neither DNS nor a hosting account is configured by changing these source files.

Vercel Hobby is limited to personal, non-commercial projects; choose an appropriate commercial plan for this client site. References: [Vercel custom domains](https://vercel.com/docs/domains/working-with-domains/add-a-domain) and [Vercel Hobby usage](https://vercel.com/docs/plans/hobby).

## Client handover: everyday content changes

After the one-time setup below, the client can use `/admin` without editing code or deploying the website:

1. Sign in using the administrator account.
2. Open **Website content**, then choose a section.
3. Edit the fields, use **Add** for new items, arrows to reorder, **Remove** to delete, and **Show on website** to hide or show supported content.
4. Use **Save draft** to keep changes private. Use **Preview** to inspect the home page, study/work pages, or a new page.
5. Choose **Publish changes** to update the live website. Published content is read from Firestore and updates connected visitors automatically.

Editable content includes:

- Brand name, logo, announcement, navigation links, contact details, footer, and copyright. Leave the optional logo URL blank to use the supplied EduVision logo. The browser favicon uses the symbol from that supplied logo.
- In **Brand & navigation**, enter **WhatsApp number (include country code)** to enable the small floating chat button. Add HTTPS profile URLs under **Social profile links** for the top bar. Instagram, Facebook, LinkedIn, and YouTube have matching icons; other labels use a website icon. Links can be added, reordered, hidden, or removed. Blank numbers and profile URLs stay hidden; no placeholder accounts are linked.
- Home headline, image, alternative text, buttons, service cards, destination introduction, approach steps, extra sections, and FAQs.
- Study/work page copy, destinations, courses or roles, universities or example roles, and steps.
- **About & team**: agency story, values, opening hours, office map, and advisor profiles. Profiles start hidden with blank details. Add a real name, role, biography, and optional photo/credentials before enabling **Show on website**. The address and phone come from **Brand & navigation**.
- **Domestic Study** and **Digital marketing**: dedicated page copy, audience, support cards, interactive focus areas (including editable courses for the Domestic Study dropdown), process, first-call checklist, fees/scope explanation, FAQs, images, and enquiry button. Their forms preselect the matching service. Home-page **Growth** and **India feature** settings control the new featured sections and their visibility.
- **Testimonials**: real quotes, names, course/destination/year or other context, optional photos, and original review links. Confirm permission and enable visibility to publish. Blank/unapproved examples are hidden, and publishing validation blocks incomplete visible entries. This checkbox records the administrator's confirmation; it does not independently verify a review.
- Enquiry heading, button, privacy note, success message, and enquiry options for new services.
- Additional pages with text, image, and button sections. Each page has a unique lowercase address, for example `scholarships`, available at `/page?slug=scholarships`. Turn on **Show on website** and publish it. Visible pages automatically appear in the footer; add their link to **Brand & navigation** to include them in the header or a service card.

For a new enquiry option, use a link such as `/?goal=Scholarship%20support#book`. Keep `Study abroad` and `Work abroad` in the enquiry options to retain automatic selection from those guides. If an option is removed, visitors are asked to choose another available option.

Images accept secure HTTPS links, bundled `/images/` paths, or JPG/PNG/WebP uploads up to 5 MB. Default home, service, and study/work photos are bundled locally so visitors do not depend on a stock-photo host. Service and pathway photos can be replaced in the editor; leave an image field blank to hide it. Enter descriptive alternative text. Uploaded images use unique filenames so existing published images are never overwritten. Removing an image from content does not delete its stored file, since a saved or published page may still reference it.

**Restore live content** replaces the current editor fields with the published version. It does not change the website or saved draft until you save/publish. Leaving with unsaved edits shows a warning. Concurrent saves from another administrator are detected rather than silently overwritten. Each list supports up to 50 items; the editor reports validation errors before saving.

**Enquiries** updates automatically and displays a banner when a new enquiry arrives while the manager is open. Search/filter enquiries, change status, assign an advisor, set a follow-up date (India), and save private notes through **Manage**. Follow-ups due and new enquiries are counted above the table. The enquiry reference, original source path, and email alert state appear in its detail panel. CSV export includes the current filtered results and escapes spreadsheet formulas. Deletion requires confirmation. Unsaved notes and content are retained when switching tabs, with a warning before leaving. The disconnected demo uses an explicitly fictional sample and never saves or sends messages.

The editor manages content within the supplied layouts. New application features, new layout types, initial account provisioning, and hosting settings still require the site manager. Page metadata is defined by Next.js route files; this is not an SEO metadata editor.

## One-time Firebase setup (site manager)

1. Create/select a Firebase project and register a web app.
2. Enable **Authentication > Email/Password**, create a **Cloud Firestore** database, and enable **Cloud Storage** for image uploads.
3. Copy `.env.example` to `.env.local` and fill in the web app settings from Firebase project settings. Also set them in the hosting environment before building. These are public Firebase web-app settings; never put service-account credentials in `NEXT_PUBLIC_*` variables.
4. Select the Firebase project and deploy the security rules:

   ```bash
   firebase use --add
   firebase deploy --only firestore:rules,storage
   ```

5. Create the client's account in Firebase Authentication. From a trusted environment with the Firebase Admin SDK configured, grant its UID the admin custom claim, preserving any existing claims:

   ```js
   import { initializeApp, applicationDefault } from "firebase-admin/app";
   import { getAuth } from "firebase-admin/auth";

   initializeApp({ credential: applicationDefault() });
   const auth = getAuth();
   const user = await auth.getUser("FIREBASE_AUTH_UID");
   await auth.setCustomUserClaims(user.uid, { ...user.customClaims, admin: true });
   ```

   Keep Admin SDK credentials out of the browser and this repository. Sign out and back in after assigning access. Add the deployed website domain to Firebase Authentication's authorised domains if needed.
6. Build/deploy the Next.js application with the Firebase settings. Sign in at `/admin`, review the default content and contact email, then **Publish changes** to initialise the published content document. A missing document uses the bundled defaults; unreadable or invalid stored content is not overwritten automatically by the editor.
7. Check one enquiry, one image upload, a saved draft, and a publication on the deployed site before client handover.

The site is not connected to a live Firebase project in this workspace. The initial setup and deployment above must be completed before persistent content management is available to the client.

Before launching this refresh, confirm the client's service scope and actual contact details in the content editor, review the privacy notice, and deploy the updated Firestore rules (which allow the `domestic-study` enquiry source). Older published documents gain course lists, rename the domestic service, and remove the retired trade marketing service from navigation and enquiry options while retaining edited copy. The next publication stores the migrated content. Existing enquiry records remain available to administrators.

## Access and storage

- `siteContent/published`: public document reads; admin writes only.
- `siteContent/draft`: admin reads/writes only. Drafts never appear on the public website.
- Content writes include an author UID, server timestamp, revision, and schema version. The editor validates the complete shape, text limits, links, images, duplicate destinations, and page addresses. Public rendering also validates stored content.
- `leads`: public users can create validated `new` enquiries and an optional source path. Only admins can read/delete them or update status, assignment, follow-up date, and private notes. Updates require author UID and server timestamp; visitor-supplied contact fields cannot be overwritten by those updates. Notification delivery fields are written only by the trusted server function. Custom enquiry goals are bounded strings so clients can add services without editing rules.
- `site-media/*`: publicly readable images, created by admins only, with size/type restrictions. Overwrites and deletion are denied to preserve existing content references.

Published content loads in the browser after the bundled default HTML. This keeps publishing independent of builds; search engines that only read the initial HTML may see default content. Drafts and enquiries are never included in the public content document.

## Enquiry email notifications (site manager)

The consultation form includes an optional message of up to 2,000 characters. Messages are saved with the enquiry, shown separately from internal advisor notes, included in CSV exports, and retained in plain-text email alerts. Publish the updated Firestore rules and notification function with the matching website build; older enquiries without a message remain supported.

The function in `functions/` sends one business-inbox alert after a new Firestore enquiry is created. It does not send marketing email or automatically email the visitor. The website confirms the saved enquiry and shows its reference even if email delivery later fails. The live admin list is independent of email delivery.

1. Complete the Firebase setup above, enable Cloud Functions deployment for the actual project, and verify a sender domain with Resend.
2. Run `npm --prefix functions install`. The deployment runtime is Node.js 22; local development supports Node.js 22 or later.
3. Copy `functions/.env.example` to `functions/.env.PROJECT_ID`. Replace `ENQUIRY_INBOX` with the actual business inbox and `ENQUIRY_SENDER` with a verified sender email address. The reserved example addresses are intentionally rejected by the function. Never use an arbitrary third-party address.
4. Store the provider key securely using `firebase functions:secrets:set RESEND_API_KEY --project PROJECT_ID`. Do not place the secret in public Firebase content or `NEXT_PUBLIC_*` variables.
5. Deploy `firebase deploy --only firestore:rules,functions:notifyNewEnquiry --project PROJECT_ID` after reviewing the project and recipients. Deploy the matching website build, then verify one authorised test enquiry end to end.

The function uses a stable idempotency key per enquiry, retries transient failures, records permanent failures, and stops automatic attempts after 23 hours to stay within Resend's 24-hour idempotency window. A recorded `sent` status means the email provider accepted the message, not proof that it reached the inbox. Provider status is visible to administrators. Deleted enquiries are not recreated by delivery updates.

`FUNCTIONS_EMULATOR=true` records `demo` without calling the email API. Notification unit tests mock every provider request. No real Firebase project, provider key, business inbox, or verified sender has been configured in this workspace; placeholder mode is not a live notification service.

Implementation references: [Firebase Firestore triggers](https://firebase.google.com/docs/functions/firestore-events), [Firebase secret configuration](https://firebase.google.com/docs/functions/config-env), and [Resend idempotency](https://resend.com/docs/dashboard/emails/idempotency-keys).

## Checks

```bash
npm run lint
npm run build
npm test
node functions/notification.test.mjs
```

The content tests cover newly added content, invalid records, unsafe links, empty destinations, duplicate page addresses, image descriptions, and enquiry field limits. On a restricted runner that blocks child process spawning, run `node tests/content.test.mjs` directly.

Firestore rule tests use a local demo project only and require Java 21+ plus the Firebase CLI:

```bash
firebase emulators:start --only firestore --project demo-eduvision
```

In another PowerShell terminal:

```powershell
$env:FIRESTORE_EMULATOR_HOST='127.0.0.1:8787'
npm run test:rules
```

If child process spawning is restricted, use `node tests/firestore.test.mjs`. The tests verify public published-content reads, private drafts, admin-only content writes, protected audit fields, public enquiry creation, and admin-only enquiry management. They skip when no emulator host is specified. Storage uploads additionally require a configured Storage bucket for end-to-end verification.

## Main files

```text
src/
  app/                         Routes, metadata, global foundations
  components/
    ui/                        Button, ButtonLink, FormField, SectionHeading
    layout/                    PublicPage shell, header, footer, logo, preloader
    navigation/                Shared dropdown behaviour and service menus
    media/                     SiteImage: responsive local images and fallbacks
    icons/                     Functional interface and social icons
    providers/                 Published content subscription and preview isolation
    sections/                  PageHero, PageNavigation, ProcessSection,
                               PreparationSection, contact, FAQ, testimonials
    ...                        Existing admin components
  features/
    home/
      HomePage.tsx             Homepage composition and section order
      components/              Hero, services, destinations, domestic study,
                               marketing, consultation approach
      home.module.css          Homepage layout and responsive states
      useHeaderMetrics.ts      Header/hero alignment
    pathways/
      PathwayPage.tsx          Study/work page composition
      PathwayPageFromQuery.tsx URL context for destinations and interests
      components/              Destination explorer and mobile selector
      usePathwaySelection.ts  Destination and subject/role selection
      pathway-copy.ts          Supporting preparation, FAQ and enquiry copy
      pathways.module.css     Scoped destination layouts
    services/
      ServicePage.tsx          Domestic study/marketing composition
      components/              SupportSection and FocusExplorer
      useServiceSelection.ts  Subject, course and business-priority selection
      service-config.ts       Labels, enquiry introductions and page settings
      services.module.css     Scoped service layouts
    about/
      AboutPage.tsx            Agency story and service navigation
      components/              Values, approved team profiles and office details
      about.module.css        Scoped agency layouts
    information/
      PrivacyPage.tsx          Privacy notice with contents navigation
      CustomPage.tsx           Published custom pages and unavailable state
      information.module.css  Readable document layouts
    enquiries/
      LeadForm.tsx             Shared form presentation
      useLeadForm.ts           Selection state, validation, Firestore submission
      LeadFormFromQuery.tsx    Validated URL context
      types.ts                 Shared enquiry context type
  lib/
    site-content.ts            Editable content, defaults and validation
    agency-content.ts         Service and agency content
    pathway-data.ts           Country and course information
    destination-images.ts    Country-to-photograph mapping and alt text
    image-assets.ts           Compatibility mapping for older JPEG URLs
    firebase.ts               Firebase connection
public/
  brand/                       Owner-supplied logo and WebP version
  images/                      Local WebP photography and source JPEGs
    destinations/              Country photography
    SOURCES.txt                Photography provenance
```

Routes should compose a feature rather than contain its UI logic. Add reusable
controls to `components/ui`, page-specific sections to the relevant feature,
and editable copy to the existing content model. Import shared components using
`@/components/...`; use relative imports within a feature. Avoid duplicating
button or field markup when an existing primitive fits.

Public page layouts and shared UI primitives use CSS Modules. `app/globals.css`
retains site foundations, admin styles and shared content sections;
`app/agency.css` holds shared navigation, contact and preloader rules. The footer
has its own `components/layout/SiteFooter.module.css` and a shared navigation
component in `components/layout/footer`.
Retired homepage and public service-page styles were removed.

The existing CMS content model still owns service descriptions, countries,
courses, agency copy and contact details. `pathways/pathway-copy.ts` and
`services/service-config.ts` hold the new supporting editorial copy and UI
labels. Published CMS content continues to take precedence over defaults;
changing a default does not overwrite an existing published edit.

Page selectors validate URL context against the available content. Updating a
country, course or service does not remount the enquiry form, so a visitor keeps
their typed name and message while comparing options. Mobile explorers use
labelled native selects; desktop options expose their selected state.

The admin UI remains in `ContentEditor.tsx`, `EnquiryManager.tsx`, and
`app/admin/page.tsx`; the public-page work changes only their shared import paths.
`firestore.rules` and `storage.rules` continue to enforce access permissions.

## Public website design and content

The homepage follows this sequence: purpose and consultation CTA, four service
choices, study/work destinations, domestic admissions, digital marketing,
consultation process, FAQs and the compact enquiry form. Education content is
grouped together; marketing has a distinct section for business visitors.

Study and work pages continue into destination exploration, preparation,
process and FAQs. Domestic study connects subjects and courses with admission
support. Marketing explains six services and lets visitors start from a business
priority. About introduces the approach, available services and office details;
the privacy notice uses a short contents menu and a comfortable reading width.

Reference research informed the structure, with original copy and layouts:

- [IDP counselling](https://www.idp.com/india/about-idp/study-abroad-counselling/): start with the visitor's goals and explain the support process.
- [AECC India](https://www.aeccglobal.com/in): organise exploration around destinations and courses.
- [Impression services](https://www.impressiondigital.com/digital-marketing/): make marketing capabilities easy to find and understand.
- [Hays career advice](https://www.hays.com.au/career-advice): organise career support around preparation and practical next steps.
- [Shiksha](https://www.shiksha.com/): connect subject exploration with courses, colleges and admission questions.
- [Study abroad design reference](https://dribbble.com/shots/26779391-Study-Abroad-Website-UI-UX-Design): clear hierarchy, photography and generous spacing. Pinterest was attempted but inaccessible during this review.

Navy retains the established identity; teal marks supporting links and section
labels. Buttons have clear hover/focus states; card movement is restrained and
disabled for reduced-motion preferences. Native inputs and FAQ disclosures
preserve keyboard behaviour. Switching enquiry services never adds fields.

The stock photographs illustrate students, work, and destinations; they are not
presented as client projects, partner campuses or actual customers. Replace them
with approved team, office and student photographs when available. Publish
testimonials, outcomes or partner logos only after receiving verified material
and permission; the existing consent checks remain in place.

All default photographs and the logo have WebP versions. The five original
photographs total 1,153,554 bytes; their WebP equivalents total 478,566 bytes
(58.5% smaller). Local images use Next.js responsive optimisation and explicit
`sizes`; the hero is eager/high-priority and below-fold photographs are lazy.
External CMS URLs retain direct loading, with no unrestricted optimisation
allowlist. Existing published JPEG paths resolve to their WebP equivalents.

Public-page review checklist: desktop/tablet/mobile layout and enlarged text,
destination switching, course/service links retaining selection, keyboard menus
and Escape, FAQ disclosures, section anchors, canonical URLs, form height and
input preservation, reduced motion, and image loading. Enquiry delivery requires
the Firebase configuration described above;
the unconfigured state offers an honest email fallback.
