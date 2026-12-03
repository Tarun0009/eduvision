import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";
import { websitePages } from "@/content/page-catalog";
import { listPublicPosts } from "@/features/blog/api/public-blog";
import { connection } from "next/server";
import { jobCountries } from "@/features/jobs/countries";
import { listPublicJobs } from "@/features/jobs/api/public-jobs";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const entries: MetadataRoute.Sitemap = [
    "",
    "/jobs",
    ...jobCountries.map((country) => "/jobs/country/" + country.slug),
    ...websitePages.filter((page) => !page.noindex).map((page) => page.path),
  ].map((path) => ({ url: `${SITE_URL}${path}` }));
  let cursor = "";
  do {
    const page = await listPublicPosts(cursor, 100);
    for (const post of page.posts)
      entries.push({
        url: `${SITE_URL}/blog/${post.content.slug}`,
        lastModified: post.updatedAt,
      });
    cursor = page.cursor ?? "";
  } while (cursor && entries.length < 49900);
  do {
    const page = await listPublicJobs(cursor);
    for (const job of page.jobs)
      entries.push({ url: `${SITE_URL}/jobs/${job.slug}` });
    cursor = page.cursor;
  } while (cursor && entries.length < 49900);
  return entries;
}
