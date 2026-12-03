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
import styles from "./admin.styles";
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
        <p className={cx(styles.error)} role="alert">
          {error}
        </p>
      )}
      <div className={cx(styles.stats)}>
        {[
          "New enquiries",
          "Published articles",
          "Saved article drafts",
          "Published vacancies",
          "New job applications",
        ].map((label, i) => (
          <div className={cx(styles.stat)} key={label}>
            <span>{label}</span>
            <strong>{counts ? counts[i] : "…"}</strong>
          </div>
        ))}
      </div>
      <div className={cx(styles.grid)}>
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
          <section key={href} className={cx(styles.card)}>
            <h2>{title}</h2>
            <p>{description}</p>
            <ButtonLink href={href}>{label}</ButtonLink>
          </section>
        ))}
        <section className={cx(styles.card)}>
          <h2>{demo ? "Connection pending" : "Account access"}</h2>
          <p>
            {demo
              ? "Firebase configuration, an administrator account and security rules are required before live management is available."
              : "This workspace is restricted to accounts with an administrator claim."}
          </p>
          <p className={cx(styles.help)}>
            Homepage and service-page wording is maintained in the website
            source. Setup instructions: docs/admin-setup.md.
          </p>
        </section>
      </div>
    </>
  );
}
