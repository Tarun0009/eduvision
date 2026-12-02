import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";
import { websitePages } from "@/content/page-catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...websitePages.filter(page => !page.noindex).map(page => page.path)].map(path => ({ url: `${SITE_URL}${path}` }));
}
