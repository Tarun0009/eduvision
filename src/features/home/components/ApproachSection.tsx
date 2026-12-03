import { cx } from "@/lib/class-names";
import { useSiteContent } from "@/components/providers/ContentProvider";
import SectionHeading from "@/components/ui/SectionHeading";
import styles from "../home.styles";

export default function ApproachSection() {
  const { home } = useSiteContent();
  if (!home.approachVisible) return null;
  return (
    <section
      className={cx(`${styles.section} container`)}
      id="approach"
      aria-labelledby="approach-title"
    >
      <SectionHeading
        id="approach-title"
        eyebrow="How we work together"
        title={home.approachTitle}
        description={home.approachDescription}
      />
      <ol className={cx(styles.steps)}>
        {home.steps.map((step) => (
          <li key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
