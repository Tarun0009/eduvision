import { cx } from "@/lib/class-names";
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
    <div
      className={cx(
        "u-components-ui-sectionheading-heading [&.u-components-ui-sectionheading-heading]:grid",
        "[&.u-components-ui-sectionheading-heading]:[grid-template-columns:1.1fr_1fr]",
        "[&.u-components-ui-sectionheading-heading]:gap-16 [&.u-components-ui-sectionheading-heading]:items-end",
        "[&.u-components-ui-sectionheading-heading]:mb-9 [&.u-components-ui-sectionheading-heading_>_*]:min-w-0",
        "[&.u-components-ui-sectionheading-heading_>_*]:[overflow-wrap:anywhere]",
        "[&.u-components-ui-sectionheading-heading_h2]:m-0",
        "[&.u-components-ui-sectionheading-heading_h2]:[max-width:580px]",
        "[&.u-components-ui-sectionheading-heading_h2]:[font-size:clamp(2rem,_3.1vw,_3rem)]",
        "[&.u-components-ui-sectionheading-heading_h2]:[letter-spacing:-.045em]",
        "max-[700px]:[&.u-components-ui-sectionheading-heading]:[grid-template-columns:1fr]",
        "max-[700px]:[&.u-components-ui-sectionheading-heading]:[gap:18px]",
        "max-[700px]:[&.u-components-ui-sectionheading-heading]:mb-7",
        light
          ? cx(
              "u-components-ui-sectionheading-light [&.u-components-ui-sectionheading-light_h2]:[color:#fff]",
              "[&.u-components-ui-sectionheading-light_.u-components-ui-sectionheading-eyebrow]:[color:#97d8d8]",
              "[&.u-components-ui-sectionheading-light_.u-components-ui-sectionheading-description]:[color:#d5e2ee]",
            )
          : "",
      )}
    >
      <div>
        {eyebrow && (
          <p
            className={cx(
              "u-components-ui-sectionheading-eyebrow [&.u-components-ui-sectionheading-eyebrow]:[margin-bottom:14px]",
              "[&.u-components-ui-sectionheading-eyebrow]:[color:#08676b]",
              "[&.u-components-ui-sectionheading-eyebrow]:font-semibold",
              "[&.u-components-ui-sectionheading-eyebrow]:[font-size:.875rem]",
            )}
          >
            {eyebrow}
          </p>
        )}
        <h2 id={id}>{title}</h2>
      </div>
      {description && (
        <p
          className={cx(
            "u-components-ui-sectionheading-description [&.u-components-ui-sectionheading-description]:[max-width:430px]",
            "[&.u-components-ui-sectionheading-description]:[margin:0_0_3px]",
            "[&.u-components-ui-sectionheading-description]:[justify-self:end]",
            "[&.u-components-ui-sectionheading-description]:[font-size:1rem]",
            "[&.u-components-ui-sectionheading-description]:[line-height:1.75]",
            "max-[700px]:[&.u-components-ui-sectionheading-description]:[justify-self:start]",
            "max-[700px]:[&.u-components-ui-sectionheading-description]:max-w-none",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
