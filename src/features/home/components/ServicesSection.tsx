import { cx } from "@/lib/class-names";
import ServiceCard from "./ServiceCard";
import { homepage } from "@/content/homepage";
import styles from "../brief-home.styles";

export default function ServicesSection() {
  return (
    <section
      className={cx(styles.services)}
      id="pathways"
      aria-labelledby="services-title"
    >
      <div className={cx(`container ${styles.section}`)}>
        <p className={cx(styles.eyebrow)}>Our Core Services</p>
        <h2 id="services-title">Explore Our Services</h2>
        <div className={cx(styles.serviceGrid)}>
          {homepage.services.map((service) => (
            <ServiceCard key={service.href} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
