import { cx } from "@/lib/class-names";
import Link from "next/link";
import SiteImage from "@/components/media/SiteImage";
import { ButtonLink } from "@/components/ui/Button";
import { safeImage } from "@/lib/site-content";
import { imagePositionClass } from "@/lib/image-assets";
import styles from "./PageHero.styles";

type HeroLink = { label: string; href: string };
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
    <section className={cx(styles.heroBand)} aria-labelledby="page-title">
      <div className={cx(`container ${styles.hero}`)}>
        <nav className={cx(styles.breadcrumbs)} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          {breadcrumbs.map((crumb) => (
            <span className={cx(styles.breadcrumbParent)} key={crumb.href}>
              <Link href={crumb.href}>{crumb.label}</Link>
              <span aria-hidden="true">/</span>
            </span>
          ))}
          <span aria-current="page">{label}</span>
        </nav>
        <div
          className={cx(
            `${styles.heroFrame}${!image ? ` ${styles.textHero}` : ""}${dark ? ` ${styles.dark}` : ""}`,
          )}
        >
          <div className={cx(styles.heroCopy)}>
            <p className={cx(styles.eyebrow)}>{eyebrow}</p>
            <h1 id="page-title">{title}</h1>
            {description && (
              <p className={cx(styles.introduction)}>{description}</p>
            )}
            {(primary || secondary) && (
              <div className={cx(styles.heroActions)}>
                {primary && (
                  <ButtonLink
                    href={primary.href}
                    variant={dark ? "light" : "primary"}
                  >
                    {primary.label}
                  </ButtonLink>
                )}
                {secondary && (
                  <Link href={secondary.href} className={cx(styles.textLink)}>
                    {secondary.label}
                  </Link>
                )}
              </div>
            )}
            {note && <p className={cx(styles.heroNote)}>{note}</p>}
          </div>
          {image && (
            <figure className={cx(styles.heroFigure)}>
              <div className={cx(styles.heroImage)}>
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
