import { cx } from "@/lib/class-names";
import SectionHeading from "@/components/ui/SectionHeading";
import styles from "../about.styles";

export default function ValuesSection({
  title,
  items,
}: {
  title: string;
  items: { title: string; description: string }[];
}) {
  return (
    <section
      className={cx(styles.valuesSection)}
      aria-labelledby="values-title"
    >
      <div className={cx("container")}>
        <SectionHeading
          id="values-title"
          eyebrow="Our approach"
          title={title}
          description="Useful advice gives you the information and confidence to make your own decision."
        />
        <div className={cx(styles.values)}>
          {items.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
