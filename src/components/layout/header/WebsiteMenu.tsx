"use client";

import { cx } from "@/lib/class-names";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import type { NavigationItem } from "@/content/navigation";
import { homepage } from "@/content/homepage";
import SiteImage from "@/components/media/SiteImage";
import { desktopNavigationQuery } from "./useHeaderNavigation";
import styles from "./WebsiteMenu.styles";

type Props = {
  item: NavigationItem;
  open: boolean;
  current: boolean;
  pathname: string;
  onOpen: () => void;
  onToggle: () => void;
  onClose: () => void;
  onNavigate: () => void;
};

export default function WebsiteMenu({
  item,
  open,
  current,
  pathname,
  onOpen,
  onToggle,
  onClose,
  onNavigate,
}: Props) {
  const id = useId();
  const service = homepage.services.find(
    (service) => service.href === item.href,
  );
  const trigger = useRef<HTMLButtonElement>(null);
  const overview = useRef<HTMLAnchorElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const focusOnOpen = useRef(false);
  const [expandedGroup, setExpandedGroup] = useState<string | null>(
    () =>
      item.groups?.find((group) =>
        group.links.some((link) => link.href === pathname),
      )?.title ?? null,
  );
  const supportsHover = () =>
    window.matchMedia(
      `${desktopNavigationQuery} and (hover: hover) and (pointer: fine)`,
    ).matches;
  const cancelClose = () => {
    if (closeTimer.current !== null) clearTimeout(closeTimer.current);
  };
  const cancelOpen = () => {
    if (openTimer.current !== null) clearTimeout(openTimer.current);
  };
  useEffect(
    () => () => {
      if (closeTimer.current !== null) clearTimeout(closeTimer.current);
      if (openTimer.current !== null) clearTimeout(openTimer.current);
    },
    [],
  );
  useEffect(() => {
    if (open && focusOnOpen.current) {
      overview.current?.focus();
      focusOnOpen.current = false;
    }
  }, [open]);

  function moveFocus(event: KeyboardEvent<HTMLDivElement>) {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    const links = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>("a[href], button"),
    ).filter((element) => element.getClientRects().length > 0);
    const index = links.indexOf(document.activeElement as HTMLElement);
    if (index < 0) return;
    event.preventDefault();
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? links.length - 1
          : (index + (event.key === "ArrowDown" ? 1 : -1) + links.length) %
            links.length;
    links[next]?.focus();
  }

  return (
    <div
      className={cx(styles.menu)}
      onPointerEnter={(event) => {
        cancelClose();
        if (event.pointerType === "mouse" && supportsHover())
          openTimer.current = setTimeout(onOpen, 100);
      }}
      onPointerLeave={(event) => {
        cancelOpen();
        if (event.pointerType === "mouse" && supportsHover())
          closeTimer.current = setTimeout(onClose, 220);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          cancelOpen();
          onClose();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.stopPropagation();
          cancelOpen();
          onClose();
          trigger.current?.focus();
        }
      }}
    >
      <button
        ref={trigger}
        id={`${id}-trigger`}
        className={cx("pathway-trigger")}
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        aria-current={current ? "page" : undefined}
        onClick={() => {
          cancelOpen();
          onToggle();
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
        {item.label}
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
          className={cx(styles.panel)}
          id={`${id}-panel`}
          role="group"
          aria-labelledby={`${id}-trigger`}
          data-columns={item.groups?.length}
          onKeyDown={moveFocus}
        >
          <div className={cx(styles.overview)}>
            <Link ref={overview} href={item.href} onClick={onNavigate}>
              Explore {item.label}
            </Link>
            {service && (
              <div className={cx(styles.overviewImage)}>
                <SiteImage
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 1180px) 88px, 172px"
                  loading="eager"
                />
              </div>
            )}
            <Link
              className={cx(styles.consultation)}
              href="/free-consultation"
              onClick={onNavigate}
            >
              Get Free Consultation
            </Link>
          </div>
          <div
            className={cx(
              `${styles.groups} ${item.groups?.length === 1 ? styles.singleGroup : ""}`,
            )}
          >
            {item.groups?.map((group, index) => {
              const collapsible = (item.groups?.length ?? 0) > 1;
              const expanded = !collapsible || expandedGroup === group.title;
              return (
                <div
                  className={cx(
                    `${styles.group} ${collapsible ? styles.collapsibleGroup : ""}`,
                  )}
                  key={group.title}
                  data-expanded={expanded}
                >
                  <h2>{group.title}</h2>
                  {collapsible && (
                    <button
                      className={cx(styles.groupToggle)}
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={`${id}-group-${index}`}
                      onClick={() =>
                        setExpandedGroup(expanded ? null : group.title)
                      }
                    >
                      {group.title}
                      <svg
                        width="16"
                        height="16"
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
                  )}
                  <ul id={`${id}-group-${index}`} data-expanded={expanded}>
                    {group.links.map((link) => (
                      <li key={`${link.href}-${link.label}`}>
                        <Link
                          className={cx(
                            link.image ? styles.countryLink : undefined,
                          )}
                          href={link.href}
                          onClick={onNavigate}
                          aria-current={
                            !link.href.includes("#") && pathname === link.href
                              ? "page"
                              : undefined
                          }
                        >
                          {link.image && (
                            <img
                              src={link.image}
                              alt=""
                              width={40}
                              height={40}
                            />
                          )}
                          <span>{link.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
