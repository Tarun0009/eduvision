"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { useSiteContent } from "./ContentProvider";
import { safeImage } from "@/lib/site-content";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import SiteImage from "./SiteImage";
import SiteIcon, { type IconName } from "./SiteIcon";
import ContactSection from "./ContactSection";
import FaqSection from "./FaqSection";

const serviceInfo = {
  india: { goal: "Domestic Study", section: "domestic-study", icon: "graduate", label: "Domestic Study", note: "A course. A college. A direction that fits." },
  marketing: { goal: "Digital marketing", section: "digital-marketing", icon: "chart", label: "Digital marketing", note: "Strategy, creativity, and a clear next step." },
} as const;
const supportIcons: IconName[] = ["search", "people", "target", "spark", "screen", "chart"];

export default function ServicePage({ kind, preview = false, initialArea, initialCourse = "", initialService }: { kind: keyof typeof serviceInfo; preview?: boolean; initialArea?: string; initialCourse?: string; initialService?: string }) {
  const content = useSiteContent();
  const service = content[kind];
  const info = serviceInfo[kind];
  const [selectedIndex, setSelectedIndex] = useState(() => Math.max(0, service.focusAreas.findIndex((area) => area.title === initialArea)));
  const [course, setCourse] = useState(initialCourse);
  const [enquirySelection, setEnquirySelection] = useState({ service: initialService, interest: initialCourse || initialArea || initialService || "" });
  const enquiryInterest = enquirySelection.service === initialService ? enquirySelection.interest : initialService ?? "";
  const setEnquiryInterest = (interest: string) => setEnquirySelection({ service: initialService, interest });
  const selected = service.focusAreas[selectedIndex] ?? service.focusAreas[0];
  const courses = kind === "india" ? content.india.focusAreas[selectedIndex]?.courses ?? [] : [];
  const panelId = useId();

  return <div className={`service-page service-page-${kind}`}><SiteHeader /><main id="main-content">
    <div className="service-hero-band"><section className="container service-hero">
      <div><nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{info.label}</span></nav><p className="eyebrow">{service.eyebrow}</p><h1>{service.title}</h1><p className="intro-copy">{service.description}</p><div className="hero-actions"><a className="button button-dark" href="#book">{service.buttonLabel}</a><a className="text-link" href="#service-support">Explore our support</a></div><p className="hero-assurance"><SiteIcon name="check" />A free first conversation. A clear scope before you commit.</p></div>
      {safeImage(service.imageUrl) && <div className="service-hero-visual"><SiteImage src={safeImage(service.imageUrl)} alt={service.imageAlt} width={800} height={900} loading="eager" /><div className="service-hero-caption"><span className="icon-tile"><SiteIcon name={info.icon} /></span><div><strong>{info.label}</strong><span>{info.note}</span></div></div></div>}
    </section></div>
    <div className="service-jumpbar"><nav className="container" aria-label="On this page"><a href="#service-support">What we do</a><a href="#find-your-fit">Find your fit</a><a href="#service-process">How it works</a><a href="#book">Let’s talk</a></nav></div>
    <section className="section container" id="service-support"><div className="section-heading"><div><p className="eyebrow">{service.audienceTitle}</p><h2>{service.supportTitle}</h2></div><p>{service.audience}</p></div><div className="service-support-grid">{service.support.map((item, index) => <article key={index} id={kind === "marketing" ? `marketing-service-${index + 1}` : undefined} className={kind === "marketing" && initialService === item.title ? "is-selected" : undefined}><span className="icon-tile"><SiteIcon name={kind === "india" ? (["graduate", "search", "screen", "target", "chart", "check"] as IconName[])[index % 6] : supportIcons[index % supportIcons.length]} /></span><h3>{item.title}</h3><p>{item.description}</p>{kind === "marketing" && <a className="text-link service-enquiry-link" href="#book" onClick={() => setEnquiryInterest(item.title)} aria-label={`Discuss ${item.title.toLowerCase()}`}>Discuss this service</a>}</article>)}</div></section>
    {selected && <section className="section service-focus" id="find-your-fit"><div className="container"><div className="section-heading"><h2>{service.focusTitle}</h2><p>{service.focusDescription}</p></div><div className="focus-explorer"><div className="focus-options" role="group" aria-label={service.focusTitle}>{service.focusAreas.map((item, index) => <button key={index} type="button" aria-pressed={selected === item} aria-controls={panelId} onClick={() => { setSelectedIndex(index); setCourse(""); }}>{item.title}<SiteIcon name="check" /></button>)}</div><div className="focus-detail" id={panelId} aria-live="polite"><SiteIcon name={info.icon} /><p className="eyebrow">Let’s explore your options</p><h3>{selected.title}</h3><p>{selected.description}</p>{courses.length > 0 && <div className="domestic-course-choices" role="group" aria-label="Courses in this subject"><p>Courses to explore</p><div className="interest-chips">{courses.map((item) => <button key={item} type="button" aria-pressed={course === item} onClick={() => setCourse(item)}>{item}</button>)}</div><small>Availability and entry requirements vary by institution.</small></div>}<a href="#book" className="button button-dark" onClick={() => setEnquiryInterest(course || selected.title)}>Discuss this with us</a></div></div></div></section>}
    <section className="section container" id="service-process"><div className="section-heading"><div><p className="eyebrow">A considered approach</p><h2>{service.stepsTitle}</h2></div><p>Know what comes next, who is responsible, and what you’re working towards.</p></div><div className="process-grid">{service.steps.map((step, index) => <article key={index}><span className="process-icon"><SiteIcon name={(["message", "target", "check"] as IconName[])[index % 3]} /></span><h3>{step.title}</h3><p>{step.description}</p></article>)}</div></section>
    <section className="container service-practical practical-panel"><div><p className="eyebrow">Come as you are</p><h2>{service.preparationTitle}</h2><ul className="check-list">{service.preparation.map((item, index) => <li key={index}><SiteIcon name="check" />{item}</li>)}</ul></div><aside><SiteIcon name="shield" /><h3>{service.scopeTitle}</h3><p className="prose">{service.scope}</p></aside></section>
    <FaqSection title={service.faqsTitle} items={service.faqs} />
    <ContactSection preview={preview} context={{ goal: info.goal, section: info.section, interest: enquiryInterest }} />
  </main><SiteFooter /></div>;
}
