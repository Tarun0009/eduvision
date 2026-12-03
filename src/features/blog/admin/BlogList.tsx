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
import type { BlogContent } from "../types";
import styles from "@/features/admin/admin.styles";
type Row = { id: string; title: string; category: string; published: boolean };
export default function BlogList() {
  const { demo } = useAdmin(),
    [rows, setRows] = useState<Row[]>([]),
    [count, setCount] = useState(30),
    [loading, setLoading] = useState(true),
    [error, setError] = useState(""),
    [search, setSearch] = useState("");
  useEffect(() => {
    let active = true,
      generation = 0;
    setLoading(true);
    setError("");
    if (demo) {
      setRows(
        Object.entries(readPreviewStore())
          .filter(([key, p]) => key.startsWith("blog:") && p.draft)
          .map(([key, p]) => {
            const pair = p as ManagedPair<BlogContent>;
            return {
              id: key.slice(5),
              title: pair.draft!.content.title,
              category: pair.draft!.content.category,
              published: Boolean(pair.published),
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
        collection(database, "blogDrafts"),
        orderBy("updatedAt", "desc"),
        limit(count),
      ),
      async (snapshot) => {
        const version = ++generation;
        try {
          const next = await Promise.all(
            snapshot.docs.map(async (d) => ({
              id: d.id,
              title: String(d.data().content?.title ?? "Untitled"),
              category: String(d.data().content?.category ?? ""),
              published: (
                await getDoc(doc(database, "blogPosts", d.id))
              ).exists(),
            })),
          );
          if (active && version === generation) {
            setRows(next);
            setLoading(false);
          }
        } catch {
          if (active) {
            setError("Unable to load article publication status.");
            setLoading(false);
          }
        }
      },
      () => {
        if (active) {
          setError(
            "Unable to load articles. Check your connection and permissions.",
          );
          setLoading(false);
        }
      },
    );
    return () => {
      active = false;
      unsubscribe();
    };
  }, [demo, count]);
  const visible = rows.filter((p) =>
    (p.title + " " + p.category).toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      <AdminHeading
        title="Blog posts"
        description="Manage articles and their public versions."
        actions={<ButtonLink href="/admin/blog/new">New article</ButtonLink>}
      />
      <section className={cx(styles.card)}>
        <div className={cx(styles.field)}>
          <label htmlFor="article-search">Search loaded articles</label>
          <input
            id="article-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title or category"
          />
        </div>
        {error && (
          <p role="alert" className={cx(styles.error)}>
            {error}
          </p>
        )}
        {loading ? (
          <p role="status">Loading articles…</p>
        ) : !visible.length ? (
          <div className={cx(styles.empty)}>
            <h2>
              {rows.length
                ? "No matching articles"
                : "Your first article starts here"}
            </h2>
            <p>Create a draft and preview it before publishing.</p>
          </div>
        ) : (
          <div className={cx(styles.tableWrap)}>
            <table className={cx(styles.table)}>
              <thead>
                <tr>
                  <th>Article</th>
                  <th>Category</th>
                  <th>Publication</th>
                  <th>
                    <span className={cx("sr-only")}>Action</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {visible.map((row) => (
                  <tr key={row.id}>
                    <td>
                      <strong>{row.title}</strong>
                      <small>/blog/{row.id}</small>
                    </td>
                    <td>{row.category}</td>
                    <td>
                      <span className={cx(styles.badge)}>
                        {row.published ? "Published" : "Draft"}
                      </span>
                    </td>
                    <td>
                      <Link
                        href={"/admin/blog/" + row.id}
                        aria-label={"Edit " + row.title}
                      >
                        Edit
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {!demo && rows.length === count && (
          <Button variant="secondary" onClick={() => setCount((c) => c + 30)}>
            Load more articles
          </Button>
        )}
      </section>
    </>
  );
}
