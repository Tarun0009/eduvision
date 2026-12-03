import { cx } from "@/lib/class-names";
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
      className={cx(
        "u-components-sections-public-sections-preparation",
        "[&.u-components-sections-public-sections-preparation]:[background:var(--paper)]",
        "[&.u-components-sections-public-sections-preparation]:py-16",
        "[&.u-components-sections-public-sections-preparation_h2]:[font-size:clamp(1.75rem,_2.5vw,_2.5rem)]",
        "[&.u-components-sections-public-sections-preparation_h2]:[max-width:520px]",
        "[&.u-components-sections-public-sections-preparation_ul]:pl-5",
        "[&.u-components-sections-public-sections-preparation_ul]:[margin:24px_0_0]",
        "[&.u-components-sections-public-sections-preparation_ul]:[color:#435d6b]",
        "[&.u-components-sections-public-sections-preparation_li]:[padding-left:6px]",
        "[&.u-components-sections-public-sections-preparation_li]:[margin-top:14px]",
        "[&.u-components-sections-public-sections-preparation_li::marker]:[color:#08676b]",
        "[&.u-components-sections-public-sections-preparation_aside]:[border-left:1px_solid_#cadcdd]",
        "[&.u-components-sections-public-sections-preparation_aside]:pl-10",
        "[&.u-components-sections-public-sections-preparation_aside_h3]:[margin-top:6px]",
        "[&.u-components-sections-public-sections-preparation_aside_h3]:[font-size:1.375rem]",
        "[&.u-components-sections-public-sections-preparation_aside_p]:[line-height:1.8]",
        "[&.u-components-sections-public-sections-preparation_.u-components-sections-public-sections-smallNote]:[font-size:.875rem]",
        "[&.u-components-sections-public-sections-preparation_.u-components-sections-public-sections-smallNote]:[margin:20px_0_0]",
        "max-[800px]:[&.u-components-sections-public-sections-preparation_aside]:[border-left:0]",
        "max-[800px]:[&.u-components-sections-public-sections-preparation_aside]:[border-top:1px_solid_#cadcdd]",
        "max-[800px]:[&.u-components-sections-public-sections-preparation_aside]:[padding:28px_0_0]",
        "max-[600px]:[&.u-components-sections-public-sections-preparation]:py-12",
      )}
      aria-labelledby="preparation-title"
    >
      <div
        className={cx(
          "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
          "u-components-sections-public-sections-preparationGrid",
          "[&.u-components-sections-public-sections-preparationGrid]:grid",
          "[&.u-components-sections-public-sections-preparationGrid]:[grid-template-columns:1.2fr_1fr]",
          "[&.u-components-sections-public-sections-preparationGrid]:gap-20",
          "[&.u-components-sections-public-sections-preparationGrid_>_*]:min-w-0",
          "max-[1050px]:[&.u-components-sections-public-sections-preparationGrid]:gap-10",
          "max-[800px]:[&.u-components-sections-public-sections-preparationGrid]:[grid-template-columns:1fr]",
          "max-[800px]:[&.u-components-sections-public-sections-preparationGrid]:gap-8",
        )}
      >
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
          <p className={cx("u-components-sections-public-sections-smallNote")}>
            Your first conversation is free. Agree the scope and any charges
            before choosing further support.
          </p>
        </aside>
      </div>
    </section>
  );
}
