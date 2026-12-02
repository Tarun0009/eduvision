import SiteImage from "@/components/media/SiteImage";
import { ButtonLink } from "@/components/ui/Button";
import { companyName, homepage } from "@/content/homepage";
import styles from "../brief-home.module.css";

export default function HeroSection() {
  const { hero } = homepage;
  return <section className={styles.hero} aria-labelledby="home-title">
    <SiteImage className={styles.heroPhoto} src="/images/students-campus.webp" alt="Students sharing ideas together on campus" fill sizes="100vw" loading="eager" fetchPriority="high" />
    <div className={styles.heroShade} aria-hidden="true" />
    <div className={`container ${styles.heroCopy}`}>
      <p className={styles.heroEyebrow}>{companyName}</p>
      <h1 id="home-title">{hero.title}</h1>
      <p className={styles.heroIntroduction}>{hero.introduction}</p>
      <p className={styles.heroDescription}>{hero.description}</p>
      <div className={styles.heroActions}>{hero.actions.map((action, index) => <ButtonLink key={action.href} href={action.href} variant={index === 0 ? "light" : "outlineLight"}>{action.label}</ButtonLink>)}</div>
    </div>
  </section>;
}
