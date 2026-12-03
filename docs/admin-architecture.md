# Admin and blog feature map

| Patch               | Responsibility                                                         | Main files                                                            |
| ------------------- | ---------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Access and shell    | Claim checks, sign-in/reset, workspace navigation, preview mode        | `src/features/admin/auth/`, `AdminProvider.tsx`, `OverviewPage.tsx`   |
| Enquiries           | Read-only visitor details, follow-up editor, pagination, CSV           | `src/features/enquiries/admin/`                                       |
| Blog management     | List, article editor, typed blocks, publish validation                 | `src/features/blog/admin/`, `types.ts`, `validation.ts`               |
| Public blog         | Article cards, reading layout, metadata and published feed             | `src/features/blog/{components,api}/`, `src/app/blog/`, `src/app/api/blog/` |
| Business settings   | Contact/social, team and testimonials                                  | `src/features/admin/settings/`                                        |
| Persistence         | Transactions, revision conflicts, public reads, isolated preview store | `src/lib/cms/`                                                        |
| Shared controls     | Buttons, labelled fields, upload processing, unsaved changes           | `src/components/ui/`, `src/features/admin/components/`, `hooks/`      |
| Marketing additions | Client-supplied supplemental services                                  | `src/content/marketing-additions.ts`                                  |

Route files compose feature modules. Styling stays in Tailwind utility presets. The existing content schema is retained so published business details and legacy records remain compatible; the replacement admin does not expose its old page-building controls.

## Data boundaries

- `blogDrafts/{slug}`: administrator-only draft record.
- `blogPosts/{slug}`: publicly readable published record, administrator-only writes.
- `siteContent/draft` and `siteContent/published`: existing business-content documents. Only selected business fields are editable in the new UI.
- `leads/{id}`: public validated creation, administrator-only reading and follow-up changes.
- `site-media/{uuid}.webp`: public image reads, administrator-only creation. Existing storage rules forbid overwriting/deleting referenced assets.

Managed records carry `content`, `revision`, `schemaVersion`, `updatedBy` and `updatedAt`. Saving compares both draft and published revisions within a transaction. New article URLs cannot overwrite an existing slug. Public consumers validate the full article shape and omit malformed records; only published collections are read. Rich HTML is not accepted. Firestore rules independently enforce access, top-level article fields, bounds, audit data and revision increments. Detailed block validation also runs in the editor and public renderer.

Lists load bounded batches. Admin enquiry/article search and the public category filter explicitly apply to loaded records. Use **Load more** to expand those results. A larger content library can replace these with indexed search without changing the editors. The sitemap reads published posts and excludes admin routes; split it into multiple sitemaps if the site approaches 50,000 URLs.

## Verification

`npm test` verifies content fidelity, article validation, safe URLs and CSV formula escaping. `npm run build` validates the production routes and types. `firebase emulators:exec --only firestore --project demo-eduvision "npm run test:rules"` tests access controls against a local demo project. No production project is used by these tests.

Browser checks cover preview draft/save/publish/unpublish, repeated enquiry saves, settings publishing, public draft isolation, and desktop/mobile overflow. The isolated preview is not a substitute for testing authentication and Storage with the eventual Firebase configuration.
