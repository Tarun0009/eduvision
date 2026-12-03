import { cx } from "@/lib/class-names";
import Link from "next/link";
import SiteImage from "@/components/media/SiteImage";
import { homepage } from "@/content/homepage";
import { imagePositionClass } from "@/lib/image-assets";
import styles from "./ServiceCard.styles";

type Service = (typeof homepage.services)[number];

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <Link className={cx(styles.serviceCard)} href={service.href}>
      <div className={cx(styles.serviceImage)}>
        <SiteImage
          src={service.image}
          alt={service.alt}
          fill
          className={imagePositionClass(service.image)}
          sizes="(max-width: 800px) 90vw, (max-width: 1248px) 30vw, 379px"
        />
      </div>
      <div className={cx(styles.serviceBody)}>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
        <span className={cx(styles.serviceAction)}>{service.cta}</span>
      </div>
    </Link>
  );
}
