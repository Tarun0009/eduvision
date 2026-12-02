import ServiceCard from "./ServiceCard";
import { homepage } from "@/content/homepage";
import styles from "../brief-home.module.css";

export default function ServicesSection() {
  return <section className={styles.services} id="pathways" aria-labelledby="services-title">
    <div className={`container ${styles.section}`}>
      <p className={styles.eyebrow}>Our Core Services</p>
      <h2 id="services-title">Explore Our Services</h2>
      <div className={styles.serviceGrid}>
        {homepage.services.map(service => <ServiceCard key={service.href} service={service} />)}
      </div>
    </div>
  </section>;
}
