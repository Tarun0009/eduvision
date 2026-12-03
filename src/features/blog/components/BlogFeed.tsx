"use client";
import { cx } from "@/lib/class-names";
import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { BLOG_CATEGORIES, readingMinutes, type BlogPage } from "../types";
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
    <section
      className={cx(
        "u-features-blog-blog-section [&.u-features-blog-blog-section]:[padding-block:56px_72px]",
        "[&.u-features-blog-blog-section_h2]:[font-size:clamp(1.75rem,_3vw,_2.5rem)]",
        "[&.u-features-blog-blog-section_h2]:[letter-spacing:-0.035em]",
        "max-[600px]:[&.u-features-blog-blog-section]:[padding-block:36px_48px]",
      )}
    >
      <div
        className={cx(
          "u-features-blog-blog-controls [&.u-features-blog-blog-controls]:flex",
          "[&.u-features-blog-blog-controls]:justify-between [&.u-features-blog-blog-controls]:gap-4",
          "[&.u-features-blog-blog-controls]:items-center [&.u-features-blog-blog-controls]:flex-wrap",
          "[&.u-features-blog-blog-controls_label]:[font-size:0.875rem]",
          "[&.u-features-blog-blog-controls_select]:[border:1px_solid_#bfcfc9]",
          "[&.u-features-blog-blog-controls_select]:[padding:10px]",
          "[&.u-features-blog-blog-controls_select]:[background:white]",
          "[&.u-features-blog-blog-controls_select]:[border-radius:8px]",
          "[&.u-features-blog-blog-controls_select]:[margin-left:10px]",
          "[&.u-features-blog-blog-controls_select]:[font-size:1rem]",
          "[&.u-features-blog-blog-controls_select]:[max-width:100%]",
          "max-[600px]:[&.u-features-blog-blog-controls_select]:block",
          "max-[600px]:[&.u-features-blog-blog-controls_select]:[margin:8px_0_0]",
        )}
      >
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
        <p
          className={cx(
            "u-features-blog-blog-notice [&.u-features-blog-blog-notice]:p-6",
            "[&.u-features-blog-blog-notice]:[border:1px_solid_#dce6e2] [&.u-features-blog-blog-notice]:[border-radius:14px]",
            "[&.u-features-blog-blog-notice]:[background:var(--paper)]",
          )}
          role="alert"
        >
          {error}{" "}
          <Button variant="secondary" disabled={busy} onClick={more}>
            Retry
          </Button>
        </p>
      )}
      <div
        className={cx(
          "u-features-blog-blog-feed [&.u-features-blog-blog-feed]:grid",
          "[&.u-features-blog-blog-feed]:[grid-template-columns:repeat(3,_minmax(0,_1fr))]",
          "[&.u-features-blog-blog-feed]:gap-7 [&.u-features-blog-blog-feed]:my-7",
          "max-[900px]:[&.u-features-blog-blog-feed]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
          "max-[600px]:[&.u-features-blog-blog-feed]:[grid-template-columns:1fr]",
          "max-[600px]:[&.u-features-blog-blog-feed]:gap-4",
        )}
      >
        {posts.map(({ content: p }) => (
          <article
            key={p.slug}
            className={cx(
              "u-features-blog-blog-card [&.u-features-blog-blog-card]:[border:1px_solid_#dce6e2]",
              "[&.u-features-blog-blog-card]:[border-radius:18px] [&.u-features-blog-blog-card]:overflow-hidden",
              "[&.u-features-blog-blog-card]:[background:#fff]",
              "[&.u-features-blog-blog-card]:[transition:box-shadow_0.2s,_border-color_0.2s]",
              "[&.u-features-blog-blog-card:hover]:[border-color:#84b7b1]",
              "[&.u-features-blog-blog-card:hover]:[box-shadow:0_12px_32px_#1236420c] [&.u-features-blog-blog-card_a]:block",
              "[&.u-features-blog-blog-card_a]:h-full [&.u-features-blog-blog-card_img]:w-full",
              "[&.u-features-blog-blog-card_img]:[height:auto] [&.u-features-blog-blog-card_img]:[aspect-ratio:16/10]",
              "[&.u-features-blog-blog-card_img]:object-cover [&.u-features-blog-blog-card_img]:block",
              "[&.u-features-blog-blog-card_h3]:[font-size:1.4rem] [&.u-features-blog-blog-card_h3]:[line-height:1.35]",
              "[&.u-features-blog-blog-card_h3]:[letter-spacing:-0.025em] [&.u-features-blog-blog-card_h3]:[margin-block:14px]",
              "[&.u-features-blog-blog-card_p]:[line-height:1.7] motion-reduce:[&.u-features-blog-blog-card]:[transition:none]",
            )}
          >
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
              <div
                className={cx(
                  "u-features-blog-blog-cardBody [&.u-features-blog-blog-cardBody]:[overflow-wrap:anywhere]",
                  "[&.u-features-blog-blog-cardBody]:p-6",
                )}
              >
                <span
                  className={cx(
                    "u-features-blog-blog-category [&.u-features-blog-blog-category]:[color:#0b7779]",
                    "[&.u-features-blog-blog-category]:[font-size:0.8125rem] [&.u-features-blog-blog-category]:font-semibold",
                    "[&.u-features-blog-blog-category]:[letter-spacing:0.03em]",
                  )}
                >
                  {p.category}
                </span>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
                <div
                  className={cx(
                    "u-features-blog-blog-meta [&.u-features-blog-blog-meta]:[font-size:0.875rem]",
                    "[&.u-features-blog-blog-meta]:[color:#526d76] [&.u-features-blog-blog-meta]:flex",
                    "[&.u-features-blog-blog-meta]:gap-3 [&.u-features-blog-blog-meta]:flex-wrap",
                  )}
                >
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
