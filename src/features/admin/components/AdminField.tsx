import { cx } from "@/lib/class-names";
import { useId, type ReactNode } from "react";
type Props = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  type?: string;
  maxLength?: number;
  required?: boolean;
  disabled?: boolean;
  help?: ReactNode;
};
export default function AdminField({
  label,
  value,
  onChange,
  multiline = false,
  type = "text",
  maxLength = 200,
  required = false,
  disabled = false,
  help,
}: Props) {
  const id = useId();
  const props = {
    id,
    value,
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => onChange(event.target.value),
    maxLength,
    required,
    disabled,
    "aria-describedby": help ? id + "-help" : undefined,
  };
  return (
    <div
      className={cx(
        "u-features-admin-admin-field [&.u-features-admin-admin-field]:grid",
        "[&.u-features-admin-admin-field]:[align-content:start] [&.u-features-admin-admin-field]:gap-2",
        "[&.u-features-admin-admin-field]:min-w-0 [&.u-features-admin-admin-field_label]:[font-size:0.875rem]",
        "[&.u-features-admin-admin-field_label]:font-semibold",
      )}
    >
      <label htmlFor={id}>{label}</label>
      {multiline ? (
        <textarea {...props} rows={4} />
      ) : (
        <input {...props} type={type} />
      )}
      {help && (
        <p
          className={cx(
            "u-features-admin-admin-help [&.u-features-admin-admin-help]:[font-size:0.875rem]",
            "[&.u-features-admin-admin-help]:[color:#536c73] [&.u-features-admin-admin-help]:[line-height:1.6]",
            "[&.u-features-admin-admin-help]:m-0",
          )}
          id={id + "-help"}
        >
          {help}
        </p>
      )}
    </div>
  );
}
