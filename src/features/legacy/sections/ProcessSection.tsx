import { cx } from "@/lib/class-names";
import SectionHeading from "@/components/ui/SectionHeading";
import styles from "./public-sections.styles";

type ProcessProps = {
  id?: string;
  title: string;
  description?: string;
  steps: { title: string; description: string }[];
};

export default function ProcessSection({
  id = "how-it-works",
  title,
  description,
  steps,
}: ProcessProps) {
  if (!steps.length) return null;
  return (
    <section
      id={id}
      className={cx(`container ${styles.section}`)}
      aria-labelledby={`${id}-title`}
    >
      <SectionHeading
        id={`${id}-title`}
        eyebrow="How we work together"
        title={title}
        description={description}
      />
      <ol className={cx(styles.process)}>
        {steps.map((step) => (
          <li key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
