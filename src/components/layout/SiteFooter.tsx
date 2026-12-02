"use client";

import Link from "next/link";
import { useSiteContent } from "@/components/providers/ContentProvider";
import { socialHref } from "@/lib/site-content";
import BrandLogo from "@/components/layout/BrandLogo";
import SocialIcon from "@/components/icons/SocialIcon";
import SiteIcon from "@/components/icons/SiteIcon";
import FooterNavigation from "./footer/FooterNavigation";
import styles from "./SiteFooter.module.css";

const serviceLinks = [
  { label: "Study abroad", href: "/study-abroad" },
  { label: "Work abroad", href: "/work-abroad" },
  { label: "Domestic Study", href: "/domestic-study" },
  { label: "Digital marketing", href: "/digital-marketing" },
];

export default function SiteFooter() {
  const { brand, pages, about } = useSiteContent();
  const socialLinks = brand.socialLinks.filter((item) => item.visible && socialHref(item.href));
  const directions = socialHref(about.mapUrl) || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(brand.address.replaceAll("\n", ", "))}`;
  const companyLinks = [
    ...brand.navigation.filter(item => !serviceLinks.some(service => service.href === item.href)),
    { label: "About us", href: "/about" },
    { label: "Get in touch", href: "/#book" },
    ...pages.filter(page => page.visible).map(page => ({
      label: page.title,
      href: "/page?slug=" + encodeURIComponent(page.slug),
    })),
  ].filter((item, index, all) => all.findIndex(link => link.href === item.href) === index);

  return (
    <footer className={`site-footer ${styles.footer}`}>
      <div className="container">
        <div className={styles.main}>
          <div className={styles.brandColumn}>
            <Link className={styles.brandLink} href="/" aria-label={`${brand.name} home`}>
              <BrandLogo />
            </Link>
            <p className={styles.description}>{brand.footerText}</p>
            {socialLinks.length > 0 && (
              <nav className={styles.socials} aria-label="Footer social media">
                {socialLinks.map(item => (
                  <a key={item.href} href={socialHref(item.href)}
                    aria-label={`${item.label} (opens in a new tab)`} title={item.label}
                    target="_blank" rel="noopener noreferrer">
                    <SocialIcon name={item.label} />
                  </a>
                ))}
              </nav>
            )}
          </div>

          <div className={styles.navigationGroup}>
            <FooterNavigation title="Our services" links={serviceLinks} />
            <FooterNavigation title="Company" links={companyLinks} />
          </div>

          <div className={styles.contact}>
            <h2 className={styles.columnTitle}>Get in touch</h2>
            <address className={styles.contactDetails}>
              {brand.phone && (
                <a className={styles.contactLink} href={`tel:${brand.phone.replace(/[^+\d]/g, "")}`}>
                  <SiteIcon name="phone" />
                  <span>{brand.phone}</span>
                </a>
              )}
              {brand.email && (
                <a className={styles.contactLink} href={`mailto:${brand.email}`}>
                  <SiteIcon name="mail" />
                  <span>{brand.email}</span>
                </a>
              )}
              {brand.address && (
                <div className={styles.office}>
                  <SiteIcon name="pin" />
                  <div>
                    <p>{brand.address}</p>
                    <a className={styles.directions} href={directions}
                      aria-label="Get directions (opens in a new tab)" target="_blank" rel="noopener noreferrer">
                      Get directions
                    </a>
                  </div>
                </div>
              )}
            </address>
            {about.openingHours && <p className={styles.hours}>{about.openingHours}</p>}
          </div>
        </div>

        <div className={styles.bottom}>
          <p>{brand.copyright}</p>
          <nav aria-label="Footer utility links">
            <Link href="/privacy">Privacy notice</Link>
            <a className={styles.backToTop} href="#main-content">
              Back to top
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 19V5m-6 6 6-6 6 6" />
              </svg>
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
