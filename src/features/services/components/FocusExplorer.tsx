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
import styles from "../services.styles";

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
      className={cx(`${styles.section} ${styles.focusSection}`)}
      aria-labelledby="focus-title"
    >
      <div className={cx("container")}>
        <SectionHeading
          id="focus-title"
          eyebrow={info.focusEyebrow}
          title={title}
          description={description}
        />
        <div className={cx(styles.focusGrid)}>
          <div>
            <div
              className={cx(styles.focusButtons)}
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
            <div className={cx(styles.focusSelect)}>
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
            className={cx(styles.focusDetail)}
            data-focus-panel
          >
            <p className={cx("visually-hidden")} role="status">
              Showing {selected.title}.
            </p>
            <p className={cx(styles.eyebrow)}>
              {kind === "india" ? "Find your field" : "Your business priority"}
            </p>
            <h3>{selected.title}</h3>
            <p>{selected.description}</p>
            {courses.length > 0 && (
              <div className={cx(styles.courses)}>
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
                <p className={cx(styles.courseNote)}>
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
