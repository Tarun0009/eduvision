"use client";

import Link from "next/link";
import { useSiteContent } from "@/components/providers/ContentProvider";
import { socialHref } from "@/lib/site-content";
import BrandLogo from "@/components/layout/BrandLogo";
import SocialIcon from "@/components/icons/SocialIcon";
import SiteIcon from "@/components/icons/SiteIcon";
import FooterNavigation from "./footer/FooterNavigation";
import styles from "./SiteFooter.module.css";
import { footerGroups } from "@/content/navigation";
import { companyName, footerDescription } from "@/content/homepage";

export default function SiteFooter() {
  const { brand, about } = useSiteContent();
  const copyrightYear = brand.copyright.match(/\b20\d{2}\b/)?.[0] ?? "2026";
  const socialLinks = brand.socialLinks.filter((item) => item.visible && socialHref(item.href));
  const directions = socialHref(about.mapUrl) || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(brand.address.replaceAll("\n", ", "))}`;

  return (
    <footer className={`site-footer ${styles.footer}`}>
      <div className="container">
        <div className={styles.main}>
          <div className={styles.brandColumn}>
            <Link className={styles.brandLink} href="/" aria-label={`${companyName} home`}>
              <BrandLogo />
            </Link>
            <p className={styles.description}>{footerDescription}</p>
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

        <div className={styles.navigationGroup}>
          {footerGroups.map(group => <FooterNavigation key={group.title} title={group.title} links={group.links} />)}
        </div>

        <nav className={styles.legal} aria-label="Legal pages">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
          <Link href="/disclaimer">Disclaimer</Link>
          <Link href="/refund-policy">Refund &amp; Cancellation</Link>
        </nav>

        <div className={styles.bottom}>
          <p>© {copyrightYear} {companyName} All rights reserved.</p>
          <nav aria-label="Footer utility links">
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
