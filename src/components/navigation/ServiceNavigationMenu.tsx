"use client";

import { cx } from "@/lib/class-names";
import Link from "next/link";
import { useEffect, useId, useRef, type ReactNode } from "react";
import SiteIcon, { type IconName } from "@/components/icons/SiteIcon";
import { ButtonLink } from "@/components/ui/Button";

export type ServiceNavigationProps = {
  label: string;
  current: boolean;
  open: boolean;
  onOpen: () => void;
  onToggle: () => void;
  onClose: () => void;
  onNavigate: () => void;
};

type Props = ServiceNavigationProps & {
  variant: "domestic" | "marketing";
  icon: IconName;
  title: string;
  description: string;
  overviewHref: string;
  overviewLabel: string;
  contactLabel: string;
  children: ReactNode;
};

export default function ServiceNavigationMenu({
  label,
  current,
  open,
  onOpen,
  onToggle,
  onClose,
  onNavigate,
  variant,
  icon,
  title,
  description,
  overviewHref,
  overviewLabel,
  contactLabel,
  children,
}: Props) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const overview = useRef<HTMLAnchorElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const focusOnOpen = useRef(false);
  const supportsHover = () =>
    window.matchMedia(
      "(min-width: 1051px) and (hover: hover) and (pointer: fine)",
    ).matches;
  const cancelClose = () => {
    if (closeTimer.current !== null) clearTimeout(closeTimer.current);
  };
  useEffect(
    () => () => {
      if (closeTimer.current !== null) clearTimeout(closeTimer.current);
    },
    [],
  );
  useEffect(() => {
    if (open && focusOnOpen.current) {
      overview.current?.focus();
      focusOnOpen.current = false;
    }
  }, [open]);

  return (
    <div
      className={cx(`pathway-menu ${variant}-menu`)}
      onPointerEnter={(event) => {
        cancelClose();
        if (event.pointerType === "mouse" && supportsHover()) onOpen();
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse" && supportsHover()) {
          cancelClose();
          closeTimer.current = setTimeout(onClose, 220);
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.stopPropagation();
          onClose();
          trigger.current?.focus();
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        className={cx("pathway-trigger")}
        aria-expanded={open}
        aria-controls={`${id}-dropdown`}
        aria-current={current ? "page" : undefined}
        onClick={(event) => {
          if (event.detail > 0 && supportsHover()) onOpen();
          else onToggle();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            if (open) overview.current?.focus();
            else {
              focusOnOpen.current = true;
              onOpen();
            }
          }
        }}
      >
        {label}
        <svg
          className={cx("nav-chevron")}
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="m4 6 4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {open && (
        <div
          id={`${id}-dropdown`}
          className={cx(
            `pathway-dropdown service-dropdown ${variant}-dropdown`,
          )}
        >
          <div className={cx("service-menu-intro")}>
            <span className={cx("icon-tile")}>
              <SiteIcon name={icon} />
            </span>
            <h2>{title}</h2>
            <p>{description}</p>
            <ButtonLink
              ref={overview}
              className={cx("service-overview")}
              href={overviewHref}
              onClick={onNavigate}
            >
              {overviewLabel}
            </ButtonLink>
            <Link
              className={cx("text-link")}
              href={`${overviewHref}#book`}
              onClick={onNavigate}
            >
              {contactLabel}
            </Link>
          </div>
          {children}
        </div>
      )}
    </div>
  );
}
