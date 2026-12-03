"use client";

import { cx } from "@/lib/class-names";
import { useSiteContent } from "@/components/providers/ContentProvider";
import { socialHref } from "@/lib/site-content";
import { companyName } from "@/content/homepage";
import styles from "../website.styles";

export default function ContactDetails() {
  const { brand, about } = useSiteContent();
  const directions =
    socialHref(about.mapUrl) ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(brand.address.replaceAll("\n", ", "))}`;
  return (
    <section
      className={cx(`container ${styles.section}`)}
      aria-labelledby="contact-information"
    >
      <h2 id="contact-information">Contact Information</h2>
      <dl className={cx(styles.contactDetails)}>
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
          <dd className={cx("prose")}>{brand.address}</dd>
          <dd>
            <a href={directions} target="_blank" rel="noopener noreferrer">
              Get directions
              <span className={cx("visually-hidden")}>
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
