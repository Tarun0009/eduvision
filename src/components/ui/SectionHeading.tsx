import { cx } from "@/lib/class-names";
import styles from "./SectionHeading.styles";

type SectionHeadingProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  light?: boolean;
};

export default function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={cx(`${styles.heading}${light ? ` ${styles.light}` : ""}`)}>
      <div>
        {eyebrow && <p className={cx(styles.eyebrow)}>{eyebrow}</p>}
        <h2 id={id}>{title}</h2>
      </div>
      {description && <p className={cx(styles.description)}>{description}</p>}
    </div>
  );
}
