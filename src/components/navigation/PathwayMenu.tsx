"use client";

import { cx } from "@/lib/class-names";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { useSiteContent } from "@/components/providers/ContentProvider";
import type { PathwayKind } from "@/lib/pathway-data";

type Props = {
  kind: PathwayKind;
  label: string;
  open: boolean;
  current: boolean;
  onOpen: () => void;
  onToggle: () => void;
  onClose: () => void;
  onNavigate: () => void;
};

export default function PathwayMenu({
  kind,
  label,
  open,
  current,
  onOpen,
  onToggle,
  onClose,
  onNavigate,
}: Props) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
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
  const pathway = useSiteContent()[kind];
  const [country, setCountry] = useState("");
  const selected =
    pathway.countries.find((item) => item.country === country) ??
    pathway.countries[0];
  const selectedIndex = pathway.countries.indexOf(selected);
  const countryHref = `/${kind}-abroad?country=${encodeURIComponent(selected?.country ?? "")}`;

  function moveCountry(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = pathway.countries.length - 1;
    const next = {
      ArrowDown: (index + 1) % (last + 1),
      ArrowUp: (index + last) % (last + 1),
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    tabs.current[next]?.focus();
  }

  return (
    <div
      className={cx("pathway-menu")}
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
      {open && selected && (
        <div className={cx("pathway-dropdown")} id={`${id}-dropdown`}>
          <div className={cx("menu-country-rail")}>
            <p className={cx("menu-section-label")}>Countries</p>
            <div
              className={cx("menu-country-tabs")}
              role="tablist"
              aria-label={`${label} countries`}
              aria-orientation="vertical"
            >
              {pathway.countries.map((item, index) => (
                <button
                  key={item.country}
                  ref={(element) => {
                    tabs.current[index] = element;
                  }}
                  type="button"
                  role="tab"
                  id={`${id}-country-${index}`}
                  aria-controls={`${id}-details`}
                  aria-selected={selected.country === item.country}
                  tabIndex={selected.country === item.country ? 0 : -1}
                  onFocus={() => setCountry(item.country)}
                  onClick={() => setCountry(item.country)}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse" && supportsHover())
                      setCountry(item.country);
                  }}
                  onKeyDown={(event) => moveCountry(event, index)}
                >
                  <span id={`${id}-country-label-${index}`}>
                    {item.country}
                  </span>
                </button>
              ))}
            </div>
            <div className={cx("menu-country-select")}>
              <label htmlFor={`${id}-select`}>Choose a destination</label>
              <select
                id={`${id}-select`}
                value={selected.country}
                onChange={(event) => setCountry(event.target.value)}
              >
                {pathway.countries.map((item) => (
                  <option key={item.country}>{item.country}</option>
                ))}
              </select>
            </div>
            <Link
              className={cx("menu-overview")}
              href={`/${kind}-abroad`}
              onClick={onNavigate}
            >
              View all destinations
            </Link>
          </div>
          <div
            className={cx("menu-country-detail")}
            id={`${id}-details`}
            role="tabpanel"
            aria-labelledby={`${id}-country-label-${selectedIndex}`}
            tabIndex={0}
          >
            <div className={cx("menu-detail-heading")}>
              <h2>{selected.country}</h2>
              <Link
                href={`${countryHref}#destination-guide`}
                onClick={onNavigate}
              >
                Explore destination
              </Link>
            </div>
            <p className={cx("menu-country-description")}>
              {selected.description}
            </p>
            <h3>
              {kind === "study"
                ? "Courses & study areas"
                : "Roles & industries"}
            </h3>
            <div className={cx("menu-interest-grid")}>
              {selected.interests.map((interest) => (
                <Link
                  key={interest}
                  href={`${countryHref}&interest=${encodeURIComponent(interest)}#destination-guide`}
                  onClick={onNavigate}
                >
                  {interest}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
