"use client";

import { cx } from "@/lib/class-names";
import Link from "next/link";
import { useId } from "react";
import { usePathname } from "next/navigation";
import { useSiteContent } from "@/components/providers/ContentProvider";
import { socialHref } from "@/lib/site-content";
import BrandLogo from "@/components/layout/BrandLogo";
import WebsiteMenu from "@/components/navigation/WebsiteMenu";
import { useHeaderNavigation } from "@/components/navigation/useHeaderNavigation";
import { mainNavigation } from "@/content/navigation";
import { companyName } from "@/content/homepage";
import SocialIcon from "@/components/icons/SocialIcon";
import SiteIcon from "@/components/icons/SiteIcon";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { ButtonLink } from "@/components/ui/Button";
import styles from "./SiteHeader.styles";

export default function SiteHeader() {
  const navigationId = useId();
  const { brand } = useSiteContent();
  const {
    open,
    setOpen,
    activeDropdown,
    setActiveDropdown,
    header,
    toggle,
    closeNavigation,
  } = useHeaderNavigation();
  const pathname = usePathname();
  const socialLinks = brand.socialLinks.filter(
    (item) => item.visible && socialHref(item.href),
  );
  return (
    <>
      <a className={cx("skip-link")} href="#main-content">
        Skip to content
      </a>
      {(brand.announcement ||
        brand.phone ||
        brand.email ||
        socialLinks.length > 0) && (
        <div className={cx(`top-bar ${styles.topBar}`)}>
          <div className={cx("top-bar-inner")}>
            {brand.announcement && (
              <span className={cx("top-bar-note")}>{brand.announcement}</span>
            )}
            <div className={cx("top-bar-actions")}>
              {brand.email && (
                <a
                  className={cx("top-bar-email")}
                  href={`mailto:${brand.email}`}
                >
                  <SiteIcon name="mail" />
                  {brand.email}
                </a>
              )}
              {brand.phone && (
                <a
                  className={cx("top-bar-phone")}
                  href={`tel:${brand.phone.replace(/[^+\d]/g, "")}`}
                >
                  <SiteIcon name="phone" />
                  {brand.phone}
                </a>
              )}
              {socialLinks.length > 0 && (
                <nav className={cx("social-links")} aria-label="Social media">
                  {socialLinks.map((item, index) => (
                    <a
                      key={index}
                      href={socialHref(item.href)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.label} (opens in a new tab)`}
                      title={item.label}
                    >
                      <SocialIcon name={item.label} />
                    </a>
                  ))}
                </nav>
              )}
            </div>
          </div>
        </div>
      )}
      <header
        ref={header}
        className={cx(`site-header ${styles.header}`)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            closeNavigation();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && (open || activeDropdown)) {
            closeNavigation();
            toggle.current?.focus();
          }
        }}
      >
        {(open || activeDropdown) && (
          <button
            className={cx(styles.backdrop)}
            type="button"
            tabIndex={-1}
            aria-label="Close navigation"
            onClick={closeNavigation}
          />
        )}
        <div className={cx(`container ${styles.inner}`)}>
          <Link
            className={cx("brand")}
            href="/"
            aria-label={`${companyName} home`}
            onClick={closeNavigation}
          >
            <BrandLogo />
          </Link>
          <button
            ref={toggle}
            type="button"
            className={cx(`menu-toggle ${styles.toggle}`)}
            aria-expanded={open}
            aria-controls={navigationId}
            onClick={() => {
              setOpen(!open);
              setActiveDropdown(null);
            }}
          >
            <span>{open ? "Close" : "Menu"}</span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? (
                <path d="m6 6 12 12M6 18 18 6" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
          <nav
            id={navigationId}
            className={cx(open ? "main-nav is-open" : "main-nav")}
            aria-label="Main navigation"
          >
            {mainNavigation.map((item) => {
              const { href } = item;
              const current =
                pathname === href ||
                Boolean(
                  item.groups?.some((group) =>
                    group.links.some(
                      (link) =>
                        pathname === link.href.split("#")[0] ||
                        pathname.startsWith(`${link.href}/`),
                    ),
                  ),
                );
              return item.groups ? (
                <WebsiteMenu
                  key={href}
                  item={item}
                  current={current}
                  pathname={pathname}
                  open={activeDropdown === href}
                  onOpen={() => setActiveDropdown(href)}
                  onToggle={() =>
                    setActiveDropdown(activeDropdown === href ? null : href)
                  }
                  onClose={() =>
                    setActiveDropdown((active) =>
                      active === href ? null : active,
                    )
                  }
                  onNavigate={closeNavigation}
                />
              ) : (
                <Link
                  key={href}
                  href={href}
                  onClick={closeNavigation}
                  aria-current={current ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
            <ButtonLink
              className={cx("header-consultation")}
              href="/apply-now"
              onClick={closeNavigation}
            >
              Apply Now
            </ButtonLink>
          </nav>
        </div>
      </header>
      <WhatsAppButton />
    </>
  );
}
