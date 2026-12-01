"use client";

import Link from "next/link";
import { useSiteContent } from "./ContentProvider";
import { safeHref } from "@/lib/site-content";
import BrandLogo from "./BrandLogo";

export default function SiteFooter() {
  const { brand, pages } = useSiteContent();
  return <footer className="site-footer">
    <div className="footer-main container">
      <div><Link className="brand" href="/" aria-label={`${brand.name} home`}><BrandLogo /></Link><p>{brand.footerText}</p></div>
      <nav aria-label="Footer navigation">{brand.navigation.map((item, index) => <Link key={index} href={safeHref(item.href)}>{item.label}</Link>)}{pages.filter((page) => page.visible).map((page) => <Link key={page.slug} href={"/page?slug=" + encodeURIComponent(page.slug)}>{page.title}</Link>)}</nav>
      <address><a href={"mailto:" + brand.email}>{brand.email}</a>{brand.phone && <a href={"tel:" + brand.phone.replace(/[^+\d]/g, "")}>{brand.phone}</a>}{brand.address && <p>{brand.address}</p>}</address>
    </div>
    <div className="footer-bottom container"><span>{brand.copyright}</span><Link href="/admin">Admin sign in</Link></div>
  </footer>;
}
