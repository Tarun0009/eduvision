"use client";

import Link from "next/link";
import { useSiteContent } from "@/components/providers/ContentProvider";
import { safeHref, socialHref } from "@/lib/site-content";
import BrandLogo from "@/components/layout/BrandLogo";
import SocialIcon from "@/components/icons/SocialIcon";
import SiteIcon from "@/components/icons/SiteIcon";

const serviceLinks = [{ label: "Study abroad", href: "/study-abroad" }, { label: "Work abroad", href: "/work-abroad" }, { label: "Domestic Study", href: "/domestic-study" }, { label: "Digital marketing", href: "/digital-marketing" }];

export default function SiteFooter() {
  const { brand, pages, about } = useSiteContent();
  const socialLinks = brand.socialLinks.filter((item) => item.visible && socialHref(item.href));
  const directions = socialHref(about.mapUrl) || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(brand.address.replaceAll("\n", ", "))}`;
  const companyLinks = [...brand.navigation.filter((item) => !serviceLinks.some((service) => service.href === item.href)), { label: "About us", href: "/about" }, { label: "Get in touch", href: "/#book" }, ...pages.filter((page) => page.visible).map((page) => ({ label: page.title, href: "/page?slug=" + encodeURIComponent(page.slug) }))].filter((item, index, all) => all.findIndex((link) => link.href === item.href) === index);
  return <footer className="site-footer">
    <div className="footer-intro container">
      <Link className="brand footer-brand" href="/" aria-label={`${brand.name} home`}><BrandLogo /></Link>
      <p className="footer-description">{brand.footerText}</p>
      {socialLinks.length > 0 && <div className="footer-connect"><span>Stay connected</span><nav className="footer-socials" aria-label="Footer social media">{socialLinks.map((item) => <a key={item.href} href={socialHref(item.href)} aria-label={`${item.label} (opens in a new tab)`} title={item.label} target="_blank" rel="noopener noreferrer"><SocialIcon name={item.label} /></a>)}</nav></div>}
    </div>
    <div className="footer-main container">
      <nav aria-label="Our services"><h3>Our services</h3>{serviceLinks.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
      <nav aria-label="Company"><h3>Company</h3>{companyLinks.map((item) => <Link key={item.href} href={safeHref(item.href)}>{item.label}</Link>)}</nav>
      <div className="footer-contact"><h3>Let’s talk</h3><address>
        {brand.phone && <a href={`tel:${brand.phone.replace(/[^+\d]/g, "")}`}><SiteIcon name="phone" /><span><small>Call us</small>{brand.phone}</span></a>}
        {brand.email && <a href={`mailto:${brand.email}`}><SiteIcon name="mail" /><span><small>Email us</small>{brand.email}</span></a>}
      </address></div>
      <div className="footer-office"><h3>Visit our office</h3>{brand.address && <><address className="prose">{brand.address}</address><a className="footer-directions" href={directions} aria-label="Get directions (opens in a new tab)" target="_blank" rel="noopener noreferrer"><SiteIcon name="pin" />Get directions</a></>}{about.openingHours && <p className="footer-hours prose">{about.openingHours}</p>}</div>
    </div>
    <div className="footer-bottom container"><span>{brand.copyright}</span><nav aria-label="Footer utility links"><Link href="/privacy">Privacy notice</Link><a className="footer-back-top" href="#main-content">Back to top</a></nav></div>
  </footer>;
}
