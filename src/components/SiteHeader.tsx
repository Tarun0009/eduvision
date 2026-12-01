"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useSiteContent } from "./ContentProvider";
import { safeHref } from "@/lib/site-content";
import BrandLogo from "./BrandLogo";
import ExploreMenu from "./ExploreMenu";

export default function SiteHeader() {
  const navigationId = useId();
  const { brand } = useSiteContent();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    {brand.announcement && <div className="announcement">{brand.announcement}</div>}
    <header className="site-header" onKeyDown={(event) => { if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); } }}>
      <Link className="brand" href="/" aria-label={`${brand.name} home`} onClick={() => setOpen(false)}><BrandLogo /></Link>
      <button ref={toggle} type="button" className="menu-toggle" aria-expanded={open} aria-controls={navigationId} onClick={() => setOpen(!open)}>{open ? "Close ✕" : "Menu ☰"}</button>
      <nav id={navigationId} className={open ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
        <ExploreMenu onNavigate={() => setOpen(false)} />
        {brand.navigation.map((item, index) => <Link key={index} href={safeHref(item.href)} onClick={() => setOpen(false)} aria-current={pathname === item.href ? "page" : undefined}>{item.label}</Link>)}
        <Link className="button button-dark" href="/#book" onClick={() => setOpen(false)}>{brand.contactLabel} <span aria-hidden="true">↗</span></Link>
      </nav>
    </header>
  </>;
}
