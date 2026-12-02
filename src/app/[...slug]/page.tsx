import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { websitePages, getWebsitePage } from "@/content/page-catalog";
import BriefPageView from "@/features/website/BriefPageView";
import PrivacyPage from "@/features/information/PrivacyPage";

type Props = { params: Promise<{ slug: string[] }> };

export function generateStaticParams() {
  return websitePages.map(page => ({ slug: page.path.slice(1).split("/") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getWebsitePage("/" + (await params).slug.join("/"));
  if (!page) return {};
  const description = page.intro[0] || page.title;
  return { title: page.metaTitle, description, alternates: { canonical: page.path }, openGraph: { title: page.metaTitle, description, url: page.path }, ...(page.noindex ? { robots: { index: false, follow: true } } : {}) };
}

export default async function Page({ params }: Props) {
  const page = getWebsitePage("/" + (await params).slug.join("/"));
  if (!page) notFound();
  if (page.path === "/privacy-policy") return <PrivacyPage />;
  return <BriefPageView page={page} />;
}
