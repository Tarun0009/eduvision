import { cx } from "@/lib/class-names";
import Link from "next/link";
import type { ComponentProps } from "react";
import styles from "./Button.styles";

type Variant = "primary" | "secondary" | "light" | "outlineLight";
type Appearance = { variant?: Variant; className?: string };

function buttonClasses(variant: Variant, className?: string) {
  return [styles.button, styles[variant], className].filter(Boolean).join(" ");
}

export function Button({
  variant = "primary",
  className,
  type = "button",
  ...props
}: ComponentProps<"button"> & Appearance) {
  return (
    <button
      {...props}
      type={type}
      className={cx(buttonClasses(variant, className))}
    />
  );
}

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ComponentProps<typeof Link> & Appearance) {
  return <Link {...props} className={cx(buttonClasses(variant, className))} />;
}
