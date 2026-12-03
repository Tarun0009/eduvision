import { cx } from "@/lib/class-names";
import { useId } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import FormField from "@/components/ui/FormField";
import { ButtonLink } from "@/components/ui/Button";
import {
  serviceConfig,
  type ServiceKind,
  type FocusArea,
} from "../service-config";
type FocusExplorerProps = {
  kind: ServiceKind;
  title: string;
  description: string;
  areas: FocusArea[];
  selected: FocusArea;
  course: string;
  onAreaChange: (area: string) => void;
  onCourseChange: (course: string) => void;
  onDiscuss: (interest: string) => void;
};
export default function FocusExplorer({
  kind,
  title,
  description,
  areas,
  selected,
  course,
  onAreaChange,
  onCourseChange,
  onDiscuss,
}: FocusExplorerProps) {
  const id = useId();
  const info = serviceConfig[kind];
  const courses = selected.courses ?? [];
  return (
    <section
      id="find-your-fit"
      className={cx(
        "u-features-services-services-section [&.u-features-services-services-section]:py-20",
        "[&.u-features-services-services-section]:[scroll-margin-top:110px]",
        "max-[800px]:[&.u-features-services-services-section]:py-16",
        "u-features-services-services-focusSection",
        "[&.u-features-services-services-focusSection]:[background:var(--paper)]",
      )}
      aria-labelledby="focus-title"
    >
      <div
        className={cx(
          "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
        )}
      >
        <SectionHeading
          id="focus-title"
          eyebrow={info.focusEyebrow}
          title={title}
          description={description}
        />
        <div
          className={cx(
            "u-features-services-services-focusGrid [&.u-features-services-services-focusGrid]:grid",
            "[&.u-features-services-services-focusGrid]:[grid-template-columns:.85fr_1.2fr]",
            "[&.u-features-services-services-focusGrid]:gap-16 [&.u-features-services-services-focusGrid_>_*]:min-w-0",
            "max-[1050px]:[&.u-features-services-services-focusGrid]:gap-8",
            "max-[800px]:[&.u-features-services-services-focusGrid]:[grid-template-columns:1fr]",
            "max-[800px]:[&.u-features-services-services-focusGrid]:gap-6",
          )}
        >
          <div>
            <div
              className={cx(
                "u-features-services-services-focusButtons [&.u-features-services-services-focusButtons]:flex",
                "[&.u-features-services-services-focusButtons]:flex-col [&.u-features-services-services-focusButtons]:gap-1",
                "[&.u-features-services-services-focusButtons_button]:[min-height:62px]",
                "[&.u-features-services-services-focusButtons_button]:[padding:16px_20px]",
                "[&.u-features-services-services-focusButtons_button]:[background:transparent]",
                "[&.u-features-services-services-focusButtons_button]:[border:1px_solid_transparent]",
                "[&.u-features-services-services-focusButtons_button]:[border-radius:5px]",
                "[&.u-features-services-services-focusButtons_button]:text-left",
                "[&.u-features-services-services-focusButtons_button]:[font-size:1rem]",
                "[&.u-features-services-services-focusButtons_button]:font-medium",
                "[&.u-features-services-services-focusButtons_button]:[line-height:1.6]",
                "[&.u-features-services-services-focusButtons_button]:[transition:background-color_180ms]",
                "[&.u-features-services-services-focusButtons_button[aria-pressed='true']]:[background:#123158]",
                "[&.u-features-services-services-focusButtons_button[aria-pressed='true']]:[color:white]",
                "[&.u-features-services-services-focusButtons_button[aria-pressed='false']:hover]:[background:var(--paper)]",
                "max-[800px]:[&.u-features-services-services-focusButtons]:hidden",
                "motion-reduce:[&.u-features-services-services-focusButtons_button]:[transition:none]",
              )}
              role="group"
              aria-label={info.focusLabel}
            >
              {areas.map((area) => (
                <button
                  key={area.title}
                  type="button"
                  aria-pressed={selected.title === area.title}
                  aria-controls={`${id}-panel`}
                  onClick={() => onAreaChange(area.title)}
                >
                  {area.title}
                </button>
              ))}
            </div>
            <div
              className={cx(
                "u-features-services-services-focusSelect [&.u-features-services-services-focusSelect]:hidden",
                "max-[800px]:[&.u-features-services-services-focusSelect]:block",
              )}
            >
              <FormField id={`${id}-choice`} label={info.focusLabel}>
                <select
                  id={`${id}-choice`}
                  value={selected.title}
                  onChange={(event) => onAreaChange(event.target.value)}
                >
                  {areas.map((area) => (
                    <option key={area.title}>{area.title}</option>
                  ))}
                </select>
              </FormField>
            </div>
          </div>
          <div
            id={`${id}-panel`}
            className={cx(
              "u-features-services-services-focusDetail [&.u-features-services-services-focusDetail]:p-9",
              "[&.u-features-services-services-focusDetail]:[background:white]",
              "[&.u-features-services-services-focusDetail]:[border-radius:8px]",
              "[&.u-features-services-services-focusDetail]:[align-self:start]",
              "[&.u-features-services-services-focusDetail_h3]:[font-size:clamp(1.5rem,_2.2vw,_2rem)]",
              "[&.u-features-services-services-focusDetail_h3]:[line-height:1.25]",
              "[&.u-features-services-services-focusDetail_>_p:not(.u-features-services-services-eyebrow)]:[line-height:1.8]",
              "[&.u-features-services-services-focusDetail_>_p:not(.u-features-services-services-eyebrow)]:mb-7",
              "max-[600px]:[&.u-features-services-services-focusDetail]:p-6",
            )}
            data-focus-panel
          >
            <p
              className={cx(
                "ui-visually-hidden absolute [width:1px] [height:1px] p-0 [margin:-1px] overflow-hidden [clip-path:inset(50%)]",
                "whitespace-nowrap [border:0]",
              )}
              role="status"
            >
              Showing {selected.title}.
            </p>
            <p
              className={cx(
                "u-features-services-services-eyebrow [&.u-features-services-services-eyebrow]:mb-4",
                "[&.u-features-services-services-eyebrow]:[color:#08676b] [&.u-features-services-services-eyebrow]:font-semibold",
                "[&.u-features-services-services-eyebrow]:[font-size:.875rem]",
              )}
            >
              {kind === "india" ? "Find your field" : "Your business priority"}
            </p>
            <h3>{selected.title}</h3>
            <p>{selected.description}</p>
            {courses.length > 0 && (
              <div
                className={cx(
                  "u-features-services-services-courses [&.u-features-services-services-courses]:[margin-block:24px_28px]",
                  "[&.u-features-services-services-courses]:[padding-top:22px]",
                  "[&.u-features-services-services-courses]:[border-top:1px_solid_#dbe5e7]",
                  "[&.u-features-services-services-courses_h4]:[margin:0_0_16px]",
                  "[&.u-features-services-services-courses_h4]:[font-size:.9375rem]",
                  "[&.u-features-services-services-courses_h4]:font-semibold [&.u-features-services-services-courses_>_div]:flex",
                  "[&.u-features-services-services-courses_>_div]:flex-wrap [&.u-features-services-services-courses_>_div]:gap-2",
                  "[&.u-features-services-services-courses_button]:[min-height:44px]",
                  "[&.u-features-services-services-courses_button]:[padding:10px_14px]",
                  "[&.u-features-services-services-courses_button]:[border:1px_solid_#cbdadd]",
                  "[&.u-features-services-services-courses_button]:[border-radius:5px]",
                  "[&.u-features-services-services-courses_button]:[background:white]",
                  "[&.u-features-services-services-courses_button]:[font-size:.9375rem]",
                  "[&.u-features-services-services-courses_button]:[line-height:1.5]",
                  "[&.u-features-services-services-courses_button[aria-pressed='true']]:[background:#e7f3f1]",
                  "[&.u-features-services-services-courses_button[aria-pressed='true']]:[color:#07575b]",
                  "[&.u-features-services-services-courses_button[aria-pressed='true']]:[border-color:#08676b]",
                  "[&.u-features-services-services-courses_button:hover]:[border-color:#08676b]",
                  "[&.u-features-services-services-courses_.u-features-services-services-courseNote]:[font-size:.875rem]",
                  "[&.u-features-services-services-courses_.u-features-services-services-courseNote]:[line-height:1.7]",
                  "[&.u-features-services-services-courses_.u-features-services-services-courseNote]:[margin:16px_0_0]",
                )}
              >
                <h4>Courses to explore</h4>
                <div role="group" aria-label="Courses in this subject">
                  {courses.map((item) => (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={course === item}
                      onClick={() => onCourseChange(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <p className={cx("u-features-services-services-courseNote")}>
                  Course availability and entry requirements vary by
                  institution.
                </p>
              </div>
            )}
            <ButtonLink
              href="#book"
              onClick={() => onDiscuss(course || selected.title)}
            >
              {kind === "india" && !course
                ? "Discuss this subject"
                : info.focusCta}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
