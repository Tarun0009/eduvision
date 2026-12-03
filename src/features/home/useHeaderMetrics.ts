import { useLayoutEffect, useRef } from "react";

/** Keeps the overlapping hero aligned when the header changes size or wraps. */
export function useHeaderMetrics() {
  const pageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const page = pageRef.current;
    const header = page?.querySelector<HTMLElement>(".ui-site-header");
    const topBar = page?.querySelector<HTMLElement>(".ui-top-bar");
    if (!page || !header) return;

    const measure = () => {
      const styles = getComputedStyle(header);
      const headerSpace =
        header.getBoundingClientRect().height +
        parseFloat(styles.marginTop) +
        parseFloat(styles.marginBottom);
      page.style.setProperty("--home-header-space", `${headerSpace}px`);
      page.style.setProperty(
        "--home-topbar-space",
        `${topBar?.getBoundingClientRect().height ?? 0}px`,
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    if (topBar) observer.observe(topBar);
    return () => observer.disconnect();
  }, []);

  return pageRef;
}
