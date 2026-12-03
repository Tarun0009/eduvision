# Jobs abroad: setup and handover

## Sample content

Without Firebase configuration, six preview vacancies illustrate the UAE, Germany, United Kingdom, Canada, Australia and Ireland. Edit `src/features/jobs/sample-jobs.ts` to change these samples. Public cards intentionally omit sample badges, placeholder employer names and empty fields. They are never seeded into Firebase; their detail pages are excluded from indexing and the sitemap.

A sample application stores form text and file metadata in this tab's session storage. The PDF itself is neither saved nor uploaded. Use fictional applicant details. In local development (`npm run dev`), open `/admin`, select **Preview admin panel**, and visit **Job applications** in the same tab to review a sample submission and try status updates. Admin preview is disabled in production builds. Closing the tab clears the sample records.

Admin preview vacancy changes are isolated from the public samples. With Firebase connected, public pages read only published Firebase records; an empty database displays an empty state, never fake live jobs.

## Connect Firebase

1. Complete `docs/admin-setup.md`: environment configuration, administrator access and business setup.
2. Enable **Anonymous** authentication for applicants, alongside Email/Password for administrators. Add deployed domains to authorised domains. The application uses the browser's authenticated identity to protect applicant records. See [Firebase anonymous authentication](https://firebase.google.com/docs/auth/web/anonymous-auth).
3. Provision Cloud Storage. Deploy rules and indexes to the intended project: `firebase deploy --only firestore:rules,firestore:indexes,storage --project YOUR_PROJECT_ID`. Wait for indexes to build before testing country and featured listings.
4. Configure Storage CORS for authenticated browser downloads. Copy `docs/storage-cors.example.json`, replace origins with actual production/preview origins, then run `gcloud storage buckets update gs://YOUR_BUCKET --cors-file=YOUR_FILE`. See [Firebase SDK downloads and CORS](https://firebase.google.com/docs/storage/web/download-files#cors_configuration).
5. Publish a verified vacancy and test applying from a separate ordinary browser profile. Confirm the admin can download its PDF, update its status and save private notes. Delete the test application afterwards.

Applicants receive a reference that helps staff locate their record but does not grant access. Application statuses and reviews are managed in the admin panel; there is no public application-status page.

## Managing vacancies and applications

- `/admin/jobs`: create a vacancy, choose its country, save a private draft, preview, verify details and publish. The URL is fixed after the first save. Feature selected vacancies on the homepage. Revision checks prevent overwriting another editor's changes.
- Closing dates use 23:59:59 India time. Closing a vacancy removes its public record while retaining its draft and existing applications. Deleting a draft does not delete applications.
- `/admin/applications`: search/filter loaded records, review applicants, download private PDFs, update statuses, assign an advisor and save private notes. More records can be loaded explicitly. Existing `statusMessage` values remain stored for compatibility but are no longer editable or displayed on the website.
- PDFs are limited to 5 MB. Client checks inspect the PDF header; this is not malware scanning. Downloads use authenticated SDK access instead of public download URLs.
- One application per browser identity and vacancy uses a deterministic identifier. Retries return the existing reference. A different browser creates a separate identity.
- **Delete application** removes the résumé, record and private notes with confirmation. If storage deletion fails, the record remains for retry. Interrupted uploads may leave private unreferenced files; review them during retention maintenance.
- The existing enquiry email function handles **consultation enquiries only**. Job applications do not send email notifications.
- Agree a retention period with the business. This version has no automatic retention purge or cross-device recovery.

Domestic study and digital marketing retain the existing consultation form. Jobs add a separate section; authored homepage/service copy stays unchanged.

## Component map

| Area                                      | Location                                                           |
| ----------------------------------------- | ------------------------------------------------------------------ |
| Thin routes                               | `src/app/jobs`, `src/app/admin/jobs`, `src/app/admin/applications` |
| Models, validation, countries and samples | `src/features/jobs/{types,validation,countries,sample-jobs}.ts`    |
| Country cards, listings and details       | `src/features/jobs/components/`                                    |
| Form, submission and local samples        | `src/features/jobs/applications/`                                  |
| Vacancy editing and application review    | `src/features/jobs/admin/`                                         |
| Shared publication transactions           | `src/lib/cms/repository.ts`                                        |
| Server reads and sitemap                  | `src/lib/cms/public-jobs.ts`, `src/app/sitemap.ts`                 |
| Access rules and indexes                  | `firestore.rules`, `storage.rules`, `firestore.indexes.json`       |

## Verification and reference

`npm test` covers validation, date boundaries, PDF checks and authored content preservation. With Java 21, run `firebase emulators:exec --only firestore,storage --project demo-eduvision "npm run test:rules"` to test publication revisions, application ownership, private notes and PDF access. This uses a demo project, not production.

Destination browsing and grouped cards were informed by [upGrad Study Abroad](https://www.upgrad.com/study-abroad/). Existing local WebP photos are reused; provenance remains in `public/images/SOURCES.txt`.
