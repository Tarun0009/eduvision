import Image from "next/image";
import { safeHref, safeImage, type ContentSection } from "@/lib/site-content";

export default function ContentSections({ sections }: { sections: ContentSection[] }) {
  return <>{sections.filter((section) => section.visible).map((section, index) => <section className="section container content-section" key={index}>
    <div><h2>{section.title}</h2><p className="prose">{section.description}</p>{section.buttonLabel && <a className="button button-dark" href={safeHref(section.href)}>{section.buttonLabel} <span aria-hidden="true">→</span></a>}</div>
    {safeImage(section.imageUrl) && <Image src={safeImage(section.imageUrl)} alt={section.imageAlt} width={720} height={480} unoptimized className="section-image" />}
  </section>)}</>;
}
