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
    <div className={cx(`field${wide ? " field-wide" : ""}`)}>
      <label
        htmlFor={id}
        className={cx(optional ? "message-label" : undefined)}
      >
        {label}
        {optional && <span>Optional</span>}
      </label>
      {children}
    </div>
  );
}
