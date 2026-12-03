import { cx } from "@/lib/class-names";
import Link from "next/link";
import type { ComponentProps } from "react";
type Variant = "primary" | "secondary" | "light" | "outlineLight";
type Appearance = {
  variant?: Variant;
  size?: "default" | "compact";
  className?: string;
};
function buttonClasses(
  variant: Variant,
  size: Appearance["size"],
  className?: string,
) {
  return [
    cx(
      "u-components-ui-button-button [&.u-components-ui-button-button]:inline-flex",
      "[&.u-components-ui-button-button]:items-center [&.u-components-ui-button-button]:justify-center",
      "[&.u-components-ui-button-button]:[border:1px_solid_transparent]",
      "[&.u-components-ui-button-button]:font-semibold [&.u-components-ui-button-button]:[line-height:1.4]",
      "[&.u-components-ui-button-button]:text-center [&.u-components-ui-button-button]:no-underline",
      "[&.u-components-ui-button-button]:[transition:background-color_180ms,_border-color_180ms,_color_180ms,_box-shadow_180ms]",
      "[&.u-components-ui-button-button:focus-visible]:[outline:3px_solid_#26a7aa]",
      "[&.u-components-ui-button-button:focus-visible]:[outline-offset:4px]",
      "[&.u-components-ui-button-button:disabled]:[opacity:.55]",
      "[&.u-components-ui-button-button:disabled]:cursor-not-allowed",
      "motion-reduce:[&.u-components-ui-button-button]:[transition:none]",
    ),
    size === "compact"
      ? "[&.u-components-ui-button-button]:min-h-11 [&.u-components-ui-button-button]:px-3.5 [&.u-components-ui-button-button]:py-2.5 [&.u-components-ui-button-button]:rounded-xl [&.u-components-ui-button-button]:text-sm"
      : "[&.u-components-ui-button-button]:[min-height:48px] [&.u-components-ui-button-button]:[padding:12px_22px] [&.u-components-ui-button-button]:[border-radius:6px] [&.u-components-ui-button-button]:[font-size:.9375rem]",
    {
      primary:
        "u-components-ui-button-primary [&.u-components-ui-button-primary]:[background:#123158] [&.u-components-ui-button-primary]:[color:#fff] [@media(hover:_hover)]:[&.u-components-ui-button-primary:hover:not(:disabled)]:[background:#08676b] [@media(hover:_hover)]:[&.u-components-ui-button-primary:hover:not(:disabled)]:[box-shadow:0_4px_14px_#12315814]",
      secondary:
        "u-components-ui-button-secondary [&.u-components-ui-button-secondary]:[background:#fff] [&.u-components-ui-button-secondary]:[border-color:#bbcbd0] [&.u-components-ui-button-secondary]:[color:#123158] [@media(hover:_hover)]:[&.u-components-ui-button-secondary:hover]:[background:var(--paper)] [@media(hover:_hover)]:[&.u-components-ui-button-secondary:hover]:[border-color:#147c80]",
      light:
        "u-components-ui-button-light [&.u-components-ui-button-light]:[background:#fff] [&.u-components-ui-button-light]:[color:#123158] [@media(hover:_hover)]:[&.u-components-ui-button-light:hover]:[background:#dff3f1]",
      outlineLight:
        "u-components-ui-button-outlineLight [&.u-components-ui-button-outlineLight]:[border-color:#ffffff80] [&.u-components-ui-button-outlineLight]:[color:#fff] [&.u-components-ui-button-outlineLight]:[background:#092b5730] [@media(hover:_hover)]:[&.u-components-ui-button-outlineLight:hover]:[background:#ffffff18] [@media(hover:_hover)]:[&.u-components-ui-button-outlineLight:hover]:[border-color:white]",
    }[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");
}
export function Button({
  variant = "primary",
  size = "default",
  className,
  type = "button",
  ...props
}: ComponentProps<"button"> & Appearance) {
  return (
    <button
      {...props}
      type={type}
      className={cx(buttonClasses(variant, size, className))}
    />
  );
}
export function ButtonLink({
  variant = "primary",
  size = "default",
  className,
  ...props
}: ComponentProps<typeof Link> & Appearance) {
  return (
    <Link {...props} className={cx(buttonClasses(variant, size, className))} />
  );
}
