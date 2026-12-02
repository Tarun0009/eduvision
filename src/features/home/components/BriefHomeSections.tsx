import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import SiteImage from "@/components/media/SiteImage";
import { homepage } from "@/content/homepage";
import styles from "../brief-home.module.css";

export function AboutSection() {
  return <section className={`container ${styles.section} ${styles.about}`} aria-labelledby="home-about-title">
    <div><p className={styles.eyebrow}>About Eduvision Enterprises</p><h2 id="home-about-title">{homepage.about.title}</h2></div>
    <div>{homepage.about.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}<Link className={styles.textLink} href="/about-us">{homepage.about.cta}</Link></div>
  </section>;
}

export function WhyChooseSection() {
  return <section className={`container ${styles.section} ${styles.why}`} aria-labelledby="home-why-title">
    <div className={styles.whyHeading}><p className={styles.eyebrow}>Why Choose Eduvision Enterprises?</p><h2 id="home-why-title">{homepage.why.title}</h2></div>
    <div className={styles.values}>{homepage.why.items.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
  </section>;
}

export function JourneySection() {
  return <section className={`container ${styles.process}`} aria-labelledby="home-process-title"><div className={styles.processInner}>
    <p className={styles.eyebrow}>How We Work</p><h2 id="home-process-title">{homepage.process.title}</h2>
    <ol className={styles.steps}>{homepage.process.steps.map((step, index) => <li key={step.title}><span className={styles.stepNumber} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><h3>{step.title}</h3><p>{step.description}</p></li>)}</ol>
  </div></section>;
}

export function OutreachSection() {
  return <section className={`container ${styles.section} ${styles.outreach}`} aria-labelledby="home-outreach-title">
    <div className={styles.outreachImage}><SiteImage src="/images/study-india.webp" alt="Students spending time together on campus" fill sizes="(max-width: 800px) 90vw, 540px" /></div>
    <div><p className={styles.eyebrow}>School & Student Outreach</p><h2 id="home-outreach-title">{homepage.outreach.title}</h2>{homepage.outreach.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}<ButtonLink href="/school-student-outreach">{homepage.outreach.cta}</ButtonLink></div>
  </section>;
}

export function FinalSection() {
  return <section className={styles.final} id="book" aria-labelledby="home-final-title"><div className="container">
    <h2 id="home-final-title">{homepage.final.title}</h2><p>{homepage.final.description}</p><ButtonLink href="/contact-us" variant="light">{homepage.final.cta}</ButtonLink>
  </div></section>;
}
