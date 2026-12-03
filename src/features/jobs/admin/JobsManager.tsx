"use client";
import { cx } from "@/lib/class-names";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  collection,
  doc,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { readPreviewStore } from "@/lib/cms/preview-store";
import type { ManagedPair } from "@/lib/cms/types";
import { Button, ButtonLink } from "@/components/ui/Button";
import { useAdmin } from "@/features/admin/AdminProvider";
import AdminHeading from "@/features/admin/components/AdminHeading";
import { jobCountry } from "../countries";
import { isJobOpen, type Job } from "../types";
type Row = {
  id: string;
  job: Job;
  published: Job | null;
};
export default function JobsManager() {
  const { demo } = useAdmin(),
    [rows, setRows] = useState<Row[]>([]),
    [count, setCount] = useState(30),
    [search, setSearch] = useState(""),
    [error, setError] = useState(""),
    [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true,
      generation = 0;
    if (demo) {
      setRows(
        Object.entries(readPreviewStore())
          .filter(([key, pair]) => key.startsWith("jobs:") && pair.draft)
          .map(([key, p]) => {
            const pair = p as ManagedPair<Job>;
            return {
              id: key.slice(5),
              job: pair.draft!.content,
              published: pair.published?.content ?? null,
            };
          }),
      );
      setLoading(false);
      return;
    }
    if (!db) return;
    const database = db;
    const unsubscribe = onSnapshot(
      query(
        collection(db, "jobDrafts"),
        orderBy("updatedAt", "desc"),
        limit(count),
      ),
      async (snapshot) => {
        const version = ++generation;
        try {
          const next = await Promise.all(
            snapshot.docs.map(async (d) => ({
              id: d.id,
              job: d.data().content as Job,
              published:
                ((await getDoc(doc(database, "jobs", d.id))).data()?.content as
                  | Job
                  | undefined) ?? null,
            })),
          );
          if (active && version === generation) {
            setRows(next);
            setLoading(false);
          }
        } catch {
          if (active) {
            setError("Unable to load vacancy status.");
            setLoading(false);
          }
        }
      },
      () => {
        setError("Unable to load vacancies. Check your permissions.");
        setLoading(false);
      },
    );
    return () => {
      active = false;
      generation++;
      unsubscribe();
    };
  }, [demo, count]);
  const visible = rows.filter((row) =>
    (
      row.job.title +
      " " +
      row.job.employer +
      " " +
      jobCountry(row.job.country)?.name
    )
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  return (
    <>
      <AdminHeading
        title="Jobs abroad"
        description="Publish verified vacancies, feature roles on the homepage and close applications when a role is filled."
        actions={<ButtonLink href="/admin/jobs/new">New vacancy</ButtonLink>}
      />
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
            "u-features-admin-admin-field [&.u-features-admin-admin-field]:grid",
            "[&.u-features-admin-admin-field]:[align-content:start] [&.u-features-admin-admin-field]:gap-2",
            "[&.u-features-admin-admin-field]:min-w-0 [&.u-features-admin-admin-field_label]:[font-size:0.875rem]",
            "[&.u-features-admin-admin-field_label]:font-semibold",
          )}
        >
          <label htmlFor="vacancy-search">Search loaded vacancies</label>
          <input
            id="vacancy-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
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
          <p role="status">Loading vacancies…</p>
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
                  <th>Vacancy</th>
                  <th>Country</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((row) => (
                  <tr key={row.id}>
                    <td>
                      <strong>{row.job.title}</strong>
                      <small>{row.job.employer}</small>
                    </td>
                    <td>{jobCountry(row.job.country)?.name}</td>
                    <td>
                      {row.published
                        ? isJobOpen(row.published)
                          ? "Published"
                          : "Deadline passed"
                        : "Draft"}
                      {row.job.featured && <small>Featured</small>}
                    </td>
                    <td>
                      <Link href={"/admin/jobs/" + row.id}>Edit vacancy</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>No vacancies saved yet. Create a draft to get started.</p>
        )}
        {!demo && rows.length === count && (
          <Button variant="secondary" onClick={() => setCount((n) => n + 30)}>
            Load more vacancies
          </Button>
        )}
      </section>
    </>
  );
}
