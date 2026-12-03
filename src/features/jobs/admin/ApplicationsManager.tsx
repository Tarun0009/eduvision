"use client";

import { cx } from "@/lib/class-names";
import { useEffect, useState } from "react";
import {
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Button } from "@/components/ui/Button";
import { useAdmin } from "@/features/admin/AdminProvider";
import AdminHeading from "@/features/admin/components/AdminHeading";
import {
  readSampleApplications,
  SAMPLE_APPLICATION_EVENT,
} from "../applications/sample-store";
import {
  applicationDate,
  applicationReference,
  jobStatuses,
  statusLabels,
  type JobApplication,
} from "../types";
import { jobCountries, jobCountry } from "../countries";
import ApplicationReview from "./ApplicationReview";
import styles from "@/features/admin/admin.styles";
export default function ApplicationsManager() {
  const { demo, confirmLeave } = useAdmin(),
    [rows, setRows] = useState<JobApplication[]>([]),
    [selected, setSelected] = useState<JobApplication | null>(null),
    [count, setCount] = useState(50),
    [search, setSearch] = useState(""),
    [status, setStatus] = useState(""),
    [country, setCountry] = useState(""),
    [loading, setLoading] = useState(true),
    [error, setError] = useState("");
  useEffect(() => {
    if (demo) {
      const refresh = () => {
        setRows(readSampleApplications());
        setLoading(false);
      };
      refresh();
      window.addEventListener(SAMPLE_APPLICATION_EVENT, refresh);
      return () =>
        window.removeEventListener(SAMPLE_APPLICATION_EVENT, refresh);
    }
    if (!db) return;
    return onSnapshot(
      query(
        collection(db, "jobApplications"),
        orderBy("createdAt", "desc"),
        limit(count),
      ),
      (s) => {
        setRows(
          s.docs.map((d) => ({ ...d.data(), id: d.id }) as JobApplication),
        );
        setLoading(false);
        setError("");
      },
      () => {
        setError(
          "Unable to load applications. Check your connection and permissions.",
        );
        setLoading(false);
      },
    );
  }, [demo, count]);
  const visible = rows.filter(
    (a) =>
      (!status || a.status === status) &&
      (!country || a.country === country) &&
      (
        a.name +
        " " +
        a.email +
        " " +
        a.jobTitle +
        " " +
        applicationReference(a.id)
      )
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  return (
    <>
      <AdminHeading
        title="Job applications"
        description="Review applicants and private résumés separately from consultation enquiries."
      />
      {demo && (
        <p className={cx(styles.notice)}>
          Sample mode. Submit a sample vacancy application in this tab to try
          reviewing it here.
        </p>
      )}
      {selected && (
        <ApplicationReview
          key={selected.id}
          application={selected}
          onClose={() => setSelected(null)}
        />
      )}
      <section className={cx(styles.card)}>
        <div className={cx(styles.toolbar)}>
          <div className={cx(styles.field)}>
            <label htmlFor="application-search">
              Search loaded applications
            </label>
            <input
              id="application-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className={cx(styles.field)}>
            <label htmlFor="application-filter-status">Status</label>
            <select
              id="application-filter-status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">All statuses</option>
              {jobStatuses.map((s) => (
                <option key={s} value={s}>
                  {statusLabels[s]}
                </option>
              ))}
            </select>
          </div>
          <div className={cx(styles.field)}>
            <label htmlFor="application-filter-country">Country</label>
            <select
              id="application-filter-country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
            >
              <option value="">All countries</option>
              {jobCountries.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        {error && (
          <p role="alert" className={cx(styles.error)}>
            {error}
          </p>
        )}
        {loading ? (
          <p role="status">Loading applications…</p>
        ) : visible.length ? (
          <div className={cx(styles.tableWrap)}>
            <table className={cx(styles.table)}>
              <thead>
                <tr>
                  <th>Applicant</th>
                  <th>Vacancy</th>
                  <th>Status</th>
                  <th>Submitted</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((a) => (
                  <tr key={a.id}>
                    <td>
                      {a.name}
                      <small>{applicationReference(a.id)}</small>
                    </td>
                    <td>
                      {a.jobTitle}
                      <small>{jobCountry(a.country)?.name}</small>
                    </td>
                    <td>{statusLabels[a.status] ?? a.status}</td>
                    <td>
                      {applicationDate(a.createdAt)
                        ? new Date(
                            applicationDate(a.createdAt),
                          ).toLocaleDateString("en-IN")
                        : "Just submitted"}
                    </td>
                    <td>
                      <button
                        className={cx(styles.linkButton)}
                        onClick={() => {
                          if (confirmLeave()) {
                            setSelected(a);
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }
                        }}
                      >
                        Review application
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>No applications match these filters.</p>
        )}
        {!demo && rows.length === count && (
          <Button variant="secondary" onClick={() => setCount((n) => n + 50)}>
            Load more applications
          </Button>
        )}
      </section>
    </>
  );
}
