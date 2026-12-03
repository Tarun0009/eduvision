import { cx } from "@/lib/class-names";
import Link from "next/link";
import SiteImage from "@/components/media/SiteImage";
import { useSiteContent } from "@/components/providers/ContentProvider";
import { ButtonLink } from "@/components/ui/Button";
import { safeImage } from "@/lib/site-content";
import styles from "../home.styles";

export default function DomesticStudySection() {
  const {
    home: { indiaFeature },
    india,
  } = useSiteContent();
  if (!indiaFeature.visible) return null;
  return (
    <section
      className={cx(`${styles.section} ${styles.domestic}`)}
      aria-labelledby="domestic-title"
    >
      <div className={cx(`container ${styles.featureGrid}`)}>
        <figure className={cx(styles.domesticFigure)}>
          <div className={cx(styles.domesticImage)}>
            {safeImage(india.imageUrl) && (
              <SiteImage
                src={safeImage(india.imageUrl)}
                alt={india.imageAlt}
                fill
                sizes="(max-width: 800px) 90vw, 550px"
              />
            )}
          </div>
          <figcaption>
            Undergraduate & postgraduate admissions in India
          </figcaption>
        </figure>
        <div className={cx(styles.featureCopy)}>
          <p className={cx(styles.eyebrow)}>{indiaFeature.eyebrow}</p>
          <h2 id="domestic-title">{indiaFeature.title}</h2>
          <p>{indiaFeature.description}</p>
          <ul className={cx(styles.courseList)}>
            {india.focusAreas.slice(0, 4).map((area) => (
              <li key={area.title}>
                <Link
                  href={`/domestic-study?area=${encodeURIComponent(area.title)}#find-your-fit`}
                >
                  {area.title}
                </Link>
              </li>
            ))}
          </ul>
          <ButtonLink href="/domestic-study">
            {indiaFeature.buttonLabel}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
