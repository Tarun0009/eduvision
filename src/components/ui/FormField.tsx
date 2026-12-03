import { cx } from "@/lib/class-names";
import type { ReactNode } from "react";
type FormFieldProps = {
  id: string;
  label: string;
  children: ReactNode;
  optional?: boolean;
  wide?: boolean;
};
/** Field layout only; native controls keep their own input and validation semantics. */
export default function FormField({
  id,
  label,
  children,
  optional = false,
  wide = false,
}: FormFieldProps) {
  return (
    <div
      className={cx(
        "ui-field flex flex-col [gap:7px] min-w-0 [&_label]:[color:var(--ink)] [&_label]:[font-size:.875rem]",
        "[&_label]:font-semibold",
        wide ? "ui-field-wide [grid-column:1_/_-1]" : "",
      )}
    >
      <label
        htmlFor={id}
        className={cx(
          optional
            ? "ui-message-label flex justify-between gap-3 [&_span]:[color:var(--muted)] [&_span]:font-normal"
            : undefined,
        )}
      >
        {label}
        {optional && <span>Optional</span>}
      </label>
      {children}
    </div>
  );
}
