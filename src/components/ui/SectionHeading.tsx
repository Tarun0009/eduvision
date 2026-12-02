import styles from "./SectionHeading.module.css";

type SectionHeadingProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  light?: boolean;
};

export default function SectionHeading({ id, eyebrow, title, description, light = false }: SectionHeadingProps) {
  return (
    <div className={`${styles.heading}${light ? ` ${styles.light}` : ""}`}>
      <div>{eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}<h2 id={id}>{title}</h2></div>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}
