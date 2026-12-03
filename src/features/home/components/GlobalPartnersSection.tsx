"use client";
import { useState } from "react";
import Link from "next/link";
import { cx } from "@/lib/class-names";
import SiteImage from "@/components/media/SiteImage";
import { ButtonLink } from "@/components/ui/Button";
import {
  globalPartners,
  globalPartnersSection,
  type GlobalPartnerCategory,
} from "@/content/partners";
type Filter = "all" | GlobalPartnerCategory;
const filters: {
  id: Filter;
  label: string;
}[] = [
  { id: "all", label: "All Partners" },
  { id: "study-abroad", label: "Study Abroad" },
  { id: "work-abroad", label: "Work Abroad" },
];
export default function GlobalPartnersSection() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible =
    filter === "all"
      ? globalPartners
      : globalPartners.filter((partner) => partner.category === filter);
  return (
    <section
      className={cx(
        "u-features-home-partners-band [&.u-features-home-partners-band]:py-20",
        "[&.u-features-home-partners-band]:[border-top:1px_solid_#e5eeec]",
        "[&.u-features-home-partners-band]:[background:#f7fbfa]",
        "[&.u-features-home-partners-band]:[scroll-margin-top:112px] max-[800px]:[&.u-features-home-partners-band]:py-16",
        "max-[600px]:[&.u-features-home-partners-band]:py-12",
      )}
      id="global-partners"
      aria-labelledby="global-partners-title"
    >
      <div
        className={cx(
          "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
        )}
      >
        <div
          className={cx(
            "u-features-home-partners-header [&.u-features-home-partners-header]:flex",
            "[&.u-features-home-partners-header]:flex-wrap [&.u-features-home-partners-header]:items-end",
            "[&.u-features-home-partners-header]:justify-between [&.u-features-home-partners-header]:gap-6",
            "[&.u-features-home-partners-header]:mb-8 [&.u-features-home-partners-header_h2]:[max-width:640px]",
            "[&.u-features-home-partners-header_h2]:mb-3 [&.u-features-home-partners-header_p]:[max-width:62ch]",
            "[&.u-features-home-partners-header_p]:m-0 [&.u-features-home-partners-header_p]:[line-height:1.75]",
          )}
        >
          <div>
            <p
              className={cx(
                "u-features-home-brief-home-eyebrow [&.u-features-home-brief-home-eyebrow]:[color:#08676b]",
                "[&.u-features-home-brief-home-eyebrow]:[font-size:.875rem] [&.u-features-home-brief-home-eyebrow]:font-semibold",
                "[&.u-features-home-brief-home-eyebrow]:[margin-bottom:18px]",
                "max-[600px]:[&.u-features-home-brief-home-eyebrow]:[font-size:.8125rem]",
                "max-[600px]:[&.u-features-home-brief-home-eyebrow]:mb-4",
              )}
            >
              {globalPartnersSection.eyebrow}
            </p>
            <h2 id="global-partners-title">{globalPartnersSection.title}</h2>
            <p>{globalPartnersSection.description}</p>
          </div>
          <div
            className={cx(
              "u-features-home-partners-headerActions [&.u-features-home-partners-headerActions]:flex",
              "[&.u-features-home-partners-headerActions]:flex-wrap [&.u-features-home-partners-headerActions]:gap-3",
            )}
          >
            <ButtonLink
              href={globalPartnersSection.studyCta.href}
              variant="secondary"
            >
              {globalPartnersSection.studyCta.label}
            </ButtonLink>
            <ButtonLink
              href={globalPartnersSection.workCta.href}
              variant="secondary"
            >
              {globalPartnersSection.workCta.label}
            </ButtonLink>
          </div>
        </div>

        <div
          className={cx(
            "u-features-home-partners-tabs [&.u-features-home-partners-tabs]:inline-flex",
            "[&.u-features-home-partners-tabs]:flex-wrap [&.u-features-home-partners-tabs]:gap-2",
            "[&.u-features-home-partners-tabs]:p-1.5 [&.u-features-home-partners-tabs]:[border:1px_solid_#d8e4e2]",
            "[&.u-features-home-partners-tabs]:[border-radius:12px] [&.u-features-home-partners-tabs]:[background:#fff]",
            "[&.u-features-home-partners-tabs]:mb-7 [&.u-features-home-partners-tabs_button]:[min-height:40px]",
            "[&.u-features-home-partners-tabs_button]:px-4 [&.u-features-home-partners-tabs_button]:py-2",
            "[&.u-features-home-partners-tabs_button]:[border:0]",
            "[&.u-features-home-partners-tabs_button]:[border-radius:8px]",
            "[&.u-features-home-partners-tabs_button]:[background:transparent]",
            "[&.u-features-home-partners-tabs_button]:[color:#365563]",
            "[&.u-features-home-partners-tabs_button]:[font-size:0.875rem]",
            "[&.u-features-home-partners-tabs_button]:font-semibold",
            "[&.u-features-home-partners-tabs_button]:[transition:background_150ms,_color_150ms]",
            "[&.u-features-home-partners-tabs_button:hover]:[background:#eef5f4]",
            "[&.u-features-home-partners-tabs_button[aria-pressed='true']]:[background:#123158]",
            "[&.u-features-home-partners-tabs_button[aria-pressed='true']]:[color:#fff]",
            "[&.u-features-home-partners-tabs_button:focus-visible]:[outline:2px_solid_#08676b]",
            "[&.u-features-home-partners-tabs_button:focus-visible]:[outline-offset:2px]",
          )}
          role="group"
          aria-label="Filter global partners by pathway"
        >
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div
          className={cx(
            "u-features-home-partners-globalGrid [&.u-features-home-partners-globalGrid]:grid",
            "[&.u-features-home-partners-globalGrid]:[grid-template-columns:repeat(4,_minmax(0,_1fr))]",
            "[&.u-features-home-partners-globalGrid]:gap-5",
            "max-[1050px]:[&.u-features-home-partners-globalGrid]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
            "max-[600px]:[&.u-features-home-partners-globalGrid]:[grid-template-columns:minmax(0,_1fr)]",
          )}
        >
          {visible.map((partner) => {
            const targetHref =
              partner.href ??
              (partner.category === "study-abroad"
                ? "/international-admissions"
                : "/work-and-earn-abroad");
            return (
              <article
                key={partner.id}
                className={cx(
                  "u-features-home-partners-card group relative overflow-hidden",
                  "[&.u-features-home-partners-card]:[background:#fff]",
                  "[&.u-features-home-partners-card]:[border:1px_solid_#d8e4e2]",
                  "[&.u-features-home-partners-card]:[border-radius:20px] [&.u-features-home-partners-card]:p-6",
                  "[&.u-features-home-partners-card]:flex [&.u-features-home-partners-card]:flex-col",
                  "[&.u-features-home-partners-card]:gap-4 [&.u-features-home-partners-card]:min-w-0",
                  "[&.u-features-home-partners-card]:[box-shadow:0_3px_14px_#12364205]",
                  "[&.u-features-home-partners-card]:[transition:transform_300ms_ease-out,_border-color_300ms,_box-shadow_300ms,_background_300ms]",
                  "[&.u-features-home-partners-card::before]:[content:''] [&.u-features-home-partners-card::before]:absolute",
                  "[&.u-features-home-partners-card::before]:[inset:0_0_auto_0]",
                  "[&.u-features-home-partners-card::before]:[height:3px]",
                  "[&.u-features-home-partners-card::before]:[background:linear-gradient(90deg,_#08676b,_#123158)]",
                  "[&.u-features-home-partners-card::before]:[transform:scaleX(0)]",
                  "[&.u-features-home-partners-card::before]:[transform-origin:left]",
                  "[&.u-features-home-partners-card::before]:[transition:transform_320ms_cubic-bezier(.22,_1,_.36,_1)]",
                  "[@media(hover:_hover)_and_(pointer:_fine)]:[&.u-features-home-partners-card:hover]:[transform:translateY(-6px)]",
                  "[@media(hover:_hover)_and_(pointer:_fine)]:[&.u-features-home-partners-card:hover]:[border-color:#438e84]",
                  "[@media(hover:_hover)_and_(pointer:_fine)]:[&.u-features-home-partners-card:hover]:[box-shadow:0_18px_40px_-12px_#12364230]",
                  "[@media(hover:_hover)_and_(pointer:_fine)]:[&.u-features-home-partners-card:hover::before]:[transform:scaleX(1)]",
                  "[&.u-features-home-partners-card:focus-within]:[border-color:#438e84]",
                  "[&.u-features-home-partners-card:focus-within]:[box-shadow:0_18px_40px_-12px_#12364230]",
                  "[&.u-features-home-partners-card:focus-within::before]:[transform:scaleX(1)]",
                  "[&.u-features-home-partners-card_h3]:[font-size:1.1875rem]",
                  "[&.u-features-home-partners-card_h3]:[line-height:1.3]",
                  "[&.u-features-home-partners-card_h3]:[letter-spacing:-0.02em]",
                  "[&.u-features-home-partners-card_h3]:[color:#123158] [&.u-features-home-partners-card_h3]:m-0",
                  "[&.u-features-home-partners-card_h3]:[transition:color_300ms]",
                  "[@media(hover:_hover)_and_(pointer:_fine)]:[&.u-features-home-partners-card:hover_h3]:[color:#08676b]",
                  "[&.u-features-home-partners-card:focus-within_h3]:[color:#08676b] [&.u-features-home-partners-card_p]:m-0",
                  "[&.u-features-home-partners-card_p]:[font-size:0.9375rem]",
                  "[&.u-features-home-partners-card_p]:[line-height:1.65]",
                  "motion-reduce:[&.u-features-home-partners-card]:[transition:none]",
                  "motion-reduce:[&.u-features-home-partners-card:hover]:[transform:none]!",
                  "motion-reduce:[&.u-features-home-partners-card::before]:[transition:none]",
                )}
              >
                <div
                  className={cx(
                    "u-features-home-partners-cardTop [&.u-features-home-partners-cardTop]:flex",
                    "[&.u-features-home-partners-cardTop]:items-center [&.u-features-home-partners-cardTop]:justify-between",
                    "[&.u-features-home-partners-cardTop]:gap-3",
                  )}
                >
                  <div
                    className={cx(
                      "u-features-home-partners-logoBox [&.u-features-home-partners-logoBox]:w-12",
                      "[&.u-features-home-partners-logoBox]:h-12 [&.u-features-home-partners-logoBox]:[border-radius:14px]",
                      "[&.u-features-home-partners-logoBox]:[background:#eef5f4]",
                      "[&.u-features-home-partners-logoBox]:[border:1px_solid_#d4e3e0]",
                      "[&.u-features-home-partners-logoBox]:[color:#123158] [&.u-features-home-partners-logoBox]:grid",
                      "[&.u-features-home-partners-logoBox]:[place-items:center] [&.u-features-home-partners-logoBox]:font-semibold",
                      "[&.u-features-home-partners-logoBox]:[font-size:0.9375rem]",
                      "[&.u-features-home-partners-logoBox]:[letter-spacing:0.04em]",
                      "[&.u-features-home-partners-logoBox]:[flex-shrink:0] [&.u-features-home-partners-logoBox]:overflow-hidden",
                      "[&.u-features-home-partners-logoBox]:[transition:background-color_300ms,_border-color_300ms,_color_300ms,_transform_300ms]",
                      "[@media(hover:_hover)_and_(pointer:_fine)]:group-hover:[&.u-features-home-partners-logoBox]:[background:#08676b]",
                      "[@media(hover:_hover)_and_(pointer:_fine)]:group-hover:[&.u-features-home-partners-logoBox]:[border-color:#08676b]",
                      "[@media(hover:_hover)_and_(pointer:_fine)]:group-hover:[&.u-features-home-partners-logoBox]:[color:#fff]",
                      "[@media(hover:_hover)_and_(pointer:_fine)]:group-hover:[&.u-features-home-partners-logoBox]:[transform:scale(1.06)]",
                    )}
                    aria-hidden={!partner.logoUrl}
                  >
                    {partner.logoUrl ? (
                      <SiteImage
                        src={partner.logoUrl}
                        alt={partner.logoAlt || partner.name}
                        width={48}
                        height={48}
                      />
                    ) : (
                      partner.monogram
                    )}
                  </div>
                  <span
                    className={cx(
                      "u-features-home-partners-badge [&.u-features-home-partners-badge]:inline-flex",
                      "[&.u-features-home-partners-badge]:items-center [&.u-features-home-partners-badge]:[padding:5px_11px]",
                      "[&.u-features-home-partners-badge]:[border-radius:999px]",
                      "[&.u-features-home-partners-badge]:[border:1px_solid_#dce7e3]",
                      "[&.u-features-home-partners-badge]:[background:#f7fbfa] [&.u-features-home-partners-badge]:[color:#365766]",
                      "[&.u-features-home-partners-badge]:[font-size:0.75rem] [&.u-features-home-partners-badge]:font-semibold",
                      "[&.u-features-home-partners-badge]:whitespace-nowrap",
                      "[&.u-features-home-partners-badge]:[transition:border-color_300ms,_background-color_300ms,_color_300ms]",
                      "[@media(hover:_hover)_and_(pointer:_fine)]:group-hover:[&.u-features-home-partners-badge]:[border-color:#b6d9d2]",
                      "[@media(hover:_hover)_and_(pointer:_fine)]:group-hover:[&.u-features-home-partners-badge]:[background:#e8f4f2]",
                      "[@media(hover:_hover)_and_(pointer:_fine)]:group-hover:[&.u-features-home-partners-badge]:[color:#08676b]",
                    )}
                  >
                    {partner.categoryLabel}
                  </span>
                </div>
                <div>
                  <div
                    className={cx(
                      "u-features-home-partners-countryTag [&.u-features-home-partners-countryTag]:[font-size:0.875rem]",
                      "[&.u-features-home-partners-countryTag]:[color:#58707a] [&.u-features-home-partners-countryTag]:font-medium",
                      "[&.u-features-home-partners-countryTag]:mb-1.5",
                    )}
                  >
                    {partner.country}
                  </div>
                  <h3>
                    <Link
                      href={targetHref}
                      className={cx(
                        "after:absolute after:inset-0 after:rounded-[20px] after:content-[''] focus-visible:outline-none",
                        "focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-[#08676b]",
                      )}
                    >
                      {partner.name}
                    </Link>
                  </h3>
                </div>
                <p>{partner.summary}</p>
                <div
                  className={cx(
                    "u-features-home-partners-cardFooter [&.u-features-home-partners-cardFooter]:mt-auto",
                    "[&.u-features-home-partners-cardFooter]:pt-4",
                    "[&.u-features-home-partners-cardFooter]:[border-top:1px_solid_#e3eae7]",
                    "[&.u-features-home-partners-cardFooter]:flex [&.u-features-home-partners-cardFooter]:items-center",
                    "[&.u-features-home-partners-cardFooter]:justify-between [&.u-features-home-partners-cardFooter]:gap-3",
                    "[&.u-features-home-partners-cardFooter]:[transition:border-color_300ms]",
                    "[@media(hover:_hover)_and_(pointer:_fine)]:group-hover:[&.u-features-home-partners-cardFooter]:[border-color:#bfd8d1]",
                  )}
                >
                  <span
                    className={cx(
                      "u-features-home-partners-pathwayPill [&.u-features-home-partners-pathwayPill]:inline-flex",
                      "[&.u-features-home-partners-pathwayPill]:items-center",
                      "[&.u-features-home-partners-pathwayPill]:[padding:6px_12px]",
                      "[&.u-features-home-partners-pathwayPill]:[border-radius:10px]",
                      "[&.u-features-home-partners-pathwayPill]:[border:1px_solid_#c6dcd6]",
                      "[&.u-features-home-partners-pathwayPill]:[color:#08676b]",
                      "[&.u-features-home-partners-pathwayPill]:[font-size:0.8125rem]",
                      "[&.u-features-home-partners-pathwayPill]:font-semibold",
                      "[&.u-features-home-partners-pathwayPill]:[transition:background-color_300ms,_border-color_300ms,_color_300ms]",
                      "[@media(hover:_hover)_and_(pointer:_fine)]:group-hover:[&.u-features-home-partners-pathwayPill]:[background:#08676b]",
                      "[@media(hover:_hover)_and_(pointer:_fine)]:group-hover:[&.u-features-home-partners-pathwayPill]:[border-color:#08676b]",
                      "[@media(hover:_hover)_and_(pointer:_fine)]:group-hover:[&.u-features-home-partners-pathwayPill]:[color:#fff]",
                    )}
                  >
                    {partner.pathway}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
