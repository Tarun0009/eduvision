# Eduvision Enterprises Pvt. Ltd.

A Next.js website covering education admissions, work and study-work guidance, and digital marketing. The supplied text in [docs/website-content-brief.txt](docs/website-content-brief.txt) is the source of truth for the public website. Screenshots inform the visual arrangement only.

The homepage has the seven requested sections. The site includes the 30 authored pages and 17 supporting sitemap pages, with shared navigation, footer, page layouts, buttons and enquiry controls. Read [the implementation notes](docs/website-implementation.md) for content coverage and remaining client data.

## Run locally

Styling uses Tailwind utilities throughout the public website and admin. See [the Tailwind component and styling guide](docs/tailwind-styling.md).

```bash
npm install
npm run dev
```

Open http://localhost:3000. Firebase is not configured in this workspace: enquiry submission is disabled and offers the configured email address as a fallback. The existing /admin demo is available directly, but has no public navigation link and is not indexed.

## Content ownership and maintenance

- src/content/homepage.ts contains the seven homepage sections and footer description.
- src/content/website-pages.json contains the supplied page copy and SEO titles.
- src/content/page-catalog.ts defines supporting sitemap pages and their relationships.
- src/content/navigation.ts defines the requested header, dropdowns and five footer columns.
- src/content/website-faqs.json and blog-topics.json contain the supplied FAQs and proposed article topics.
- Contact details, social links, logo, opening hours, approved team profiles and consented testimonials continue to use the existing validated CMS data.

Homepage and service-page text, public navigation and service choices remain code-managed. The client-requested marketing additions live in `src/content/marketing-additions.ts`, keeping the original supplied brief intact.

The admin workspace now contains Overview, Enquiries, Blog posts and Website settings. It manages articles and business information, without page-building controls. Blog drafts are private; publication updates the public listing, article route and sitemap. Settings cover contact details, social links, logo, team and consented testimonials. Shared controls, feature modules and transaction repositories keep the code separate by responsibility. Read [the setup guide](docs/admin-setup.md) and [feature map](docs/admin-architecture.md).

## Domain and deployment

Jobs abroad adds country browsing, homepage vacancy cards and a separate résumé application form. `/admin/jobs` manages vacancies; `/admin/applications` manages applicants and private reviews. There is no public tracking page. Preview vacancies appear until Firebase is configured, with no sample badges on cards. Read [jobs setup and the component map](docs/jobs-setup.md) before enabling live applications.

The canonical public address is https://eduvision.co.in, defined in src/lib/site-config.ts. Page metadata and the sitemap use this address. The new routes permanently redirect the previous /about, /study-abroad, /domestic-study, /study-in-india, /work-abroad, /digital-marketing and /privacy addresses to their corresponding routes in the supplied sitemap.

This implementation changes repository files only; it does not change DNS or publish a deployment. The existing Vercel project can build the repository with its Next.js preset. Set the Firebase environment values from .env.example before building to enable enquiry delivery, then deploy the matching rules and notification function below. Domain settings remain separate from source changes.

## One-time Firebase setup (site manager)

1. Create/select a Firebase project and register a web app.
2. Enable **Authentication > Email/Password** for administrators and **Anonymous** for job applicants, create a **Cloud Firestore** database, and enable **Cloud Storage** for images and private résumés. Follow [the complete setup guide](docs/admin-setup.md) for billing, domains and Storage CORS.
3. Copy `.env.example` to `.env.local` and fill in the web app settings from Firebase project settings. Also set them in the hosting environment before building. These are public Firebase web-app settings; never put service-account credentials in `NEXT_PUBLIC_*` variables.
4. Select the Firebase project and deploy the security rules:

   ```bash
   firebase login
   firebase deploy --only "firestore:rules,firestore:indexes,storage" --project YOUR_PROJECT_ID
   ```

5. Create the client's Email/Password account in Firebase Authentication. From a trusted terminal with Admin SDK credentials configured as described in [admin setup](docs/admin-setup.md), grant its UID the admin claim while preserving existing claims:

   ```powershell
   npm --prefix functions run admin:access -- --project YOUR_PROJECT_ID --uid FIREBASE_AUTH_UID --grant
   ```

   Keep Admin SDK credentials out of the browser and this repository. Sign out and back in after assigning access. Add the deployed website domain to Firebase Authentication's authorised domains if needed.

6. Build/deploy the Next.js application with the Firebase settings. Sign in at `/admin`, review Website settings and contact details, then **Publish settings** to initialise the published content document. A missing document uses the bundled defaults; unreadable or invalid stored content is not overwritten automatically by the editor.
7. Check one enquiry, one image upload, a saved draft, and a publication on the deployed site before client handover.

The initial setup and deployment above must be completed before persistent content management is available to the client. Admin preview is available only in local development with Firebase unconfigured; production builds require configuration and an authorised account.

Before publishing, verify the contact information, review the existing privacy notice, and supply the missing company and policy records described in docs/website-implementation.md. Existing enquiry records and storage rules remain compatible with the new service labels.

## Access and storage

- `siteContent/published`: public document reads; admin writes only.
- `siteContent/draft`: admin reads/writes only. Drafts never appear on the public website.
- Content writes include an author UID, server timestamp, revision, and schema version. The editor validates the complete shape, text limits, links, images, duplicate destinations, and page addresses. Public rendering also validates stored content.
- `leads`: public users can create validated `new` enquiries and an optional source path. Only admins can read/delete them or update status, assignment, follow-up date, and private notes. Updates require author UID and server timestamp; visitor-supplied contact fields cannot be overwritten by those updates. Notification delivery fields are written only by the trusted server function. Custom enquiry goals are bounded strings so clients can add services without editing rules.
- `site-media/*`: publicly readable images, created by admins only, with size/type restrictions. Overwrites and deletion are denied to preserve existing content references.

