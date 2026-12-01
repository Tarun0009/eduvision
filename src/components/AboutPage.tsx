"use client";

import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import SiteImage from "./SiteImage";
import Testimonials from "./Testimonials";
import ContactSection from "./ContactSection";
import { useSiteContent } from "./ContentProvider";
import { safeImage, socialHref } from "@/lib/site-content";

export default function AboutPage({ preview = false }: { preview?: boolean }) {
  const { about, brand } = useSiteContent();
  const team = about.team.filter((member) => member.visible && member.name.trim() && member.role.trim() && member.bio.trim());
  return <><SiteHeader /><main id="main-content"><div className="hero-band"><section className="page-hero container"><p className="eyebrow">About {brand.name}</p><h1>{about.title}</h1><p className="intro-copy">{about.description}</p><a href="#book" className="button button-dark">{brand.contactLabel}</a></section></div>
    <section className="section container agency-story"><div><h2>{about.storyTitle}</h2><p className="prose">{about.story}</p></div>{safeImage(about.imageUrl) && <SiteImage src={safeImage(about.imageUrl)} alt={about.imageAlt} width={720} height={520} />}</section>
    <section className="section agency-soft"><div className="container"><h2>{about.valuesTitle}</h2><div className="agency-grid">{about.values.map((value, index) => <article className="agency-card" key={index}><h3>{value.title}</h3><p>{value.description}</p></article>)}</div></div></section>
    {team.length > 0 && <section className="section container"><h2>{about.teamTitle}</h2><div className="agency-grid">{team.map((member, index) => <article className="team-card" key={index}>{safeImage(member.imageUrl) && <SiteImage src={safeImage(member.imageUrl)} alt={member.imageAlt} width={400} height={400} />}<div><h3>{member.name}</h3><p className="team-role">{member.role}</p><p>{member.bio}</p>{member.credentials && <p className="team-credentials">{member.credentials}</p>}</div></article>)}</div></section>}
    <Testimonials />
    {(brand.address || about.openingHours || socialHref(about.mapUrl)) && <section className="section container office-section" id="contact"><h2>{about.contactTitle}</h2><div>{brand.address && <address className="prose">{brand.address}</address>}{about.openingHours && <p className="prose">{about.openingHours}</p>}{socialHref(about.mapUrl) && <a className="text-link" href={socialHref(about.mapUrl)} target="_blank" rel="noopener noreferrer">View office location</a>}</div></section>}
    <ContactSection preview={preview} context={{ section: "general" }} /></main><SiteFooter /></>;
}
