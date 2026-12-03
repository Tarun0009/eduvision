import { cx } from "@/lib/class-names";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import SiteImage from "@/components/media/SiteImage";
import { homepage } from "@/content/homepage";
import styles from "../brief-home.styles";

export function AboutSection() {
  return (
    <section
      className={cx(`container ${styles.section} ${styles.about}`)}
      aria-labelledby="home-about-title"
    >
      <div>
        <p className={cx(styles.eyebrow)}>About Eduvision Enterprises</p>
        <h2 id="home-about-title">{homepage.about.title}</h2>
      </div>
      <div>
        {homepage.about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <Link className={cx(styles.textLink)} href="/about-us">
          {homepage.about.cta}
        </Link>
      </div>
    </section>
  );
}

export function WhyChooseSection() {
  return (
    <section
      className={cx(`container ${styles.section} ${styles.why}`)}
      aria-labelledby="home-why-title"
    >
      <div className={cx(styles.whyHeading)}>
        <p className={cx(styles.eyebrow)}>Why Choose Eduvision Enterprises?</p>
        <h2 id="home-why-title">{homepage.why.title}</h2>
      </div>
      <div className={cx(styles.values)}>
        {homepage.why.items.map((item) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function JourneySection() {
  return (
    <section
      className={cx(`container ${styles.process}`)}
      aria-labelledby="home-process-title"
    >
      <div className={cx(styles.processInner)}>
        <p className={cx(styles.eyebrow)}>How We Work</p>
        <h2 id="home-process-title">{homepage.process.title}</h2>
        <ol className={cx(styles.steps)}>
          {homepage.process.steps.map((step, index) => (
            <li key={step.title}>
              <span className={cx(styles.stepNumber)} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function OutreachSection() {
  return (
    <section
      className={cx(`container ${styles.section} ${styles.outreach}`)}
      aria-labelledby="home-outreach-title"
    >
      <div className={cx(styles.outreachImage)}>
        <SiteImage
          src="/images/study-india.webp"
          alt="Students spending time together on campus"
          fill
          sizes="(max-width: 800px) 90vw, 540px"
        />
      </div>
      <div>
        <p className={cx(styles.eyebrow)}>School & Student Outreach</p>
        <h2 id="home-outreach-title">{homepage.outreach.title}</h2>
        {homepage.outreach.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <ButtonLink href="/school-student-outreach">
          {homepage.outreach.cta}
        </ButtonLink>
      </div>
    </section>
  );
}

export function FinalSection() {
  return (
    <section
      className={cx(styles.final)}
      id="book"
      aria-labelledby="home-final-title"
    >
      <div className={cx("container")}>
        <h2 id="home-final-title">{homepage.final.title}</h2>
        <p>{homepage.final.description}</p>
        <ButtonLink href="/contact-us" variant="light">
          {homepage.final.cta}
        </ButtonLink>
      </div>
    </section>
  );
}
