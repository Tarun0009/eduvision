import { cx } from "@/lib/class-names";
import { CONSULTATION_HREF } from "@/lib/site-config";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { readingMinutes, type BlogContent } from "../types";
import ArticleContent from "./ArticleContent";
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
      className={cx(
        preview
          ? "u-features-blog-blog-preview [&.u-features-blog-blog-preview]:[padding:24px_0]"
          : cx(
              "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
              "u-features-blog-blog-article [&.u-features-blog-blog-article]:[padding-top:170px]",
              "[&.u-features-blog-blog-article]:pb-18 max-[900px]:[&.u-features-blog-blog-article]:pt-35",
              "max-[600px]:[&.u-features-blog-blog-article]:[padding-top:125px]",
            ),
      )}
    >
      <header
        className={cx(
          "u-features-blog-blog-articleHeader [&.u-features-blog-blog-articleHeader]:[overflow-wrap:anywhere]",
          "[&.u-features-blog-blog-articleHeader]:[max-width:880px]",
          "[&.u-features-blog-blog-articleHeader]:[margin:0_auto_40px] [&.u-features-blog-blog-articleHeader]:text-center",
          "[&.u-features-blog-blog-articleHeader_h1]:[font-size:clamp(2.25rem,_5vw,_4.5rem)]",
          "[&.u-features-blog-blog-articleHeader_h1]:[line-height:1.09]",
          "[&.u-features-blog-blog-articleHeader_h1]:[letter-spacing:-0.045em]",
          "[&.u-features-blog-blog-articleHeader_h1]:my-5 [&.u-features-blog-blog-articleHeader_>_p]:[font-size:1.125rem]",
          "[&.u-features-blog-blog-articleHeader_>_p]:[line-height:1.8]",
          "[&.u-features-blog-blog-articleHeader_>_p]:[max-width:68ch] [&.u-features-blog-blog-articleHeader_>_p]:mx-auto",
          "[&.u-features-blog-blog-articleHeader_.u-features-blog-blog-meta]:justify-center",
          "[&.u-features-blog-blog-articleHeader_.u-features-blog-blog-meta]:[margin-top:26px]",
          "max-[600px]:[&.u-features-blog-blog-articleHeader]:text-left",
          "max-[600px]:[&.u-features-blog-blog-articleHeader_.u-features-blog-blog-meta]:justify-start",
        )}
      >
        {!preview && (
          <Link
            className={cx(
              "u-features-blog-blog-back [&.u-features-blog-blog-back]:inline-block",
              "[&.u-features-blog-blog-back]:[font-size:0.875rem] [&.u-features-blog-blog-back]:[color:#08676b]",
              "[&.u-features-blog-blog-back]:mb-6 [&.u-features-blog-blog-back]:underline",
              "[&.u-features-blog-blog-back]:[text-underline-offset:4px]",
            )}
            href="/blog"
          >
            Back to blog
          </Link>
        )}
        <div
          className={cx(
            "u-features-blog-blog-category [&.u-features-blog-blog-category]:[color:#0b7779]",
            "[&.u-features-blog-blog-category]:[font-size:0.8125rem] [&.u-features-blog-blog-category]:font-semibold",
            "[&.u-features-blog-blog-category]:[letter-spacing:0.03em]",
          )}
        >
          {p.category}
        </div>
        <h1>{p.title || "Untitled article"}</h1>
        <p>{p.excerpt}</p>
        <div
          className={cx(
            "u-features-blog-blog-meta [&.u-features-blog-blog-meta]:[font-size:0.875rem]",
            "[&.u-features-blog-blog-meta]:[color:#526d76] [&.u-features-blog-blog-meta]:flex",
            "[&.u-features-blog-blog-meta]:gap-3 [&.u-features-blog-blog-meta]:flex-wrap",
          )}
        >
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
          className={cx(
            "u-features-blog-blog-cover [&.u-features-blog-blog-cover]:w-full [&.u-features-blog-blog-cover]:[height:auto]",
            "[&.u-features-blog-blog-cover]:block [&.u-features-blog-blog-cover]:[max-height:560px]",
            "[&.u-features-blog-blog-cover]:[aspect-ratio:16/8] [&.u-features-blog-blog-cover]:object-cover",
            "[&.u-features-blog-blog-cover]:[border-radius:22px] [&.u-features-blog-blog-cover]:mb-13",
            "max-[600px]:[&.u-features-blog-blog-cover]:[aspect-ratio:4/3]",
            "max-[600px]:[&.u-features-blog-blog-cover]:[border-radius:14px] max-[600px]:[&.u-features-blog-blog-cover]:mb-8",
          )}
          src={p.coverImage}
          alt={p.coverAlt}
          width={1280}
          height={640}
          fetchPriority="high"
        />
      )}
      <div
        className={cx(
          "u-features-blog-blog-readingLayout",
          "[&.u-features-blog-blog-readingLayout.u-features-blog-blog-withoutContents]:[grid-template-columns:minmax(0,_760px)]",
          "[&.u-features-blog-blog-readingLayout]:grid",
          "[&.u-features-blog-blog-readingLayout]:[grid-template-columns:minmax(0,_760px)_240px]",
          "[&.u-features-blog-blog-readingLayout]:gap-15 [&.u-features-blog-blog-readingLayout]:justify-center",
          "max-[900px]:[&.u-features-blog-blog-readingLayout]:[grid-template-columns:1fr]",
          "max-[900px]:[&.u-features-blog-blog-readingLayout]:[gap:30px]",
          !headings.length ? "u-features-blog-blog-withoutContents" : "",
        )}
      >
        <ArticleContent post={p} />
        {headings.length > 0 && (
          <nav
            className={cx(
              "u-features-blog-blog-toc [&.u-features-blog-blog-toc]:[overflow-wrap:anywhere]",
              "[&.u-features-blog-blog-toc]:sticky [&.u-features-blog-blog-toc]:[top:140px]",
              "[&.u-features-blog-blog-toc]:[align-self:start] [&.u-features-blog-blog-toc]:[border-left:1px_solid_#dce6e2]",
              "[&.u-features-blog-blog-toc]:pl-6 [&.u-features-blog-blog-toc]:[font-size:0.9375rem]",
              "[&.u-features-blog-blog-toc_strong]:block [&.u-features-blog-blog-toc_strong]:[margin-bottom:18px]",
              "[&.u-features-blog-blog-toc_a]:block [&.u-features-blog-blog-toc_a]:[margin:14px_0]",
              "[&.u-features-blog-blog-toc_a]:[color:#42646b] max-[900px]:[&.u-features-blog-blog-toc]:hidden",
            )}
            aria-label="Article contents"
          >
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
        <div
          className={cx(
            "u-features-blog-blog-cta [&.u-features-blog-blog-cta]:[border-top:1px_solid_#dce6e2]",
            "[&.u-features-blog-blog-cta]:[margin:48px_auto_0] [&.u-features-blog-blog-cta]:pt-7",
            "[&.u-features-blog-blog-cta]:[max-width:1060px] [&.u-features-blog-blog-cta]:flex",
            "[&.u-features-blog-blog-cta]:items-center [&.u-features-blog-blog-cta]:justify-between",
            "[&.u-features-blog-blog-cta]:gap-5 max-[600px]:[&.u-features-blog-blog-cta]:items-start",
            "max-[600px]:[&.u-features-blog-blog-cta]:flex-col",
          )}
        >
          <Link
            className={cx(
              "u-features-blog-blog-back [&.u-features-blog-blog-back]:inline-block",
              "[&.u-features-blog-blog-back]:[font-size:0.875rem] [&.u-features-blog-blog-back]:[color:#08676b]",
              "[&.u-features-blog-blog-back]:mb-6 [&.u-features-blog-blog-back]:underline",
              "[&.u-features-blog-blog-back]:[text-underline-offset:4px]",
            )}
            href="/blog"
          >
            Explore more articles
          </Link>
          <ButtonLink href={CONSULTATION_HREF}>
            Get Free Consultation
          </ButtonLink>
        </div>
      )}
    </article>
  );
}
