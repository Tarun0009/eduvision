"use client";

import { cx } from "@/lib/class-names";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useSiteContent } from "@/components/providers/ContentProvider";

export default function SitePreloader() {
  const pathname = usePathname();
  const { brand } = useSiteContent();
  const [phase, setPhase] = useState<"loading" | "leaving" | "done">("loading");

  useEffect(() => {
    const started = performance.now();
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let readyTimer: ReturnType<typeof setTimeout>;
    let removeTimer: ReturnType<typeof setTimeout>;
    let closing = false;
    const finish = () => {
      if (closing) return;
      closing = true;
      readyTimer = setTimeout(
        () => {
          setPhase(reducedMotion ? "done" : "leaving");
          if (!reducedMotion)
            removeTimer = setTimeout(() => setPhase("done"), 600);
        },
        reducedMotion ? 0 : Math.max(0, 900 - (performance.now() - started)),
      );
    };
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    // A slow third-party resource must never hold up the website.
    const deadline = setTimeout(finish, 1800);
    return () => {
      window.removeEventListener("load", finish);
      clearTimeout(readyTimer);
      clearTimeout(removeTimer);
      clearTimeout(deadline);
    };
  }, []);

  if (phase === "done" || pathname.startsWith("/admin")) return null;
  return (
    <div
      className={cx(
        `site-preloader${phase === "leaving" ? " is-leaving" : ""}`,
      )}
      aria-hidden="true"
    >
      <div className={cx("preloader-content")}>
        <div className={cx("preloader-wordmark")}>
          <span>{brand.name}</span>
        </div>
        <div className={cx("preloader-rule")}>
          <span />
        </div>
        <p>Education. Careers. Growth.</p>
      </div>
      <span className={cx("preloader-caption")}>A wider world awaits.</span>
    </div>
  );
}
