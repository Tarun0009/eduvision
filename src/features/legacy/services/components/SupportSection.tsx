import { cx } from "@/lib/class-names";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ServiceKind } from "../service-config";
type SupportSectionProps = {
  kind: ServiceKind;
  title: string;
  eyebrow: string;
  description: string;
  items: {
    title: string;
    description: string;
  }[];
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
      className={cx(
        "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
        "u-features-services-services-section [&.u-features-services-services-section]:py-20",
        "[&.u-features-services-services-section]:[scroll-margin-top:110px]",
        "max-[800px]:[&.u-features-services-services-section]:py-16",
      )}
      aria-labelledby="support-title"
    >
      <SectionHeading
        id="support-title"
        eyebrow={eyebrow}
        title={title}
        description={description}
      />
      <div
        className={cx(
          "u-features-services-services-supportGrid [&.u-features-services-services-supportGrid]:grid",
          "[&.u-features-services-services-supportGrid]:[grid-template-columns:repeat(3,_minmax(0,_1fr))]",
          "[&.u-features-services-services-supportGrid]:[gap:0_32px]",
          "[&.u-features-services-services-supportGrid_article]:flex",
          "[&.u-features-services-services-supportGrid_article]:flex-col",
          "[&.u-features-services-services-supportGrid_article]:[padding:30px_0]",
          "[&.u-features-services-services-supportGrid_article]:[border-top:1px_solid_#cfdde2]",
          "[&.u-features-services-services-supportGrid_article]:[scroll-margin-top:120px]",
          "[&.u-features-services-services-supportGrid_h3]:[font-size:1.375rem]",
          "[&.u-features-services-services-supportGrid_p]:[font-size:1rem]",
          "[&.u-features-services-services-supportGrid_p]:[line-height:1.8]",
          "[&.u-features-services-services-supportGrid_p]:[margin-bottom:18px]",
          "[&.u-features-services-services-supportGrid_.u-features-services-services-selectedSupport]:[border-top:3px_solid_#08676b]",
          "[&.u-features-services-services-supportGrid_.u-features-services-services-selectedSupport]:pt-7",
          "max-[1050px]:[&.u-features-services-services-supportGrid]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
          "max-[600px]:[&.u-features-services-services-supportGrid]:[grid-template-columns:1fr]",
          "max-[600px]:[&.u-features-services-services-supportGrid_article]:py-6",
          "max-[600px]:[&.u-features-services-services-supportGrid_.u-features-services-services-selectedSupport]:[padding-top:22px]",
        )}
      >
        {items.map((item, index) => (
          <article
            key={item.title}
            id={
              kind === "marketing"
                ? `marketing-service-${index + 1}`
                : undefined
            }
            className={cx(
              selected === item.title
                ? cx(
                    "u-features-services-services-selectedSupport",
                    "[&.u-features-services-services-selectedSupport_h3]:[color:#08676b]",
                  )
                : undefined,
            )}
            data-support-card
          >
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <a
              href="#book"
              className={cx(
                "u-features-services-services-textLink [&.u-features-services-services-textLink]:inline-flex",
                "[&.u-features-services-services-textLink]:items-center",
                "[&.u-features-services-services-textLink]:[min-height:44px]",
                "[&.u-features-services-services-textLink]:[width:fit-content] [&.u-features-services-services-textLink]:mt-auto",
                "[&.u-features-services-services-textLink]:[color:#08676b]",
                "[&.u-features-services-services-textLink]:[font-size:.9375rem]",
                "[&.u-features-services-services-textLink]:font-semibold [&.u-features-services-services-textLink]:underline",
                "[&.u-features-services-services-textLink]:[text-underline-offset:5px]",
                "[&.u-features-services-services-textLink:hover]:[color:#123158]",
              )}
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
