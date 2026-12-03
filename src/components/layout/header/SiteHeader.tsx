"use client";
import { cx } from "@/lib/class-names";
import { CONSULTATION_HREF } from "@/lib/site-config";
import Link from "next/link";
import { useId } from "react";
import { usePathname } from "next/navigation";
import { useSiteContent } from "@/components/providers/ContentProvider";
import { socialHref } from "@/lib/site-content";
import BrandLogo from "@/components/layout/BrandLogo";
import WebsiteMenu from "./WebsiteMenu";
import { useHeaderNavigation } from "./useHeaderNavigation";
import { mainNavigation } from "@/content/navigation";
import { companyName } from "@/content/homepage";
import SocialIcon from "@/components/icons/SocialIcon";
import SiteIcon from "@/components/icons/SiteIcon";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { ButtonLink } from "@/components/ui/Button";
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
      <a
        className={cx(
          "ui-skip-link fixed [top:-100px] [left:16px] [z-index:100] [background:white] [padding:12px_20px]",
          "[border:2px_solid_var(--ink)] [&:focus-visible]:[top:12px]",
        )}
        href="#main-content"
      >
        Skip to content
      </a>
      {(brand.announcement ||
        brand.phone ||
        brand.email ||
        socialLinks.length > 0) && (
        <div
          className={cx(
            "ui-top-bar [background:#0c2342] [color:#edf5ff] [font-size:.875rem] [border-bottom:1px_solid_#ffffff12]",
            "[&_.ui-social-links]:flex-nowrap [&_.ui-social-links]:gap-0 [&_.ui-social-links]:pl-4",
            "[&_.ui-social-links]:[border-left:1px_solid_#ffffff26] [&_.ui-social-links_a]:[width:40px]",
            "[&_.ui-social-links_a]:[height:44px] [&_.ui-social-links_a]:[border-radius:0]",
            "[&_.ui-social-links_a:hover]:[background:#ffffff0d] [&_.ui-social-links_a:hover]:[color:#8de0e1]",
            "max-[600px]:[&_.ui-social-links]:pl-2 max-[600px]:[&_.ui-social-links_a]:[width:36px]",
            "u-components-layout-siteheader-topBar",
            "[&.u-components-layout-siteheader-topBar_.ui-top-bar-inner]:[width:min(1184px,_calc(100%_-_64px))]",
            "[&.u-components-layout-siteheader-topBar_.ui-top-bar-inner]:[min-height:44px]",
            "[&.u-components-layout-siteheader-topBar_.ui-top-bar-note]:[font-size:.8125rem]",
            "[&.u-components-layout-siteheader-topBar_.ui-top-bar-actions]:gap-5",
            "[&.u-components-layout-siteheader-topBar_.ui-social-links]:pl-3",
            "max-[800px]:[&.u-components-layout-siteheader-topBar_.ui-top-bar-inner]:[width:calc(100%_-_40px)]",
            "max-[600px]:[&.u-components-layout-siteheader-topBar_.ui-top-bar-inner]:[min-height:40px]",
            "max-[600px]:[&.u-components-layout-siteheader-topBar_.ui-top-bar-actions]:[gap:0_8px]",
            "max-[600px]:[&.u-components-layout-siteheader-topBar_.ui-top-bar-phone]:[min-height:40px]",
            "max-[600px]:[&.u-components-layout-siteheader-topBar_.ui-top-bar-phone]:[height:40px]",
            "max-[600px]:[&.u-components-layout-siteheader-topBar_.ui-social-links_a]:[min-height:40px]",
            "max-[600px]:[&.u-components-layout-siteheader-topBar_.ui-social-links_a]:[height:40px]",
          )}
        >
          <div
            className={cx(
              "ui-top-bar-inner [width:min(1280px,_calc(100%_-_80px))] [min-height:44px] mx-auto flex items-center",
              "justify-between gap-6 max-[600px]:[width:calc(100%_-_32px)] max-[600px]:flex-nowrap max-[600px]:gap-0",
              "max-[600px]:[&_>_span]:[padding-block:6px] max-[1050px]:[width:calc(100%_-_48px)] max-[1050px]:gap-4",
            )}
          >
            {brand.announcement && (
              <span
                className={cx(
                  "ui-top-bar-note inline-flex items-center [gap:10px] [color:#d4e0ef] [line-height:1.5] [&_>_svg]:[width:15px]",
                  "[&_>_svg]:[height:15px] [&_>_svg]:[flex-shrink:0] [&_>_svg]:[color:#65c7ca] max-[800px]:[max-width:270px]",
                  "max-[600px]:hidden",
                )}
              >
                {brand.announcement}
              </span>
            )}
            <div
              className={cx(
                "ui-top-bar-actions flex items-center gap-6 ml-auto [&_>_a]:inline-flex [&_>_a]:items-center [&_>_a]:[gap:9px]",
                "[&_>_a]:[min-height:44px] [&_>_a]:whitespace-nowrap [&_>_a_>_svg]:[width:15px] [&_>_a_>_svg]:[height:15px]",
                "[&_>_a_>_svg]:[color:#9eb9d8] [&_>_a:hover]:[color:#8de0e1] max-[1050px]:gap-4",
                "max-[1050px]:[&_.ui-top-bar-email]:hidden max-[600px]:w-full max-[600px]:justify-between max-[600px]:flex-wrap",
                "max-[600px]:[gap:0_8px]",
              )}
            >
              {brand.email && (
                <a
                  className={cx("ui-top-bar-email")}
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
                <nav
                  className={cx(
                    "ui-social-links flex flex-wrap items-center [gap:2px] [&_a]:[width:34px] [&_a]:[height:34px] [&_a]:grid",
                    "[&_a]:[place-items:center] [&_a]:[border-radius:4px] [&_a:hover]:[background:#ffffff1f] [&_svg]:[width:16px]",
                    "[&_svg]:[height:16px] max-[600px]:ml-auto max-[600px]:[&_a]:[width:36px] max-[600px]:[&_a]:[height:36px]",
                  )}
                  aria-label="Social media"
                >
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
        className={cx(
          "ui-site-header [width:min(1320px,_calc(100%_-_40px))] [margin:10px_auto] [padding:6px_20px] [min-height:66px]",
          "flex justify-between items-center gap-6 [border:1px_solid_var(--line)] [border-radius:12px] [background:white]",
          "sticky [top:8px] [z-index:30] [box-shadow:0_6px_28px_#12315812] [&_.ui-brand-logo]:[width:170px]",
          "[&_.ui-brand-logo]:[height:auto] [&_.ui-brand-logo]:object-contain [&_.ui-brand-logo]:[mix-blend-mode:multiply]",
          "max-[1050px]:[padding:6px_16px] max-[600px]:[width:calc(100%_-_24px)] max-[600px]:[margin:10px_auto]",
          "max-[600px]:[min-height:64px] max-[600px]:[padding:6px_12px] max-[600px]:[top:8px]",
          "max-[600px]:[&_.ui-brand-logo]:[width:150px]",
          "u-components-layout-siteheader-header",
          "[&.u-components-layout-siteheader-header.ui-site-header]:[--navigation-bottom:124px]",
          "[&.u-components-layout-siteheader-header.ui-site-header]:[width:min(1240px,_calc(100%_-_40px))]",
          "[&.u-components-layout-siteheader-header.ui-site-header]:[min-height:76px]",
          "[&.u-components-layout-siteheader-header.ui-site-header]:p-0",
          "[&.u-components-layout-siteheader-header.ui-site-header]:[margin:14px_auto]",
          "[&.u-components-layout-siteheader-header.ui-site-header]:[top:12px]",
          "[&.u-components-layout-siteheader-header.ui-site-header]:[border:1px_solid_#e1e8e7]",
          "[&.u-components-layout-siteheader-header.ui-site-header]:rounded-full",
          "[&.u-components-layout-siteheader-header.ui-site-header]:[box-shadow:0_8px_30px_#102e420c]",
          "[&.u-components-layout-siteheader-header.ui-site-header]:[background:#fff]",
          "[&.u-components-layout-siteheader-header_.ui-brand-logo]:[width:176px]",
          "[&.u-components-layout-siteheader-header_.ui-brand-logo]:[border-radius:0]",
          "[&.u-components-layout-siteheader-header_.ui-main-nav]:flex",
          "[&.u-components-layout-siteheader-header_.ui-main-nav]:flex-wrap",
          "[&.u-components-layout-siteheader-header_.ui-main-nav]:items-center",
          "[&.u-components-layout-siteheader-header_.ui-main-nav]:gap-1",
          "[&.u-components-layout-siteheader-header_.ui-main-nav]:min-w-0",
          "[&.u-components-layout-siteheader-header_.ui-main-nav_>_a:not(.ui-header-consultation)]:inline-flex",
          "[&.u-components-layout-siteheader-header_.ui-main-nav_>_a:not(.ui-header-consultation)]:items-center",
          "[&.u-components-layout-siteheader-header_.ui-main-nav_>_a:not(.ui-header-consultation)]:[gap:6px]",
          "[&.u-components-layout-siteheader-header_.ui-main-nav_>_a:not(.ui-header-consultation)]:[min-height:44px]",
          "[&.u-components-layout-siteheader-header_.ui-main-nav_>_a:not(.ui-header-consultation)]:[padding:10px]",
          "[&.u-components-layout-siteheader-header_.ui-main-nav_>_a:not(.ui-header-consultation)]:rounded-full",
          "[&.u-components-layout-siteheader-header_.ui-main-nav_>_a:not(.ui-header-consultation)]:[color:#243e51]",
          "[&.u-components-layout-siteheader-header_.ui-main-nav_>_a:not(.ui-header-consultation)]:[font-size:.875rem]",
          "[&.u-components-layout-siteheader-header_.ui-main-nav_>_a:not(.ui-header-consultation)]:font-medium",
          "[&.u-components-layout-siteheader-header_.ui-main-nav_>_a:not(.ui-header-consultation)]:[transition:background-color_160ms,_color_160ms]",
          "[&.u-components-layout-siteheader-header_.ui-pathway-trigger]:inline-flex",
          "[&.u-components-layout-siteheader-header_.ui-pathway-trigger]:items-center",
          "[&.u-components-layout-siteheader-header_.ui-pathway-trigger]:[gap:6px]",
          "[&.u-components-layout-siteheader-header_.ui-pathway-trigger]:[min-height:44px]",
          "[&.u-components-layout-siteheader-header_.ui-pathway-trigger]:[padding:10px]",
          "[&.u-components-layout-siteheader-header_.ui-pathway-trigger]:rounded-full",
          "[&.u-components-layout-siteheader-header_.ui-pathway-trigger]:[color:#243e51]",
          "[&.u-components-layout-siteheader-header_.ui-pathway-trigger]:[font-size:.875rem]",
          "[&.u-components-layout-siteheader-header_.ui-pathway-trigger]:font-medium",
          "[&.u-components-layout-siteheader-header_.ui-pathway-trigger]:[transition:background-color_160ms,_color_160ms]",
          "[&.u-components-layout-siteheader-header_.ui-main-nav_>_a:hover]:[color:#08676b]",
          "[&.u-components-layout-siteheader-header_.ui-main-nav_>_a:hover]:[background:var(--paper)]",
          "[&.u-components-layout-siteheader-header_.ui-main-nav_>_a:hover]:no-underline",
          "[&.u-components-layout-siteheader-header_.ui-pathway-trigger:hover]:[color:#08676b]",
          "[&.u-components-layout-siteheader-header_.ui-pathway-trigger:hover]:[background:var(--paper)]",
          "[&.u-components-layout-siteheader-header_.ui-pathway-trigger:hover]:no-underline",
          "[&.u-components-layout-siteheader-header_.ui-main-nav_>_a[aria-current='page']]:[color:#08676b]",
          "[&.u-components-layout-siteheader-header_.ui-main-nav_>_a[aria-current='page']]:[background:var(--paper)]",
          "[&.u-components-layout-siteheader-header_.ui-main-nav_>_a[aria-current='page']]:no-underline",
          "[&.u-components-layout-siteheader-header_.ui-pathway-trigger[aria-current='page']]:[color:#08676b]",
          "[&.u-components-layout-siteheader-header_.ui-pathway-trigger[aria-current='page']]:[background:var(--paper)]",
          "[&.u-components-layout-siteheader-header_.ui-pathway-trigger[aria-current='page']]:no-underline",
          "[&.u-components-layout-siteheader-header_.ui-pathway-trigger[aria-expanded='true']]:[color:#08676b]",
          "[&.u-components-layout-siteheader-header_.ui-pathway-trigger[aria-expanded='true']]:[background:var(--paper)]",
          "[&.u-components-layout-siteheader-header_.ui-pathway-trigger[aria-expanded='true']]:no-underline",
          "[&.u-components-layout-siteheader-header_.ui-main-nav_>_.ui-header-consultation]:[margin-left:10px]",
          "[&.u-components-layout-siteheader-header_.ui-main-nav_>_.ui-header-consultation]:[padding:11px_18px]",
          "[&.u-components-layout-siteheader-header_.ui-main-nav_>_.ui-header-consultation]:[min-height:44px]",
          "[&.u-components-layout-siteheader-header_.ui-main-nav_>_.ui-header-consultation]:[color:#fff]",
          "[&.u-components-layout-siteheader-header_.ui-main-nav_>_.ui-header-consultation]:[background:#123158]",
          "[&.u-components-layout-siteheader-header_.ui-main-nav_>_.ui-header-consultation]:rounded-full",
          "[&.u-components-layout-siteheader-header_.ui-main-nav_>_.ui-header-consultation:hover]:[background:#08676b]",
          "[&.u-components-layout-siteheader-header_.ui-main-nav_>_.ui-header-consultation:hover]:[color:#fff]",
          "[&.u-components-layout-siteheader-header_.ui-menu-toggle]:hidden",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-menu-toggle]:inline-flex",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-menu-toggle]:items-center",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-menu-toggle]:justify-center",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-menu-toggle]:[padding:10px_14px]",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-menu-toggle]:[border:1px_solid_#d7e3e7]",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-menu-toggle]:rounded-full",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-menu-toggle]:[background:#fff]",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-menu-toggle[aria-expanded='true']]:[background:var(--paper)]",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-menu-toggle[aria-expanded='true']]:[border-color:#9ebebd]",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-menu-toggle[aria-expanded='true']]:[color:#08676b]",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-main-nav]:hidden",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-main-nav.ui-is-open]:flex",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-main-nav.ui-is-open]:flex-col",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-main-nav.ui-is-open]:flex-nowrap",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-main-nav.ui-is-open]:items-stretch",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-main-nav.ui-is-open]:justify-start",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-main-nav.ui-is-open]:absolute",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-main-nav.ui-is-open]:[top:calc(100%_+_12px)]",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-main-nav.ui-is-open]:[left:0]",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-main-nav.ui-is-open]:[right:0]",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-main-nav.ui-is-open]:[max-height:calc(100dvh_-_var(--navigation-bottom)_-_24px)]",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-main-nav.ui-is-open]:overflow-auto",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-main-nav.ui-is-open]:[overscroll-behavior:contain]",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-main-nav.ui-is-open]:gap-1",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-main-nav.ui-is-open]:[padding:14px]",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-main-nav.ui-is-open]:[border:1px_solid_#d7e3e7]",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-main-nav.ui-is-open]:[border-radius:22px]",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-main-nav.ui-is-open]:[background:#fff]",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-main-nav.ui-is-open]:[box-shadow:0_20px_48px_#102e4221]",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-main-nav.ui-is-open_>_*]:[flex-shrink:0]",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-main-nav_>_a:not(.ui-header-consultation)]:w-full",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-main-nav_>_a:not(.ui-header-consultation)]:[padding:13px_14px]",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-main-nav_>_a:not(.ui-header-consultation)]:[min-height:48px]",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-main-nav_>_a:not(.ui-header-consultation)]:[border-radius:8px]",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-main-nav_>_a:not(.ui-header-consultation)]:[font-size:1rem]",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-main-nav_>_a:not(.ui-header-consultation)]:[white-space:normal]",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-pathway-trigger]:w-full",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-pathway-trigger]:[padding:13px_14px]",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-pathway-trigger]:[min-height:48px]",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-pathway-trigger]:[border-radius:8px]",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-pathway-trigger]:[font-size:1rem]",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-pathway-trigger]:[white-space:normal]",
          "max-[1180px]:[&.u-components-layout-siteheader-header_.ui-main-nav_>_.ui-header-consultation]:[margin:12px_0_0]",
          "max-[600px]:[&.u-components-layout-siteheader-header.ui-site-header]:[width:calc(100%_-_24px)]",
          "max-[600px]:[&.u-components-layout-siteheader-header.ui-site-header]:[min-height:68px]",
          "max-[600px]:[&.u-components-layout-siteheader-header.ui-site-header]:my-3",
          "max-[600px]:[&.u-components-layout-siteheader-header.ui-site-header]:[top:8px]",
          "max-[600px]:[&.u-components-layout-siteheader-header_.ui-brand-logo]:[width:148px]",
          "max-[600px]:[&.u-components-layout-siteheader-header_.ui-main-nav.ui-is-open]:[padding:10px]",
          "motion-reduce:[&.u-components-layout-siteheader-header_.ui-pathway-trigger]:[transition:none]",
          "motion-reduce:[&.u-components-layout-siteheader-header_.ui-main-nav_>_a]:[transition:none]",
        )}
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
            className={cx(
              "u-components-layout-siteheader-backdrop [&.u-components-layout-siteheader-backdrop]:fixed",
              "[&.u-components-layout-siteheader-backdrop]:[inset:var(--navigation-bottom)_0_0]",
              "[&.u-components-layout-siteheader-backdrop]:[z-index:0] [&.u-components-layout-siteheader-backdrop]:[border:0]",
              "[&.u-components-layout-siteheader-backdrop]:p-0",
              "[&.u-components-layout-siteheader-backdrop]:[background:#09233326]",
              "[&.u-components-layout-siteheader-backdrop]:[backdrop-filter:blur(3px)]",
              "[&.u-components-layout-siteheader-backdrop]:[cursor:default]",
            )}
            type="button"
            tabIndex={-1}
            aria-label="Close navigation"
            onClick={closeNavigation}
          />
        )}
        <div
          className={cx(
            "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
            "u-components-layout-siteheader-inner [&.u-components-layout-siteheader-inner]:relative",
            "[&.u-components-layout-siteheader-inner]:[z-index:1] [&.u-components-layout-siteheader-inner]:flex",
            "[&.u-components-layout-siteheader-inner]:justify-between [&.u-components-layout-siteheader-inner]:items-center",
            "[&.u-components-layout-siteheader-inner]:gap-6 [&.u-components-layout-siteheader-inner]:w-full",
            "[&.u-components-layout-siteheader-inner]:[min-height:74px]",
            "[&.u-components-layout-siteheader-inner]:[padding:12px_26px]",
            "max-[600px]:[&.u-components-layout-siteheader-inner]:[min-height:66px]",
            "max-[600px]:[&.u-components-layout-siteheader-inner]:[padding:10px_16px]",
            "max-[600px]:[&.u-components-layout-siteheader-inner]:gap-3",
          )}
        >
          <Link
            className={cx(
              "ui-brand inline-flex items-center min-w-0 [line-height:1] [flex-shrink:0]",
            )}
            href="/"
            aria-label={`${companyName} home`}
            onClick={closeNavigation}
          >
            <BrandLogo />
          </Link>
          <button
            ref={toggle}
            type="button"
            className={cx(
              "ui-menu-toggle hidden [border:1px_solid_var(--line)] [background:white] [border-radius:6px] [padding:8px_12px]",
              "[min-height:44px] [font-size:.875rem] max-[800px]:block max-[1050px]:block",
              "u-components-layout-siteheader-toggle [&.u-components-layout-siteheader-toggle]:[gap:10px]",
            )}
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
            className={cx(
              open
                ? cx(
                    "ui-main-nav flex flex-nowrap justify-end items-center [gap:clamp(12px,_1.45vw,_22px)] [font-size:.875rem]",
                    "font-medium [&_>_a:not(.ui-button)]:[padding-block:10px] [&_a:hover]:underline",
                    "[&_a:hover]:[text-underline-offset:6px] [&_a[aria-current]]:underline",
                    "[&_a[aria-current]]:[text-underline-offset:6px] [&_.ui-menu-overview]:flex [&_.ui-menu-overview]:items-center",
                    "[&_.ui-menu-overview]:justify-between [&_.ui-menu-overview]:gap-2 [&_.ui-menu-overview]:[min-height:44px]",
                    "[&_.ui-menu-overview]:mt-4 [&_.ui-menu-overview]:[padding:10px]",
                    "[&_.ui-menu-overview]:[border-top:1px_solid_var(--line)] [&_.ui-menu-overview]:[color:var(--accent)]",
                    "[&_.ui-menu-overview]:[font-size:.8125rem] [&_.ui-menu-overview]:font-semibold",
                    "[&_.ui-menu-interest-grid_a:hover]:no-underline [&_.ui-menu-interest-grid_a:hover]:[border-color:#8fb4e8]",
                    "[&_.ui-menu-interest-grid_a:hover]:[background:var(--soft)] max-[1050px]:gap-4 max-[800px]:hidden",
                    "max-[800px]:[&.ui-is-open]:flex max-[800px]:[&.ui-is-open]:flex-col max-[800px]:[&.ui-is-open]:items-stretch",
                    "max-[800px]:[&.ui-is-open]:gap-2 max-[800px]:[&.ui-is-open]:absolute max-[800px]:[&.ui-is-open]:[top:100%]",
                    "max-[800px]:[&.ui-is-open]:[left:0] max-[800px]:[&.ui-is-open]:[right:0] max-[800px]:[&.ui-is-open]:p-5",
                    "max-[800px]:[&.ui-is-open]:[background:var(--paper)]",
                    "max-[800px]:[&.ui-is-open]:[border-bottom:1px_solid_var(--line)]",
                    "max-[800px]:[&.ui-is-open]:[box-shadow:0_12px_20px_#1231580d] max-[800px]:[&.ui-is-open]:[max-height:75vh]",
                    "max-[800px]:[&.ui-is-open]:overflow-auto max-[800px]:[&_>_a]:p-3 max-[1050px]:hidden",
                    "max-[1050px]:[&.ui-is-open]:flex max-[1050px]:[&.ui-is-open]:flex-col max-[1050px]:[&.ui-is-open]:items-stretch",
                    "max-[1050px]:[&.ui-is-open]:gap-2 max-[1050px]:[&.ui-is-open]:absolute",
                    "max-[1050px]:[&.ui-is-open]:[top:calc(100%_+_8px)] max-[1050px]:[&.ui-is-open]:[left:0]",
                    "max-[1050px]:[&.ui-is-open]:[right:0] max-[1050px]:[&.ui-is-open]:p-5",
                    "max-[1050px]:[&.ui-is-open]:[background:white] max-[1050px]:[&.ui-is-open]:[border:1px_solid_var(--line)]",
                    "max-[1050px]:[&.ui-is-open]:[border-radius:14px] max-[1050px]:[&.ui-is-open]:[box-shadow:0_12px_30px_#12315816]",
                    "max-[1050px]:[&.ui-is-open]:[max-height:min(75vh,_calc(100dvh_-_160px))]",
                    "max-[1050px]:[&.ui-is-open]:overflow-y-auto max-[1050px]:[&.ui-is-open]:[overscroll-behavior:contain]",
                    "max-[1050px]:[&_>_a]:p-3 max-[1050px]:[&_.ui-menu-overview]:mt-2 max-[1050px]:[&_.ui-menu-overview]:px-0",
                    "[&_>_a]:whitespace-nowrap [&_.ui-header-consultation]:[padding:12px_18px]",
                    "[&_.ui-header-consultation]:no-underline [&_>_a[aria-current='page']]:[color:var(--accent)]",
                    "[&_.ui-marketing-service-menu_a:hover]:no-underline",
                    "[&_.ui-marketing-service-menu_a:hover]:[background:var(--paper)]",
                    "[&_.ui-marketing-service-menu_a:focus-visible]:no-underline",
                    "[&_.ui-marketing-service-menu_a:focus-visible]:[background:var(--paper)]",
                    "max-[1200px]:[&.ui-is-open]:items-stretch max-[1050px]:[&.ui-is-open]:justify-start",
                    "max-[1050px]:[&.ui-is-open_>_*]:[flex-shrink:0] ui-is-open",
                  )
                : cx(
                    "ui-main-nav flex flex-nowrap justify-end items-center [gap:clamp(12px,_1.45vw,_22px)] [font-size:.875rem]",
                    "font-medium [&_>_a:not(.ui-button)]:[padding-block:10px] [&_a:hover]:underline",
                    "[&_a:hover]:[text-underline-offset:6px] [&_a[aria-current]]:underline",
                    "[&_a[aria-current]]:[text-underline-offset:6px] [&_.ui-menu-overview]:flex [&_.ui-menu-overview]:items-center",
                    "[&_.ui-menu-overview]:justify-between [&_.ui-menu-overview]:gap-2 [&_.ui-menu-overview]:[min-height:44px]",
                    "[&_.ui-menu-overview]:mt-4 [&_.ui-menu-overview]:[padding:10px]",
                    "[&_.ui-menu-overview]:[border-top:1px_solid_var(--line)] [&_.ui-menu-overview]:[color:var(--accent)]",
                    "[&_.ui-menu-overview]:[font-size:.8125rem] [&_.ui-menu-overview]:font-semibold",
                    "[&_.ui-menu-interest-grid_a:hover]:no-underline [&_.ui-menu-interest-grid_a:hover]:[border-color:#8fb4e8]",
                    "[&_.ui-menu-interest-grid_a:hover]:[background:var(--soft)] max-[1050px]:gap-4 max-[800px]:hidden",
                    "max-[800px]:[&.ui-is-open]:flex max-[800px]:[&.ui-is-open]:flex-col max-[800px]:[&.ui-is-open]:items-stretch",
                    "max-[800px]:[&.ui-is-open]:gap-2 max-[800px]:[&.ui-is-open]:absolute max-[800px]:[&.ui-is-open]:[top:100%]",
                    "max-[800px]:[&.ui-is-open]:[left:0] max-[800px]:[&.ui-is-open]:[right:0] max-[800px]:[&.ui-is-open]:p-5",
                    "max-[800px]:[&.ui-is-open]:[background:var(--paper)]",
                    "max-[800px]:[&.ui-is-open]:[border-bottom:1px_solid_var(--line)]",
                    "max-[800px]:[&.ui-is-open]:[box-shadow:0_12px_20px_#1231580d] max-[800px]:[&.ui-is-open]:[max-height:75vh]",
                    "max-[800px]:[&.ui-is-open]:overflow-auto max-[800px]:[&_>_a]:p-3 max-[1050px]:hidden",
                    "max-[1050px]:[&.ui-is-open]:flex max-[1050px]:[&.ui-is-open]:flex-col max-[1050px]:[&.ui-is-open]:items-stretch",
                    "max-[1050px]:[&.ui-is-open]:gap-2 max-[1050px]:[&.ui-is-open]:absolute",
                    "max-[1050px]:[&.ui-is-open]:[top:calc(100%_+_8px)] max-[1050px]:[&.ui-is-open]:[left:0]",
                    "max-[1050px]:[&.ui-is-open]:[right:0] max-[1050px]:[&.ui-is-open]:p-5",
                    "max-[1050px]:[&.ui-is-open]:[background:white] max-[1050px]:[&.ui-is-open]:[border:1px_solid_var(--line)]",
                    "max-[1050px]:[&.ui-is-open]:[border-radius:14px] max-[1050px]:[&.ui-is-open]:[box-shadow:0_12px_30px_#12315816]",
                    "max-[1050px]:[&.ui-is-open]:[max-height:min(75vh,_calc(100dvh_-_160px))]",
                    "max-[1050px]:[&.ui-is-open]:overflow-y-auto max-[1050px]:[&.ui-is-open]:[overscroll-behavior:contain]",
                    "max-[1050px]:[&_>_a]:p-3 max-[1050px]:[&_.ui-menu-overview]:mt-2 max-[1050px]:[&_.ui-menu-overview]:px-0",
                    "[&_>_a]:whitespace-nowrap [&_.ui-header-consultation]:[padding:12px_18px]",
                    "[&_.ui-header-consultation]:no-underline [&_>_a[aria-current='page']]:[color:var(--accent)]",
                    "[&_.ui-marketing-service-menu_a:hover]:no-underline",
                    "[&_.ui-marketing-service-menu_a:hover]:[background:var(--paper)]",
                    "[&_.ui-marketing-service-menu_a:focus-visible]:no-underline",
                    "[&_.ui-marketing-service-menu_a:focus-visible]:[background:var(--paper)]",
                    "max-[1200px]:[&.ui-is-open]:items-stretch max-[1050px]:[&.ui-is-open]:justify-start",
                    "max-[1050px]:[&.ui-is-open_>_*]:[flex-shrink:0]",
                  ),
            )}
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
              className={cx("ui-header-consultation")}
              href={CONSULTATION_HREF}
              onClick={closeNavigation}
            >
              Book Consultation
            </ButtonLink>
          </nav>
        </div>
      </header>
      <WhatsAppButton />
    </>
  );
}
