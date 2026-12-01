"use client";

import { useLayoutEffect, useRef, useState } from "react";
import SiteImage from "./SiteImage";
import Link from "next/link";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import ContentSections from "./ContentSections";
import ContactSection from "./ContactSection";
import { MarketingSpotlight, IndiaSpotlight } from "./ServiceSpotlights";
import FaqSection from "./FaqSection";
import SiteIcon, { type IconName } from "./SiteIcon";
import { useSiteContent } from "./ContentProvider";
import { safeHref, safeImage } from "@/lib/site-content";
import Testimonials from "./Testimonials";

export default function HomePage({ preview = false }: { preview?: boolean }) {
  const content = useSiteContent();
  const { home, brand } = content;
  const pageRef = useRef<HTMLDivElement>(null);
  const [destinationKind, setDestinationKind] = useState<"study" | "work">("study");
  useLayoutEffect(() => {
    const page = pageRef.current;
    const header = page?.querySelector<HTMLElement>(".site-header");
    const topBar = page?.querySelector<HTMLElement>(".top-bar");
    if (!page || !header) return;
    const measure = () => {
      const styles = getComputedStyle(header);
      const headerSpace = header.getBoundingClientRect().height + parseFloat(styles.marginTop) + parseFloat(styles.marginBottom);
      page.style.setProperty("--home-header-space", `${headerSpace}px`);
      page.style.setProperty("--home-topbar-space", `${topBar?.getBoundingClientRect().height ?? 0}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    if (topBar) observer.observe(topBar);
    return () => observer.disconnect();
  }, [brand]);
  return <div className="home-page" ref={pageRef}>
    <SiteHeader />
    <main id="main-content">
      <section className="immersive-hero">
        {safeImage(home.hero.imageUrl) && <SiteImage className="immersive-photo" src={safeImage(home.hero.imageUrl)} fallbackSrc="/images/students-campus.jpg" alt={home.hero.imageAlt} fill sizes="100vw" loading="eager" />}
        <div className="immersive-shade" aria-hidden="true" />
        <div className="immersive-copy container"><p className="eyebrow">{home.hero.eyebrow}</p><h1>{home.hero.title}</h1><p className="intro-copy">{home.hero.description}</p><div className="hero-actions"><a className="button button-dark" href="#book">{home.hero.buttonLabel} <span aria-hidden="true">↗</span></a><a className="button hero-secondary" href="#pathways">{home.hero.secondaryLabel} <span aria-hidden="true">→</span></a></div></div>
      </section>
      <section className="services-showcase" id="pathways"><div className="section container">
        <div className="section-heading"><h2>{home.servicesTitle}</h2><p>{home.servicesDescription}</p></div>
        <div className="service-grid">{home.services.filter((service) => service.visible).map((service, index) => <Link className="service-card" href={safeHref(service.href)} key={index}>{safeImage(service.imageUrl) && <div className="service-image"><SiteImage src={safeImage(service.imageUrl)} fallbackSrc="/images/students-campus.jpg" alt={service.imageAlt} width={600} height={400} loading={index < 4 ? "eager" : "lazy"} /></div>}<div className="service-body"><span className="card-number">{String(index + 1).padStart(2, "0")}</span><h3>{service.title}</h3><p>{service.description}</p><span className="card-link">{service.linkLabel} <span aria-hidden="true">↗</span></span></div></Link>)}</div>
      </div></section>
      <MarketingSpotlight />
      {home.destinationsVisible && <section className="section destination-section"><div className="container"><div className="section-heading"><h2>{home.destinationsTitle}</h2><p>{home.destinationsDescription}</p></div><div className="destination-tabs" role="group" aria-label="Destination pathway">{(["study", "work"] as const).map((kind) => <button key={kind} type="button" aria-pressed={destinationKind === kind} onClick={() => setDestinationKind(kind)}>{content[kind].label}</button>)}</div><div className="destination-grid">{content[destinationKind].countries.map((country) => <Link className="destination-card" key={country.country} href={`/${destinationKind}-abroad?country=${encodeURIComponent(country.country)}`}><span className="country-code">{country.code}</span><div><h3>{country.country}</h3><p>{country.tagline}</p><div className="destination-topics">{country.interests.slice(0, 3).map((interest) => <span key={interest}>{interest}</span>)}</div><span className="destination-card-cta">Explore {destinationKind === "study" ? "study" : "career"} options →</span></div></Link>)}</div></div></section>}
      <IndiaSpotlight />
      {home.approachVisible && <section className="section container" id="approach"><div className="section-heading"><h2>{home.approachTitle}</h2><p>{home.approachDescription}</p></div><div className="process-grid">{home.steps.map((step, index) => <article key={index}><span className="process-icon"><SiteIcon name={(["message", "target", "check"] as IconName[])[index % 3]} /></span><h3>{step.title}</h3><p>{step.description}</p></article>)}</div></section>}
      <ContentSections sections={home.sections} />
      <Testimonials />
      <FaqSection title={home.faqsTitle} items={home.faqs} />
      <ContactSection preview={preview} fromQuery />
    </main>
    <SiteFooter />
  </div>;
}
