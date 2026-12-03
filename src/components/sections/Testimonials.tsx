"use client";

import { cx } from "@/lib/class-names";
import { useSiteContent } from "@/components/providers/ContentProvider";
import { safeImage, socialHref } from "@/lib/site-content";
import SiteImage from "@/components/media/SiteImage";

export default function Testimonials() {
  const { testimonials } = useSiteContent();
  const items = testimonials.items.filter(
    (item) =>
      item.visible &&
      item.consentConfirmed &&
      item.name.trim() &&
      item.quote.trim() &&
      item.detail.trim(),
  );
  if (!items.length) return null;
  return (
    <section className={cx("section stories-section")}>
      <div className={cx("container")}>
        <div className={cx("section-heading")}>
          <h2>{testimonials.title}</h2>
          <p>{testimonials.description}</p>
        </div>
        <div className={cx("story-grid")}>
          {items.map((item, index) => (
            <figure className={cx("story-card")} key={index}>
              <blockquote>{item.quote}</blockquote>
              <figcaption>
                {safeImage(item.imageUrl) && (
                  <SiteImage
                    src={safeImage(item.imageUrl)}
                    alt={item.imageAlt}
                    width={56}
                    height={56}
                  />
                )}
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.detail}</span>
                  {socialHref(item.sourceUrl) && (
                    <a
                      href={socialHref(item.sourceUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Read original review
                    </a>
                  )}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
