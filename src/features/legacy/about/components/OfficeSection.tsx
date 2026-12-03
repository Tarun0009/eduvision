import { cx } from "@/lib/class-names";
import { ButtonLink } from "@/components/ui/Button";
import { socialHref, type SiteContent } from "@/lib/site-content";
import styles from "../about.styles";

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
      className={cx(`container ${styles.section}`)}
      id="contact"
      aria-labelledby="office-title"
    >
      <div className={cx(styles.office)}>
        <div>
          <p className={cx(styles.eyebrow)}>Get in touch</p>
          <h2 id="office-title">{about.contactTitle}</h2>
          <p>
            Tell us a little about what you have in mind. Call or email to
            discuss your plans, or arrange a visit to our office.
          </p>
          <div className={cx(styles.contactLinks)}>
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
            <p className={cx("prose")}>{about.openingHours}</p>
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
