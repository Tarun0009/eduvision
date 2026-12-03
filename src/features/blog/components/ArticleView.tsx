import { cx } from "@/lib/class-names";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { readingMinutes, type BlogContent } from "../types";
import ArticleContent from "./ArticleContent";
import styles from "../blog.styles";
export default function ArticleView({
  post: p,
  preview = false,
}: {
  post: BlogContent;
  preview?: boolean;
}) {
  const headings = p.blocks.filter((b) => b.type === "heading"),
    date =
      p.publishedAt && Number.isFinite(Date.parse(p.publishedAt))
        ? p.publishedAt
        : null;
  return (
    <article
      className={cx(preview ? styles.preview : `container ${styles.article}`)}
    >
      <header className={cx(styles.articleHeader)}>
        {!preview && (
          <Link className={cx(styles.back)} href="/blog">
            Back to blog
          </Link>
        )}
        <div className={cx(styles.category)}>{p.category}</div>
        <h1>{p.title || "Untitled article"}</h1>
        <p>{p.excerpt}</p>
        <div className={cx(styles.meta)}>
          <span>{p.author}</span>
          {date && (
            <time dateTime={date}>
              {new Date(date).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
                timeZone: "Asia/Kolkata",
              })}
            </time>
          )}
          <span>{readingMinutes(p)} min read</span>
        </div>
      </header>
      {p.coverImage && (
        <img
          className={cx(styles.cover)}
          src={p.coverImage}
          alt={p.coverAlt}
          width={1280}
          height={640}
          fetchPriority="high"
        />
      )}
      <div
        className={cx(
          `${styles.readingLayout}${!headings.length ? ` ${styles.withoutContents}` : ""}`,
        )}
      >
        <ArticleContent post={p} />
        {headings.length > 0 && (
          <nav className={cx(styles.toc)} aria-label="Article contents">
            <strong>In this article</strong>
            {headings.map((h) => (
              <a key={h.id} href={"#" + h.id}>
                {h.text}
              </a>
            ))}
          </nav>
        )}
      </div>
      {!preview && (
        <div className={cx(styles.cta)}>
          <Link className={cx(styles.back)} href="/blog">
            Explore more articles
          </Link>
          <ButtonLink href="/free-consultation">
            Get Free Consultation
          </ButtonLink>
        </div>
      )}
    </article>
  );
}
