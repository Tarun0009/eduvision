"use client";

import { cx } from "@/lib/class-names";
import Link from "next/link";
import PublicPage from "@/components/layout/PublicPage";
import PageHero from "@/components/sections/PageHero";
import PageNavigation from "@/components/sections/PageNavigation";
import Testimonials from "@/components/sections/Testimonials";
import ContactSection from "@/components/sections/ContactSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { useSiteContent } from "@/components/providers/ContentProvider";
import { safeHref } from "@/lib/site-content";
import ValuesSection from "./components/ValuesSection";
import TeamSection from "./components/TeamSection";
import OfficeSection from "./components/OfficeSection";
import styles from "./about.styles";

export default function AboutPage({ preview = false }: { preview?: boolean }) {
  const { about, brand, home } = useSiteContent();
  return (
    <PublicPage>
      <PageHero
        label="About us"
        eyebrow={`About ${brand.name}`}
        title={about.title}
        description={about.description}
        imageUrl={about.imageUrl}
        imageAlt={about.imageAlt}
        caption="Education. Careers. Business. Advice around your priorities."
        primary={{ label: brand.contactLabel, href: "#book" }}
        secondary={{ label: "Get to know our approach", href: "#our-approach" }}
      />
      <PageNavigation
        items={[
          { label: "Our approach", href: "#our-approach" },
          { label: "How we can help", href: "#our-services" },
          { label: "Contact & location", href: "#contact" },
        ]}
      />
      <section
        id="our-approach"
        className={cx(`container ${styles.section} ${styles.story}`)}
        aria-labelledby="story-title"
      >
        <div>
          <p className={cx(styles.eyebrow)}>Why EduVision</p>
          <h2 id="story-title">{about.storyTitle}</h2>
        </div>
        <div>
          {about.story
            .split(/\n\s*\n/)
            .filter(Boolean)
            .map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
        </div>
      </section>
      <ValuesSection title={about.valuesTitle} items={about.values} />
      <section
        id="our-services"
        className={cx(`container ${styles.section}`)}
        aria-labelledby="about-services-title"
      >
        <SectionHeading
          id="about-services-title"
          eyebrow="How we can help"
          title="Different ambitions. The same personal approach."
          description="Find the support that fits where you are now and what you want to do next."
        />
        <div className={cx(styles.services)}>
          {home.services
            .filter((service) => service.visible)
            .map((service) => (
              <Link href={safeHref(service.href)} key={service.href}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span>{service.linkLabel}</span>
              </Link>
            ))}
        </div>
      </section>
      <TeamSection title={about.teamTitle} members={about.team} />
      <Testimonials />
      <OfficeSection brand={brand} about={about} />
      <ContactSection preview={preview} context={{ section: "general" }} />
    </PublicPage>
  );
}
