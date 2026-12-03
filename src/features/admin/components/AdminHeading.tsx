import { cx } from "@/lib/class-names";
import type { ReactNode } from "react";
import styles from "../admin.styles";
export default function AdminHeading({
  title,
  description,
  actions,
}: {
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <div className={cx(styles.heading)}>
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {actions && <div className={cx(styles.actions)}>{actions}</div>}
    </div>
  );
}
