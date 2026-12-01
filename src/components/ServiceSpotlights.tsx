"use client";

import Link from "next/link";
import { useSiteContent } from "./ContentProvider";
import SiteImage from "./SiteImage";
import SiteIcon from "./SiteIcon";
import { safeImage } from "@/lib/site-content";

export function MarketingSpotlight() {
  const { home, marketing } = useSiteContent();
  const { growth } = home;
  if (!growth.visible) return null;
  return <section className="growth-section section" id="marketing"><div className="container">
    <div className="growth-heading"><div><p className="eyebrow">{growth.eyebrow}</p><h2>{growth.title}</h2></div><p>{growth.description}</p></div>
    <div className="growth-grid growth-grid-single">
      <article className="growth-card growth-digital">
        <div className="growth-image">{safeImage(marketing.imageUrl) && <SiteImage src={safeImage(marketing.imageUrl)} alt={marketing.imageAlt} width={700} height={400} />}<span className="image-label"><SiteIcon name="chart" />Digital marketing</span></div>
        <div className="growth-card-body"><h3>{growth.digitalTitle}</h3><p>{growth.digitalDescription}</p><div className="service-tags">{marketing.support.slice(0, 3).map((item) => <span key={item.title}>{item.title}</span>)}</div><Link className="button button-dark" href="/digital-marketing">Explore digital marketing</Link></div>
      </article>
    </div>
  </div></section>;
}

export function IndiaSpotlight() {
  const { home, india } = useSiteContent();
  const feature = home.indiaFeature;
  if (!feature.visible) return null;
  return <section className="section container india-feature">
    <div className="india-feature-visual">{safeImage(india.imageUrl) && <SiteImage src={safeImage(india.imageUrl)} alt={india.imageAlt} width={700} height={650} />}<div className="india-image-caption"><span className="icon-tile"><SiteIcon name="graduate" /></span><div><strong>Your future, your direction.</strong><span>Undergraduate & postgraduate guidance</span></div></div></div>
    <div className="india-feature-copy"><p className="eyebrow">{feature.eyebrow}</p><h2>{feature.title}</h2><p>{feature.description}</p><div className="india-fields">{india.focusAreas.slice(0, 4).map((item) => <span key={item.title}><SiteIcon name="check" />{item.title}</span>)}</div><Link className="button button-dark" href="/domestic-study">{feature.buttonLabel}</Link></div>
  </section>;
}