Contact information, approved profiles and testimonials load from the existing CMS in the browser. The new public page copy is statically rendered from src/content and requires a build to change. Drafts and enquiries are never included in the public content document.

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

Tests cover content validation, unsafe links, image descriptions, enquiry field limits, and fidelity to the supplied website brief. On a restricted runner that blocks child process spawning, run each test file directly with Node.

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

## Folder structure

```text
src/
  app/
    page.tsx                     Homepage route and canonical metadata
    [...slug]/page.tsx            Catalogue routes, metadata, static params, 404
    sitemap.ts                   Public indexable pages
    admin/                       Overview, enquiries, article editor, jobs and settings routes
    blog/                        Public article listing and dynamic article routes
    jobs/                        Public jobs abroad catalogue, country pages and application routes
    api/blog/                    Paginated published article feed
  content/                       Supplied copy, page catalogue and navigation
  components/
    ui/                          Shared Button, ButtonLink, FormField, headings
    layout/                      PublicPage, BrandLogo, preloader, WhatsApp button
      header/                    SiteHeader, WebsiteMenu dropdowns/accordions and hook
      footer/                    SiteFooter and FooterNavigation
    media/                       Responsive local photography and fallbacks (SiteImage)
    providers/                   Validated published CMS content (ContentProvider)
    sections/                    Shared PageHero and Testimonials
  features/
    home/                        Seven-section homepage and Tailwind utility presets
      components/ServiceCard.tsx  Reusable service card with its own Tailwind preset
    website/                     Shared brief pages, PrivacyPolicy, CustomPage and page lists
      components/                Content sections, contact details, team and approved profiles
    enquiries/                   Consultation section, LeadForm, ThankYou and enquiry admin
      components/                EnquirySection, LeadForm, LeadFormFromQuery, ThankYou
      hooks/                     useLeadForm state, validation and Firestore submission
      admin/                     Enquiry list, details, export and follow-up management
    blog/                        Article model, validation, public reads, editors and reading UI
      api/                       Server-side published article reader
      components/                BlogFeed, ArticleView, ArticleContent
      admin/                     BlogList, BlogEditor, BlockEditor
    jobs/                        Overseas jobs catalogue, applications, validation and admin
      api/                       Server-side published job reader
      hooks/                     usePublishedJobs subscription hook
      components/                JobsSection, JobCatalogue, JobCard, JobDetails, CountryCards
      applications/              ApplicationForm, submission and preview store
      admin/                     JobsManager, JobEditor, ApplicationsManager, ApplicationReview
    admin/                       Access, dashboard overview, business settings, shared admin controls
    legacy/                      Isolated views for permanently redirected legacy routes
  lib/                           CMS repository, Firebase, site config, slug and image helpers
    cms/                         Transaction repository, REST decoder, preview storage and types
docs/
  website-content-brief.txt       Original supplied text
  website-implementation.md      Coverage and handover notes
public/
  brand/                         Owner-supplied logo with WebP version
  images/                        Local WebP photography and provenance
tests/
  content.test.mjs               Existing CMS validation coverage
  website-brief.test.mjs         Authored text and URL fidelity
```

Routes compose reusable features. Put common controls in components/ui and public copy in src/content. Tailwind classes live directly in each component or page; app/layout.tsx imports Tailwind's package and supplies root defaults. There are no project CSS files or separate style presets. Read the installed Next.js guides in node_modules/next/dist/docs before changing framework APIs, as required by AGENTS.md.

## Interaction and image behaviour

The rounded sticky header sits inside an inset capsule. Desktop dropdowns separate the existing overview actions from the service columns, highlight the current service and support Tab, arrow keys, Home/End and Escape. The mobile menu uses rounded category accordions, stays scrollable on short screens, and restores page scrolling when dismissed. Inner service pages link back to their parent through breadcrumbs.

The homepage service cards form a horizontal row on desktop and stack below 801 pixels. Hover and keyboard focus reveal the photograph across the card behind a dark text surface. Text positions and card dimensions stay stable, and text colours change immediately to retain contrast. Descriptions remain visible on touchscreens, and one tap opens the linked service. The hero centers its headline, paragraphs and three actions over the existing background photograph. The supplied homepage copy remains in src/content/homepage.ts.

The enquiry form keeps the same five fields for every service; only the service context and requirements prompt change. Updating the service or query context preserves the visitor's typed details. The source category distinguishes domestic and international MBBS enquiries.

Successful Firestore writes produce a reference and navigate to /thank-you. Direct visits, malformed receipts and expired receipts do not claim a submission succeeded. No real enquiry is sent while Firebase is unconfigured. The email notification function is separate from saving the lead.

Default photography and the logo use existing local WebP assets, responsive sizes and below-fold lazy loading. Image sources remain in public/images/SOURCES.txt. Photographs illustrate services and are not presented as client results or partner institutions. Hover effects respect reduced-motion preferences.

Shared public-page layouts live in components/sections/PageHero and features/website, with consultation and policy layouts in their respective feature folders. PageHero contains its Tailwind classes for framed photographic introductions and text-only headings. Breadcrumbs occupy their own row and image crops use lib/image-assets. The PageContent component aligns the existing supporting paragraphs beside a clear services list on desktop; it stacks in reading order on mobile. Related-page cards and FAQs share consistent spacing. The consultation panel has no outer form frame and keeps the same fields for every service.

Public review should cover desktop/tablet/mobile widths, enlarged text, dropdown keyboard behaviour, service context, form dimensions and retained drafts, FAQ disclosures, redirects, canonical metadata, images and internal links. Live enquiry delivery requires a configured Firebase project and an authorised end-to-end submission before release.
