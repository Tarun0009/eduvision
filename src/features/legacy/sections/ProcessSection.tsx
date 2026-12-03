import { cx } from "@/lib/class-names";
import SectionHeading from "@/components/ui/SectionHeading";
type ProcessProps = {
  id?: string;
  title: string;
  description?: string;
  steps: {
    title: string;
    description: string;
  }[];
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
      className={cx(
        "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
        "u-components-sections-public-sections-section [&.u-components-sections-public-sections-section]:py-21",
        "[&.u-components-sections-public-sections-section]:[scroll-margin-top:110px]",
        "max-[800px]:[&.u-components-sections-public-sections-section]:py-16",
      )}
      aria-labelledby={`${id}-title`}
    >
      <SectionHeading
        id={`${id}-title`}
        eyebrow="How we work together"
        title={title}
        description={description}
      />
      <ol
        className={cx(
          "u-components-sections-public-sections-process [&.u-components-sections-public-sections-process]:grid",
          "[&.u-components-sections-public-sections-process]:[grid-template-columns:repeat(3,_minmax(0,_1fr))]",
          "[&.u-components-sections-public-sections-process]:gap-10",
          "[&.u-components-sections-public-sections-process]:list-none",
          "[&.u-components-sections-public-sections-process]:[counter-reset:process]",
          "[&.u-components-sections-public-sections-process]:p-0",
          "[&.u-components-sections-public-sections-process]:[margin:40px_0_0]",
          "[&.u-components-sections-public-sections-process_li]:[counter-increment:process]",
          "[&.u-components-sections-public-sections-process_li]:[border-top:1px_solid_#cbdadd]",
          "[&.u-components-sections-public-sections-process_li]:pt-6",
          "[&.u-components-sections-public-sections-process_li::before]:[content:'Step_'_counter(process)]",
          "[&.u-components-sections-public-sections-process_li::before]:block",
          "[&.u-components-sections-public-sections-process_li::before]:[color:#08676b]",
          "[&.u-components-sections-public-sections-process_li::before]:[font-size:.875rem]",
          "[&.u-components-sections-public-sections-process_li::before]:font-semibold",
          "[&.u-components-sections-public-sections-process_li::before]:mb-5",
          "[&.u-components-sections-public-sections-process_h3]:[font-size:1.25rem]",
          "[&.u-components-sections-public-sections-process_p]:m-0",
          "[&.u-components-sections-public-sections-process_p]:[line-height:1.8]",
          "max-[800px]:[&.u-components-sections-public-sections-process]:gap-6",
          "max-[600px]:[&.u-components-sections-public-sections-process]:[grid-template-columns:1fr]",
          "max-[600px]:[&.u-components-sections-public-sections-process]:[gap:30px]",
          "max-[600px]:[&.u-components-sections-public-sections-process]:mt-8",
          "max-[600px]:[&.u-components-sections-public-sections-process_li::before]:[margin-bottom:14px]",
        )}
      >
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
