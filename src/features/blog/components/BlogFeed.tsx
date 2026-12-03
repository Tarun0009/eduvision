"use client";

import { cx } from "@/lib/class-names";
import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { BLOG_CATEGORIES, readingMinutes, type BlogPage } from "../types";
import styles from "../blog.styles";
export default function BlogFeed({ initial }: { initial: BlogPage }) {
  const [page, setPage] = useState(initial),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(
      initial.unavailable
        ? "Articles are temporarily unavailable. Please try again."
        : "",
    ),
    [category, setCategory] = useState("All categories");
  async function more() {
    setBusy(true);
    setError("");
    try {
      const response = await fetch(
        "/api/blog?cursor=" + encodeURIComponent(page.cursor ?? ""),
      );
      if (!response.ok) throw new Error();
      const next = (await response.json()) as BlogPage;
      setPage((p) => ({
        posts: [
          ...p.posts,
          ...next.posts.filter(
            (item) =>
              !p.posts.some((old) => old.content.slug === item.content.slug),
          ),
        ],
        cursor: next.cursor,
      }));
    } catch {
      setError("Articles are temporarily unavailable. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  const posts = page.posts.filter(
    (p) => category === "All categories" || p.content.category === category,
  );
  if (!page.posts.length && !error && !page.cursor) return null;
  return (
    <section className={cx(styles.section)}>
      <div className={cx(styles.controls)}>
        <h2>Latest articles</h2>
        <label>
          Filter loaded articles
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>All categories</option>
            {BLOG_CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
      </div>
      {error && (
        <p className={cx(styles.notice)} role="alert">
          {error}{" "}
          <Button variant="secondary" disabled={busy} onClick={more}>
            Retry
          </Button>
        </p>
      )}
      <div className={cx(styles.feed)}>
        {posts.map(({ content: p }) => (
          <article key={p.slug} className={cx(styles.card)}>
            <Link href={"/blog/" + p.slug}>
              {p.coverImage && (
                <img
                  src={p.coverImage}
                  alt={p.coverAlt}
                  width={640}
                  height={400}
                  loading="lazy"
                />
              )}
              <div className={cx(styles.cardBody)}>
                <span className={cx(styles.category)}>{p.category}</span>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
                <div className={cx(styles.meta)}>
                  <time dateTime={p.publishedAt}>
                    {new Date(p.publishedAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      timeZone: "Asia/Kolkata",
                    })}
                  </time>
                  <span>{readingMinutes(p)} min read</span>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
      {!posts.length && page.posts.length > 0 && (
        <p>No matching articles among the articles loaded so far.</p>
      )}
      {page.cursor && (
        <Button variant="secondary" disabled={busy} onClick={more}>
          {busy ? "Loading…" : "Load more articles"}
        </Button>
      )}
    </section>
  );
}
