import Link from "next/link";
import SiteImage from "@/components/media/SiteImage";
import { useSiteContent } from "@/components/providers/ContentProvider";
import { ButtonLink } from "@/components/ui/Button";
import { safeImage } from "@/lib/site-content";
import styles from "../home.module.css";

export default function MarketingSection() {
  const { home: { growth }, marketing } = useSiteContent();
  if (!growth.visible) return null;
  return (
    <section className={`${styles.section} ${styles.marketing}`} id="marketing" aria-labelledby="marketing-title">
      <div className={`container ${styles.marketingGrid}`}>
        <div className={styles.featureCopy}>
          <p className={styles.eyebrow}>{growth.eyebrow}</p><h2 id="marketing-title">{growth.title}</h2><p>{growth.description}</p>
          <nav className={styles.marketingServices} aria-label="Digital marketing services">
            {marketing.support.map((service, index) => <Link key={service.title} href={`/digital-marketing?service=${encodeURIComponent(service.title)}#marketing-service-${index + 1}`}>{service.title}</Link>)}
          </nav>
          <ButtonLink href="/digital-marketing" variant="light">Explore digital marketing</ButtonLink>
        </div>
        <figure className={styles.marketingFigure}>
          <div className={styles.marketingImage}>{safeImage(marketing.imageUrl) && <SiteImage src={safeImage(marketing.imageUrl)} alt={marketing.imageAlt} fill sizes="(max-width: 800px) 90vw, 500px" />}</div>
          <figcaption><strong>{growth.digitalTitle}</strong><span>{growth.digitalDescription}</span></figcaption>
        </figure>
      </div>
    </section>
  );
}
