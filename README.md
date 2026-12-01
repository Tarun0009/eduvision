# EduVision

A Next.js website for education and career guidance, with a Firebase-backed content manager at `/admin`.

The blue-and-white layout uses a full-width photographic hero, floating navigation, service shortcuts, and image cards, with upGrad's website as a layout reference. Search and the Explore menu use the current CMS services, destinations, and courses/roles. The destination section switches between study and work options. Styles use Next.js's native global CSS pipeline, avoiding the custom CSS loader that served stale styles in development.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. The website runs with default content before Firebase is connected. `/admin` includes an explicitly labelled, unsaved editor demo in this mode; public enquiry submission is disabled and the configured contact email is shown instead.

## Client handover: everyday content changes

After the one-time setup below, the client can use `/admin` without editing code or deploying the website:

1. Sign in using the administrator account.
2. Open **Website content**, then choose a section.
3. Edit the fields, use **Add** for new items, arrows to reorder, **Remove** to delete, and **Show on website** to hide or show supported content.
4. Use **Save draft** to keep changes private. Use **Preview** to inspect the home page, study/work pages, or a new page.
5. Choose **Publish changes** to update the live website. Published content is read from Firestore and updates connected visitors automatically.

Editable content includes:

- Brand name, logo, announcement, navigation links, contact details, footer, and copyright. Leave the optional logo URL blank to use the supplied EduVision logo. The browser favicon uses the symbol from that supplied logo.
- Home headline, image, alternative text, buttons, service cards, destination introduction, approach steps, extra sections, and FAQs.
- Study/work page copy, destinations, courses or roles, universities or example roles, and steps.
- Enquiry heading, button, privacy note, success message, and enquiry options for new services.
- Additional pages with text, image, and button sections. Each page has a unique lowercase address, for example `scholarships`, available at `/page?slug=scholarships`. Turn on **Show on website** and publish it. Visible pages automatically appear in the footer; add their link to **Brand & navigation** to include them in the header or a service card.

For a new enquiry option, use a link such as `/?goal=Scholarship%20support#book`. Keep `Study abroad` and `Work abroad` in the enquiry options to retain automatic selection from those guides. If an option is removed, visitors are asked to choose another available option.

Images accept secure HTTPS links, bundled `/images/` paths, or JPG/PNG/WebP uploads up to 5 MB. Default home, service, and study/work photos are bundled locally so visitors do not depend on a stock-photo host. Service and pathway photos can be replaced in the editor; leave an image field blank to hide it. Enter descriptive alternative text. Uploaded images use unique filenames so existing published images are never overwritten. Removing an image from content does not delete its stored file, since a saved or published page may still reference it.

**Restore live content** replaces the current editor fields with the published version. It does not change the website or saved draft until you save/publish. Leaving with unsaved edits shows a warning. Concurrent saves from another administrator are detected rather than silently overwritten. Each list supports up to 50 items; the editor reports validation errors before saving.

**Enquiries** supports search, status filtering, status updates, CSV export of the filtered results, refresh, and confirmed permanent deletion. CSV values are escaped to prevent spreadsheet formulas from running.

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

## Access and storage

- `siteContent/published`: public document reads; admin writes only.
- `siteContent/draft`: admin reads/writes only. Drafts never appear on the public website.
- Content writes include an author UID, server timestamp, revision, and schema version. The editor validates the complete shape, text limits, links, images, duplicate destinations, and page addresses. Public rendering also validates stored content.
- `leads`: public users can create validated `new` enquiries. Only admins can read/delete them or update the status. Custom enquiry goals are bounded strings so clients can add services without editing rules.
- `site-media/*`: publicly readable images, created by admins only, with size/type restrictions. Overwrites and deletion are denied to preserve existing content references.

Published content loads in the browser after the bundled default HTML. This keeps publishing independent of builds; search engines that only read the initial HTML may see default content. Drafts and enquiries are never included in the public content document.

## Checks

```bash
npm run lint
npm run build
npm test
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

- `src/lib/site-content.ts`: content model, defaults, validation, URL safeguards.
- `src/components/ContentProvider.tsx`: published content subscription and preview isolation.
- `src/components/ContentEditor.tsx`: form-based CMS, uploads, drafts, publishing, conflict checks, and previews.
- `src/components/HomePage.tsx`, `PathwayPage.tsx`, `CustomPage.tsx`: public layouts.
- `src/app/admin/page.tsx`: authenticated CMS and enquiry workspace.
- `src/components/LeadForm.tsx`: contextual enquiry submission.
- `src/app/globals.css`: responsive typography, colours, spacing, focus states, and reduced-motion support.
- `firestore.rules`, `storage.rules`: database and media access rules.
