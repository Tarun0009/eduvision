"use client";
import { cx } from "@/lib/class-names";
import Link from "next/link";
import { useSiteContent } from "@/components/providers/ContentProvider";
import { socialHref } from "@/lib/site-content";
import BrandLogo from "@/components/layout/BrandLogo";
import SocialIcon from "@/components/icons/SocialIcon";
import SiteIcon from "@/components/icons/SiteIcon";
import FooterNavigation from "./FooterNavigation";
import { footerGroups } from "@/content/navigation";
import { companyName, footerDescription } from "@/content/homepage";
export default function SiteFooter({ compact = false }: { compact?: boolean }) {
  const { brand, about } = useSiteContent();
  const copyrightYear = brand.copyright.match(/\b20\d{2}\b/)?.[0] ?? "2026";
  const socialLinks = brand.socialLinks.filter(
    (item) => item.visible && socialHref(item.href),
  );
  const directions =
    socialHref(about.mapUrl) ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(brand.address.replaceAll("\n", ", "))}`;
  return (
    <footer
      className={cx(
        "site-footer",
        "u-components-layout-sitefooter-footer [&.u-components-layout-sitefooter-footer]:[--footer-text:#4c6170]",
        "[&.u-components-layout-sitefooter-footer]:[--footer-line:#d6e1e5]",
        "[&.u-components-layout-sitefooter-footer]:[--footer-accent:#08676b]",
        "[&.u-components-layout-sitefooter-footer]:[background:var(--paper)]",
        "[&.u-components-layout-sitefooter-footer]:[border-top:1px_solid_var(--footer-line)]",
        "[&.u-components-layout-sitefooter-footer]:[color:#123158]",
        "[&.u-components-layout-sitefooter-footer]:[overflow-wrap:anywhere]",
        "[&.u-components-layout-sitefooter-footer_a]:[text-underline-offset:4px]",
        "[&.u-components-layout-sitefooter-footer_a:focus-visible]:[outline:2px_solid_var(--footer-accent)]",
        "[&.u-components-layout-sitefooter-footer_a:focus-visible]:[outline-offset:4px]",
      )}
    >
      <div
        className={cx(
          "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
        )}
      >
        {!compact && (
          <div
            className={cx(
              "u-components-layout-sitefooter-main [&.u-components-layout-sitefooter-main]:grid",
              "[&.u-components-layout-sitefooter-main]:[grid-template-columns:minmax(0,_1.2fr)_minmax(0,_1fr)]",
              "[&.u-components-layout-sitefooter-main]:items-start [&.u-components-layout-sitefooter-main]:gap-12",
              "[&.u-components-layout-sitefooter-main]:[padding-block:32px_24px]",
              "[&.u-components-layout-sitefooter-main_>_*]:min-w-0 max-[1100px]:[&.u-components-layout-sitefooter-main]:gap-8",
              "max-[900px]:[&.u-components-layout-sitefooter-main]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
              "max-[900px]:[&.u-components-layout-sitefooter-main]:gap-6",
              "max-[900px]:[&.u-components-layout-sitefooter-main]:[padding-block:28px_20px]",
              "max-[600px]:[&.u-components-layout-sitefooter-main]:[grid-template-columns:minmax(0,_1fr)]",
              "max-[600px]:[&.u-components-layout-sitefooter-main]:gap-5",
              "max-[600px]:[&.u-components-layout-sitefooter-main]:[padding-block:24px_18px]",
            )}
          >
            <div>
              <Link
                className={cx(
                  "u-components-layout-sitefooter-brandLink [&.u-components-layout-sitefooter-brandLink]:inline-flex",
                  "[&.u-components-layout-sitefooter-brandLink]:[max-width:100%]",
                  "[&.u-components-layout-sitefooter-brandLink]:[border-radius:3px]",
                  "[&.u-components-layout-sitefooter-brandLink_.ui-brand-logo]:[width:184px]",
                  "[&.u-components-layout-sitefooter-brandLink_.ui-brand-logo]:[border-radius:0]",
                  "[&.u-components-layout-sitefooter-brandLink_.ui-brand-logo]:[mix-blend-mode:multiply]",
                )}
                href="/"
                aria-label={`${companyName} home`}
              >
                <BrandLogo />
              </Link>
              <p
                className={cx(
                  "u-components-layout-sitefooter-description [&.u-components-layout-sitefooter-description]:[max-width:56ch]",
                  "[&.u-components-layout-sitefooter-description]:[margin:12px_0_14px]",
                  "[&.u-components-layout-sitefooter-description]:[font-size:.9375rem]",
                  "[&.u-components-layout-sitefooter-description]:[line-height:1.65]",
                  "[&.u-components-layout-sitefooter-description]:[color:var(--footer-text)]",
                  "max-[600px]:[&.u-components-layout-sitefooter-description]:max-w-none",
                )}
              >
                {footerDescription}
              </p>
              {socialLinks.length > 0 && (
                <nav
                  className={cx(
                    "u-components-layout-sitefooter-socials [&.u-components-layout-sitefooter-socials]:flex",
                    "[&.u-components-layout-sitefooter-socials]:flex-wrap [&.u-components-layout-sitefooter-socials]:gap-2",
                    "[&.u-components-layout-sitefooter-socials_a]:inline-grid",
                    "[&.u-components-layout-sitefooter-socials_a]:[place-items:center]",
                    "[&.u-components-layout-sitefooter-socials_a]:[width:36px]",
                    "[&.u-components-layout-sitefooter-socials_a]:[height:36px]",
                    "[&.u-components-layout-sitefooter-socials_a]:[border:1px_solid_#cbd9e0]",
                    "[&.u-components-layout-sitefooter-socials_a]:[border-radius:6px]",
                    "[&.u-components-layout-sitefooter-socials_a]:[background:#fff]",
                    "[&.u-components-layout-sitefooter-socials_a]:[transition:color_180ms,_border-color_180ms,_background-color_180ms]",
                    "[&.u-components-layout-sitefooter-socials_svg]:[width:17px]",
                    "[&.u-components-layout-sitefooter-socials_svg]:[height:17px]",
                    "[@media(hover:_hover)]:[&.u-components-layout-sitefooter-socials_a:hover]:[color:white]",
                    "[@media(hover:_hover)]:[&.u-components-layout-sitefooter-socials_a:hover]:[background:#123158]",
                    "[@media(hover:_hover)]:[&.u-components-layout-sitefooter-socials_a:hover]:[border-color:#123158]",
                    "[@media(max-width:_900px),_(pointer:_coarse)]:[&.u-components-layout-sitefooter-socials_a]:[width:40px]",
                    "[@media(max-width:_900px),_(pointer:_coarse)]:[&.u-components-layout-sitefooter-socials_a]:[height:40px]",
                    "motion-reduce:[&.u-components-layout-sitefooter-socials_a]:[transition:none]",
                  )}
                  aria-label="Footer social media"
                >
                  {socialLinks.map((item) => (
                    <a
                      key={item.href}
                      href={socialHref(item.href)}
                      aria-label={`${item.label} (opens in a new tab)`}
                      title={item.label}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <SocialIcon name={item.label} />
                    </a>
                  ))}
                </nav>
              )}
            </div>

            <div
              className={cx(
                "u-components-layout-sitefooter-contact [&.u-components-layout-sitefooter-contact]:[justify-self:end]",
                "[&.u-components-layout-sitefooter-contact]:[max-width:440px]",
                "max-[900px]:[&.u-components-layout-sitefooter-contact]:pl-5",
                "max-[900px]:[&.u-components-layout-sitefooter-contact]:[border-left:1px_solid_var(--footer-line)]",
                "max-[600px]:[&.u-components-layout-sitefooter-contact]:[justify-self:stretch]",
                "max-[600px]:[&.u-components-layout-sitefooter-contact]:max-w-none",
                "max-[600px]:[&.u-components-layout-sitefooter-contact]:[padding:18px_0_0]",
                "max-[600px]:[&.u-components-layout-sitefooter-contact]:[border-left:0]",
                "max-[600px]:[&.u-components-layout-sitefooter-contact]:[border-top:1px_solid_var(--footer-line)]",
              )}
            >
              <h2
                className={cx(
                  "u-components-layout-sitefooter-columnTitle [&.u-components-layout-sitefooter-columnTitle]:[margin:0_0_8px]",
                  "[&.u-components-layout-sitefooter-columnTitle]:[font-size:.9375rem]",
                  "[&.u-components-layout-sitefooter-columnTitle]:[line-height:1.5]",
                  "[&.u-components-layout-sitefooter-columnTitle]:[font-weight:650]",
                  "[&.u-components-layout-sitefooter-columnTitle]:[letter-spacing:0]",
                  "[&.u-components-layout-sitefooter-columnTitle]:[text-wrap:initial]",
                  "max-[900px]:[&.u-components-layout-sitefooter-columnTitle]:mt-0",
                )}
              >
                Get in touch
              </h2>
              <address
                className={cx(
                  "u-components-layout-sitefooter-contactDetails [&.u-components-layout-sitefooter-contactDetails]:grid",
                  "[&.u-components-layout-sitefooter-contactDetails]:gap-0 [&.u-components-layout-sitefooter-contactDetails]:m-0",
                  "[&.u-components-layout-sitefooter-contactDetails]:[font-style:normal]",
                  "[&.u-components-layout-sitefooter-contactDetails]:[font-size:.875rem]",
                  "[&.u-components-layout-sitefooter-contactDetails]:[line-height:1.65]",
                )}
              >
                {brand.phone && (
                  <a
                    className={cx(
                      "u-components-layout-sitefooter-contactLink [&.u-components-layout-sitefooter-contactLink]:flex",
                      "[&.u-components-layout-sitefooter-contactLink]:items-center",
                      "[&.u-components-layout-sitefooter-contactLink]:[gap:10px]",
                      "[&.u-components-layout-sitefooter-contactLink]:[min-height:32px]",
                      "[&.u-components-layout-sitefooter-contactLink]:[width:fit-content]",
                      "[&.u-components-layout-sitefooter-contactLink]:[max-width:100%]",
                      "[&.u-components-layout-sitefooter-contactLink]:[color:#123158]",
                      "[&.u-components-layout-sitefooter-contactLink_span]:min-w-0",
                      "[&.u-components-layout-sitefooter-contactLink_svg]:[flex-shrink:0]",
                      "[&.u-components-layout-sitefooter-contactLink_svg]:[width:18px]",
                      "[&.u-components-layout-sitefooter-contactLink_svg]:[height:18px]",
                      "[&.u-components-layout-sitefooter-contactLink_svg]:[color:var(--footer-accent)]",
                      "[@media(hover:_hover)]:[&.u-components-layout-sitefooter-contactLink:hover]:[color:var(--footer-accent)]",
                      "[@media(hover:_hover)]:[&.u-components-layout-sitefooter-contactLink:hover]:underline",
                      "[@media(max-width:_900px),_(pointer:_coarse)]:[&.u-components-layout-sitefooter-contactLink]:[min-height:40px]",
                    )}
                    href={`tel:${brand.phone.replace(/[^+\d]/g, "")}`}
                  >
                    <SiteIcon name="phone" />
                    <span>{brand.phone}</span>
                  </a>
                )}
                {brand.email && (
                  <a
                    className={cx(
                      "u-components-layout-sitefooter-contactLink [&.u-components-layout-sitefooter-contactLink]:flex",
                      "[&.u-components-layout-sitefooter-contactLink]:items-center",
                      "[&.u-components-layout-sitefooter-contactLink]:[gap:10px]",
                      "[&.u-components-layout-sitefooter-contactLink]:[min-height:32px]",
                      "[&.u-components-layout-sitefooter-contactLink]:[width:fit-content]",
                      "[&.u-components-layout-sitefooter-contactLink]:[max-width:100%]",
                      "[&.u-components-layout-sitefooter-contactLink]:[color:#123158]",
                      "[&.u-components-layout-sitefooter-contactLink_span]:min-w-0",
                      "[&.u-components-layout-sitefooter-contactLink_svg]:[flex-shrink:0]",
                      "[&.u-components-layout-sitefooter-contactLink_svg]:[width:18px]",
                      "[&.u-components-layout-sitefooter-contactLink_svg]:[height:18px]",
                      "[&.u-components-layout-sitefooter-contactLink_svg]:[color:var(--footer-accent)]",
                      "[@media(hover:_hover)]:[&.u-components-layout-sitefooter-contactLink:hover]:[color:var(--footer-accent)]",
                      "[@media(hover:_hover)]:[&.u-components-layout-sitefooter-contactLink:hover]:underline",
                      "[@media(max-width:_900px),_(pointer:_coarse)]:[&.u-components-layout-sitefooter-contactLink]:[min-height:40px]",
                    )}
                    href={`mailto:${brand.email}`}
                  >
                    <SiteIcon name="mail" />
                    <span>{brand.email}</span>
                  </a>
                )}
                {brand.address && (
                  <div
                    className={cx(
                      "u-components-layout-sitefooter-office [&.u-components-layout-sitefooter-office_>_svg]:[flex-shrink:0]",
                      "[&.u-components-layout-sitefooter-office_>_svg]:[width:18px]",
                      "[&.u-components-layout-sitefooter-office_>_svg]:[height:18px]",
                      "[&.u-components-layout-sitefooter-office_>_svg]:[color:var(--footer-accent)]",
                      "[&.u-components-layout-sitefooter-office]:flex [&.u-components-layout-sitefooter-office]:items-start",
                      "[&.u-components-layout-sitefooter-office]:[gap:10px] [&.u-components-layout-sitefooter-office]:mt-2",
                      "[&.u-components-layout-sitefooter-office_>_svg]:mt-1 [&.u-components-layout-sitefooter-office_>_div]:min-w-0",
                      "[&.u-components-layout-sitefooter-office_p]:m-0",
                      "[&.u-components-layout-sitefooter-office_p]:[color:var(--footer-text)]",
                      "[&.u-components-layout-sitefooter-office_p]:whitespace-pre-line",
                      "[&.u-components-layout-sitefooter-office_p]:text-pretty",
                    )}
                  >
                    <SiteIcon name="pin" />
                    <div>
                      <p>{brand.address}</p>
                      <a
                        className={cx(
                          "u-components-layout-sitefooter-directions [&.u-components-layout-sitefooter-directions]:inline-flex",
                          "[&.u-components-layout-sitefooter-directions]:items-center",
                          "[&.u-components-layout-sitefooter-directions]:[min-height:32px]",
                          "[&.u-components-layout-sitefooter-directions]:[margin-top:2px]",
                          "[&.u-components-layout-sitefooter-directions]:[color:var(--footer-accent)]",
                          "[&.u-components-layout-sitefooter-directions]:[font-size:.875rem]",
                          "[&.u-components-layout-sitefooter-directions]:font-semibold",
                          "[&.u-components-layout-sitefooter-directions]:underline",
                          "[&.u-components-layout-sitefooter-directions]:[text-decoration-color:#9bbabc]",
                          "[@media(hover:_hover)]:[&.u-components-layout-sitefooter-directions:hover]:[text-decoration-color:currentColor]",
                          "[@media(max-width:_900px),_(pointer:_coarse)]:[&.u-components-layout-sitefooter-directions]:[min-height:40px]",
                        )}
                        href={directions}
                        aria-label="Get directions (opens in a new tab)"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Get directions
                      </a>
                    </div>
                  </div>
                )}
              </address>
              {about.openingHours && (
                <p
                  className={cx(
                    "u-components-layout-sitefooter-hours [&.u-components-layout-sitefooter-hours]:whitespace-pre-line",
                    "[&.u-components-layout-sitefooter-hours]:[margin:8px_0_0_30px]",
                    "[&.u-components-layout-sitefooter-hours]:[color:var(--footer-text)]",
                    "[&.u-components-layout-sitefooter-hours]:[font-size:.875rem]",
                  )}
                >
                  {about.openingHours}
                </p>
              )}
            </div>
          </div>
        )}

        <div
          className={cx(
            "u-components-layout-sitefooter-navigationGroup [&.u-components-layout-sitefooter-navigationGroup_>_*]:min-w-0",
            "[&.u-components-layout-sitefooter-navigationGroup]:grid",
            "[&.u-components-layout-sitefooter-navigationGroup]:[grid-template-columns:repeat(5,_minmax(0,_1fr))]",
            "[&.u-components-layout-sitefooter-navigationGroup]:gap-6",
            compact ? "" : "[&.u-components-layout-sitefooter-navigationGroup]:[border-top:1px_solid_var(--footer-line)]",
            "[&.u-components-layout-sitefooter-navigationGroup]:py-5",
            "max-[1100px]:[&.u-components-layout-sitefooter-navigationGroup]:[grid-template-columns:repeat(3,_minmax(0,_1fr))]",
            "max-[1100px]:[&.u-components-layout-sitefooter-navigationGroup]:gap-5",
            "max-[600px]:[&.u-components-layout-sitefooter-navigationGroup]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
            "max-[600px]:[&.u-components-layout-sitefooter-navigationGroup]:[gap:18px_20px]",
            "max-[600px]:[&.u-components-layout-sitefooter-navigationGroup]:[padding-block:18px]",
          )}
        >
          {footerGroups.map((group) => (
            <FooterNavigation
              key={group.title}
              title={group.title}
              links={group.links}
            />
          ))}
        </div>

        <div
          className={cx(
            "u-components-layout-sitefooter-base [&.u-components-layout-sitefooter-base]:flex",
            "[&.u-components-layout-sitefooter-base]:items-center [&.u-components-layout-sitefooter-base]:justify-between",
            "[&.u-components-layout-sitefooter-base]:flex-wrap [&.u-components-layout-sitefooter-base]:[gap:4px_24px]",
            "[&.u-components-layout-sitefooter-base]:[padding-block:10px]",
            "[&.u-components-layout-sitefooter-base]:[border-top:1px_solid_var(--footer-line)]",
            "max-[600px]:[&.u-components-layout-sitefooter-base]:block",
            "max-[600px]:[&.u-components-layout-sitefooter-base]:[padding-block:8px_max(12px,_env(safe-area-inset-bottom))]",
          )}
        >
          <nav
            className={cx(
              "u-components-layout-sitefooter-legal [&.u-components-layout-sitefooter-legal]:flex",
              "[&.u-components-layout-sitefooter-legal]:flex-wrap [&.u-components-layout-sitefooter-legal]:items-center",
              "[&.u-components-layout-sitefooter-legal]:[gap:4px_20px] [&.u-components-layout-sitefooter-legal_a]:inline-flex",
              "[&.u-components-layout-sitefooter-legal_a]:items-center",
              "[&.u-components-layout-sitefooter-legal_a]:[min-height:32px]",
              "[&.u-components-layout-sitefooter-legal_a]:[color:var(--footer-text)]",
              "[&.u-components-layout-sitefooter-legal_a]:[font-size:.75rem]",
              "max-[600px]:[&.u-components-layout-sitefooter-legal]:grid",
              "max-[600px]:[&.u-components-layout-sitefooter-legal]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
              "max-[600px]:[&.u-components-layout-sitefooter-legal]:[gap:0_16px]",
              "[@media(max-width:_900px),_(pointer:_coarse)]:[&.u-components-layout-sitefooter-legal_a]:[min-height:40px]",
            )}
            aria-label="Legal pages"
          >
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
            <Link href="/disclaimer">Disclaimer</Link>
            <Link href="/refund-policy">Refund &amp; Cancellation</Link>
          </nav>

          <div
            className={cx(
              "u-components-layout-sitefooter-bottom [&.u-components-layout-sitefooter-bottom]:flex",
              "[&.u-components-layout-sitefooter-bottom]:items-center",
              "[&.u-components-layout-sitefooter-bottom]:justify-between [&.u-components-layout-sitefooter-bottom]:flex-wrap",
              "[&.u-components-layout-sitefooter-bottom]:[gap:4px_20px]",
              "[&.u-components-layout-sitefooter-bottom]:[font-size:.75rem]",
              "[&.u-components-layout-sitefooter-bottom]:[color:var(--footer-text)]",
              "[&.u-components-layout-sitefooter-bottom_p]:m-0 [&.u-components-layout-sitefooter-bottom_p]:[color:inherit]",
              "[&.u-components-layout-sitefooter-bottom_nav]:flex [&.u-components-layout-sitefooter-bottom_nav]:items-center",
              "[&.u-components-layout-sitefooter-bottom_nav]:flex-wrap",
              "[&.u-components-layout-sitefooter-bottom_nav]:[gap:4px_20px]",
              "[&.u-components-layout-sitefooter-bottom_a]:inline-flex",
              "[&.u-components-layout-sitefooter-bottom_a]:items-center",
              "[&.u-components-layout-sitefooter-bottom_a]:[min-height:32px]",
              "[@media(hover:_hover)]:[&.u-components-layout-sitefooter-bottom_a:hover]:[color:var(--footer-accent)]",
              "[@media(hover:_hover)]:[&.u-components-layout-sitefooter-bottom_a:hover]:underline",
              "max-[600px]:[&.u-components-layout-sitefooter-bottom]:mt-2",
              "[@media(max-width:_900px),_(pointer:_coarse)]:[&.u-components-layout-sitefooter-bottom_a]:[min-height:40px]",
            )}
          >
            <p>
              © {copyrightYear} {companyName} All rights reserved.
            </p>
            <nav aria-label="Footer utility links">
              <a href="#main-content">Back to top</a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
