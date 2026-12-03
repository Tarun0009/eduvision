"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export const desktopNavigationQuery = "(min-width: 1181px)";

export function useHeaderNavigation() {
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const closeNavigation = useCallback(() => {
    setOpen(false);
    setActiveDropdown(null);
  }, []);

  useEffect(() => {
    const breakpoint = window.matchMedia(desktopNavigationQuery);
    breakpoint.addEventListener("change", closeNavigation);
    window.addEventListener("popstate", closeNavigation);
    return () => {
      breakpoint.removeEventListener("change", closeNavigation);
      window.removeEventListener("popstate", closeNavigation);
    };
  }, [closeNavigation]);

  useEffect(() => {
    if (!open && !activeDropdown) return;
    const element = header.current;
    if (!element) return;
    const measure = () => element.style.setProperty("--navigation-bottom", `${element.getBoundingClientRect().bottom}px`);
    const dismiss = (event: PointerEvent) => {
      if (!element.contains(event.target as Node)) closeNavigation();
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    document.addEventListener("pointerdown", dismiss);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      document.removeEventListener("pointerdown", dismiss);
    };
  }, [open, activeDropdown, closeNavigation]);

  useEffect(() => {
    if (!open || window.matchMedia(desktopNavigationQuery).matches) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  return { open, setOpen, activeDropdown, setActiveDropdown, header, toggle, closeNavigation };
}
