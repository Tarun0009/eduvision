import SiteImage from "@/components/media/SiteImage";
import { useSiteContent } from "@/components/providers/ContentProvider";
import { ButtonLink } from "@/components/ui/Button";
import { safeImage } from "@/lib/site-content";
import styles from "../home.module.css";

export default function HeroSection() {
  const { home: { hero } } = useSiteContent();
  return (
    <section className={styles.hero} aria-labelledby="home-title">
      {safeImage(hero.imageUrl) && <SiteImage className={styles.heroPhoto} src={safeImage(hero.imageUrl)} fallbackSrc="/images/students-campus.webp" alt={hero.imageAlt} fill sizes="100vw" loading="eager" fetchPriority="high" />}
      <div className={styles.heroShade} aria-hidden="true" />
      <div className={`container ${styles.heroCopy}`}>
        <p className={styles.heroEyebrow}>{hero.eyebrow}</p>
        <h1 id="home-title">{hero.title}</h1>
        <p className={styles.heroDescription}>{hero.description}</p>
        <div className={styles.heroActions}>
          <ButtonLink href="#book" variant="light">{hero.buttonLabel}</ButtonLink>
          <ButtonLink href="#pathways" variant="outlineLight">{hero.secondaryLabel}</ButtonLink>
        </div>
        {hero.note && <p className={styles.heroNote}>{hero.note}</p>}
      </div>
      <div className={`container ${styles.heroFootnote}`} aria-hidden="true">
        <span>Education. Careers. Business.</span><span>Personal guidance. Wider possibilities.</span>
      </div>
    </section>
  );
}
