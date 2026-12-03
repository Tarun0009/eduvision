import { cx } from "@/lib/class-names";
import type { ReactNode } from "react";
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
    <div
      className={cx(
        "u-features-admin-admin-heading [&.u-features-admin-admin-heading]:flex",
        "[&.u-features-admin-admin-heading]:justify-between [&.u-features-admin-admin-heading]:items-start",
        "[&.u-features-admin-admin-heading]:gap-6 [&.u-features-admin-admin-heading]:mb-7",
        "[&.u-features-admin-admin-heading_h1]:[font-size:clamp(1.875rem,_3vw,_2.5rem)]",
        "[&.u-features-admin-admin-heading_h1]:[margin-bottom:10px]",
        "[&.u-features-admin-admin-heading_p]:[max-width:70ch] [&.u-features-admin-admin-heading_p]:m-0",
        "max-[550px]:[&.u-features-admin-admin-heading]:flex-col",
        "max-[550px]:[&.u-features-admin-admin-heading]:[gap:18px]",
      )}
    >
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {actions && (
        <div
          className={cx(
            "u-features-admin-admin-actions [&.u-features-admin-admin-actions]:flex [&.u-features-admin-admin-actions]:gap-3",
            "[&.u-features-admin-admin-actions]:items-center [&.u-features-admin-admin-actions]:flex-wrap",
          )}
        >
          {actions}
        </div>
      )}
    </div>
  );
}
