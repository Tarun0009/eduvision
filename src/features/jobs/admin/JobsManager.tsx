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
import styles from "@/features/admin/admin.styles";
type Row = { id: string; job: Job; published: Job | null };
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
                  Job | undefined) ?? null,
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
      <section className={cx(styles.card)}>
        <div className={cx(styles.field)}>
          <label htmlFor="vacancy-search">Search loaded vacancies</label>
          <input
            id="vacancy-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {error && (
          <p role="alert" className={cx(styles.error)}>
            {error}
          </p>
        )}
        {loading ? (
          <p role="status">Loading vacancies…</p>
        ) : visible.length ? (
          <div className={cx(styles.tableWrap)}>
            <table className={cx(styles.table)}>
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
