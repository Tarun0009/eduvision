"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useSiteContent } from "@/components/providers/ContentProvider";
import { safeHref, socialHref } from "@/lib/site-content";
import BrandLogo from "@/components/layout/BrandLogo";
import PathwayMenu from "@/components/navigation/PathwayMenu";
import DomesticStudyMenu from "@/components/navigation/DomesticStudyMenu";
import MarketingMenu from "@/components/navigation/MarketingMenu";
import SocialIcon from "@/components/icons/SocialIcon";
import SiteIcon from "@/components/icons/SiteIcon";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { ButtonLink } from "@/components/ui/Button";

export default function SiteHeader() {
  const navigationId = useId();
  const { brand } = useSiteContent();
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const socialLinks = brand.socialLinks.filter((item) => item.visible && socialHref(item.href));
  const closeNavigation = () => { setOpen(false); setActiveDropdown(null); };
  const navigation = brand.navigation.filter((item, index, items) => items.findIndex((other) => safeHref(other.href) === safeHref(item.href)) === index);
  useEffect(() => {
    if (!open && !activeDropdown) return;
    const dismiss = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) { setOpen(false); setActiveDropdown(null); }
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open, activeDropdown]);
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    {(brand.announcement || brand.phone || brand.email || socialLinks.length > 0) && <div className="top-bar"><div className="top-bar-inner">
      {brand.announcement && <span className="top-bar-note">{brand.announcement}</span>}
      <div className="top-bar-actions">
        {brand.email && <a className="top-bar-email" href={`mailto:${brand.email}`}><SiteIcon name="mail" />{brand.email}</a>}
        {brand.phone && <a className="top-bar-phone" href={`tel:${brand.phone.replace(/[^+\d]/g, "")}`}><SiteIcon name="phone" />{brand.phone}</a>}
        {socialLinks.length > 0 && <nav className="social-links" aria-label="Social media">{socialLinks.map((item, index) => <a key={index} href={socialHref(item.href)} target="_blank" rel="noopener noreferrer" aria-label={`${item.label} (opens in a new tab)`} title={item.label}><SocialIcon name={item.label} /></a>)}</nav>}
      </div>
    </div></div>}
    <header ref={header} className="site-header" onKeyDown={(event) => { if (event.key === "Escape" && (open || activeDropdown)) { closeNavigation(); toggle.current?.focus(); } }}>
      <Link className="brand" href="/" aria-label={`${brand.name} home`} onClick={closeNavigation}><BrandLogo /></Link>
      <button ref={toggle} type="button" className="menu-toggle" aria-expanded={open} aria-controls={navigationId} onClick={() => { setOpen(!open); setActiveDropdown(null); }}>{open ? "Close ✕" : "Menu ☰"}</button>
      <nav id={navigationId} className={open ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
        {navigation.map((item) => {
          const href = safeHref(item.href);
          const kind = href === "/study-abroad" ? "study" : href === "/work-abroad" ? "work" : null;
          if (href === "/digital-marketing") return <MarketingMenu key={href} label={item.label} current={pathname === href} open={activeDropdown === href} onOpen={() => setActiveDropdown(href)} onToggle={() => setActiveDropdown(activeDropdown === href ? null : href)} onClose={() => setActiveDropdown((active) => active === href ? null : active)} onNavigate={closeNavigation} />;
          if (href === "/domestic-study") return <DomesticStudyMenu key={href} label={item.label} current={pathname === href} open={activeDropdown === href} onOpen={() => setActiveDropdown(href)} onToggle={() => setActiveDropdown(activeDropdown === href ? null : href)} onClose={() => setActiveDropdown((active) => active === href ? null : active)} onNavigate={closeNavigation} />;
          return kind ? <PathwayMenu key={href} kind={kind} label={item.label} current={pathname === href} open={activeDropdown === href} onOpen={() => setActiveDropdown(href)} onToggle={() => setActiveDropdown(activeDropdown === href ? null : href)} onClose={() => setActiveDropdown((active) => active === href ? null : active)} onNavigate={closeNavigation} /> : <Link key={href} href={href} onClick={closeNavigation} aria-current={pathname === href ? "page" : undefined}>{item.label}</Link>;
        })}
        <ButtonLink className="header-consultation" href="/#book" onClick={closeNavigation}>{brand.contactLabel}</ButtonLink>
      </nav>
    </header>
    <WhatsAppButton />
  </>;
}
