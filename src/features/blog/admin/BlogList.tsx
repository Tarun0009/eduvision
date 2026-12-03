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
type Row = {
  id: string;
  title: string;
  category: string;
  published: boolean;
};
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
          <p role="status">Loading articles…</p>
        ) : !visible.length ? (
          <div
            className={cx(
              "u-features-admin-admin-empty [&.u-features-admin-admin-empty]:[padding:34px_22px]",
              "[&.u-features-admin-admin-empty]:text-center [&.u-features-admin-admin-empty_p]:[max-width:60ch]",
              "[&.u-features-admin-admin-empty_p]:mx-auto",
            )}
          >
            <h2>
              {rows.length
                ? "No matching articles"
                : "Your first article starts here"}
            </h2>
            <p>Create a draft and preview it before publishing.</p>
          </div>
        ) : (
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
                      <span
                        className={cx(
                          "u-features-admin-admin-badge [&.u-features-admin-admin-badge]:inline-block",
                          "[&.u-features-admin-admin-badge]:[padding:4px_10px] [&.u-features-admin-admin-badge]:[border-radius:20px]",
                          "[&.u-features-admin-admin-badge]:[background:var(--paper)] [&.u-features-admin-admin-badge]:[color:#305d4a]",
                          "[&.u-features-admin-admin-badge]:[font-size:0.8125rem] [&.u-features-admin-admin-badge]:font-semibold",
                        )}
                      >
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
