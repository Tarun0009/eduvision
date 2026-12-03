import { cx } from "@/lib/class-names";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ServiceKind } from "../service-config";
import styles from "../services.styles";

type SupportSectionProps = {
  kind: ServiceKind;
  title: string;
  eyebrow: string;
  description: string;
  items: { title: string; description: string }[];
  selected: string;
  onDiscuss: (title: string) => void;
};

export default function SupportSection({
  kind,
  title,
  eyebrow,
  description,
  items,
  selected,
  onDiscuss,
}: SupportSectionProps) {
  return (
    <section
      id="service-support"
      className={cx(`container ${styles.section}`)}
      aria-labelledby="support-title"
    >
      <SectionHeading
        id="support-title"
        eyebrow={eyebrow}
        title={title}
        description={description}
      />
      <div className={cx(styles.supportGrid)}>
        {items.map((item, index) => (
          <article
            key={item.title}
            id={
              kind === "marketing"
                ? `marketing-service-${index + 1}`
                : undefined
            }
            className={cx(
              selected === item.title ? styles.selectedSupport : undefined,
            )}
            data-support-card
          >
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <a
              href="#book"
              className={cx(styles.textLink)}
              onClick={() => onDiscuss(item.title)}
              aria-label={`Discuss ${item.title.toLowerCase()}`}
            >
              {kind === "marketing" ? "Discuss this service" : "Ask about this"}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
