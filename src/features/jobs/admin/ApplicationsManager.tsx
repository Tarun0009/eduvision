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
        <p
          className={cx(
            "u-features-admin-admin-notice [&.u-features-admin-admin-notice]:[padding:14px_18px]",
            "[&.u-features-admin-admin-notice]:[border-radius:10px] [&.u-features-admin-admin-notice]:[margin-bottom:22px]",
            "[&.u-features-admin-admin-notice]:[font-size:0.9375rem] [&.u-features-admin-admin-notice]:[line-height:1.65]",
            "[&.u-features-admin-admin-notice]:[background:var(--paper)] [&.u-features-admin-admin-notice]:[color:#335e53]",
            "[&.u-features-admin-admin-notice]:[border:1px_solid_#d4e3da]",
          )}
        >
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
        <div
          className={cx(
            "u-features-admin-admin-toolbar [&.u-features-admin-admin-toolbar]:flex",
            "[&.u-features-admin-admin-toolbar]:items-end [&.u-features-admin-admin-toolbar]:flex-wrap",
            "[&.u-features-admin-admin-toolbar]:gap-4 [&.u-features-admin-admin-toolbar]:[margin-bottom:22px]",
            "[&.u-features-admin-admin-toolbar_>_.u-features-admin-admin-field]:[flex:1]",
            "[&.u-features-admin-admin-toolbar_>_.u-features-admin-admin-field]:[min-width:160px]",
            "[&.u-features-admin-admin-toolbar_.u-features-admin-admin-search]:[flex:2]",
          )}
        >
          <div
            className={cx(
              "u-features-admin-admin-field [&.u-features-admin-admin-field]:grid",
              "[&.u-features-admin-admin-field]:[align-content:start] [&.u-features-admin-admin-field]:gap-2",
              "[&.u-features-admin-admin-field]:min-w-0 [&.u-features-admin-admin-field_label]:[font-size:0.875rem]",
              "[&.u-features-admin-admin-field_label]:font-semibold",
            )}
          >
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
          <div
            className={cx(
              "u-features-admin-admin-field [&.u-features-admin-admin-field]:grid",
              "[&.u-features-admin-admin-field]:[align-content:start] [&.u-features-admin-admin-field]:gap-2",
              "[&.u-features-admin-admin-field]:min-w-0 [&.u-features-admin-admin-field_label]:[font-size:0.875rem]",
              "[&.u-features-admin-admin-field_label]:font-semibold",
            )}
          >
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
          <div
            className={cx(
              "u-features-admin-admin-field [&.u-features-admin-admin-field]:grid",
              "[&.u-features-admin-admin-field]:[align-content:start] [&.u-features-admin-admin-field]:gap-2",
              "[&.u-features-admin-admin-field]:min-w-0 [&.u-features-admin-admin-field_label]:[font-size:0.875rem]",
              "[&.u-features-admin-admin-field_label]:font-semibold",
            )}
          >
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
          <p
            role="alert"
            className={cx(
              "u-features-admin-admin-error [&.u-features-admin-admin-error]:[padding:14px_18px]",
              "[&.u-features-admin-admin-error]:[border-radius:10px] [&.u-features-admin-admin-error]:[margin-bottom:22px]",
              "[&.u-features-admin-admin-error]:[font-size:0.9375rem] [&.u-features-admin-admin-error]:[line-height:1.65]",
              "[&.u-features-admin-admin-error]:[background:#fff0ed] [&.u-features-admin-admin-error]:[color:#8b3027]",
              "[&.u-features-admin-admin-error]:[border:1px_solid_#e8c4bd]",
            )}
          >
            {error}
          </p>
        )}
        {loading ? (
          <p role="status">Loading applications…</p>
        ) : visible.length ? (
          <div
            className={cx(
              "u-features-admin-admin-tableWrap [&.u-features-admin-admin-tableWrap]:overflow-x-auto",
              "[&.u-features-admin-admin-tableWrap]:[border:1px_solid_var(--admin-line)]",
              "[&.u-features-admin-admin-tableWrap]:[border-radius:12px]",
            )}
          >
            <table
              className={cx(
                "u-features-admin-admin-table [&.u-features-admin-admin-table_small]:block",
                "[&.u-features-admin-admin-table_small]:[color:#536c73] [&.u-features-admin-admin-table_small]:[margin-top:6px]",
                "[&.u-features-admin-admin-table]:w-full [&.u-features-admin-admin-table]:[border-collapse:collapse]",
                "[&.u-features-admin-admin-table]:text-left [&.u-features-admin-admin-table]:[font-size:0.9375rem]",
                "[&.u-features-admin-admin-table_th]:[background:var(--paper)]",
                "[&.u-features-admin-admin-table_th]:[font-size:0.875rem] [&.u-features-admin-admin-table_th]:font-semibold",
                "[&.u-features-admin-admin-table_th]:p-4",
                "[&.u-features-admin-admin-table_th]:[border-bottom:1px_solid_var(--admin-line)]",
                "[&.u-features-admin-admin-table_th]:[vertical-align:top] [&.u-features-admin-admin-table_td]:p-4",
                "[&.u-features-admin-admin-table_td]:[border-bottom:1px_solid_var(--admin-line)]",
                "[&.u-features-admin-admin-table_td]:[vertical-align:top]",
                "[&.u-features-admin-admin-table_tr:last-child_td]:[border-bottom:0]",
                "[&.u-features-admin-admin-table_td]:[min-width:110px] [&.u-features-admin-admin-table_td]:[max-width:320px]",
                "[&.u-features-admin-admin-table_td]:[overflow-wrap:anywhere] [&.u-features-admin-admin-table_a]:[color:#08676b]",
                "[&.u-features-admin-admin-table_a]:underline [&.u-features-admin-admin-table_a]:[text-underline-offset:4px]",
              )}
            >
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
                        className={cx(
                          "u-features-admin-admin-linkButton [&.u-features-admin-admin-linkButton]:[border:0]",
                          "[&.u-features-admin-admin-linkButton]:[background:none] [&.u-features-admin-admin-linkButton]:[color:#08676b]",
                          "[&.u-features-admin-admin-linkButton]:underline",
                          "[&.u-features-admin-admin-linkButton]:[text-underline-offset:4px]",
                          "[&.u-features-admin-admin-linkButton]:[min-height:44px] [&.u-features-admin-admin-linkButton]:[padding:8px_0]",
                        )}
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
