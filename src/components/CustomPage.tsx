"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useSiteContent, useContentLoading } from "./ContentProvider";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import ContentSections from "./ContentSections";

export default function CustomPage() {
  const params = useSearchParams();
  const { pages } = useSiteContent();
  const loading = useContentLoading();
  if (loading) return <><SiteHeader /><main id="main-content" className="container section"><p role="status">Loading page…</p></main><SiteFooter /></>;
  const page = pages.find((item) => item.slug === params.get("slug") && item.visible);
  return <><SiteHeader /><main id="main-content">{page ? <><section className="page-hero container"><h1>{page.title}</h1><p className="intro-copy">{page.description}</p></section><ContentSections sections={page.sections} /></> : <section className="page-hero container"><h1>Page unavailable</h1><p>This page may have moved or is not published yet.</p><Link className="button button-dark" href="/">Back to home</Link></section>}</main><SiteFooter /></>;
}
