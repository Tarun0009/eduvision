import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/study-abroad", "/work-abroad", "/domestic-study", "/digital-marketing", "/privacy"].map((path) => ({ url: `${SITE_URL}${path}` }));
}
