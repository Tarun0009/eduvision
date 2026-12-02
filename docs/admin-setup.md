# Admin setup

The admin workspace is available at `/admin`. There is no public admin navigation link. It manages enquiries, articles and business information; homepage and service-page text remain in `src/content/`.

## Preview before connecting

With Firebase unconfigured, choose **Preview admin panel**. Preview records use this browser tab's session storage. Publishing here is a simulation and never changes the public website. Reloading requires entering preview again; closing the tab clears its records. Uploaded files and real enquiries are unavailable in preview.

## Connect Firebase

1. Register a Firebase web app. Enable Email/Password Authentication, create the default Firestore database and enable Storage.
2. Copy `.env.example` to `.env.local`. Fill in all six `NEXT_PUBLIC_FIREBASE_*` web settings. Set the same values in Vercel before rebuilding. These settings are public web configuration; never place service-account keys in public variables or source control.
3. Add `eduvision.co.in`, the chosen `www` hostname and your preview host to Authentication's authorised domains as needed.
4. Deploy this repository's `firestore.rules` and `storage.rules` to the selected project: `firebase deploy --only firestore:rules,storage --project YOUR_PROJECT_ID`. Do not use open/test-mode rules. Default single-field indexes support the existing queries; no composite index is required.
5. Create the administrator's user in Firebase Authentication. From a trusted server environment with Firebase Admin SDK credentials, grant that UID the `admin: true` custom claim, preserving other claims. The existing README includes the code. Sign out and back in after assigning the claim. Account creation is deliberately outside the public site.
6. Rebuild/redeploy, sign in at `/admin`, review **Website settings**, then choose **Publish settings**. Until published settings exist, the website uses its supplied defaults. The editor refuses unreadable records instead of replacing them.
7. Check a real enquiry, draft save, article publication, unpublication, image upload and password reset before handover. Configure the existing enquiry email function separately if email alerts are required; saving an enquiry does not depend on those alerts.

Firebase configuration alone does not grant administrator access. The account claim and deployed rules are also required. Live authentication, delivery and Storage uploads need verification against the client's project after connection.

## Publishing workflow

- **Blog posts:** create an article, save a private draft, preview, then publish. Publishing updates both the draft and public record atomically. Saving later edits only changes the draft. Unpublish removes the public record and retains the draft. Deleting an unpublished draft requires confirmation.
- **Article URLs:** locked after the first save to preserve links. Choose the slug before saving. Search title/description are optional and fall back to the title/summary. Articles use plain text blocks, avoiding executable HTML.
- **Website settings:** save privately or publish contact details, social links, team profiles and consented testimonials. These controls preserve the rest of the existing content document.
- **Enquiries:** search loaded records, change status, assign an advisor, add internal notes and follow-up dates, or export the filtered loaded results. Notes do not send messages. Exported files contain personal data and should be handled as business records.
- **Images:** JPEG, PNG and WebP up to 5 MB. Uploads are resized to at most 1600 pixels and encoded as WebP with unique filenames. Removing a reference does not delete shared stored images. Give each article/profile image descriptive alternative text.

Edits use transactions and revision checks. If a record changed elsewhere, reload it and reapply your edits rather than overwriting another administrator's work. Navigation inside the workspace warns about unsaved changes; browser refresh/close also warns. Browser history navigation can leave an editor, so save before using Back.

Public article reads use the [Firestore REST API](https://firebase.google.com/docs/firestore/use-rest-api) under public-read rules, with [paginated document listing](https://firebase.google.com/docs/firestore/reference/rest/v1/projects.databases.documents/list). No service-account key is required for the public blog. Pages read current published records without a persistent Next.js cache. If Firebase API keys are restricted, allow the services required by the browser SDK; public server reads do not send an API key.
