import SiteImage from "@/components/media/SiteImage";
import { ButtonLink } from "@/components/ui/Button";
import { companyName, homepage } from "@/content/homepage";
import styles from "../brief-home.module.css";

export default function HeroSection() {
  const { hero } = homepage;
  return <section className={styles.hero} aria-labelledby="home-title">
    <div className={styles.heroImage}>
      <SiteImage
        className={styles.heroPhoto}
        src="/images/students-campus.webp"
        alt="Students sharing ideas together on campus"
        fill
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
      />
    </div>
    <div className={`container ${styles.heroLayout}`}>
      <div className={styles.heroCopy}>
        <p className={styles.heroEyebrow}>{companyName}</p>
        <h1 id="home-title">
          {hero.title.split(/(?<=\.)\s+/).map((phrase, index) => (
            <span key={phrase}>{index > 0 ? " " : ""}{phrase}</span>
          ))}
        </h1>
        <p className={styles.heroIntroduction}>{hero.introduction}</p>
        <p className={styles.heroDescription}>{hero.description}</p>
        <div className={styles.heroActions}>
          {hero.actions.map((action, index) => (
            <ButtonLink
              key={action.href}
              href={action.href}
              variant={index === 0 ? "light" : "outlineLight"}
            >
              {action.label}
            </ButtonLink>
          ))}
        </div>
      </div>
    </div>
  </section>;
}
