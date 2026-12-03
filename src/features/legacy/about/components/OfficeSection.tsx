import { cx } from "@/lib/class-names";
import { ButtonLink } from "@/components/ui/Button";
import { socialHref, type SiteContent } from "@/lib/site-content";
export default function OfficeSection({
  brand,
  about,
}: {
  brand: SiteContent["brand"];
  about: SiteContent["about"];
}) {
  const directions =
    socialHref(about.mapUrl) ||
    (brand.address
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(brand.address.replaceAll("\n", ", "))}`
      : "");
  return (
    <section
      className={cx(
        "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
        "u-features-about-about-section [&.u-features-about-about-section]:py-20",
        "[&.u-features-about-about-section]:[scroll-margin-top:110px]",
        "max-[800px]:[&.u-features-about-about-section]:py-16",
      )}
      id="contact"
      aria-labelledby="office-title"
    >
      <div
        className={cx(
          "u-features-about-about-office [&.u-features-about-about-office]:grid",
          "[&.u-features-about-about-office]:[grid-template-columns:1.1fr_1fr] [&.u-features-about-about-office]:gap-22",
          "[&.u-features-about-about-office]:items-start [&.u-features-about-about-office_>_*]:min-w-0",
          "[&.u-features-about-about-office_>_div_>_p:not(.u-features-about-about-eyebrow)]:[line-height:1.8]",
          "[&.u-features-about-about-office_>_div_>_p:not(.u-features-about-about-eyebrow)]:[max-width:500px]",
          "[&.u-features-about-about-office_aside]:p-9 [&.u-features-about-about-office_aside]:[border-radius:8px]",
          "[&.u-features-about-about-office_aside]:[background:#123158]",
          "[&.u-features-about-about-office_aside]:[color:white]",
          "[&.u-features-about-about-office_aside_h3]:[font-size:1.5rem]",
          "[&.u-features-about-about-office_address]:whitespace-pre-line",
          "[&.u-features-about-about-office_address]:[font-style:normal]",
          "[&.u-features-about-about-office_address]:[color:#d8e5ee]",
          "[&.u-features-about-about-office_address]:[line-height:1.85]",
          "[&.u-features-about-about-office_address]:[margin:20px_0_26px]",
          "[&.u-features-about-about-office_aside_p]:[color:#d8e5ee] max-[1000px]:[&.u-features-about-about-office]:gap-10",
          "max-[800px]:[&.u-features-about-about-office]:[grid-template-columns:1fr]",
          "max-[800px]:[&.u-features-about-about-office]:gap-7",
          "max-[600px]:[&.u-features-about-about-office_aside]:[padding:26px]",
        )}
      >
        <div>
          <p
            className={cx(
              "u-features-about-about-eyebrow [&.u-features-about-about-eyebrow]:[color:#08676b]",
              "[&.u-features-about-about-eyebrow]:[font-size:.875rem] [&.u-features-about-about-eyebrow]:font-semibold",
              "[&.u-features-about-about-eyebrow]:[margin-bottom:18px]",
            )}
          >
            Get in touch
          </p>
          <h2 id="office-title">{about.contactTitle}</h2>
          <p>
            Tell us a little about what you have in mind. Call or email to
            discuss your plans, or arrange a visit to our office.
          </p>
          <div
            className={cx(
              "u-features-about-about-contactLinks [&.u-features-about-about-contactLinks]:grid",
              "[&.u-features-about-about-contactLinks]:[gap:18px] [&.u-features-about-about-contactLinks]:[margin-top:30px]",
              "[&.u-features-about-about-contactLinks_a]:block [&.u-features-about-about-contactLinks_a]:[width:fit-content]",
              "[&.u-features-about-about-contactLinks_a]:[color:#123158]",
              "[&.u-features-about-about-contactLinks_a]:[font-size:1.125rem]",
              "[&.u-features-about-about-contactLinks_a]:[padding-block:6px]",
              "[&.u-features-about-about-contactLinks_span]:block",
              "[&.u-features-about-about-contactLinks_span]:[font-size:.875rem]",
              "[&.u-features-about-about-contactLinks_span]:[color:#50647d]",
              "[&.u-features-about-about-contactLinks_span]:[margin-bottom:3px]",
              "[&.u-features-about-about-contactLinks_a:hover]:underline",
              "[&.u-features-about-about-contactLinks_a:hover]:[text-underline-offset:5px]",
            )}
          >
            {brand.phone && (
              <a href={`tel:${brand.phone.replace(/[^+\d]/g, "")}`}>
                <span>Call us</span>
                {brand.phone}
              </a>
            )}
            {brand.email && (
              <a href={`mailto:${brand.email}`}>
                <span>Email us</span>
                {brand.email}
              </a>
            )}
          </div>
        </div>
        <aside>
          <h3>Visit our office</h3>
          {brand.address && <address>{brand.address}</address>}
          {about.openingHours && (
            <p className={cx("ui-prose whitespace-pre-line")}>
              {about.openingHours}
            </p>
          )}
          {directions && (
            <ButtonLink
              href={directions}
              variant="light"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get directions (opens in a new tab)"
            >
              Get directions
            </ButtonLink>
          )}
        </aside>
      </div>
    </section>
  );
}
