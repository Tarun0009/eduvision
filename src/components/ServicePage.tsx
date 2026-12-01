"use client";

import { useSiteContent } from "./ContentProvider";
import { safeImage } from "@/lib/site-content";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import SiteImage from "./SiteImage";
import ContactSection from "./ContactSection";

export default function ServicePage({ kind, preview = false }: { kind: "india" | "marketing"; preview?: boolean }) {
  const content = useSiteContent();
  const service = content[kind];
  const goal = kind === "india" ? "Study in India" : "Digital marketing";
  return <><SiteHeader /><main id="main-content"><div className="hero-band"><section className="page-hero pathway-page-hero container"><div><p className="eyebrow">{service.eyebrow}</p><h1>{service.title}</h1><p className="intro-copy">{service.description}</p><a className="button button-dark" href="#book">{service.buttonLabel}</a></div>{safeImage(service.imageUrl) && <div className="pathway-cover"><SiteImage src={safeImage(service.imageUrl)} alt={service.imageAlt} width={720} height={540} loading="eager" /></div>}</section></div>
    <section className="section container"><div className="section-heading"><h2>{service.audienceTitle}</h2><p>{service.audience}</p></div><h3>{service.supportTitle}</h3><div className="agency-grid">{service.support.map((item, index) => <article className="agency-card" key={index}><h3>{item.title}</h3><p>{item.description}</p></article>)}</div></section>
    <section className="section agency-soft"><div className="container"><h2>{service.stepsTitle}</h2><div className="steps-grid">{service.steps.map((step, index) => <article key={index}><span className="step-number">{String(index + 1).padStart(2, "0")}</span><h3>{step.title}</h3><p>{step.description}</p></article>)}</div></div></section>
    <section className="section container service-practical"><div><h2>{service.preparationTitle}</h2><ul>{service.preparation.map((item, index) => <li key={index}>{item}</li>)}</ul></div><aside className="agency-card"><h3>{service.scopeTitle}</h3><p className="prose">{service.scope}</p></aside></section>
    <ContactSection preview={preview} context={{ goal, section: kind === "india" ? "study-in-india" : "digital-marketing" }} /></main><SiteFooter /></>;
}
