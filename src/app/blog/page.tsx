import type { Metadata } from "next";
import PublicPage from "@/components/layout/PublicPage";
import PageHero from "@/components/sections/PageHero";
import { blogTopics, getWebsitePage } from "@/content/page-catalog";
import { listPublicPosts } from "@/lib/cms/public-blog";
import BlogFeed from "@/features/blog/components/BlogFeed";
import styles from "@/features/blog/blog.module.css";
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
      <div className="container">
        <BlogFeed initial={initial} />
        <section className={styles.section}>
          <h2>Blog Categories</h2>
          <p>Suggested Blog Topics</p>
          <div className={styles.topics}>
            {blogTopics.map((topic) => (
              <article className={styles.topic} key={topic.category}>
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
