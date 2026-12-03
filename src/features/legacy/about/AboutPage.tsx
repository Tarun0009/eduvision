"use client";
import { cx } from "@/lib/class-names";
import Link from "next/link";
import PublicPage from "@/components/layout/PublicPage";
import PageHero from "@/components/sections/PageHero";
import PageNavigation from "../sections/PageNavigation";
import Testimonials from "@/components/sections/Testimonials";
import ContactSection from "../sections/ContactSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { useSiteContent } from "@/components/providers/ContentProvider";
import { safeHref } from "@/lib/site-content";
import ValuesSection from "./components/ValuesSection";
import TeamSection from "@/features/website/components/TeamSection";
import OfficeSection from "./components/OfficeSection";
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
        className={cx(
          "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
          "u-features-about-about-section [&.u-features-about-about-section]:py-20",
          "[&.u-features-about-about-section]:[scroll-margin-top:110px]",
          "max-[800px]:[&.u-features-about-about-section]:py-16",
          "u-features-about-about-story [&.u-features-about-about-story]:grid",
          "[&.u-features-about-about-story]:[grid-template-columns:.8fr_1.2fr] [&.u-features-about-about-story]:gap-22",
          "[&.u-features-about-about-story_>_*]:min-w-0 [&.u-features-about-about-story_h2]:[max-width:400px]",
          "[&.u-features-about-about-story_h2]:[font-size:clamp(2rem,_3vw,_2.75rem)]",
          "[&.u-features-about-about-story_p]:[margin-bottom:22px] [&.u-features-about-about-story_p]:[line-height:1.9]",
          "[&.u-features-about-about-story_p]:[font-size:1.0625rem] [&.u-features-about-about-story_p:last-child]:mb-0",
          "max-[1000px]:[&.u-features-about-about-story]:gap-10",
          "max-[800px]:[&.u-features-about-about-story]:[grid-template-columns:1fr]",
          "max-[800px]:[&.u-features-about-about-story]:gap-7",
          "max-[800px]:[&.u-features-about-about-story_h2]:[max-width:600px]",
          "max-[800px]:[&.u-features-about-about-story_p]:[font-size:1rem]",
        )}
        aria-labelledby="story-title"
      >
        <div>
          <p
            className={cx(
              "u-features-about-about-eyebrow [&.u-features-about-about-eyebrow]:[color:#08676b]",
              "[&.u-features-about-about-eyebrow]:[font-size:.875rem] [&.u-features-about-about-eyebrow]:font-semibold",
              "[&.u-features-about-about-eyebrow]:[margin-bottom:18px]",
            )}
          >
            Why EduVision
          </p>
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
        className={cx(
          "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
          "u-features-about-about-section [&.u-features-about-about-section]:py-20",
          "[&.u-features-about-about-section]:[scroll-margin-top:110px]",
          "max-[800px]:[&.u-features-about-about-section]:py-16",
        )}
        aria-labelledby="about-services-title"
      >
        <SectionHeading
          id="about-services-title"
          eyebrow="How we can help"
          title="Different ambitions. The same personal approach."
          description="Find the support that fits where you are now and what you want to do next."
        />
        <div
          className={cx(
            "u-features-about-about-services [&.u-features-about-about-services]:grid",
            "[&.u-features-about-about-services]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
            "[&.u-features-about-about-services]:[gap:0_48px] [&.u-features-about-about-services_a]:[padding:28px_0]",
            "[&.u-features-about-about-services_a]:[border-top:1px_solid_#d1dfe2]",
            "[&.u-features-about-about-services_h3]:[font-size:1.5rem]",
            "[&.u-features-about-about-services_p]:[max-width:500px] [&.u-features-about-about-services_p]:[line-height:1.8]",
            "[&.u-features-about-about-services_span]:inline-block [&.u-features-about-about-services_span]:py-2",
            "[&.u-features-about-about-services_span]:[font-size:.9375rem]",
            "[&.u-features-about-about-services_span]:font-semibold [&.u-features-about-about-services_span]:[color:#08676b]",
            "[&.u-features-about-about-services_span]:underline",
            "[&.u-features-about-about-services_span]:[text-underline-offset:5px]",
            "[&.u-features-about-about-services_a:hover_h3]:[color:#08676b]",
            "max-[600px]:[&.u-features-about-about-services]:[grid-template-columns:1fr]",
          )}
        >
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
