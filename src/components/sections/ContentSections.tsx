import SiteImage from "@/components/media/SiteImage";
import { ButtonLink } from "@/components/ui/Button";
import { safeHref, safeImage, type ContentSection } from "@/lib/site-content";

export default function ContentSections({ sections }: { sections: ContentSection[] }) {
  return <>{sections.filter((section) => section.visible).map((section, index) => <section className="section container content-section" key={index}>
    <div><h2>{section.title}</h2><p className="prose">{section.description}</p>{section.buttonLabel && <ButtonLink href={safeHref(section.href)}>{section.buttonLabel}</ButtonLink>}</div>
    {safeImage(section.imageUrl) && <SiteImage src={safeImage(section.imageUrl)} alt={section.imageAlt} width={720} height={480} sizes="(max-width: 800px) 90vw, 550px" className="section-image" />}
  </section>)}</>;
}
