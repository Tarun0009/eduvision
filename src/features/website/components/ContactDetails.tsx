"use client";
import { cx } from "@/lib/class-names";
import { useSiteContent } from "@/components/providers/ContentProvider";
import { socialHref } from "@/lib/site-content";
import { companyName } from "@/content/homepage";
export default function ContactDetails() {
  const { brand, about } = useSiteContent();
  const directions =
    socialHref(about.mapUrl) ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(brand.address.replaceAll("\n", ", "))}`;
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
      aria-labelledby="contact-information"
    >
      <h2 id="contact-information">Contact Information</h2>
      <dl
        className={cx(
          "u-features-website-website-contactDetails [&.u-features-website-website-contactDetails]:grid",
          "[&.u-features-website-website-contactDetails]:[grid-template-columns:repeat(3,_minmax(0,_1fr))]",
          "[&.u-features-website-website-contactDetails]:[gap:28px_40px]",
          "[&.u-features-website-website-contactDetails]:[margin:32px_0_0]",
          "[&.u-features-website-website-contactDetails_>_div]:[border-top:1px_solid_#d7e3e1]",
          "[&.u-features-website-website-contactDetails_>_div]:[padding-block:20px_0]",
          "[&.u-features-website-website-contactDetails_>_div]:min-w-0",
          "[&.u-features-website-website-contactDetails_dt]:[font-size:.875rem]",
          "[&.u-features-website-website-contactDetails_dt]:font-semibold",
          "[&.u-features-website-website-contactDetails_dt]:[color:#08676b]",
          "[&.u-features-website-website-contactDetails_dt]:[margin-bottom:10px]",
          "[&.u-features-website-website-contactDetails_dd]:m-0",
          "[&.u-features-website-website-contactDetails_dd]:[color:#46606f]",
          "[&.u-features-website-website-contactDetails_dd]:[line-height:1.8]",
          "[&.u-features-website-website-contactDetails_a]:inline-flex",
          "[&.u-features-website-website-contactDetails_a]:items-center",
          "[&.u-features-website-website-contactDetails_a]:[min-height:44px]",
          "[&.u-features-website-website-contactDetails_a]:[max-width:100%]",
          "[&.u-features-website-website-contactDetails_a]:[color:#08676b]",
          "[&.u-features-website-website-contactDetails_a]:underline",
          "[&.u-features-website-website-contactDetails_a]:[text-underline-offset:4px]",
          "max-[900px]:[&.u-features-website-website-contactDetails]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
          "max-[600px]:[&.u-features-website-website-contactDetails]:[grid-template-columns:minmax(0,_1fr)]",
        )}
      >
        <div>
          <dt>Company</dt>
          <dd>{companyName}</dd>
        </div>
        <div>
          <dt>Location</dt>
          <dd>New Delhi, India</dd>
        </div>
        <div>
          <dt>Established</dt>
          <dd>2023</dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd>
            <a href={`mailto:${brand.email}`}>{brand.email}</a>
          </dd>
        </div>
        <div>
          <dt>Phone</dt>
          <dd>
            <a href={`tel:${brand.phone.replace(/[^+\d]/g, "")}`}>
              {brand.phone}
            </a>
          </dd>
        </div>
        <div>
          <dt>Office Address</dt>
          <dd className={cx("ui-prose whitespace-pre-line")}>
            {brand.address}
          </dd>
          <dd>
            <a href={directions} target="_blank" rel="noopener noreferrer">
              Get directions
              <span
                className={cx(
                  "ui-visually-hidden absolute [width:1px] [height:1px] p-0 [margin:-1px] overflow-hidden [clip-path:inset(50%)]",
                  "whitespace-nowrap [border:0]",
                )}
              >
                {" "}
                (opens in a new tab)
              </span>
            </a>
          </dd>
        </div>
      </dl>
    </section>
  );
}
