import { cx } from "@/lib/class-names";
import type { Metadata } from "next";
import PublicPage from "@/components/layout/PublicPage";
import PageHero from "@/components/sections/PageHero";
import { blogTopics, getWebsitePage } from "@/content/page-catalog";
import { listPublicPosts } from "@/features/blog/api/public-blog";
import BlogFeed from "@/features/blog/components/BlogFeed";
const page = getWebsitePage("/blog")!;
export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.intro[0],
  alternates: { canonical: "/blog" },
};
export default async function Page() {
  const initial = await listPublicPosts().catch(() => ({
    posts: [],
    cursor: null,
    unavailable: true,
  }));
  return (
    <PublicPage>
      <PageHero
        label={page.label}
        eyebrow="Resources"
        title={page.title}
        description={page.intro[0]}
      />
      <div
        className={cx(
          "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
        )}
      >
        <BlogFeed initial={initial} />
        <section
          className={cx(
            "u-features-blog-blog-section [&.u-features-blog-blog-section]:[padding-block:56px_72px]",
            "[&.u-features-blog-blog-section_h2]:[font-size:clamp(1.75rem,_3vw,_2.5rem)]",
            "[&.u-features-blog-blog-section_h2]:[letter-spacing:-0.035em]",
            "max-[600px]:[&.u-features-blog-blog-section]:[padding-block:36px_48px]",
          )}
        >
          <h2>Blog Categories</h2>
          <p>Suggested Blog Topics</p>
          <div
            className={cx(
              "u-features-blog-blog-topics [&.u-features-blog-blog-topics]:grid",
              "[&.u-features-blog-blog-topics]:[grid-template-columns:repeat(3,_minmax(0,_1fr))]",
              "[&.u-features-blog-blog-topics]:gap-5 [&.u-features-blog-blog-topics]:mt-7",
              "max-[900px]:[&.u-features-blog-blog-topics]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
              "max-[600px]:[&.u-features-blog-blog-topics]:[grid-template-columns:1fr]",
              "max-[600px]:[&.u-features-blog-blog-topics]:gap-4",
            )}
          >
            {blogTopics.map((topic) => (
              <article
                className={cx(
                  "u-features-blog-blog-topic [&.u-features-blog-blog-topic]:[border-top:1px_solid_#d9e5e2]",
                  "[&.u-features-blog-blog-topic]:[padding:24px_8px] [&.u-features-blog-blog-topic_p]:[color:#0b7779]",
                  "[&.u-features-blog-blog-topic_p]:[font-size:0.8125rem] [&.u-features-blog-blog-topic_p]:font-semibold",
                  "[&.u-features-blog-blog-topic_p]:[letter-spacing:0.03em] [&.u-features-blog-blog-topic_h3]:[font-size:1.15rem]",
                  "[&.u-features-blog-blog-topic_h3]:[line-height:1.5] [&.u-features-blog-blog-topic_h3]:[max-width:30ch]",
                  "max-[600px]:[&.u-features-blog-blog-topic]:[padding:20px_0]",
                )}
                key={topic.category}
              >
                <p>{topic.category}</p>
                <h3>{topic.title}</h3>
              </article>
            ))}
          </div>
        </section>
      </div>
    </PublicPage>
  );
}
