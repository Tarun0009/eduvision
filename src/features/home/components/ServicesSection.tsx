import Link from "next/link";
import SiteImage from "@/components/media/SiteImage";
import { useSiteContent } from "@/components/providers/ContentProvider";
import SectionHeading from "@/components/ui/SectionHeading";
import { safeHref, safeImage } from "@/lib/site-content";
import styles from "../home.module.css";

export default function ServicesSection() {
  const { home } = useSiteContent();
  return (
    <section className={styles.services} id="pathways" aria-labelledby="services-title">
      <div className="container">
        <SectionHeading id="services-title" title={home.servicesTitle} description={home.servicesDescription} light />
        <div className={styles.serviceGrid}>
          {home.services.filter(service => service.visible).map(service => (
            <Link className={styles.serviceCard} href={safeHref(service.href)} key={service.href}>
              <div className={styles.serviceImage}>
                {safeImage(service.imageUrl) && <SiteImage src={safeImage(service.imageUrl)} fallbackSrc="/images/students-campus.webp" alt={service.imageAlt} fill sizes="(max-width: 600px) 90vw, (max-width: 1050px) 45vw, 280px" />}
              </div>
              <div className={styles.serviceBody}>
                <h3>{service.title}</h3><p>{service.description}</p>
                <span className={styles.cardLink}>{service.linkLabel}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
