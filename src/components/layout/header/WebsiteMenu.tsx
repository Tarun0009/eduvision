"use client";
import { cx } from "@/lib/class-names";
import { CONSULTATION_HREF } from "@/lib/site-config";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import type { NavigationItem } from "@/content/navigation";
import { homepage } from "@/content/homepage";
import SiteImage from "@/components/media/SiteImage";
import { desktopNavigationQuery } from "./useHeaderNavigation";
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
      className={cx(
        "u-components-navigation-websitemenu-menu [&.u-components-navigation-websitemenu-menu]:min-w-0",
        "max-[1180px]:[&.u-components-navigation-websitemenu-menu_>_button]:w-full",
        "max-[1180px]:[&.u-components-navigation-websitemenu-menu_>_button]:justify-between",
      )}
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
        className={cx(
          "ui-pathway-trigger inline-flex items-center [gap:10px] [min-height:44px] [padding:10px_0] [border:0]",
          "[background:transparent] [font-size:.875rem] font-medium text-left [&:hover]:[color:var(--accent)]",
          "[&[aria-expanded='true']]:[color:var(--accent)] [&[aria-current]]:[color:var(--accent)]",
          "[&[aria-expanded='true']_.ui-nav-chevron]:[transform:rotate(180deg)] max-[1050px]:w-full",
          "max-[1050px]:justify-between max-[1050px]:p-3 whitespace-nowrap",
        )}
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
          className={cx(
            "ui-nav-chevron [flex-shrink:0] [transition:transform_.15s_ease]",
          )}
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
          className={cx(
            "u-components-navigation-websitemenu-panel [&.u-components-navigation-websitemenu-panel]:[--menu-columns:3]",
            "[&.u-components-navigation-websitemenu-panel]:absolute",
            "[&.u-components-navigation-websitemenu-panel]:[top:calc(100%_+_12px)]",
            "[&.u-components-navigation-websitemenu-panel]:[left:0] [&.u-components-navigation-websitemenu-panel]:[right:0]",
            "[&.u-components-navigation-websitemenu-panel]:grid",
            "[&.u-components-navigation-websitemenu-panel]:[grid-template-columns:220px_minmax(0,_1fr)]",
            "[&.u-components-navigation-websitemenu-panel]:[max-height:calc(100dvh_-_var(--navigation-bottom,_124px)_-_28px)]",
            "[&.u-components-navigation-websitemenu-panel]:p-2 [&.u-components-navigation-websitemenu-panel]:overflow-auto",
            "[&.u-components-navigation-websitemenu-panel]:[overscroll-behavior:contain]",
            "[&.u-components-navigation-websitemenu-panel]:[border:1px_solid_#dce6e2]",
            "[&.u-components-navigation-websitemenu-panel]:[border-radius:24px]",
            "[&.u-components-navigation-websitemenu-panel]:[background:#fff]",
            "[&.u-components-navigation-websitemenu-panel]:[box-shadow:0_24px_64px_#102e4221,_0_4px_12px_#102e4208]",
            "[&.u-components-navigation-websitemenu-panel]:[transform-origin:top_center]",
            "[&.u-components-navigation-websitemenu-panel]:[transition:opacity_180ms,_transform_180ms_cubic-bezier(.22,_1,_.36,_1)]",
            "starting:[&.u-components-navigation-websitemenu-panel]:opacity-0",
            "starting:[&.u-components-navigation-websitemenu-panel]:translate-y-1.5",
            "starting:[&.u-components-navigation-websitemenu-panel]:scale-[.99]",
            "[&.u-components-navigation-websitemenu-panel[data-columns='1']]:[--menu-columns:1]",
            "[&.u-components-navigation-websitemenu-panel[data-columns='1']]:[max-width:800px]",
            "[&.u-components-navigation-websitemenu-panel[data-columns='1']]:[left:auto]",
            "[&.u-components-navigation-websitemenu-panel[data-columns='1']]:w-full",
            "[&.u-components-navigation-websitemenu-panel[data-columns='2']]:[--menu-columns:2]",
            "[&.u-components-navigation-websitemenu-panel[data-columns='2']]:[max-width:1000px]",
            "[&.u-components-navigation-websitemenu-panel[data-columns='2']]:[left:auto]",
            "[&.u-components-navigation-websitemenu-panel[data-columns='2']]:w-full",
            "[&.u-components-navigation-websitemenu-panel_a]:[white-space:normal]",
            "[&.u-components-navigation-websitemenu-panel_a]:[overflow-wrap:anywhere]",
            "[&.u-components-navigation-websitemenu-panel_a:hover]:no-underline",
            "[&.u-components-navigation-websitemenu-panel_a:focus-visible]:[outline:2px_solid_#087c7d]",
            "[&.u-components-navigation-websitemenu-panel_a:focus-visible]:[outline-offset:-2px]",
            "max-[1180px]:[&.u-components-navigation-websitemenu-panel]:static",
            "max-[1180px]:[&.u-components-navigation-websitemenu-panel]:block",
            "max-[1180px]:[&.u-components-navigation-websitemenu-panel]:[margin:6px_0_12px]",
            "max-[1180px]:[&.u-components-navigation-websitemenu-panel]:[max-height:none]",
            "max-[1180px]:[&.u-components-navigation-websitemenu-panel]:p-0",
            "max-[1180px]:[&.u-components-navigation-websitemenu-panel]:[box-shadow:none]",
            "max-[1180px]:[&.u-components-navigation-websitemenu-panel]:[border:1px_solid_#e0e9e4]",
            "max-[1180px]:[&.u-components-navigation-websitemenu-panel]:[border-radius:16px]",
            "max-[1180px]:[&.u-components-navigation-websitemenu-panel]:[background:var(--paper)]",
            "max-[1180px]:[&.u-components-navigation-websitemenu-panel]:[transition:none]",
            "motion-reduce:[&.u-components-navigation-websitemenu-panel]:[transition:none]",
          )}
          id={`${id}-panel`}
          role="group"
          aria-labelledby={`${id}-trigger`}
          data-columns={item.groups?.length}
          onKeyDown={moveFocus}
        >
          <div
            className={cx(
              "u-components-navigation-websitemenu-overview [&.u-components-navigation-websitemenu-overview]:flex",
              "[&.u-components-navigation-websitemenu-overview]:flex-col",
              "[&.u-components-navigation-websitemenu-overview]:items-start",
              "[&.u-components-navigation-websitemenu-overview]:justify-between",
              "[&.u-components-navigation-websitemenu-overview]:[gap:18px]",
              "[&.u-components-navigation-websitemenu-overview]:p-6",
              "[&.u-components-navigation-websitemenu-overview]:[border-radius:17px]",
              "[&.u-components-navigation-websitemenu-overview]:[background:var(--paper)]",
              "[&.u-components-navigation-websitemenu-overview_>_a]:inline-flex",
              "[&.u-components-navigation-websitemenu-overview_>_a]:items-center",
              "[&.u-components-navigation-websitemenu-overview_>_a]:[min-height:44px]",
              "[&.u-components-navigation-websitemenu-overview_>_a]:[color:#123158]",
              "[&.u-components-navigation-websitemenu-overview_>_a]:[font-size:1.375rem]",
              "[&.u-components-navigation-websitemenu-overview_>_a]:font-semibold",
              "[&.u-components-navigation-websitemenu-overview_>_a]:[line-height:1.35]",
              "[&.u-components-navigation-websitemenu-overview_>_a]:[letter-spacing:-.025em]",
              "[&.u-components-navigation-websitemenu-overview_>_a]:[border-radius:6px]",
              "[&.u-components-navigation-websitemenu-overview_>_a]:[transition:color_180ms]",
              "[&.u-components-navigation-websitemenu-overview_>_.u-components-navigation-websitemenu-consultation]:[align-self:stretch]",
              "[&.u-components-navigation-websitemenu-overview_>_.u-components-navigation-websitemenu-consultation]:justify-center",
              "[&.u-components-navigation-websitemenu-overview_>_.u-components-navigation-websitemenu-consultation]:p-3",
              "[&.u-components-navigation-websitemenu-overview_>_.u-components-navigation-websitemenu-consultation]:[border:1px_solid_#c5d8d1]",
              "[&.u-components-navigation-websitemenu-overview_>_.u-components-navigation-websitemenu-consultation]:[border-radius:12px]",
              "[&.u-components-navigation-websitemenu-overview_>_.u-components-navigation-websitemenu-consultation]:[color:#08676b]",
              "[&.u-components-navigation-websitemenu-overview_>_.u-components-navigation-websitemenu-consultation]:[font-size:.875rem]",
              "[&.u-components-navigation-websitemenu-overview_>_.u-components-navigation-websitemenu-consultation]:font-medium",
              "[&.u-components-navigation-websitemenu-overview_>_.u-components-navigation-websitemenu-consultation]:[letter-spacing:0]",
              "[&.u-components-navigation-websitemenu-overview_>_.u-components-navigation-websitemenu-consultation]:[line-height:1.5]",
              "[&.u-components-navigation-websitemenu-overview_>_.u-components-navigation-websitemenu-consultation]:text-center",
              "[&.u-components-navigation-websitemenu-overview_>_.u-components-navigation-websitemenu-consultation]:[background:#fff]",
              "[&.u-components-navigation-websitemenu-overview_>_.u-components-navigation-websitemenu-consultation]:[transition:background-color_160ms,_color_160ms,_border-color_160ms]",
              "[@media(hover:_hover)]:[&.u-components-navigation-websitemenu-overview_>_a:hover]:[color:#08676b]",
              "[@media(hover:_hover)]:[&.u-components-navigation-websitemenu-overview_>_a:hover]:no-underline",
              "[@media(hover:_hover)]:[&.u-components-navigation-websitemenu-overview_>_.u-components-navigation-websitemenu-consultation:hover]:[background:#123158]",
              "[@media(hover:_hover)]:[&.u-components-navigation-websitemenu-overview_>_.u-components-navigation-websitemenu-consultation:hover]:[border-color:#123158]",
              "[@media(hover:_hover)]:[&.u-components-navigation-websitemenu-overview_>_.u-components-navigation-websitemenu-consultation:hover]:[color:#fff]",
              "[@media(hover:_hover)]:[&.u-components-navigation-websitemenu-overview_>_.u-components-navigation-websitemenu-consultation:hover]:no-underline",
              "max-[1180px]:[&.u-components-navigation-websitemenu-overview]:grid",
              "max-[1180px]:[&.u-components-navigation-websitemenu-overview]:[grid-template-columns:clamp(64px,_20vw,_88px)_minmax(0,_1fr)]",
              "max-[1180px]:[&.u-components-navigation-websitemenu-overview]:items-center",
              "max-[1180px]:[&.u-components-navigation-websitemenu-overview]:[gap:8px_14px]",
              "max-[1180px]:[&.u-components-navigation-websitemenu-overview]:[padding:18px]",
              "max-[1180px]:[&.u-components-navigation-websitemenu-overview]:[border-radius:0]",
              "max-[1180px]:[&.u-components-navigation-websitemenu-overview]:[border-bottom:1px_solid_#dde8e0]",
              "max-[1180px]:[&.u-components-navigation-websitemenu-overview_>_a]:[grid-column:2]",
              "max-[1180px]:[&.u-components-navigation-websitemenu-overview_>_a]:[grid-row:1]",
              "max-[1180px]:[&.u-components-navigation-websitemenu-overview_>_a]:[font-size:1.0625rem]",
              "max-[1180px]:[&.u-components-navigation-websitemenu-overview_>_a]:[letter-spacing:-.015em]",
              "max-[1180px]:[&.u-components-navigation-websitemenu-overview_>_.u-components-navigation-websitemenu-consultation]:[grid-row:2]",
              "max-[1180px]:[&.u-components-navigation-websitemenu-overview_>_.u-components-navigation-websitemenu-consultation]:[align-self:auto]",
              "max-[1180px]:[&.u-components-navigation-websitemenu-overview_>_.u-components-navigation-websitemenu-consultation]:[font-size:.875rem]",
              "max-[1180px]:[&.u-components-navigation-websitemenu-overview_>_.u-components-navigation-websitemenu-consultation]:[padding:8px_10px]",
              "max-[700px]:[&.u-components-navigation-websitemenu-overview]:[gap:8px_12px]",
              "max-[700px]:[&.u-components-navigation-websitemenu-overview]:[padding:14px]",
              "motion-reduce:[&.u-components-navigation-websitemenu-overview_>_a]:[transition:none]",
            )}
          >
            <Link ref={overview} href={item.href} onClick={onNavigate}>
              Explore {item.label}
            </Link>
            {service && (
              <div
                className={cx(
                  "u-components-navigation-websitemenu-overviewImage",
                  "[&.u-components-navigation-websitemenu-overviewImage]:relative",
                  "[&.u-components-navigation-websitemenu-overviewImage]:[flex:1]",
                  "[&.u-components-navigation-websitemenu-overviewImage]:w-full",
                  "[&.u-components-navigation-websitemenu-overviewImage]:[min-height:136px]",
                  "[&.u-components-navigation-websitemenu-overviewImage]:[max-height:190px]",
                  "[&.u-components-navigation-websitemenu-overviewImage]:overflow-hidden",
                  "[&.u-components-navigation-websitemenu-overviewImage]:[border-radius:12px]",
                  "[&.u-components-navigation-websitemenu-overviewImage]:[background:var(--paper)]",
                  "[&.u-components-navigation-websitemenu-overviewImage_img]:object-cover",
                  "[&.u-components-navigation-websitemenu-overviewImage_img]:[object-position:50%_40%]",
                  "max-[1180px]:[&.u-components-navigation-websitemenu-overviewImage]:[grid-column:1]",
                  "max-[1180px]:[&.u-components-navigation-websitemenu-overviewImage]:[grid-row:1_/_3]",
                  "max-[1180px]:[&.u-components-navigation-websitemenu-overviewImage]:h-full",
                  "max-[1180px]:[&.u-components-navigation-websitemenu-overviewImage]:[min-height:100px]",
                  "max-[1180px]:[&.u-components-navigation-websitemenu-overviewImage]:[max-height:none]",
                )}
              >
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
              className={cx("u-components-navigation-websitemenu-consultation")}
              href={CONSULTATION_HREF}
              onClick={onNavigate}
            >
              Get Free Consultation
            </Link>
          </div>
          <div
            className={cx(
              "u-components-navigation-websitemenu-groups",
              "[&.u-components-navigation-websitemenu-groups_a.u-components-navigation-websitemenu-countryLink]:gap-3",
              "[&.u-components-navigation-websitemenu-groups_a.u-components-navigation-websitemenu-countryLink]:[padding-block:7px]",
              "[&.u-components-navigation-websitemenu-groups]:grid",
              "[&.u-components-navigation-websitemenu-groups]:[grid-template-columns:repeat(var(--menu-columns),_minmax(0,_1fr))]",
              "[&.u-components-navigation-websitemenu-groups]:p-5 [&.u-components-navigation-websitemenu-groups]:gap-5",
              "[&.u-components-navigation-websitemenu-groups_h2]:[min-height:44px]",
              "[&.u-components-navigation-websitemenu-groups_h2]:flex",
              "[&.u-components-navigation-websitemenu-groups_h2]:items-start",
              "[&.u-components-navigation-websitemenu-groups_h2]:[padding:0_10px_14px]",
              "[&.u-components-navigation-websitemenu-groups_h2]:[border-bottom:1px_solid_#e1e9e5]",
              "[&.u-components-navigation-websitemenu-groups_h2]:[font-size:.875rem]",
              "[&.u-components-navigation-websitemenu-groups_h2]:font-semibold",
              "[&.u-components-navigation-websitemenu-groups_h2]:[line-height:1.5]",
              "[&.u-components-navigation-websitemenu-groups_h2]:[letter-spacing:0]",
              "[&.u-components-navigation-websitemenu-groups_h2]:[color:#08676b]",
              "[&.u-components-navigation-websitemenu-groups_h2]:[margin:0_0_8px]",
              "[&.u-components-navigation-websitemenu-groups_h2]:[text-wrap:initial]",
              "[&.u-components-navigation-websitemenu-groups_ul]:list-none",
              "[&.u-components-navigation-websitemenu-groups_ul]:m-0 [&.u-components-navigation-websitemenu-groups_ul]:p-0",
              "[&.u-components-navigation-websitemenu-groups_a]:flex",
              "[&.u-components-navigation-websitemenu-groups_a]:items-center",
              "[&.u-components-navigation-websitemenu-groups_a]:[min-height:44px]",
              "[&.u-components-navigation-websitemenu-groups_a]:[padding:11px_10px]",
              "[&.u-components-navigation-websitemenu-groups_a]:[border-radius:10px]",
              "[&.u-components-navigation-websitemenu-groups_a]:[color:#294759]",
              "[&.u-components-navigation-websitemenu-groups_a]:[font-size:.9375rem]",
              "[&.u-components-navigation-websitemenu-groups_a]:font-normal",
              "[&.u-components-navigation-websitemenu-groups_a]:[line-height:1.5]",
              "[&.u-components-navigation-websitemenu-groups_a]:[transition:background-color_160ms,_color_160ms,_box-shadow_160ms]",
              "[&.u-components-navigation-websitemenu-groups_a[aria-current='page']]:[color:#08676b]",
              "[&.u-components-navigation-websitemenu-groups_a[aria-current='page']]:[background:var(--paper)]",
              "[&.u-components-navigation-websitemenu-groups_a[aria-current='page']]:[box-shadow:inset_3px_0_#167b7c]",
              "[&.u-components-navigation-websitemenu-groups_a[aria-current='page']]:font-semibold",
              "[@media(hover:_hover)]:[&.u-components-navigation-websitemenu-groups_a:hover]:[color:#08676b]",
              "[@media(hover:_hover)]:[&.u-components-navigation-websitemenu-groups_a:hover]:[background:var(--paper)]",
              "[@media(hover:_hover)]:[&.u-components-navigation-websitemenu-groups_a:hover]:no-underline",
              "max-[1180px]:[&.u-components-navigation-websitemenu-groups]:[grid-template-columns:minmax(0,_1fr)]",
              "max-[1180px]:[&.u-components-navigation-websitemenu-groups]:[padding:10px]",
              "max-[1180px]:[&.u-components-navigation-websitemenu-groups]:[gap:6px]",
              "max-[1180px]:[&.u-components-navigation-websitemenu-groups_a]:px-3",
              "max-[700px]:[&.u-components-navigation-websitemenu-groups]:[grid-template-columns:minmax(0,_1fr)]",
              "motion-reduce:[&.u-components-navigation-websitemenu-groups_a]:[transition:none]",
              item.groups?.length === 1
                ? cx(
                    "u-components-navigation-websitemenu-singleGroup [&.u-components-navigation-websitemenu-singleGroup_ul]:grid",
                    "[&.u-components-navigation-websitemenu-singleGroup_ul]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
                    "[&.u-components-navigation-websitemenu-singleGroup_ul]:gap-x-5",
                    "max-[1180px]:[&.u-components-navigation-websitemenu-singleGroup_.u-components-navigation-websitemenu-group]:[padding:12px_6px_6px]",
                    "max-[1180px]:[&.u-components-navigation-websitemenu-singleGroup_h2]:[min-height:0]",
                    "max-[1180px]:[&.u-components-navigation-websitemenu-singleGroup_h2]:pb-3",
                    "max-[700px]:[&.u-components-navigation-websitemenu-singleGroup_ul]:[grid-template-columns:minmax(0,_1fr)]",
                  )
                : "",
            )}
          >
            {item.groups?.map((group, index) => {
              const collapsible = (item.groups?.length ?? 0) > 1;
              const expanded = !collapsible || expandedGroup === group.title;
              return (
                <div
                  className={cx(
                    "u-components-navigation-websitemenu-group [&.u-components-navigation-websitemenu-group]:min-w-0",
                    "max-[1180px]:[&.u-components-navigation-websitemenu-group]:[border:1px_solid_transparent]",
                    "max-[1180px]:[&.u-components-navigation-websitemenu-group]:[border-radius:12px]",
                    "max-[1180px]:[&.u-components-navigation-websitemenu-group[data-expanded='true']]:[border-color:#dce7e1]",
                    "max-[1180px]:[&.u-components-navigation-websitemenu-group[data-expanded='true']]:[background:#fff]",
                    collapsible
                      ? cx(
                          "u-components-navigation-websitemenu-collapsibleGroup",
                          "max-[1180px]:[&.u-components-navigation-websitemenu-collapsibleGroup_>_h2]:hidden",
                          "max-[1180px]:[&.u-components-navigation-websitemenu-collapsibleGroup_ul[data-expanded='false']]:hidden",
                          "max-[1180px]:[&.u-components-navigation-websitemenu-collapsibleGroup_ul[data-expanded='true']]:[padding:0_6px_6px]",
                        )
                      : "",
                  )}
                  key={group.title}
                  data-expanded={expanded}
                >
                  <h2>{group.title}</h2>
                  {collapsible && (
                    <button
                      className={cx(
                        "u-components-navigation-websitemenu-groupToggle [&.u-components-navigation-websitemenu-groupToggle]:hidden",
                        "max-[1180px]:[&.u-components-navigation-websitemenu-groupToggle]:flex",
                        "max-[1180px]:[&.u-components-navigation-websitemenu-groupToggle]:items-center",
                        "max-[1180px]:[&.u-components-navigation-websitemenu-groupToggle]:justify-between",
                        "max-[1180px]:[&.u-components-navigation-websitemenu-groupToggle]:gap-4",
                        "max-[1180px]:[&.u-components-navigation-websitemenu-groupToggle]:w-full",
                        "max-[1180px]:[&.u-components-navigation-websitemenu-groupToggle]:[min-height:52px]",
                        "max-[1180px]:[&.u-components-navigation-websitemenu-groupToggle]:[padding:14px_12px]",
                        "max-[1180px]:[&.u-components-navigation-websitemenu-groupToggle]:[border:0]",
                        "max-[1180px]:[&.u-components-navigation-websitemenu-groupToggle]:[border-radius:12px]",
                        "max-[1180px]:[&.u-components-navigation-websitemenu-groupToggle]:[background:transparent]",
                        "max-[1180px]:[&.u-components-navigation-websitemenu-groupToggle]:[color:#244858]",
                        "max-[1180px]:[&.u-components-navigation-websitemenu-groupToggle]:[font-size:.9375rem]",
                        "max-[1180px]:[&.u-components-navigation-websitemenu-groupToggle]:font-semibold",
                        "max-[1180px]:[&.u-components-navigation-websitemenu-groupToggle]:text-left",
                        "max-[1180px]:[&.u-components-navigation-websitemenu-groupToggle_svg]:[flex-shrink:0]",
                        "max-[1180px]:[&.u-components-navigation-websitemenu-groupToggle_svg]:[transition:transform_160ms]",
                        "max-[1180px]:[&.u-components-navigation-websitemenu-groupToggle:focus-visible]:[outline:2px_solid_#087c7d]",
                        "max-[1180px]:[&.u-components-navigation-websitemenu-groupToggle:focus-visible]:[outline-offset:-2px]",
                        "max-[1180px]:[&.u-components-navigation-websitemenu-groupToggle[aria-expanded='true']]:[color:#08676b]",
                        "max-[1180px]:[&.u-components-navigation-websitemenu-groupToggle[aria-expanded='true']_svg]:[transform:rotate(180deg)]",
                        "motion-reduce:[&.u-components-navigation-websitemenu-groupToggle_svg]:[transition:none]",
                      )}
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
                            link.image
                              ? cx(
                                  "u-components-navigation-websitemenu-countryLink",
                                  "[&.u-components-navigation-websitemenu-countryLink_img]:[width:40px]",
                                  "[&.u-components-navigation-websitemenu-countryLink_img]:[height:40px]",
                                  "[&.u-components-navigation-websitemenu-countryLink_img]:object-cover",
                                  "[&.u-components-navigation-websitemenu-countryLink_img]:[border-radius:8px]",
                                  "[&.u-components-navigation-websitemenu-countryLink_img]:[flex-shrink:0]",
                                )
                              : undefined,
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
