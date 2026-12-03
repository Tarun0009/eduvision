import { cx } from "@/lib/class-names";
import SectionHeading from "@/components/ui/SectionHeading";
export default function ValuesSection({
  title,
  items,
}: {
  title: string;
  items: {
    title: string;
    description: string;
  }[];
}) {
  return (
    <section
      className={cx(
        "u-features-about-about-valuesSection [&.u-features-about-about-valuesSection]:py-20",
        "[&.u-features-about-about-valuesSection]:[scroll-margin-top:110px]",
        "[&.u-features-about-about-valuesSection]:[background:var(--paper)]",
        "max-[800px]:[&.u-features-about-about-valuesSection]:py-16",
      )}
      aria-labelledby="values-title"
    >
      <div
        className={cx(
          "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
        )}
      >
        <SectionHeading
          id="values-title"
          eyebrow="Our approach"
          title={title}
          description="Useful advice gives you the information and confidence to make your own decision."
        />
        <div
          className={cx(
            "u-features-about-about-values [&.u-features-about-about-values]:grid",
            "[&.u-features-about-about-values]:[grid-template-columns:repeat(3,_minmax(0,_1fr))]",
            "[&.u-features-about-about-values]:gap-9",
            "[&.u-features-about-about-values_article]:[border-top:1px_solid_#bdd2d4]",
            "[&.u-features-about-about-values_article]:[padding-top:26px]",
            "[&.u-features-about-about-values_h3]:[font-size:1.375rem] [&.u-features-about-about-values_p]:m-0",
            "[&.u-features-about-about-values_p]:[line-height:1.8] max-[1000px]:[&.u-features-about-about-values]:gap-6",
            "max-[600px]:[&.u-features-about-about-values]:[grid-template-columns:1fr]",
          )}
        >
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
