import { cx } from "@/lib/class-names";
import Link from "next/link";
import type { WebsitePage } from "@/content/page-catalog";
export default function PageLinks({
  title,
  pages,
}: {
  title: string;
  pages: WebsitePage[];
}) {
  if (!pages.length) return null;
  return (
    <section
      className={cx(
        "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
        "u-features-website-website-section [&.u-features-website-website-section]:py-16",
        "[&.u-features-website-website-section]:[scroll-margin-top:110px]",
        "[&.u-features-website-website-section_>_h2]:[max-width:900px]",
        "[&.u-features-website-website-section_>_h2]:[font-size:clamp(1.75rem,_2.8vw,_2.5rem)]",
        "[&.u-features-website-website-section_>_h2]:[line-height:1.2] [&.u-features-website-website-section_>_h2]:mb-4",
        "max-[600px]:[&.u-features-website-website-section]:py-11",
      )}
      aria-label={title}
    >
      <h2>{title}</h2>
      <div
        className={cx(
          "u-features-website-website-pageLinks [&.u-features-website-website-pageLinks]:grid",
          "[&.u-features-website-website-pageLinks]:[grid-template-columns:repeat(3,_minmax(0,_1fr))]",
          "[&.u-features-website-website-pageLinks]:gap-5 [&.u-features-website-website-pageLinks]:[margin-top:30px]",
          "[&.u-features-website-website-pageLinks_>_a]:min-w-0 [&.u-features-website-website-pageLinks_>_a]:flex",
          "[&.u-features-website-website-pageLinks_>_a]:flex-col [&.u-features-website-website-pageLinks_>_a]:items-start",
          "[&.u-features-website-website-pageLinks_>_a]:[padding:30px]",
          "[&.u-features-website-website-pageLinks_>_a]:[border:1px_solid_#e1e9e4]",
          "[&.u-features-website-website-pageLinks_>_a]:[border-radius:20px]",
          "[&.u-features-website-website-pageLinks_>_a]:[background:var(--paper)]",
          "[&.u-features-website-website-pageLinks_>_a]:[transition:border-color_180ms,_background-color_180ms]",
          "[&.u-features-website-website-pageLinks_h3]:[font-size:1.4375rem]",
          "[&.u-features-website-website-pageLinks_h3]:[line-height:1.3]",
          "[&.u-features-website-website-pageLinks_h3]:[margin:0_0_18px]",
          "[&.u-features-website-website-pageLinks_h3]:text-pretty",
          "[&.u-features-website-website-pageLinks_p]:[font-size:1rem]",
          "[&.u-features-website-website-pageLinks_p]:[line-height:1.75]",
          "[&.u-features-website-website-pageLinks_p]:[margin:0_0_24px]",
          "[&.u-features-website-website-pageLinks_p]:[color:#46606f]",
          "[&.u-features-website-website-pageLinks_>_a_>_span]:[align-self:stretch]",
          "[&.u-features-website-website-pageLinks_>_a_>_span]:mt-auto",
          "[&.u-features-website-website-pageLinks_>_a_>_span]:[border-top:1px_solid_#d8e4dc]",
          "[&.u-features-website-website-pageLinks_>_a_>_span]:pt-5",
          "[&.u-features-website-website-pageLinks_>_a_>_span]:[color:#08676b]",
          "[&.u-features-website-website-pageLinks_>_a_>_span]:[font-size:.9375rem]",
          "[&.u-features-website-website-pageLinks_>_a_>_span]:font-semibold",
          "[&.u-features-website-website-pageLinks_>_a_>_span]:[line-height:1.65]",
          "[&.u-features-website-website-pageLinks_>_a_>_span]:underline",
          "[&.u-features-website-website-pageLinks_>_a_>_span]:[text-decoration-color:#9abdb9]",
          "[&.u-features-website-website-pageLinks_>_a_>_span]:[text-underline-offset:5px]",
          "[&.u-features-website-website-pageLinks_>_a:focus-visible]:[outline:3px_solid_#087c7d]",
          "[&.u-features-website-website-pageLinks_>_a:focus-visible]:[outline-offset:4px]",
          "[@media(hover:_hover)_and_(pointer:_fine)]:[&.u-features-website-website-pageLinks_>_a:hover]:[border-color:#9ab9ac]",
          "[@media(hover:_hover)_and_(pointer:_fine)]:[&.u-features-website-website-pageLinks_>_a:hover]:[background:var(--paper)]",
          "[@media(hover:_hover)_and_(pointer:_fine)]:[&.u-features-website-website-pageLinks_>_a:hover_>_span]:[text-decoration-color:currentColor]",
          "max-[900px]:[&.u-features-website-website-pageLinks]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
          "max-[600px]:[&.u-features-website-website-pageLinks]:[grid-template-columns:minmax(0,_1fr)]",
          "max-[600px]:[&.u-features-website-website-pageLinks]:gap-4",
          "max-[600px]:[&.u-features-website-website-pageLinks]:mt-6",
          "max-[600px]:[&.u-features-website-website-pageLinks_>_a]:p-6",
          "max-[600px]:[&.u-features-website-website-pageLinks_>_a]:[border-radius:14px]",
          "motion-reduce:[&.u-features-website-website-pageLinks_>_a]:[transition:none]",
          pages.length <= 2 || pages.length === 4
            ? cx(
                "u-features-website-website-twoColumns",
                "[&.u-features-website-website-twoColumns]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
              )
            : "",
          pages.length === 5
            ? cx(
                "u-features-website-website-fiveCards",
                "[&.u-features-website-website-fiveCards]:[grid-template-columns:repeat(6,_minmax(0,_1fr))]",
                "[&.u-features-website-website-fiveCards_>_a]:[grid-column:span_2]",
                "[&.u-features-website-website-fiveCards_>_a:nth-last-child(-n+2)]:[grid-column:span_3]",
                "max-[900px]:[&.u-features-website-website-fiveCards_>_a]:[grid-column:auto]",
                "max-[900px]:[&.u-features-website-website-fiveCards_>_a:nth-last-child(-n+2)]:[grid-column:auto]",
              )
            : "",
        )}
      >
        {pages.map((page) => (
          <Link key={page.path} href={page.path}>
            <h3>{page.label}</h3>
            <p>{page.intro[0]}</p>
            <span>Explore {page.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
