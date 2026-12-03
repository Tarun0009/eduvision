import { cx } from "@/lib/class-names";
import styles from "./public-sections.styles";

export default function PreparationSection({
  title,
  items,
  scopeTitle,
  scope,
}: {
  title: string;
  items: string[];
  scopeTitle: string;
  scope: string;
}) {
  return (
    <section
      className={cx(styles.preparation)}
      aria-labelledby="preparation-title"
    >
      <div className={cx(`container ${styles.preparationGrid}`)}>
        <div>
          <p>Before we talk</p>
          <h2 id="preparation-title">{title}</h2>
          <ul>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <aside>
          <h3>{scopeTitle}</h3>
          <p>{scope}</p>
          <p className={cx(styles.smallNote)}>
            Your first conversation is free. Agree the scope and any charges
            before choosing further support.
          </p>
        </aside>
      </div>
    </section>
  );
}
