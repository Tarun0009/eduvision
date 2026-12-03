# Admin setup

The admin workspace is available at `/admin`. There is no public admin navigation link. It manages enquiries, articles, vacancies, job applications and business information; homepage and service-page text remain in `src/content/`.

## Preview before connecting

Run `npm run dev` with Firebase unconfigured, then choose **Preview admin panel**. Preview records use this browser tab's session storage. Publishing here is a simulation and never changes the public website. Reloading requires entering preview again; closing the tab clears its records. Uploaded files and real enquiries are unavailable in preview. Production builds never allow admin preview; without configuration they show an unavailable sign-in screen.

## Connect Firebase

1. Create/select a project in the [Firebase Console](https://console.firebase.google.com/). Register a **Web app** under **Project settings > General > Your apps**. The Next.js site can stay on Vercel; Firebase Hosting is not required.
2. Under **Authentication > Sign-in method**, enable **Email/Password** for administrators and **Anonymous** for job applicants. Create a **Cloud Firestore** database with the default database ID in production mode. Enable **Storage** for blog images and private résumés. Firebase currently requires the [Blaze plan for Cloud Storage](https://firebase.google.com/docs/storage/web/start); review billing before enabling it.
3. Fill in `.env.local` using the web app configuration. If the file does not exist, copy `.env.example` first; do not overwrite existing values. Set the same six values in **Vercel > Project > Settings > Environment Variables**, for each environment that should use this project. Keep local and Vercel values pointed at the same intended project. Restart local development after editing; Vercel requires a new build because public settings are bundled at build time.

   | Web app configuration | Environment variable                       |
   | --------------------- | ------------------------------------------ |
   | `apiKey`              | `NEXT_PUBLIC_FIREBASE_API_KEY`             |
   | `authDomain`          | `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`         |
   | `projectId`           | `NEXT_PUBLIC_FIREBASE_PROJECT_ID`          |
   | `storageBucket`       | `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`      |
   | `messagingSenderId`   | `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` |
   | `appId`               | `NEXT_PUBLIC_FIREBASE_APP_ID`              |

   Copy the actual Storage bucket name; do not assume its suffix. `measurementId` is not required. These are [public web settings](https://firebase.google.com/docs/projects/api-keys); authorisation comes from authentication and security rules. Service-account private keys never belong in these variables, the browser bundle or source control.

4. Under **Authentication > Settings > Authorised domains**, add `eduvision.co.in`, `www.eduvision.co.in` if used, your Vercel hostname and `localhost` for local testing. Deploy rules and the job-listing indexes from the repository root:

   ```powershell
   firebase login
   firebase deploy --only "firestore:rules,firestore:indexes,storage" --project YOUR_PROJECT_ID
   ```

   Wait for the country/featured job indexes to finish building. Do not use open/test-mode rules. Configure authenticated résumé-download CORS using [the jobs setup guide](jobs-setup.md).

5. Under **Authentication > Users > Add user**, create the client's administrator Email/Password account. Copy its **UID**, then grant the admin claim using the trusted setup command below. Creating a user alone does not grant access. Sign out and back in after granting the claim.
6. Rebuild/redeploy, sign in at `/admin`, review **Website settings**, then choose **Publish settings**. Until published settings exist, the website uses its supplied defaults. The editor refuses unreadable records instead of replacing them.
7. Check a real enquiry, draft save, article publication, unpublication, image upload and password reset before handover. Publish a verified job and test its separate application form, private PDF and admin status update. Remove test records after checking. Configure the existing enquiry email function separately if email alerts are required; saving an enquiry does not depend on those alerts. Jobs do not send email notifications.

Firebase configuration alone does not grant administrator access. The account claim and deployed rules are also required. Live authentication, delivery and Storage uploads need verification against the client's project after connection.

## Grant or revoke administrator access

`functions/scripts/admin-access.mjs` runs only from a trusted developer terminal. It uses the existing Admin SDK dependency in `functions/`, requires an explicit project and UID, preserves unrelated claims and refuses to grant access to anonymous/disabled accounts. There is no public endpoint that grants roles.

Install the tool dependencies if needed:

```powershell
npm ci --prefix functions
```

Use an [Admin SDK Application Default Credential](https://firebase.google.com/docs/admin/setup) with Firebase Authentication administration permission on the selected project. For a local service-account JSON, keep the file outside the repository and point to it in this terminal only:

```powershell
$env:GOOGLE_APPLICATION_CREDENTIALS = 'C:\secure\eduvision-service-account.json'
npm --prefix functions run admin:access -- --project YOUR_PROJECT_ID --uid FIREBASE_AUTH_UID --grant
Remove-Item Env:GOOGLE_APPLICATION_CREDENTIALS
```

`firebase login` authenticates the deployment CLI; it does not automatically provide Admin SDK credentials. Do not paste the service-account JSON or an administrator password into chat. The deployed Next.js website does not need this private key with the current direct-Firebase architecture.

To remove administrator access, run the same command with `--revoke` instead of `--grant`. It removes only the admin claim and revokes refresh tokens. Existing ID tokens may still be accepted by rules until they expire, up to one hour; this is not immediate session invalidation. See [Firebase custom claims](https://firebase.google.com/docs/auth/admin/custom-claims).

## How the admin route is protected

- Every `/admin/*` page uses the shared `AdminProvider`. Firebase Auth signs in the user; `useAdminAuth` verifies that the ID token contains the boolean `admin: true` claim before rendering the workspace. Other users see the sign-in or access-restricted screen.
- Firestore and Storage independently check this claim on protected reads/writes. Editing browser state or opening a deep URL cannot grant access to drafts, enquiries, private applicant notes or publishing operations.
- Public users can read published business content, posts, vacancies and site images. Visitors can create validated enquiries. Authenticated applicants can submit their own applications and PDFs; they cannot edit admin status or private notes. There is no public application-tracking page.
- Admin routes currently render a public sign-in shell and load protected data through the Firebase browser SDK. They do not depend on an HTTP redirect for data security. Any future server action, route handler or server-rendered admin data must separately verify a Firebase ID token/session and the admin claim before accessing private data; a layout guard alone is insufficient.
- Hidden navigation and `noindex` prevent accidental discovery/indexing; they are not authorisation controls.

## Connection troubleshooting

- **Sign-in unavailable:** one or more of the six web settings is missing. Check the target Vercel environment and rebuild.
- **Access restricted:** the account exists but its current token lacks `admin: true`. Check the UID/project and sign out/in after granting access.
- **Permission denied:** verify the same project is used by the web configuration, assigned account and deployed rules. Do not loosen rules to resolve a missing claim.
- **Jobs query needs an index:** deploy `firestore.indexes.json` and wait for the indexes to become ready.
- **PDF upload/download fails:** check Storage provisioning, bucket configuration, Anonymous Auth and the CORS setup in `docs/jobs-setup.md`.

## Publishing workflow

- **Blog posts:** create an article, save a private draft, preview, then publish. Publishing updates both the draft and public record atomically. Saving later edits only changes the draft. Unpublish removes the public record and retains the draft. Deleting an unpublished draft requires confirmation.
- **Article URLs:** locked after the first save to preserve links. Choose the slug before saving. Search title/description are optional and fall back to the title/summary. Articles use plain text blocks, avoiding executable HTML.
- **Website settings:** save privately or publish contact details, social links, team profiles and consented testimonials. These controls preserve the rest of the existing content document.
- **Enquiries:** search loaded records, change status, assign an advisor, add internal notes and follow-up dates, or export the filtered loaded results. Notes do not send messages. Exported files contain personal data and should be handled as business records.
- **Images:** JPEG, PNG and WebP up to 5 MB. Uploads are resized to at most 1600 pixels and encoded as WebP with unique filenames. Removing a reference does not delete shared stored images. Give each article/profile image descriptive alternative text.

Edits use transactions and revision checks. If a record changed elsewhere, reload it and reapply your edits rather than overwriting another administrator's work. Navigation inside the workspace warns about unsaved changes; browser refresh/close also warns. Browser history navigation can leave an editor, so save before using Back.

Public article reads use the [Firestore REST API](https://firebase.google.com/docs/firestore/use-rest-api) under public-read rules, with [paginated document listing](https://firebase.google.com/docs/firestore/reference/rest/v1/projects.databases.documents/list). No service-account key is required for the public blog. Pages read current published records without a persistent Next.js cache. If Firebase API keys are restricted, allow the services required by the browser SDK; public server reads do not send an API key.
