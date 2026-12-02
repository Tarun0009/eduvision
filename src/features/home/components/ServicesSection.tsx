import Link from "next/link";
import SiteImage from "@/components/media/SiteImage";
import { homepage } from "@/content/homepage";
import styles from "../brief-home.module.css";

export default function ServicesSection() {
  return <section className={styles.services} id="pathways" aria-labelledby="services-title">
    <div className={`container ${styles.section}`}>
      <p className={styles.eyebrow}>Our Core Services</p><h2 id="services-title">Explore Our Services</h2>
      <div className={styles.serviceRows}>{homepage.services.map(service => <Link className={styles.serviceRow} href={service.href} key={service.href}>
        <div className={styles.serviceImage}><SiteImage src={service.image} alt={service.alt} fill sizes="(max-width: 600px) 84px, (max-width: 800px) 180px, 228px" /></div>
        <div className={styles.serviceBody}><h3>{service.title}</h3><p>{service.description}</p><span>{service.cta} <span aria-hidden="true">→</span></span></div>
      </Link>)}</div>
    </div>
  </section>;
}
