import type { Metadata } from "next";

import { notFound } from "next/navigation";
import PublicPage from "@/components/layout/PublicPage";

import { getPublicPost } from "@/features/blog/api/public-blog";
import { SITE_URL } from "@/lib/site-config";

import ArticleView from "@/features/blog/components/ArticleView";

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPublicPost((await params).slug);
  if (!post) return { title: "Article not found", robots: { index: false } };
  const p = post.content;
  return {
    title: p.seoTitle || p.title,
    description: p.seoDescription || p.excerpt,
    alternates: { canonical: "/blog/" + p.slug },
    openGraph: {
      type: "article",
      title: p.title,
      description: p.excerpt,
      publishedTime: p.publishedAt,
      modifiedTime: post.updatedAt,
      ...(p.coverImage
        ? { images: [{ url: p.coverImage, alt: p.coverAlt }] }
        : {}),
    },
  };
}
export default async function Page({ params }: Props) {
  const post = await getPublicPost((await params).slug);
  if (!post) notFound();
  const p = post.content;
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.excerpt,
    datePublished: p.publishedAt,
    dateModified: post.updatedAt,
    author: { "@type": "Person", name: p.author },
    publisher: {
      "@type": "Organization",
      name: "Eduvision Enterprises Pvt. Ltd.",
    },
    mainEntityOfPage: SITE_URL + "/blog/" + p.slug,
    ...(p.coverImage ? { image: new URL(p.coverImage, SITE_URL).href } : {}),
  };
  return (
    <PublicPage>
      <ArticleView post={p} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
    </PublicPage>
  );
}
