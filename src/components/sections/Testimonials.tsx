"use client";
import { cx } from "@/lib/class-names";
import { useSiteContent } from "@/components/providers/ContentProvider";
import { firebaseConfigured } from "@/lib/firebase";
import { safeImage, socialHref } from "@/lib/site-content";
import { sampleTestimonials } from "@/content/sample-testimonials";
import SiteImage from "@/components/media/SiteImage";
import { ButtonLink } from "@/components/ui/Button";
type TestimonialsProps = {
  id?: string;
  action?: {
    label: string;
    href: string;
  };
  allowSampleFallback?: boolean;
};
function initialsOf(name: string) {
  return name
    .replace(/\(sample\)/gi, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
export default function Testimonials({
  id,
  action,
  allowSampleFallback = false,
}: TestimonialsProps) {
  const { testimonials } = useSiteContent();
  const published = testimonials.items.filter(
    (item) =>
      item.visible &&
      item.consentConfirmed &&
      item.name.trim() &&
      item.quote.trim() &&
      item.detail.trim(),
  );
  const items =
    published.length > 0
      ? published
      : process.env.NODE_ENV === "development" &&
          allowSampleFallback &&
          !firebaseConfigured
        ? sampleTestimonials
        : [];
  if (!items.length) return null;
  return (
    <section
      className={cx(
        "ui-section py-20 max-[800px]:py-14 ui-stories-section [background:var(--soft)]",
      )}
      id={id}
    >
      <div
        className={cx(
          "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
        )}
      >
        <div
          className={cx(
            "ui-section-heading grid [grid-template-columns:1fr_1fr] gap-15 items-end mb-9 [&_h2]:mb-0 [&_p]:mb-0",
            "[&_>_p]:[max-width:470px] [&_>_p]:[justify-self:end] max-[800px]:gap-6 max-[600px]:[grid-template-columns:1fr]",
            "max-[600px]:gap-2 max-[600px]:[&_>_p]:[justify-self:start] [&_>_div_>_.ui-eyebrow]:[margin-bottom:14px]",
          )}
        >
          <div>
            <p
              className={cx(
                "ui-eyebrow [font-size:.8125rem] font-semibold [color:var(--accent)] [letter-spacing:.065em]",
                "[margin-bottom:22px]",
              )}
            >
              Testimonials
            </p>
            <h2>{testimonials.title}</h2>
          </div>
          <p>{testimonials.description}</p>
        </div>
        <div
          className={cx(
            "ui-story-grid grid [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:22px] mt-7",
            "max-[800px]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] max-[600px]:[grid-template-columns:1fr]",
          )}
        >
          {items.map((item, index) => (
            <figure
              className={cx(
                "ui-story-card [padding:26px] [border:1px_solid_var(--line)] [border-radius:16px] [background:white]",
                "[box-shadow:0_3px_14px_#12364205] [transition:transform_260ms_ease-out,_border-color_260ms,_box-shadow_260ms]",
                "[@media(hover:_hover)_and_(pointer:_fine)]:hover:[transform:translateY(-4px)]",
                "[@media(hover:_hover)_and_(pointer:_fine)]:hover:[border-color:#438e84]",
                "[@media(hover:_hover)_and_(pointer:_fine)]:hover:[box-shadow:0_16px_36px_-12px_#12364226]",
                "motion-reduce:[transition:none] motion-reduce:hover:[transform:none]! min-w-0 m-0",
                "[&_blockquote]:[margin:0_0_24px] [&_blockquote]:whitespace-pre-line [&_blockquote]:[overflow-wrap:anywhere]",
                "[&_figcaption]:flex [&_figcaption]:items-center [&_figcaption]:gap-3 [&_figcaption_>_img]:[border-radius:50%]",
                "[&_figcaption_>_img]:[width:56px] [&_figcaption_>_img]:[height:56px] [&_figcaption_>_img]:object-cover",
                "[&_figcaption>div>span]:block [&_figcaption>div>span]:[font-size:.8125rem] [&_figcaption>div>span]:mt-1",
                "[&_figcaption>div>span]:[color:var(--muted)] [&_figcaption_a]:block [&_figcaption_a]:[font-size:.8125rem]",
                "[&_figcaption_a]:mt-1 [&_figcaption_a]:[color:var(--accent)] [&_figcaption_a]:underline",
                "max-[600px]:[padding:22px]",
              )}
              key={index}
            >
              <blockquote>“{item.quote}”</blockquote>
              <figcaption>
                {safeImage(item.imageUrl) ? (
                  <SiteImage
                    src={safeImage(item.imageUrl)}
                    alt={item.imageAlt}
                    width={56}
                    height={56}
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-[#d4e3e0] bg-[#eef5f4] text-sm font-semibold text-[#123158]"
                  >
                    {initialsOf(item.name)}
                  </span>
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
        {action && (
          <div className="mt-8">
            <ButtonLink href={action.href} variant="secondary">
              {action.label}
            </ButtonLink>
          </div>
        )}
      </div>
    </section>
  );
}
