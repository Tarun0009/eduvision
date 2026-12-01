"use client";

import { useState } from "react";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import LeadForm from "./LeadForm";
import { useSiteContent } from "./ContentProvider";
import { type PathwayKind } from "@/lib/pathway-data";
import { safeImage } from "@/lib/site-content";
import SiteImage from "./SiteImage";

export default function PathwayPage({ kind, initialCountry, initialInterest, preview = false }: { kind: PathwayKind; initialCountry?: string; initialInterest?: string; preview?: boolean }) {
  const content = useSiteContent();
  const pathway = content[kind];
  const [country, setCountry] = useState(initialCountry ?? "");
  const [interest, setInterest] = useState(initialInterest ?? "");
  const selected = pathway.countries.find((item) => item.country === country) ?? pathway.countries[0];
  const selectedInterest = selected?.interests.includes(interest) ? interest : selected?.interests[0] ?? "";
  const goal = kind === "study" ? "Study abroad" : "Work abroad";
  return <><SiteHeader /><main id="main-content">
    <div className="hero-band"><section className="page-hero pathway-page-hero container"><div><p className="eyebrow">{pathway.eyebrow}</p><h1>{pathway.title}</h1><p className="intro-copy">{pathway.description}</p><a className="button button-dark" href="#destination-guide">{pathway.cta} <span aria-hidden="true">↓</span></a></div>{safeImage(pathway.imageUrl) && <div className="pathway-cover"><SiteImage src={safeImage(pathway.imageUrl)} fallbackSrc={`/images/${kind}-abroad.jpg`} alt={pathway.imageAlt} width={720} height={540} loading="eager" /></div>}</section></div>
    <section className="section container" id="destination-guide"><div className="section-heading"><h2>{pathway.introTitle}</h2><p>{pathway.introDescription}</p></div>
      {selected && <div className="destination-guide"><aside className="guide-country-rail"><h3>Choose a destination</h3><div className="guide-country-list" role="group" aria-label="Destinations">{pathway.countries.map((item) => <button type="button" key={item.country} aria-pressed={selected.country === item.country} onClick={() => { setCountry(item.country); setInterest(item.interests[0] ?? ""); }}><span className="country-code">{item.code}</span>{item.country}<span aria-hidden="true">→</span></button>)}</div></aside>
      <article className="guide-detail" aria-live="polite"><p className="eyebrow">{pathway.label}</p><h2>{selected.country}</h2><p className="guide-tagline">{selected.tagline}</p><p>{selected.description}</p><div className="guide-columns"><div><h3>What you can explore</h3><ul>{selected.highlights.map((highlight, index) => <li key={index}>{highlight}</li>)}</ul></div><div><h3>{kind === "study" ? "Courses & study areas" : "Roles & industries"}</h3><div className="interest-chips">{selected.interests.map((item) => <button type="button" key={item} aria-pressed={selectedInterest === item} onClick={() => setInterest(item)}>{item}</button>)}</div></div></div>
      {selected.examples.length > 0 && <div className="guide-examples"><h3>{kind === "study" ? "Universities to explore" : "Example roles"}</h3><p>{selected.examples.join(" · ")}</p>{kind === "study" && <small>Examples for research only; no affiliation is implied.</small>}</div>}<a className="button button-dark" href="#pathway-book">Discuss my options <span aria-hidden="true">→</span></a></article></div>}
    </section>
    <section className="section container"><h2>{pathway.stepsTitle}</h2><div className="steps-grid">{pathway.steps.map((step, index) => <article key={index}><span className="step-number">{String(index + 1).padStart(2, "0")}</span><h3>{step.title}</h3><p>{step.description}</p></article>)}</div></section>
    <section className="contact-section" id="pathway-book"><div className="container contact-grid"><div className="contact-copy"><h2>{content.contact.title}</h2><p>{content.contact.description}</p>{selected && <div className="context-card"><strong>{selected.country}</strong><span>{goal} · {selectedInterest}</span></div>}</div><div className="book-form-wrap"><h3>{content.contact.formTitle}</h3>{preview ? <p className="notice">The enquiry form appears here on the live website.</p> : <LeadForm context={{ goal, country: selected?.country, interest: selectedInterest, section: kind + "-abroad" }} />}<p className="privacy-note">{content.contact.privacyText}</p></div></div></section>
  </main><SiteFooter /></>;
}
