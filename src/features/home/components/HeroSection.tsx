import { cx } from "@/lib/class-names";
import SiteImage from "@/components/media/SiteImage";
import { ButtonLink } from "@/components/ui/Button";
import { companyName, homepage } from "@/content/homepage";
import styles from "../brief-home.styles";

export default function HeroSection() {
  const { hero } = homepage;
  return (
    <section className={cx(styles.hero)} aria-labelledby="home-title">
      <div className={cx(styles.heroImage)}>
        <SiteImage
          className={cx(styles.heroPhoto)}
          src="/images/students-campus.webp"
          alt="Students sharing ideas together on campus"
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
        />
      </div>
      <div className={cx(`container ${styles.heroLayout}`)}>
        <div className={cx(styles.heroCopy)}>
          <p className={cx(styles.heroEyebrow)}>{companyName}</p>
          <h1 id="home-title">
            {hero.title.split(/(?<=\.)\s+/).map((phrase, index) => (
              <span key={phrase}>
                {index > 0 ? " " : ""}
                {phrase}
              </span>
            ))}
          </h1>
          <p className={cx(styles.heroIntroduction)}>{hero.introduction}</p>
          <p className={cx(styles.heroDescription)}>{hero.description}</p>
          <div className={cx(styles.heroActions)}>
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
    </section>
  );
}
