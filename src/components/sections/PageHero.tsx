import { cx } from "@/lib/class-names";
import Link from "next/link";
import SiteImage from "@/components/media/SiteImage";
import { ButtonLink } from "@/components/ui/Button";
import { safeImage } from "@/lib/site-content";
import { imagePositionClass } from "@/lib/image-assets";
type HeroLink = {
  label: string;
  href: string;
};
type PageHeroProps = {
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  imageUrl?: string;
  imageAlt?: string;
  caption?: string;
  note?: string;
  primary?: HeroLink;
  secondary?: HeroLink;
  dark?: boolean;
  breadcrumbs?: HeroLink[];
};
export default function PageHero({
  label,
  eyebrow,
  title,
  description,
  imageUrl = "",
  imageAlt = "",
  caption,
  note,
  primary,
  secondary,
  dark = false,
  breadcrumbs = [],
}: PageHeroProps) {
  const image = safeImage(imageUrl);
  return (
    <section
      className={cx(
        "u-components-sections-pagehero-heroBand [&.u-components-sections-pagehero-heroBand]:[background:#fff]",
      )}
      aria-labelledby="page-title"
    >
      <div
        className={cx(
          "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
          "u-components-sections-pagehero-hero [&.u-components-sections-pagehero-hero]:[padding-block:10px_0]",
          "[&.u-components-sections-pagehero-hero_h1]:[max-width:21ch] [&.u-components-sections-pagehero-hero_h1]:mb-6",
          "[&.u-components-sections-pagehero-hero_h1]:[font-size:clamp(2.25rem,_3.65vw,_3.375rem)]",
          "[&.u-components-sections-pagehero-hero_h1]:[line-height:1.12]",
          "[&.u-components-sections-pagehero-hero_h1]:[letter-spacing:-.045em]",
          "[&.u-components-sections-pagehero-hero_h1]:text-pretty",
          "max-[1050px]:[&.u-components-sections-pagehero-hero_h1]:[font-size:clamp(2.125rem,_4vw,_2.875rem)]",
          "max-[800px]:[&.u-components-sections-pagehero-hero]:pt-2",
          "max-[800px]:[&.u-components-sections-pagehero-hero_h1]:[max-width:24ch]",
          "max-[800px]:[&.u-components-sections-pagehero-hero_h1]:[font-size:clamp(2.125rem,_5.6vw,_2.875rem)]",
          "max-[600px]:[&.u-components-sections-pagehero-hero_h1]:[font-size:clamp(1.875rem,_8.1vw,_2.5rem)]",
          "max-[600px]:[&.u-components-sections-pagehero-hero_h1]:[letter-spacing:-.035em]",
          "max-[600px]:[&.u-components-sections-pagehero-hero_h1]:[line-height:1.16]",
          "max-[600px]:[&.u-components-sections-pagehero-hero_h1]:mb-5",
        )}
      >
        <nav
          className={cx(
            "u-components-sections-pagehero-breadcrumbs [&.u-components-sections-pagehero-breadcrumbs]:flex",
            "[&.u-components-sections-pagehero-breadcrumbs]:items-center",
            "[&.u-components-sections-pagehero-breadcrumbs]:flex-wrap",
            "[&.u-components-sections-pagehero-breadcrumbs]:[gap:4px_10px]",
            "[&.u-components-sections-pagehero-breadcrumbs]:mb-5",
            "[&.u-components-sections-pagehero-breadcrumbs]:[color:#526777]",
            "[&.u-components-sections-pagehero-breadcrumbs]:[font-size:.875rem]",
            "[&.u-components-sections-pagehero-breadcrumbs]:[line-height:1.5]",
            "[&.u-components-sections-pagehero-breadcrumbs_a]:inline-flex",
            "[&.u-components-sections-pagehero-breadcrumbs_a]:items-center",
            "[&.u-components-sections-pagehero-breadcrumbs_a]:[min-height:40px]",
            "[&.u-components-sections-pagehero-breadcrumbs_a]:underline",
            "[&.u-components-sections-pagehero-breadcrumbs_a]:[text-decoration-color:#aabbbf]",
            "[&.u-components-sections-pagehero-breadcrumbs_a]:[text-underline-offset:5px]",
            "[&.u-components-sections-pagehero-breadcrumbs_a:hover]:[color:#08676b]",
            "[&.u-components-sections-pagehero-breadcrumbs_a:hover]:[text-decoration-color:currentColor]",
            "[&.u-components-sections-pagehero-breadcrumbs_[aria-current]]:[color:#173d4c]",
            "max-[600px]:[&.u-components-sections-pagehero-breadcrumbs]:[gap:4px_8px]",
            "max-[600px]:[&.u-components-sections-pagehero-breadcrumbs]:[margin-bottom:14px]",
          )}
          aria-label="Breadcrumb"
        >
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          {breadcrumbs.map((crumb) => (
            <span
              className={cx(
                "u-components-sections-pagehero-breadcrumbParent [&.u-components-sections-pagehero-breadcrumbParent]:inline-flex",
                "[&.u-components-sections-pagehero-breadcrumbParent]:items-center",
                "[&.u-components-sections-pagehero-breadcrumbParent]:[gap:10px]",
                "[&.u-components-sections-pagehero-breadcrumbParent]:min-w-0",
                "max-[600px]:[&.u-components-sections-pagehero-breadcrumbParent]:gap-2",
              )}
              key={crumb.href}
            >
              <Link href={crumb.href}>{crumb.label}</Link>
              <span aria-hidden="true">/</span>
            </span>
          ))}
          <span aria-current="page">{label}</span>
        </nav>
        <div
          className={cx(
            "u-components-sections-pagehero-heroFrame [&.u-components-sections-pagehero-heroFrame]:grid",
            "[&.u-components-sections-pagehero-heroFrame]:[grid-template-columns:minmax(0,_1.15fr)_minmax(0,_1fr)]",
            "[&.u-components-sections-pagehero-heroFrame]:[min-height:480px]",
            "[&.u-components-sections-pagehero-heroFrame]:[border-radius:28px]",
            "[&.u-components-sections-pagehero-heroFrame]:[background:var(--paper)]",
            "max-[1050px]:[&.u-components-sections-pagehero-heroFrame]:[grid-template-columns:minmax(0,_1.25fr)_minmax(0,_1fr)]",
            "max-[800px]:[&.u-components-sections-pagehero-heroFrame]:[grid-template-columns:minmax(0,_1fr)]",
            "max-[800px]:[&.u-components-sections-pagehero-heroFrame]:[min-height:0]",
            "max-[800px]:[&.u-components-sections-pagehero-heroFrame]:[border-radius:22px]",
            !image
              ? cx(
                  "u-components-sections-pagehero-textHero [&.u-components-sections-pagehero-textHero]:block",
                  "[&.u-components-sections-pagehero-textHero]:[min-height:0]",
                  "[&.u-components-sections-pagehero-textHero]:[border-radius:0]",
                  "[&.u-components-sections-pagehero-textHero]:[border-bottom:1px_solid_#dbe5e1]",
                  "[&.u-components-sections-pagehero-textHero]:[padding-block:18px_44px]",
                  "[&.u-components-sections-pagehero-textHero]:[background:#fff]",
                  "[&.u-components-sections-pagehero-textHero_.u-components-sections-pagehero-heroCopy]:grid",
                  "[&.u-components-sections-pagehero-textHero_.u-components-sections-pagehero-heroCopy]:[grid-template-columns:minmax(0,_.95fr)_minmax(0,_1.05fr)]",
                  "[&.u-components-sections-pagehero-textHero_.u-components-sections-pagehero-heroCopy]:[gap:18px_64px]",
                  "[&.u-components-sections-pagehero-textHero_.u-components-sections-pagehero-heroCopy]:p-0",
                  "[&.u-components-sections-pagehero-textHero_.u-components-sections-pagehero-heroCopy]:items-start",
                  "[&.u-components-sections-pagehero-textHero_.u-components-sections-pagehero-eyebrow]:[grid-column:1_/_-1]",
                  "[&.u-components-sections-pagehero-textHero_.u-components-sections-pagehero-eyebrow]:m-0",
                  "[&.u-components-sections-pagehero-textHero_h1]:[max-width:23ch]",
                  "[&.u-components-sections-pagehero-textHero_h1]:m-0",
                  "[&.u-components-sections-pagehero-textHero_.u-components-sections-pagehero-introduction]:[padding-top:5px]",
                  "[&.u-components-sections-pagehero-textHero_.u-components-sections-pagehero-introduction]:[max-width:65ch]",
                  "[&.u-components-sections-pagehero-textHero_.u-components-sections-pagehero-heroActions]:[grid-column:2]",
                  "[&.u-components-sections-pagehero-textHero_.u-components-sections-pagehero-heroActions]:m-0",
                  "[&.u-components-sections-pagehero-textHero_.u-components-sections-pagehero-heroNote]:[grid-column:2]",
                  "[&.u-components-sections-pagehero-textHero_.u-components-sections-pagehero-heroNote]:m-0",
                  "[&.u-components-sections-pagehero-textHero.u-components-sections-pagehero-dark]:p-10",
                  "[&.u-components-sections-pagehero-textHero.u-components-sections-pagehero-dark]:[border:0]",
                  "[&.u-components-sections-pagehero-textHero.u-components-sections-pagehero-dark]:[border-radius:24px]",
                  "[&.u-components-sections-pagehero-textHero.u-components-sections-pagehero-dark]:[background:#102e42]",
                  "max-[1050px]:[&.u-components-sections-pagehero-textHero_.u-components-sections-pagehero-heroCopy]:gap-x-9",
                  "max-[800px]:[&.u-components-sections-pagehero-textHero]:[border-radius:0]",
                  "max-[800px]:[&.u-components-sections-pagehero-textHero]:[padding-block:12px_36px]",
                  "max-[800px]:[&.u-components-sections-pagehero-textHero.u-components-sections-pagehero-dark]:[padding:28px_24px]",
                  "max-[800px]:[&.u-components-sections-pagehero-textHero_.u-components-sections-pagehero-heroCopy]:block",
                  "max-[800px]:[&.u-components-sections-pagehero-textHero_.u-components-sections-pagehero-eyebrow]:[margin-bottom:18px]",
                  "max-[800px]:[&.u-components-sections-pagehero-textHero_h1]:[margin-bottom:22px]",
                  "max-[800px]:[&.u-components-sections-pagehero-textHero_.u-components-sections-pagehero-heroActions]:[margin-top:26px]",
                  "max-[800px]:[&.u-components-sections-pagehero-textHero_.u-components-sections-pagehero-heroNote]:mt-5",
                )
              : "",
            dark
              ? cx(
                  "u-components-sections-pagehero-dark [&.u-components-sections-pagehero-dark]:[background:#102e42]",
                  "[&.u-components-sections-pagehero-dark]:[color:#fff]",
                  "[&.u-components-sections-pagehero-dark_.u-components-sections-pagehero-eyebrow]:[color:#b5e5db]",
                  "[&.u-components-sections-pagehero-dark_.u-components-sections-pagehero-textLink]:[color:#b5e5db]",
                  "[&.u-components-sections-pagehero-dark_.u-components-sections-pagehero-introduction]:[color:#d5e4e9]",
                  "[&.u-components-sections-pagehero-dark_.u-components-sections-pagehero-heroNote]:[color:#d5e4e9]",
                  "[&.u-components-sections-pagehero-dark_figcaption]:[color:#d5e4e9]",
                )
              : "",
          )}
        >
          <div
            className={cx(
              "u-components-sections-pagehero-heroCopy [&.u-components-sections-pagehero-heroCopy]:min-w-0",
              "[&.u-components-sections-pagehero-heroCopy]:[align-self:center]",
              "[&.u-components-sections-pagehero-heroCopy]:p-11 max-[1050px]:[&.u-components-sections-pagehero-heroCopy]:p-8",
              "max-[800px]:[&.u-components-sections-pagehero-heroCopy]:p-8",
              "max-[600px]:[&.u-components-sections-pagehero-heroCopy]:[padding:28px_24px]",
            )}
          >
            <p
              className={cx(
                "u-components-sections-pagehero-eyebrow [&.u-components-sections-pagehero-eyebrow]:[margin:0_0_22px]",
                "[&.u-components-sections-pagehero-eyebrow]:[color:#08676b]",
                "[&.u-components-sections-pagehero-eyebrow]:[font-size:.875rem]",
                "[&.u-components-sections-pagehero-eyebrow]:font-semibold",
                "[&.u-components-sections-pagehero-eyebrow]:[line-height:1.5]",
                "max-[600px]:[&.u-components-sections-pagehero-eyebrow]:[margin-bottom:18px]",
              )}
            >
              {eyebrow}
            </p>
            <h1 id="page-title">{title}</h1>
            {description && (
              <p
                className={cx(
                  "u-components-sections-pagehero-introduction [&.u-components-sections-pagehero-introduction]:[max-width:55ch]",
                  "[&.u-components-sections-pagehero-introduction]:m-0",
                  "[&.u-components-sections-pagehero-introduction]:[color:#405c69]",
                  "[&.u-components-sections-pagehero-introduction]:[font-size:1.0625rem]",
                  "[&.u-components-sections-pagehero-introduction]:[line-height:1.8]",
                  "max-[600px]:[&.u-components-sections-pagehero-introduction]:[font-size:1rem]",
                  "max-[600px]:[&.u-components-sections-pagehero-introduction]:[line-height:1.75]",
                )}
              >
                {description}
              </p>
            )}
            {(primary || secondary) && (
              <div
                className={cx(
                  "u-components-sections-pagehero-heroActions [&.u-components-sections-pagehero-heroActions]:flex",
                  "[&.u-components-sections-pagehero-heroActions]:items-center",
                  "[&.u-components-sections-pagehero-heroActions]:flex-wrap",
                  "[&.u-components-sections-pagehero-heroActions]:[gap:12px_24px]",
                  "[&.u-components-sections-pagehero-heroActions]:[margin-top:30px]",
                  "[&.u-components-sections-pagehero-heroActions_>_a]:[border-radius:8px]",
                  "max-[600px]:[&.u-components-sections-pagehero-heroActions]:[gap:8px_20px]",
                  "max-[600px]:[&.u-components-sections-pagehero-heroActions]:mt-6",
                )}
              >
                {primary && (
                  <ButtonLink
                    href={primary.href}
                    variant={dark ? "light" : "primary"}
                  >
                    {primary.label}
                  </ButtonLink>
                )}
                {secondary && (
                  <Link
                    href={secondary.href}
                    className={cx(
                      "u-components-sections-pagehero-textLink [&.u-components-sections-pagehero-textLink]:inline-flex",
                      "[&.u-components-sections-pagehero-textLink]:items-center",
                      "[&.u-components-sections-pagehero-textLink]:[min-height:48px]",
                      "[&.u-components-sections-pagehero-textLink]:[color:#08676b]",
                      "[&.u-components-sections-pagehero-textLink]:[font-size:.9375rem]",
                      "[&.u-components-sections-pagehero-textLink]:font-semibold [&.u-components-sections-pagehero-textLink]:underline",
                      "[&.u-components-sections-pagehero-textLink]:[text-underline-offset:6px]",
                      "[&.u-components-sections-pagehero-textLink]:[text-decoration-color:#8cb4ae]",
                      "[&.u-components-sections-pagehero-textLink:hover]:[text-decoration-color:currentColor]",
                    )}
                  >
                    {secondary.label}
                  </Link>
                )}
              </div>
            )}
            {note && (
              <p
                className={cx(
                  "u-components-sections-pagehero-heroNote [&.u-components-sections-pagehero-heroNote]:[margin:20px_0_0]",
                  "[&.u-components-sections-pagehero-heroNote]:[color:#4f6874]",
                  "[&.u-components-sections-pagehero-heroNote]:[font-size:.875rem]",
                  "[&.u-components-sections-pagehero-heroNote]:[line-height:1.7]",
                )}
              >
                {note}
              </p>
            )}
          </div>
          {image && (
            <figure
              className={cx(
                "u-components-sections-pagehero-heroFigure [&.u-components-sections-pagehero-heroFigure]:flex",
                "[&.u-components-sections-pagehero-heroFigure]:flex-col [&.u-components-sections-pagehero-heroFigure]:min-w-0",
                "[&.u-components-sections-pagehero-heroFigure]:[margin:12px_12px_12px_0]",
                "[&.u-components-sections-pagehero-heroFigure_figcaption]:mt-4",
                "[&.u-components-sections-pagehero-heroFigure_figcaption]:[padding:0_10px_10px]",
                "[&.u-components-sections-pagehero-heroFigure_figcaption]:[color:#4f6874]",
                "[&.u-components-sections-pagehero-heroFigure_figcaption]:[font-size:.875rem]",
                "[&.u-components-sections-pagehero-heroFigure_figcaption]:[line-height:1.6]",
                "max-[800px]:[&.u-components-sections-pagehero-heroFigure]:[margin:0_12px_12px]",
              )}
            >
              <div
                className={cx(
                  "u-components-sections-pagehero-heroImage [&.u-components-sections-pagehero-heroImage]:[flex:1]",
                  "[&.u-components-sections-pagehero-heroImage]:relative",
                  "[&.u-components-sections-pagehero-heroImage]:[min-height:400px]",
                  "[&.u-components-sections-pagehero-heroImage]:overflow-hidden",
                  "[&.u-components-sections-pagehero-heroImage]:[border-radius:20px]",
                  "[&.u-components-sections-pagehero-heroImage]:[background:var(--paper)]",
                  "[&.u-components-sections-pagehero-heroImage_img]:object-cover",
                  "max-[800px]:[&.u-components-sections-pagehero-heroImage]:[min-height:0]",
                  "max-[800px]:[&.u-components-sections-pagehero-heroImage]:[flex:auto]",
                  "max-[800px]:[&.u-components-sections-pagehero-heroImage]:[height:320px]",
                  "max-[800px]:[&.u-components-sections-pagehero-heroImage]:[border-radius:15px]",
                  "max-[600px]:[&.u-components-sections-pagehero-heroImage]:[height:240px]",
                )}
              >
                <SiteImage
                  src={image}
                  alt={imageAlt}
                  fill
                  sizes="(max-width: 800px) 90vw, (max-width: 1248px) 42vw, 536px"
                  className={imagePositionClass(image)}
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              {caption && <figcaption>{caption}</figcaption>}
            </figure>
          )}
        </div>
      </div>
    </section>
  );
}
