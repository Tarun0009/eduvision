"use client";
import { cx } from "@/lib/class-names";
import { useEffect, useState } from "react";
import {
  collection,
  getCountFromServer,
  query,
  where,
} from "firebase/firestore";
import { readSampleApplications } from "@/features/jobs/applications/sample-store";
import { db } from "@/lib/firebase";
import { readPreviewStore } from "@/lib/cms/preview-store";
import { ButtonLink } from "@/components/ui/Button";
import { useAdmin } from "./AdminProvider";
import AdminHeading from "./components/AdminHeading";
export default function OverviewPage() {
  const { demo } = useAdmin(),
    [counts, setCounts] = useState<number[] | null>(null),
    [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    if (demo) {
      const posts = Object.entries(readPreviewStore()).filter(([key]) =>
        key.startsWith("blog:"),
      );
      let newEnquiries = 1;
      try {
        const enquiries = JSON.parse(
          sessionStorage.getItem("eduvision.preview-enquiries") || "null",
        );
        if (Array.isArray(enquiries))
          newEnquiries = enquiries.filter(
            (item) => item.status === "new",
          ).length;
      } catch {
        /* Keep the fictional preview enquiry count. */
      }
      setCounts([
        newEnquiries,
        posts.filter(([, p]) => p.published).length,
        posts.filter(([, p]) => p.draft).length,
        Object.entries(readPreviewStore()).filter(
          ([key, p]) => key.startsWith("jobs:") && p.published,
        ).length,
        readSampleApplications().filter((a) => a.status === "submitted").length,
      ]);
      return;
    }
    if (db)
      Promise.all([
        getCountFromServer(
          query(collection(db, "leads"), where("status", "==", "new")),
        ),
        getCountFromServer(collection(db, "blogPosts")),
        getCountFromServer(collection(db, "blogDrafts")),
        getCountFromServer(collection(db, "jobs")),
        getCountFromServer(
          query(
            collection(db, "jobApplications"),
            where("status", "==", "submitted"),
          ),
        ),
      ])
        .then((results) => {
          if (active) setCounts(results.map((r) => r.data().count));
        })
        .catch(() => {
          if (active)
            setError(
              "Unable to load totals. Check your connection and Firebase permissions.",
            );
        });
    return () => {
      active = false;
    };
  }, [demo]);
  return (
    <>
      <AdminHeading
        title="Overview"
        description="Keep enquiries moving and your business information up to date."
      />
      {error && (
        <p
          className={cx(
            "u-features-admin-admin-error [&.u-features-admin-admin-error]:[padding:14px_18px]",
            "[&.u-features-admin-admin-error]:[border-radius:10px] [&.u-features-admin-admin-error]:[margin-bottom:22px]",
            "[&.u-features-admin-admin-error]:[font-size:0.9375rem] [&.u-features-admin-admin-error]:[line-height:1.65]",
            "[&.u-features-admin-admin-error]:[background:#fff0ed] [&.u-features-admin-admin-error]:[color:#8b3027]",
            "[&.u-features-admin-admin-error]:[border:1px_solid_#e8c4bd]",
          )}
          role="alert"
        >
          {error}
        </p>
      )}
      <div
        className={cx(
          "u-features-admin-admin-stats [&.u-features-admin-admin-stats]:grid",
          "[&.u-features-admin-admin-stats]:[grid-template-columns:repeat(3,_minmax(0,_1fr))]",
          "[&.u-features-admin-admin-stats]:gap-5 [&.u-features-admin-admin-stats]:[margin-bottom:26px]",
          "max-[800px]:[&.u-features-admin-admin-stats]:gap-3",
          "max-[550px]:[&.u-features-admin-admin-stats]:[grid-template-columns:1fr]",
        )}
      >
        {[
          "New enquiries",
          "Published articles",
          "Saved article drafts",
          "Published vacancies",
          "New job applications",
        ].map((label, i) => (
          <div
            className={cx(
              "u-features-admin-admin-stat [&.u-features-admin-admin-stat]:p-6",
              "[&.u-features-admin-admin-stat]:[background:#fff]",
              "[&.u-features-admin-admin-stat]:[border:1px_solid_var(--admin-line)]",
              "[&.u-features-admin-admin-stat]:[border-radius:14px] [&.u-features-admin-admin-stat_strong]:block",
              "[&.u-features-admin-admin-stat_strong]:[font-size:2.25rem] [&.u-features-admin-admin-stat_strong]:mt-2",
              "[&.u-features-admin-admin-stat_span]:[font-size:0.875rem] [&.u-features-admin-admin-stat_span]:[color:#536c73]",
              "max-[800px]:[&.u-features-admin-admin-stat]:[padding:18px]",
            )}
            key={label}
          >
            <span>{label}</span>
            <strong>{counts ? counts[i] : "…"}</strong>
          </div>
        ))}
      </div>
      <div
        className={cx(
          "u-features-admin-admin-grid [&.u-features-admin-admin-grid]:grid",
          "[&.u-features-admin-admin-grid]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
          "[&.u-features-admin-admin-grid]:gap-5 max-[550px]:[&.u-features-admin-admin-grid]:[grid-template-columns:1fr]",
        )}
      >
        {[
          [
            "Customer enquiries",
            "Review requests, record notes and plan follow-ups with your advisors.",
            "/admin/enquiries",
            "Manage enquiries",
          ],
          [
            "Blog publishing",
            "Write and preview articles. Saving a draft keeps the published version unchanged.",
            "/admin/blog",
            "Manage articles",
          ],
          [
            "Jobs abroad",
            "Manage country-specific vacancies, homepage visibility and applications.",
            "/admin/jobs",
            "Manage vacancies",
          ],
          [
            "Applicant reviews",
            "Review private résumés and share progress updates with applicants.",
            "/admin/applications",
            "Review applications",
          ],
          [
            "Business information",
            "Manage contact details, social links, team profiles and approved testimonials.",
            "/admin/settings",
            "Website settings",
          ],
        ].map(([title, description, href, label]) => (
          <section
            key={href}
            className={cx(
              "u-features-admin-admin-card [&.u-features-admin-admin-card]:[background:#fff]",
              "[&.u-features-admin-admin-card]:[border:1px_solid_var(--admin-line)]",
              "[&.u-features-admin-admin-card]:[border-radius:16px] [&.u-features-admin-admin-card]:[padding:26px]",
              "[&.u-features-admin-admin-card]:min-w-0 [&.u-features-admin-admin-card]:mb-6",
              "[&.u-features-admin-admin-card_h2]:[font-size:1.375rem] [&.u-features-admin-admin-card_h2]:mb-5",
              "[&.u-features-admin-admin-card_h3]:[font-size:1.125rem]",
              "[&.u-features-admin-admin-card_>_.u-features-admin-admin-field]:mb-5",
              "[&.u-features-admin-admin-card_>_.u-features-admin-admin-grid]:mb-5",
              "[&.u-features-admin-admin-card_>_p]:[margin-bottom:22px] max-[550px]:[&.u-features-admin-admin-card]:p-5",
            )}
          >
            <h2>{title}</h2>
            <p>{description}</p>
            <ButtonLink href={href}>{label}</ButtonLink>
          </section>
        ))}
        <section
          className={cx(
            "u-features-admin-admin-card [&.u-features-admin-admin-card]:[background:#fff]",
            "[&.u-features-admin-admin-card]:[border:1px_solid_var(--admin-line)]",
            "[&.u-features-admin-admin-card]:[border-radius:16px] [&.u-features-admin-admin-card]:[padding:26px]",
            "[&.u-features-admin-admin-card]:min-w-0 [&.u-features-admin-admin-card]:mb-6",
            "[&.u-features-admin-admin-card_h2]:[font-size:1.375rem] [&.u-features-admin-admin-card_h2]:mb-5",
            "[&.u-features-admin-admin-card_h3]:[font-size:1.125rem]",
            "[&.u-features-admin-admin-card_>_.u-features-admin-admin-field]:mb-5",
            "[&.u-features-admin-admin-card_>_.u-features-admin-admin-grid]:mb-5",
            "[&.u-features-admin-admin-card_>_p]:[margin-bottom:22px] max-[550px]:[&.u-features-admin-admin-card]:p-5",
          )}
        >
          <h2>{demo ? "Connection pending" : "Account access"}</h2>
          <p>
            {demo
              ? "Firebase configuration, an administrator account and security rules are required before live management is available."
              : "This workspace is restricted to accounts with an administrator claim."}
          </p>
          <p
            className={cx(
              "u-features-admin-admin-help [&.u-features-admin-admin-help]:[font-size:0.875rem]",
              "[&.u-features-admin-admin-help]:[color:#536c73] [&.u-features-admin-admin-help]:[line-height:1.6]",
              "[&.u-features-admin-admin-help]:m-0",
            )}
          >
            Homepage and service-page wording is maintained in the website
            source. Setup instructions: docs/admin-setup.md.
          </p>
        </section>
      </div>
    </>
  );
}
