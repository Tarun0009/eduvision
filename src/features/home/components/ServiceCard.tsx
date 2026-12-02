import Link from "next/link";
import SiteImage from "@/components/media/SiteImage";
import { homepage } from "@/content/homepage";
import { imageFocalPoint } from "@/lib/image-assets";
import styles from "./ServiceCard.module.css";

type Service = (typeof homepage.services)[number];

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <Link className={styles.serviceCard} href={service.href}>
      <div className={styles.serviceImage}>
        <SiteImage
          src={service.image}
          alt={service.alt}
          fill
          style={{ objectPosition: imageFocalPoint(service.image) }}
          sizes="(max-width: 800px) 90vw, (max-width: 1248px) 30vw, 379px"
        />
      </div>
      <div className={styles.serviceBody}>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
        <span className={styles.serviceAction}>{service.cta}</span>
      </div>
    </Link>
  );
}
