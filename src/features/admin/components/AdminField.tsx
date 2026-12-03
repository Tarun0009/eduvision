import { cx } from "@/lib/class-names";
import { useId, type ReactNode } from "react";
import styles from "../admin.styles";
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
    <div className={cx(styles.field)}>
      <label htmlFor={id}>{label}</label>
      {multiline ? (
        <textarea {...props} rows={4} />
      ) : (
        <input {...props} type={type} />
      )}
      {help && (
        <p className={cx(styles.help)} id={id + "-help"}>
          {help}
        </p>
      )}
    </div>
  );
}
